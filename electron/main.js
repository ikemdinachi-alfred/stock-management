const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const inventoryService = require("./services/inventoryService");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadURL("http://localhost:3000");
}

app.whenReady().then(createWindow);

/* IPC ROUTES */

ipcMain.handle("get-items", () => inventoryService.getAll());
ipcMain.handle("add-item", (e, item) => inventoryService.add(item));
ipcMain.handle("update-item", (e, item) => inventoryService.update(item));
ipcMain.handle("delete-item", (e, id) => inventoryService.delete(id));
ipcMain.handle("search-item", (e, keyword) => inventoryService.search(keyword));
