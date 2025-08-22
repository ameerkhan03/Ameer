document.addEventListener('DOMContentLoaded', () => {
    const processBtn = document.getElementById('process-transcripts-btn');
    const statusMessage = document.getElementById('status-message');
    const chatForm = document.getElementById('chat-form');
    const messageInput = document.getElementById('message-input');
    const chatMessages = document.getElementById('chat-messages');
    const chatWindow = document.getElementById('chat-window');

    // Backend API is running on port 5001 as configured in app.py
    const API_URL = 'http://127.0.0.1:5001';

    /**
     * Handles the click event for the "Process Transcripts" button.
     * Sends a request to the backend to start the indexing process.
     */
    processBtn.addEventListener('click', async () => {
        processBtn.disabled = true;
        statusMessage.textContent = 'Processing... This may take a moment.';

        try {
            const response = await fetch(`${API_URL}/process-transcripts`, {
                method: 'POST',
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to process transcripts.');
            }

            statusMessage.textContent = result.message;
        } catch (error) {
            statusMessage.textContent = `Error: ${error.message}`;
        } finally {
            processBtn.disabled = false;
        }
    });

    /**
     * Handles the submission of the chat form.
     * Sends the user's query to the backend and displays the response.
     */
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = messageInput.value.trim();

        if (!message) return;

        appendMessage(message, 'user');
        messageInput.value = '';

        showTypingIndicator();

        try {
            const response = await fetch(`${API_URL}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query: message }),
            });

            removeTypingIndicator();
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to get a response.');
            }

            appendMessage(result.answer, 'bot', result.context);

        } catch (error) {
            removeTypingIndicator();
            appendMessage(`An error occurred: ${error.message}`, 'bot');
        }
    });

    /**
     * Appends a message to the chat window.
     * @param {string} text - The message text to display.
     * @param {string} type - The message type ('user' or 'bot').
     * @param {Array} context - An array of source documents for bot messages.
     */
    function appendMessage(text, type, context = []) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${type}-message`);

        const textNode = document.createElement('p');
        textNode.textContent = text;
        messageDiv.appendChild(textNode);

        if (context && context.length > 0) {
            const sourceContainer = document.createElement('div');
            sourceContainer.classList.add('source-container');

            context.forEach(src => {
                const sourceDiv = document.createElement('div');
                sourceDiv.classList.add('source');
                // Use innerHTML to allow for line breaks and bolding
                sourceDiv.innerHTML = `<strong>Source: ${src.source}</strong><br>${src.text}`;
                sourceContainer.appendChild(sourceDiv);
            });
            messageDiv.appendChild(sourceContainer);
        }

        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }

    /**
     * Shows a "Thinking..." message in the chat.
     */
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.classList.add('message', 'bot-message');
        typingDiv.textContent = 'Thinking...';
        chatMessages.appendChild(typingDiv);
        scrollToBottom();
    }

    /**
     * Removes the "Thinking..." message.
     */
    function removeTypingIndicator() {
        const typingDiv = document.getElementById('typing-indicator');
        if (typingDiv) {
            typingDiv.remove();
        }
    }

    /**
     * Scrolls the chat window to the bottom.
     */
    function scrollToBottom() {
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }
});
