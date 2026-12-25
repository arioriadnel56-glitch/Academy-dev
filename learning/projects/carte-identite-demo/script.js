const fields = ['name','role','city','code','color'];
const byId = id => document.getElementById(id);
function initials(name){return name.trim().split(/\\s+/).slice(0,2).map(part=>part[0]||'').join('').toUpperCase()||'??';}
function updateCard(){
  const name=byId('name').value || 'Nom à renseigner';
  byId('cardName').textContent=name;
  byId('cardRole').textContent=byId('role').value;
  byId('cardCity').textContent=byId('city').value;
  byId('cardCode').textContent=byId('code').value;
  byId('initials').textContent=initials(name);
  byId('card').style.setProperty('--accent',byId('color').value);
}
fields.forEach(id=>byId(id).addEventListener('input',updateCard));
updateCard();
