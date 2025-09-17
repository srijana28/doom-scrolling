const apiBaseInput = document.getElementById('apiBase');
const userIdInput = document.getElementById('userId');
const saveBtn = document.getElementById('saveBtn');

async function init() {
  const { apiBase, userId } = await chrome.storage.local.get(['apiBase', 'userId']);
  apiBaseInput.value = apiBase || 'http://localhost:8000';
  userIdInput.value = userId || 'demo-user';
}

saveBtn.addEventListener('click', async () => {
  await chrome.storage.local.set({ apiBase: apiBaseInput.value, userId: userIdInput.value });
  window.close();
});

init();


