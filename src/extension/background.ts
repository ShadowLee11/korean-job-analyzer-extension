// Background service worker for Korean Job Analyzer
chrome.runtime.onInstalled.addListener(() => {
  console.log('Korean Job Analyzer Extension Installed.');
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'ANALYZE_JOB') {
    console.log('Analyzing job from content script:', request.data);
    // Store in local storage or process further
    chrome.storage.local.get(['savedJobs'], (result) => {
      const savedJobs = result.savedJobs || [];
      savedJobs.unshift({ ...request.data, timestamp: new Date().toISOString() });
      chrome.storage.local.set({ savedJobs: savedJobs.slice(0, 50) }, () => {
        sendResponse({ success: true });
      });
    });
    return true;
  }
});
