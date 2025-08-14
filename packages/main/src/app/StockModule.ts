import { ModuleContext } from '../ModuleContext.js';
import type {AppModule} from '../AppModule.js';
import { ipcMain } from 'electron';

class StockModule implements AppModule {
  async enable({app}: ModuleContext): Promise<void> {
    console.log('StockModule enabled');
    ipcMain.handle('main', async (event, someArgument) => {
        console.log(someArgument);
        console.log(event);
        const result = 'pong';
        return result;
      })
  }
}

export function createStockModule() {
  return new StockModule();
}