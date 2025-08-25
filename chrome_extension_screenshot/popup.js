// popup.js
document.getElementById("capture-btn").addEventListener("click", () => {
  chrome.runtime.sendMessage({action: "capture_screenshot"}, (response) => {
    if (response && response.success) {
      alert("Screenshot saved successfully!");
    } else {
      alert("Failed to capture screenshot: " + (response.error || "Unknown error"));
    }
  });
});
