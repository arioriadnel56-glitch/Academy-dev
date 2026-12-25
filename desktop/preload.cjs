const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('academy', {
  openProject: () => ipcRenderer.invoke('project:open'),
  readFile: (p) => ipcRenderer.invoke('file:read', p),
  writeFile: (p, c) => ipcRenderer.invoke('file:write', p, c),
  saveAs: (c) => ipcRenderer.invoke('file:saveAs', c)
});
