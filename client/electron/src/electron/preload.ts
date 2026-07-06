import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
  blockApp: (appName: string) => ipcRenderer.invoke('block-app', appName),
  blockWebsite: (domain: string) => ipcRenderer.invoke('block-website', domain),
  onUninstallRequest: (callback: any) => ipcRenderer.on('uninstall-request', callback)
})
