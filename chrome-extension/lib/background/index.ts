import 'webextension-polyfill';
import { exampleThemeStorage } from '@chrome-extension-boilerplate/storage';

exampleThemeStorage.get().then(theme => {
  console.log('theme', theme);
});

console.log('background loaded');
console.log("Edited");

chrome.commands.onCommand.addListener((command) => {
  if (command === 'openPopup') { // Ensure this matches the command name in manifest.json
    chrome.windows.create({
      url: chrome.runtime.getURL('popup/index.html'), // Path to your popup HTML file
      type: 'popup',
      width: 400,
      height: 500
    });
  }
});



