const chatEl = document.getElementById('chat');
const formEl = document.getElementById('composer');
const inputEl = document.getElementById('input');
const modelEl = document.getElementById('model');

/** @type {{role:'system'|'user'|'assistant', content:string}[]} */
const messages = [
  {
    role: 'system',
    content: 'You are ChatGPT 5, a helpful assistant. Keep answers concise unless asked to expand.'
  }
];

function addMessage(role, content) {
  const row = document.createElement('div');
  row.className = 'msg';
  const avatar = document.createElement('div');
  avatar.className = `avatar ${role === 'user' ? 'user' : 'bot'}`;
  avatar.textContent = role === 'user' ? 'U' : 'G';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = content;
  row.appendChild(avatar);
  row.appendChild(bubble);
  chatEl.appendChild(row);
  chatEl.scrollTop = chatEl.scrollHeight;
}

async function sendToServer() {
  const model = modelEl.value;
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, model })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

// Function to show git logs
async function showGitLogs() {
  try {
    const res = await fetch('/api/git-logs?format=git&limit=20');
    if (!res.ok) {
      throw new Error('Failed to fetch git logs');
    }
    const logs = await res.text();
    
    // Create modal to display logs
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h2>Git Logs from Chat</h2>
          <span class="close">&times;</span>
        </div>
        <div class="modal-body">
          <pre class="git-logs">${logs}</pre>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close');
    closeBtn.onclick = () => {
      document.body.removeChild(modal);
    };
    
    modal.onclick = (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    };
  } catch (error) {
    console.error('Error showing git logs:', error);
    alert('Failed to load git logs: ' + error.message);
  }
}

// Function to clear chat logs
async function clearChatLogs() {
  if (!confirm('Are you sure you want to clear all chat logs?')) {
    return;
  }
  
  try {
    const res = await fetch('/api/chat-logs', {
      method: 'DELETE'
    });
    if (!res.ok) {
      throw new Error('Failed to clear chat logs');
    }
    alert('Chat logs cleared successfully');
  } catch (error) {
    console.error('Error clearing chat logs:', error);
    alert('Failed to clear chat logs: ' + error.message);
  }
}

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  inputEl.value = '';

  messages.push({ role: 'user', content: text });
  addMessage('user', text);

  formEl.querySelector('button').disabled = true;
  try {
    const { answer } = await sendToServer();
    messages.push({ role: 'assistant', content: answer });
    addMessage('assistant', answer);
  } catch (err) {
    addMessage('assistant', `Error: ${err.message}`);
  } finally {
    formEl.querySelector('button').disabled = false;
  }
});

// Add event listeners for log buttons when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Add log buttons to the page if they don't exist
  if (!document.getElementById('log-buttons')) {
    const logButtons = document.createElement('div');
    logButtons.id = 'log-buttons';
    logButtons.className = 'log-buttons';
    logButtons.innerHTML = `
      <button onclick="showGitLogs()" class="log-btn">View Git Logs</button>
      <button onclick="clearChatLogs()" class="log-btn clear-btn">Clear Logs</button>
    `;
    document.body.appendChild(logButtons);
  }
});


