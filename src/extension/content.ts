// Content script to detect job postings on Saramin, Wanted, JobKorea
console.log('Korean Job Analyzer Content Script Active.');

function extractPageContent() {
  const title = document.querySelector('h1')?.innerText || document.title;
  const bodyText = document.body.innerText;
  const url = window.location.href;

  return {
    title,
    bodyText,
    url
  };
}

// Send info to background or popup on request
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'GET_PAGE_DATA') {
    sendResponse(extractPageContent());
  }
});
