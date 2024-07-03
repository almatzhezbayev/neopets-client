import 'webextension-polyfill';
import { exampleThemeStorage } from '@chrome-extension-boilerplate/storage';

exampleThemeStorage.get().then(theme => {
  console.log('theme', theme);
});

console.log('background loaded');
console.log("Edited");

function openPopup() {
  chrome.windows.create({
    url: chrome.runtime.getURL('popup/index.html'),
    type: 'popup',
    width: 415,
    height: 550
  })
}

chrome.commands.onCommand.addListener((command) => {
  if (command === 'openPopup') {
    openPopup();
  }
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'stopWalking') {
    openPopup();
  }
});



