const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1500, height: 950, minWidth: 1050, minHeight: 700,
    title: 'CODE MASTER ACADEMY',
    backgroundColor: '#0b1020',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true, nodeIntegration: false, sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}
app.whenReady().then(() => {
  ipcMain.handle('project:open', async () => {
    const result = await dialog.showOpenDialog(win, { properties: ['openDirectory'] });
    if (result.canceled || !result.filePaths[0]) return null;
    return result.filePaths[0];
  });
  ipcMain.handle('file:read', async (_e, filePath) => {
    const safe = path.resolve(filePath);
    return fs.readFile(safe, 'utf8');
  });
  ipcMain.handle('file:write', async (_e, filePath, content) => {
    const safe = path.resolve(filePath);
    await fs.mkdir(path.dirname(safe), {recursive:true});
    await fs.writeFile(safe, content, 'utf8');
    return true;
  });
  ipcMain.handle('file:saveAs', async (_e, content) => {
    const result = await dialog.showSaveDialog(win, { defaultPath: 'main.py' });
    if (result.canceled || !result.filePath) return null;
    await fs.writeFile(result.filePath, content, 'utf8');
    return result.filePath;
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
