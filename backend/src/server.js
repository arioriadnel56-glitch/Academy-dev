const express=require('express'),bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken'),path=require('path'),{Pool}=require('pg');
const {days}=require('../data/curriculum_90_days.json');
const {DATABASE_URL,JWT_SECRET,PORT=4310}=process.env;
if(!DATABASE_URL||!JWT_SECRET) throw new Error('DATABASE_URL et JWT_SECRET requis (.env)');
const db=new Pool({connectionString:DATABASE_URL,max:3}), q=async(s,p)=>(await db.query(s,p)).rows;
const PROJECTS={'carte-membre':'Ma carte de membre','portfolio':'Mon portfolio','application':'Mon application finale'};
const {SASPAY_SECRET_KEY,APP_URL,LEVEL_PRICE_XOF=1000}=process.env, PRICE=Number(LEVEL_PRICE_XOF);
async function saspay(url,body){const r=await fetch((process.env.SASPAY_BASE_URL||'https://api.saspay.me/api/v1/')+url,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+SASPAY_SECRET_KEY,'Content-Type':'application/json'},body:body&&JSON.stringify(body)});
  const j=await r.json();if(!r.ok) throw new Error('SasPay '+r.status+' '+JSON.stringify(j.error||j));return j.data||j}
const lessons=require('../data/lecons.json');
const phases=[...new Set(days.map(d=>d.phase))];
async function state(uid){
  const done=(await q('SELECT day FROM progress WHERE user_id=$1',[uid])).map(r=>r.day);
  const [{n}]=await q("SELECT count(*)::int n FROM projects WHERE user_id=$1 AND status='valide'",[uid]);
  const paid=(await q('SELECT level FROM payments WHERE user_id=$1 AND paid',[uid])).map(r=>r.level);
  const points=done.length*10+n*100;
  const levels=phases.map((name,i)=>{const need=days.filter(d=>phases.indexOf(d.phase)<i).length*8;
    return {name,need,open:points>=need||paid.includes(i)}});
  return {done,points,levels};
}
const app=express();
app.use(express.json({limit:'200kb'}),express.static(path.join(__dirname,'../public')));
const h=f=>(req,res)=>f(req,res).catch(e=>{console.error(e);res.status(500).json({error:'Erreur serveur'})});
const bad=(res,m,c=400)=>res.status(c).json({error:m});
const auth=f=>h(async(req,res)=>{let id;try{id=jwt.verify((req.headers.authorization||'').slice(7),JWT_SECRET).id}catch{return bad(res,'Connectez-vous',401)}
  const [u]=await q('SELECT id,name,email,is_admin FROM users WHERE id=$1',[id]); if(!u) return bad(res,'Compte introuvable',401); req.user=u; await f(req,res)});
const token=id=>({token:jwt.sign({id},JWT_SECRET,{expiresIn:'7d'})});
app.post('/api/register',h(async(req,res)=>{const {name='',email='',password=''}=req.body;
  if(!name.trim()||!email.includes('@')||password.length<8) return bad(res,'Nom, e-mail et mot de passe (8 caractères min.) requis');
  const [u]=await q('INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id',[name.trim().slice(0,80),email.toLowerCase(),await bcrypt.hash(password,12)]);
  u?res.json(token(u.id)):bad(res,'E-mail déjà utilisé')}));
app.post('/api/login',h(async(req,res)=>{const [u]=await q('SELECT * FROM users WHERE email=$1',[String(req.body.email).toLowerCase()]);
  u&&await bcrypt.compare(String(req.body.password),u.password_hash)?res.json(token(u.id)):bad(res,'Identifiants incorrects',401)}));
app.get('/api/me',auth(async(req,res)=>{const id=[req.user.id];res.json({user:req.user,projectsList:PROJECTS,
  days:days.map(({correct,...d})=>({...d,...lessons[d.day]})),price:PRICE,...await state(req.user.id),
  projects:await q('SELECT slug,status,code FROM projects WHERE user_id=$1',id),
  certificates:await q('SELECT id,title,issued_at FROM certificates WHERE user_id=$1 ORDER BY issued_at',id)})}));
async function certify(uid){
  const done=new Set((await q('SELECT day FROM progress WHERE user_id=$1',[uid])).map(r=>r.day));
  const ok=(await q("SELECT slug FROM projects WHERE user_id=$1 AND status='valide'",[uid])).map(r=>r.slug);
  const titles=[...new Set(days.map(d=>d.phase))].filter(p=>days.filter(d=>d.phase===p).every(d=>done.has(d.day))).map(p=>'Leçons : '+p);
  ok.forEach(s=>titles.push('Projet : '+PROJECTS[s]));
  if(done.size===90&&ok.length===Object.keys(PROJECTS).length) titles.push('Parcours complet de 90 jours');
  for(const t of titles) await q('INSERT INTO certificates(user_id,title) VALUES($1,$2) ON CONFLICT DO NOTHING',[uid,t]);
}
app.post('/api/days/:day',auth(async(req,res)=>{const n=Number(req.params.day),d=days.find(x=>x.day===n),{answer,code=''}=req.body;
  if(!d) return bad(res,'Jour inconnu',404);
  const st=await state(req.user.id),prev=days.find(x=>x.day===n-1);
  if(!st.levels[phases.indexOf(d.phase)].open) return bad(res,'Niveau verrouillé');
  if(prev&&prev.phase===d.phase&&!st.done.includes(n-1)) return bad(res,'Validez d’abord le jour précédent');
  if(answer!==d.correct) return bad(res,'Réponse au quiz incorrecte');
  if(!code.trim()||code.replace(/\r/g,'').trim()===d.code.replace(/\\n/g,'\n').trim()) return bad(res,'Modifiez le code pour faire l’exercice');
  await q('INSERT INTO progress(user_id,day,code) VALUES($1,$2,$3) ON CONFLICT(user_id,day) DO UPDATE SET code=$3',[req.user.id,n,code]);
  await certify(req.user.id);res.json({ok:true})}));
app.post('/api/projects/:slug',auth(async(req,res)=>{const {slug}=req.params,code=String(req.body.code||'');
  if(!Object.hasOwn(PROJECTS,slug)||code.trim().length<50) return bad(res,'Projet inconnu ou code trop court');
  await q("INSERT INTO projects(user_id,slug,code) VALUES($1,$2,$3) ON CONFLICT(user_id,slug) DO UPDATE SET code=$3,status='soumis' WHERE projects.status<>'valide'",[req.user.id,slug,code]);
  res.json({ok:true})}));
app.post('/api/pay/:level',auth(async(req,res)=>{const i=Number(req.params.level),st=await state(req.user.id);
  if(!st.levels[i]||st.levels[i].open) return bad(res,'Niveau indisponible au paiement');
  if(!SASPAY_SECRET_KEY||!APP_URL) return bad(res,'Paiement pas encore configuré',503);
  const c=await saspay('checkout-sessions/',{amount:PRICE.toFixed(2),currency:'XOF',description:'Déblocage niveau '+(i+1),customer_email:req.user.email,customer_name:req.user.name,return_url:APP_URL});
  await q('INSERT INTO payments(tx_id,user_id,level,amount) VALUES($1,$2,$3,$4)',[c.id,req.user.id,i,PRICE]);
  res.json({url:c.checkout_url})}));
app.post('/api/pay-check',auth(async(req,res)=>{let paid=0;
  if(SASPAY_SECRET_KEY) for(const p of await q('SELECT * FROM payments WHERE user_id=$1 AND NOT paid LIMIT 10',[req.user.id])){
    const t=await saspay('checkout-sessions/'+p.tx_id+'/status/');
    if(t.transaction_status==='SUCCESS'){await q('UPDATE payments SET paid=true WHERE tx_id=$1',[p.tx_id]);paid++}}
  res.json({paid})}));
app.get('/api/admin/projects',auth(async(req,res)=>req.user.is_admin?res.json(await q("SELECT p.*,u.name FROM projects p JOIN users u ON u.id=p.user_id WHERE status='soumis'")):bad(res,'Accès refusé',403)));
app.post('/api/admin/review',auth(async(req,res)=>{if(!req.user.is_admin) return bad(res,'Accès refusé',403);const {user_id,slug,approve}=req.body;
  await q('UPDATE projects SET status=$1 WHERE user_id=$2 AND slug=$3',[approve?'valide':'a_revoir',user_id,slug]);
  if(approve) await certify(user_id);res.json({ok:true})}));
const QR=require('qrcode'),PDF=require('pdfkit');
app.set('trust proxy',1);
const link=(req,id)=>(APP_URL||req.protocol+'://'+req.get('host')).replace(/\/$/,'')+'/v.html?id='+id;
async function cert(id){if(!/^[0-9a-f-]{36}$/i.test(id)) return;
  const [c]=await q("SELECT c.id,c.title,c.issued_at,c.user_id,u.name,p.code,(SELECT count(*)::int FROM progress WHERE user_id=c.user_id) days FROM certificates c JOIN users u ON u.id=c.user_id LEFT JOIN projects p ON p.user_id=c.user_id AND p.slug='carte-membre' AND p.status='valide' WHERE c.id=$1",[id]);
  if(!c) return; const {code,user_id,...d}=c;
  return {...d,number:'CMA-'+String(user_id).padStart(5,'0'),photo:code?.match(/data:image\/jpeg;base64,[A-Za-z0-9+/=]+/)?.[0]||null}}
const gone=res=>bad(res,'Certificat introuvable',404);
app.get('/api/verify/:id',h(async(req,res)=>{const c=await cert(req.params.id);c?res.json(c):gone(res)}));
app.get('/api/qr/:id',h(async(req,res)=>{const c=await cert(req.params.id);if(!c) return gone(res);res.type('svg').send(await QR.toString(link(req,c.id),{type:'svg',margin:1}))}));
const what=t=>t.startsWith('Projet : ')?t+'. Code soumis par le titulaire, relu et validé par un formateur.':t.startsWith('Leçons : ')?t+'. Quiz et exercices de ce niveau validés.':'Parcours complet : 90 jours validés et trois projets relus par un formateur.';
app.get('/api/attestation/:id',h(async(req,res)=>{const c=await cert(req.params.id);if(!c) return gone(res);
  const url=link(req,c.id),qr=await QR.toBuffer(url,{width:300,margin:1}),d=new PDF({size:'A4',layout:'landscape',margin:40});
  res.type('pdf').attachment('attestation-'+c.number+'.pdf');d.pipe(res);
  d.rect(20,20,802,555).lineWidth(3).stroke('#0b5d3b');
  d.fill('#0b5d3b').font('Helvetica-Bold').fontSize(18).text('CODE MASTER ACADEMY',60,60);
  d.fill('#10231c').fontSize(30).text('Attestation de réussite',60,110);
  d.fontSize(28).text(c.name,60,180,{width:540});
  d.font('Helvetica').fontSize(15).text(what(c.title)+'\nJours validés à ce jour : '+c.days+' sur 90.',60,260,{width:540,lineGap:6});
  d.fontSize(12).text('Délivrée le '+new Date(c.issued_at).toLocaleDateString('fr-FR')+' - Membre '+c.number,60,400);
  if(c.photo) d.image(Buffer.from(c.photo.split(',')[1],'base64'),650,60,{width:130});
  d.image(qr,650,380,{width:130});
  d.fontSize(10).text('Vérifier : '+url,60,530,{link:url});d.end()}));
if(require.main===module) app.listen(PORT,()=>console.log('http://localhost:'+PORT));
module.exports=app;
