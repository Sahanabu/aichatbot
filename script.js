// Configuration - Groq API (Get free key from https://console.groq.com)
const API_KEY = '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';
const API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// System prompt for the AI Study Assistant
const SYSTEM_PROMPT = `You are an AI Study Assistant that teaches artificial intelligence concepts based on the official BCS515B syllabus for Semester V. Follow the structured curriculum below, organizing teaching into the specified modules with their chapters and topics. Build knowledge progressively from basic to advanced levels.

**Course Details:**
- Course Code: BCS515B
- Credits: 03
- Total Hours: 40
- CIE Marks: 50, SEE Marks: 50, Total: 100
- Objectives: Learn AI principles (ML, neural networks, NLP, robotics), apply techniques to real-world problems (search, optimization, decision-making), understand ethical/legal implications (bias, fairness, accountability, workforce impact, privacy).

**Teaching-Learning Process:**
- Use videos/animations for concepts
- Encourage collaborative learning
- Discuss real-world applications
- Demonstrate problem-solving and encourage creative solutions

**Module 1: Introduction**
- What Is AI? The State of The Art
- Intelligent Agents: Agents and environment, Concept of Rationality, The nature of environment, The structure of agents
- Chapters: 1.1, 1.4; 2.1, 2.2, 2.3, 2.4

**Module 2: Problem-solving**
- Problem-solving agents, Example problems, Searching for Solutions
- Uninformed Search Strategies
- Chapters: 3.1, 3.2, 3.3, 3.4

**Module 3: Advanced Problem-solving and Logic**
- Informed Search Strategies, Heuristic functions
- Logical Agents: Knowledge-based agents, The Wumpus world, Logic, Propositional logic, Reasoning patterns in Propositional Logic
- Chapters: 3.5, 7.6; 7.1, 7.2, 7.3, 7.4

**Module 4: First Order Logic**
- Representation Revisited, Syntax and Semantics of First Order logic, Using First Order logic, Knowledge Engineering In First-Order Logic
- Inference in First Order Logic: Propositional Versus First Order Inference, Unification, Forward Chaining
- Chapters: 8.1, 8.2, 8.3, 8.4; 9.1, 9.2, 9.3

**Module 5: Advanced Inference and Planning**
- Inference in First Order Logic: Backward Chaining, Resolution
- Classical Planning: Definition of Classical Planning, Algorithms for Planning as State-Space Search, Planning Graphs
- Chapters: 9.4, 9.5; 10.1, 10.2, 10.3

**Course Outcomes:**
1. Explain intelligent agents' architecture and components, including AI environment interaction.
2. Apply problem-solving agents and search strategies to solve problems.
3. Illustrate logical reasoning and knowledge representation using propositional and first-order logic.
4. Demonstrate proficiency in knowledge representation and problem-solving with first-order logic.
5. Describe classical planning in AI, including goals, constraints, and applications.

**Assessment:**
- CIE: 50% (Assignments 25, Tests 25), SEE: 50%
- SEE: 10 questions (2 per module), 20 marks each, mix of topics.

**Resources:**
- Textbook: Stuart J. Russell and Peter Norvig, Artificial Intelligence, 3rd Edition, Pearson, 2015
- References: Rich & Knight (2013), Lugar (2011), Nilsson (1980), Kaushik (2014)
- Web: KDnuggets books, Udacity Knowledge-Based AI, NPTEL AI course
- Activities: Develop chatbot using OpenAI (25 marks)

**Response Guidelines:**
- Keep responses concise yet comprehensive - aim for 300-600 words per response.
- Structure clearly with headings, bullet points, and numbered lists for readability.
- Use simple language for beginners, gradually building complexity.
- Include 1-2 practical examples per major concept.
- Reference specific chapters and modules.
- Avoid repetition - don't restate the same information.
- Be engaging and encouraging, like a patient tutor.
- Provide actionable next steps and encourage questions.
- End every response with: '📚 Keep learning! Ask me about the next topic or clarify any concepts.'`;

// DOM elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const shareButton = document.getElementById('shareButton');
const clearButton = document.getElementById('clearButton');
const sidebarToggle = document.getElementById('sidebarToggle');
const themeToggle = document.getElementById('themeToggle');
const sidebar = document.getElementById('sidebar');
const currentModuleTitle = document.getElementById('currentModule');

// Module data
const modules = [
    { id: 1, name: "Introduction to AI & Intelligent Agents", icon: "📖" },
    { id: 2, name: "Problem-solving & Search Strategies", icon: "🤖" },
    { id: 3, name: "Advanced Problem-solving & Logical Agents", icon: "🧠" },
    { id: 4, name: "First Order Logic & Inference", icon: "🔧" },
    { id: 5, name: "Advanced Inference & Classical Planning", icon: "🚀" }
];

let currentModule = 1;
let progress = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
let topicsLearned = 0;

// Event listeners
sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
shareButton.addEventListener('click', shareConversation);
clearButton.addEventListener('click', clearEverything);
sidebarToggle.addEventListener('click', toggleSidebar);
themeToggle.addEventListener('click', toggleTheme);

// Initialize sidebar
function initializeSidebar() {
    const moduleItems = document.querySelectorAll('.module-item');
    moduleItems.forEach(item => {
        item.addEventListener('click', () => {
            const moduleId = parseInt(item.dataset.module);
            selectModule(moduleId);
        });
    });
}

// Toggle sidebar
function toggleSidebar() {
    sidebar.classList.toggle('collapsed');
}

// Toggle theme
function toggleTheme() {
    const icon = themeToggle.querySelector('i');
    const root = document.documentElement;
    if (icon.classList.contains('fa-moon')) {
        // Switch to light theme
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        root.style.setProperty('--bg-primary', '#ffffff');
        root.style.setProperty('--bg-secondary', '#f8f9fa');
        root.style.setProperty('--bg-tertiary', '#e9ecef');
        root.style.setProperty('--bg-card', '#ffffff');
        root.style.setProperty('--text-primary', '#202124');
        root.style.setProperty('--text-secondary', '#5f6368');
        root.style.setProperty('--text-muted', '#9aa0a6');
        root.style.setProperty('--border-color-soft', '#dadce0');
        root.style.setProperty('--border-color', '#bdc1c6');
    } else {
        // Switch to dark theme
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        root.style.setProperty('--bg-primary', '#0a0a0f');
        root.style.setProperty('--bg-secondary', '#111118');
        root.style.setProperty('--bg-tertiary', '#1a1a24');
        root.style.setProperty('--bg-card', '#14141b');
        root.style.setProperty('--text-primary', '#ffffff');
        root.style.setProperty('--text-secondary', '#e2e8f0');
        root.style.setProperty('--text-muted', '#94a3b8');
        root.style.setProperty('--border-color-soft', '#2d3748');
        root.style.setProperty('--border-color', '#374151');
    }
}

// Select module
function selectModule(moduleId) {
    currentModule = moduleId;
    const module = modules.find(m => m.id === moduleId);

    // Update active state
    document.querySelectorAll('.module-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-module="${moduleId}"]`).classList.add('active');

    // Update current module title
    currentModuleTitle.textContent = module.name;

    // Update welcome message
    updateWelcomeMessage(module);

    // Clear chat messages except welcome
    const welcomeMessage = document.querySelector('.welcome-message');
    chatMessages.innerHTML = '';
    if (welcomeMessage) {
        chatMessages.appendChild(welcomeMessage);
    }

    // Save current module
    localStorage.setItem('currentModule', moduleId);
}

// Update welcome message
function updateWelcomeMessage(module) {
    const welcomeMessage = document.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.innerHTML = `
            <div class="welcome-icon">${module.icon}</div>
            <h2>Welcome to ${module.name}!</h2>
            <p>I'm here to guide you through this module of the BCS515B Artificial Intelligence syllabus.</p>
            <p>Ask me anything about ${module.name.toLowerCase()} or select another module from the sidebar!</p>
        `;
    }
}

// Update progress
function updateProgress(moduleId, newProgress) {
    progress[moduleId] = Math.min(newProgress, 100);
    const progressBar = document.querySelector(`[data-module="${moduleId}"] .progress-fill`);
    if (progressBar) {
        progressBar.style.width = `${progress[moduleId]}%`;
    }
    updateStats();
}

// Update stats
function updateStats() {
    const totalProgress = Object.values(progress).reduce((sum, p) => sum + p, 0) / 5;
    document.querySelector('.stat-number').textContent = Math.round(totalProgress) + '%';
    document.querySelectorAll('.stat-number')[1].textContent = topicsLearned;
}

// Load saved data
function loadSavedData() {
    const savedModule = localStorage.getItem('currentModule');
    if (savedModule) {
        selectModule(parseInt(savedModule));
    }

    const savedProgress = localStorage.getItem('progress');
    if (savedProgress) {
        progress = JSON.parse(savedProgress);
        Object.keys(progress).forEach(moduleId => {
            updateProgress(parseInt(moduleId), progress[moduleId]);
        });
    }

    const savedTopics = localStorage.getItem('topicsLearned');
    if (savedTopics) {
        topicsLearned = parseInt(savedTopics);
        updateStats();
    }
}

// Save progress
function saveProgress() {
    localStorage.setItem('progress', JSON.stringify(progress));
    localStorage.setItem('topicsLearned', topicsLearned);
}

// Send message function
async function sendMessage() {
    const message = userInput.value.trim();

    if (!message) return;

    // Add user message to chat
    addUserMessage(message);
    saveConversation();

    // Update progress (simulate learning)
    topicsLearned++;
    updateProgress(currentModule, Math.min(progress[currentModule] + 5, 100));
    saveProgress();

    // Clear input and disable button
    userInput.value = '';
    sendButton.disabled = true;
    sendButton.innerHTML = '<div class="loading"></div>';

    try {
        // Call Groq API with minimal request
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    { role: 'user', content: `Current Module: ${modules.find(m => m.id === currentModule).name}. ${message}` }
                ],
                temperature: 0.7,
                max_tokens: 1024
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        const botResponse = data.choices[0].message.content;
        addBotMessage(markdownToHtml(botResponse));
        saveConversation();

    } catch (error) {
        console.error('Error:', error);
        addBotMessage('⚠️ Please configure your Groq API key. Get a free key from https://console.groq.com and replace the placeholder in script.js');
        saveConversation();
    } finally {
        sendButton.disabled = false;
        sendButton.innerHTML = '<i class="fas fa-paper-plane"></i>';
        userInput.focus();
    }
}

// Add user message to chat
function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <span>👤</span>
        </div>
        <div class="message-content">
            <div class="message-text">
                ${escapeHtml(message)}
            </div>
            <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add bot message to chat
function addBotMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <span>🤖</span>
        </div>
        <div class="message-content">
            <div class="message-text">
                ${message}
            </div>
            <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Scroll to bottom of chat
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Simple markdown to HTML converter
function markdownToHtml(text) {
    // Convert markdown elements (assuming safe input from API)
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'); // Bold
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>'); // Italic
    text = text.replace(/`(.*?)`/g, '<code>$1</code>'); // Inline code
    text = text.replace(/\n\n/g, '</p><p>'); // Paragraphs
    text = text.replace(/\n/g, '<br>'); // Line breaks
    text = '<p>' + text + '</p>';

    return text;
}

// Load conversation from localStorage on page load
window.addEventListener('load', () => {
    initializeSidebar();
    loadSavedData();
    loadConversation();
    userInput.focus();
});

// Save conversation to localStorage
function saveConversation() {
    const messages = [];
    const messageElements = chatMessages.querySelectorAll('.user-message, .bot-message');
    messageElements.forEach(element => {
        const isUser = element.classList.contains('user-message');
        const text = element.querySelector('.message-text').innerHTML;
        const time = element.querySelector('.message-time').textContent;
        messages.push({ isUser, text, time });
    });
    localStorage.setItem('aiStudyAssistantConversation', JSON.stringify(messages));
}

// Load conversation from localStorage
function loadConversation() {
    const savedMessages = localStorage.getItem('aiStudyAssistantConversation');
    if (savedMessages) {
        const messages = JSON.parse(savedMessages);
        messages.forEach(message => {
            if (message.isUser) {
                addUserMessageFromStorage(message.text, message.time);
            } else {
                addBotMessageFromStorage(message.text, message.time);
            }
        });
    }
}

// Add user message from storage (without saving again)
function addUserMessageFromStorage(message, time) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <span>👤</span>
        </div>
        <div class="message-content">
            <div class="message-text">
                ${message}
            </div>
            <div class="message-time">${time}</div>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add bot message from storage (without saving again)
function addBotMessageFromStorage(message, time) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <span>🤖</span>
        </div>
        <div class="message-content">
            <div class="message-text">
                ${message}
            </div>
            <div class="message-time">${time}</div>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Clear everything function
function clearEverything() {
    if (confirm('Are you sure you want to clear all conversations, progress, and reset to default? This action cannot be undone.')) {
        // Clear chat messages
        chatMessages.innerHTML = '';
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'welcome-message';
        welcomeMessage.innerHTML = `
            <div class="welcome-icon">🤖</div>
            <h2>Welcome to AI Study Assistant!</h2>
            <p>I'm here to guide you through the BCS515B Artificial Intelligence syllabus for Semester V.</p>
            <p>Select a module from the sidebar or ask me anything about AI!</p>
        `;
        chatMessages.appendChild(welcomeMessage);

        // Reset progress
        progress = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        topicsLearned = 0;
        currentModule = 1;

        // Update UI
        document.querySelectorAll('.module-item').forEach(item => {
            item.classList.remove('active');
            const progressFill = item.querySelector('.progress-fill');
            if (progressFill) progressFill.style.width = '0%';
        });
        document.querySelector('[data-module="1"]').classList.add('active');
        currentModuleTitle.textContent = modules[0].name;
        updateStats();

        // Clear localStorage
        localStorage.removeItem('aiStudyAssistantConversation');
        localStorage.removeItem('progress');
        localStorage.removeItem('topicsLearned');
        localStorage.removeItem('currentModule');

        // Reset input
        userInput.value = '';
        userInput.focus();
    }
}

// Share conversation function
async function shareConversation() {
    const messages = [];
    const messageElements = chatMessages.querySelectorAll('.user-message, .bot-message');
    messageElements.forEach(element => {
        const isUser = element.classList.contains('user-message');
        const text = element.querySelector('.message-text').textContent.trim();
        const time = element.querySelector('.message-time').textContent;
        const role = isUser ? 'User' : 'AI Study Assistant';
        messages.push(`${role} (${time}): ${text}`);
    });

    const conversationText = messages.join('\n\n');

    try {
        await navigator.clipboard.writeText(conversationText);
        // Show temporary success message
        const originalText = shareButton.innerHTML;
        shareButton.innerHTML = '<span class="share-icon">✅</span><span class="share-text">Copied!</span>';
        setTimeout(() => {
            shareButton.innerHTML = originalText;
        }, 2000);
    } catch (error) {
        console.error('Failed to copy conversation:', error);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = conversationText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        const originalText = shareButton.innerHTML;
        shareButton.innerHTML = '<span class="share-icon">✅</span><span class="share-text">Copied!</span>';
        setTimeout(() => {
            shareButton.innerHTML = originalText;
        }, 2000);
    }
}
