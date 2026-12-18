const { app, BrowserWindow } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        title: "EcoleDirecte",
        icon: __dirname + '/.github/static/icon.ico'
    });

    win.removeMenu();

    win.loadURL('https://www.ecoledirecte.com/login');
}

app.whenReady().then(() => {
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});