const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require('fs');
const path = require('path');

// Path to save the note
const userDataPath = app.getPath('userData');
const notePath = path.join(userDataPath, 'sticky-note.txt');

function createWindow() {
  const win = new BrowserWindow({
    width: 300,
    height: 340,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    icon: path.join(__dirname, 'RealStickyNote.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // Listen for resize requests
  ipcMain.on('resize-window', (event, size) => {
    if (size === 'small') {
      win.setSize(300, 340);
    } else if (size === 'large') {
      win.setSize(440, 500);
    }
  });

  // Save note to file
  ipcMain.on('save-note', (event, content) => {
    fs.writeFileSync(notePath, content, 'utf8');
  });

  // Load note from file
  ipcMain.on('load-note', (event) => {
    try {
      if (fs.existsSync(notePath)) {
        const content = fs.readFileSync(notePath, 'utf8');
        event.reply('note-loaded', content);
      }
    } catch (error) {
      console.error('Error loading note:', error);
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);