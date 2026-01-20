// Select elements
const form = document.querySelector('form');
const inputField = document.querySelector('input');
const chatHistory = document.querySelector('.chat-history');

// Listen for form submission
form.addEventListener('submit', (e) => {
  // Prevent page reload
  e.preventDefault();

  // Get and trim user input
  const userInput = inputField.value.trim();

  // Validate input
  if (userInput === '') {
    return;
  }

  // Create message bubble
  const messageBubble = document.createElement('div');
  messageBubble.classList.add('message', 'user-message');
  messageBubble.textContent = userInput;

  // Append message to chat history
  chatHistory.appendChild(messageBubble);

  // Auto-scroll to bottom
  chatHistory.scrollTop = chatHistory.scrollHeight;

  // Reset input field
  inputField.value = '';
});