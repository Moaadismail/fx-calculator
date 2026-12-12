const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
function createWindow() {
  const win = new BrowserWindow({
    width: 460, height: 900, minWidth: 380, backgroundColor: "#0b0f14",
    title: "AT Securities Calculator", icon: path.join(__dirname, "..", "build", "icon.png"),
    autoHideMenuBar: true, webPreferences: { contextIsolation: true }
  });
  win.loadFile(path.join(__dirname, "..", "www", "index.html"));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
