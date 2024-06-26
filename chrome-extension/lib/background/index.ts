import 'webextension-polyfill';
import { exampleThemeStorage } from '@chrome-extension-boilerplate/storage';

exampleThemeStorage.get().then(theme => {
  console.log('theme', theme);
});

console.log('background loaded');
console.log("Edit 'chrome-extension/lib/background/index.ts' and save to reload.");

// chrome.tabs.onActivated.addListener((activeInfo) => {
//   // This function is called whenever a tab becomes active
//   console.log('Tab activated:', activeInfo.tabId);
//   updateSomethingBasedOnTab(activeInfo.tabId);
// });

// function updateSomethingBasedOnTab(tabId) {
//   // Get the current tab's information
//   chrome.tabs.get(tabId, (tab) => {
//     // Do something with the tab's information (e.g., update a variable, modify your UI)
//     // For example, update a variable that stores the title of the active tab:
//     const currentTabNumber = tab.index + 1;
//     const isPinned = tab.pinned;
//     chrome.runtime.sendMessage({type: "tabNumber", tabNumber : currentTabNumber});
//     chrome.runtime.sendMessage({type: "isPinned", data: isPinned});

//     // ... Update your extension's UI or other logic based on the tab
//   });
// }