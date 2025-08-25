// background.js
chrome.runtime.onInstalled.addListener(() => {
  console.log("AI Screenshot Capture installed.");
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "capture_screenshot") {
    chrome.tabs.captureVisibleTab({format: "png"}, (dataUrl) => {
      if (chrome.runtime.lastError) {
        sendResponse({success: false, error: chrome.runtime.lastError.message});
        return;
      }
      const filename = `AI_Screenshots/screenshot_${Date.now()}.png`;
      chrome.downloads.download({
        url: dataUrl,
        filename: filename
      });
      sendResponse({success: true});
    });
    return true;
  }
});
