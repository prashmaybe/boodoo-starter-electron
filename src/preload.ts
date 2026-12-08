import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('boodooElectron', {
  platform: process.platform
});
