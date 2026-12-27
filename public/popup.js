document.getElementById('analyzeBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_DATA' }, (response) => {
    if (!response) {
      document.getElementById('output').style.display = 'block';
      document.getElementById('output').innerText = '이 페이지에서 공고 데이터를 가져올 수 없습니다.';
      return;
    }

    const outputDiv = document.getElementById('output');
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = `
      <strong>${response.title}</strong><br/>
      <span style="color: #6b7280; font-size: 11px;">URL: ${response.url}</span>
    `;
  });
});
