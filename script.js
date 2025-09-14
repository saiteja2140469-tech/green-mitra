// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const closeButtons = document.querySelectorAll('.close');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const feedbackForm = document.getElementById('feedbackForm');
const navLinks = document.querySelectorAll('nav a');

// Show Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'flex';
});

// Show Register Modal
registerBtn.addEventListener('click', () => {
    registerModal.style.display = 'flex';
});

// Close Modals
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        loginModal.style.display = 'none';
        registerModal.style.display = 'none';
    });
});

// Switch to Register Modal
switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'none';
    registerModal.style.display = 'flex';
});

// Switch to Login Modal
switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.style.display = 'none';
    loginModal.style.display = 'flex';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (e.target === registerModal) {
        registerModal.style.display = 'none';
    }
});

// Form Submissions
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (email && password) {
        alert('Login successful! Welcome to GreenMitra.');
        loginModal.style.display = 'none';
        
        // Update UI for logged in user
        loginBtn.textContent = 'My Account';
        registerBtn.style.display = 'none';
    } else {
        alert('Please fill in all fields.');
    }
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Simple validation
    if (!fullName || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }
    
    alert('Registration successful! Welcome to GreenMitra.');
    registerModal.style.display = 'none';
    
    // Update UI for logged in user
    loginBtn.textContent = 'My Account';
    registerBtn.style.display = 'none';
});

// Feedback Form Submission
feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    const userRole = document.getElementById('userRole').value;
    const feedbackCategory = document.getElementById('feedbackCategory').value;
    const feedbackText = document.getElementById('feedbackText').value;
    const feedbackRating = document.getElementById('feedbackRating').value;
    
    if (!userName || !userEmail || !feedbackText) {
    alert('Please fill in all required fields.');
    return;
    }
    
    // In a real app, this would be sent to a backend
    // For now, we'll store in local storage
    const feedback = {
        userName,
        userEmail,
        userRole,
        feedbackCategory,
        feedbackText,
        feedbackRating,
        timestamp: new Date().toISOString()
    };
    
    // Get existing feedback or initialize empty array
    const existingFeedback = JSON.parse(localStorage.getItem('wasteFeedback')) || [];
    existingFeedback.push(feedback);
    
    // Save back to local storage
    localStorage.setItem('wasteFeedback', JSON.stringify(existingFeedback));
    
    alert('Thank you for your feedback! Your opinion helps us improve waste management services.');
    feedbackForm.reset();
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        const targetId = link.getAttribute('href');
        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Animation for feature cards
const featureCards = document.querySelectorAll('.feature-card');
        
featureCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
    });
});

// Simple animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-card, .waste-card, .flow-step, .stat-card');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for animation
document.querySelectorAll('.feature-card, .waste-card, .flow-step, .stat-card').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Listen for scroll events
window.addEventListener('scroll', animateOnScroll);
// Trigger once on load
window.addEventListener('load', animateOnScroll);

// Initialize waste composition chart
const initChart = () => {
    const ctx = document.getElementById('wasteChart').getContext('2d');
    const wasteChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Wet Waste', 'Dry Recyclables', 'Hazardous Waste', 'Residual Waste'],
            datasets: [{
                data: [55, 25, 5, 15],
                backgroundColor: [
                    '#03dac6',
                    '#bb86fc',
                    '#cf6679',
                    '#888888'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Typical Urban Waste Composition'
                }
            }
        }
    });
};

// Initialize the chart when the page loads
window.addEventListener('load', initChart);

// Enhanced AI Assistant Functionality
const aiToggle = document.getElementById('aiToggle');
const headerAiBtn = document.getElementById('headerAiBtn');
const aiChatContainer = document.getElementById('aiChatContainer');
const aiClose = document.getElementById('aiClose');
const aiChatMessages = document.getElementById('aiChatMessages');
const aiInput = document.getElementById('aiInput');
const aiSend = document.getElementById('aiSend');
const aiTyping = document.getElementById('aiTyping');
const aiSuggestions = document.getElementById('aiSuggestions');
const aiSearchToggle = document.getElementById('aiSearchToggle');
const aiClearChat = document.getElementById('aiClearChat');
const aiFeedback = document.getElementById('aiFeedback');
const aiStatus = document.querySelector('.ai-status');

// AI State
let aiState = {
    webSearchEnabled: false,
    chatHistory: [],
    context: [],
    userName: null
};

// Toggle AI chat
aiToggle.addEventListener('click', () => {
    aiChatContainer.style.display = 'flex';
    aiInput.focus();
});

headerAiBtn.addEventListener('click', () => {
    aiChatContainer.style.display = 'flex';
    aiInput.focus();
});

// Close AI chat
aiClose.addEventListener('click', () => {
    aiChatContainer.style.display = 'none';
});

// Toggle web search
aiSearchToggle.addEventListener('click', () => {
    aiState.webSearchEnabled = !aiState.webSearchEnabled;
    aiSearchToggle.innerHTML = aiState.webSearchEnabled ? 
        '<i class="fas fa-search"></i> Web Search: ON' : 
        '<i class="fas fa-search"></i> Web Search: OFF';
    
    addMessage(`Web search is now ${aiState.webSearchEnabled ? 'enabled' : 'disabled'}.`, 'ai');
});

// Clear chat
aiClearChat.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the conversation?')) {
        aiChatMessages.innerHTML = '';
        aiState.chatHistory = [];
        aiState.context = [];
        addMessage('Hi there! How can I help you with waste management or educational technology today?', 'ai');
    }
});

// Feedback button
aiFeedback.addEventListener('click', () => {
    addMessage('Thank you for your feedback! Please rate your experience with the AI assistant.', 'ai');
});

// Suggestion clicks
document.querySelectorAll('.ai-suggestion').forEach(suggestion => {
    suggestion.addEventListener('click', () => {
        aiInput.value = suggestion.getAttribute('data-query');
        sendMessage();
    });
});

// Send message function
async function sendMessage() {
    const message = aiInput.value.trim();
    if (message === '') return;
    
    // Add user message to chat
    addMessage(message, 'user');
    aiInput.value = '';
    
    // Show typing indicator
    aiTyping.style.display = 'block';
    aiStatus.style.background = '#ff9800';
    
    try {
        // Process and respond
        const response = await generateAIResponse(message);
        addMessage(response, 'ai');
        
        // Update status
        aiStatus.style.background = '#4caf50';
    } catch (error) {
        addMessage("I'm having trouble connecting right now. Please try again shortly.", 'ai');
        aiStatus.style.background = '#f44336';
    } finally {
        aiTyping.style.display = 'none';
    }
}

// Send message on button click
aiSend.addEventListener('click', sendMessage);

// Send message on Enter key
aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'ai-message');
    
    // Add web search indicator if applicable
    if (sender === 'ai' && text.includes('search') && aiState.webSearchEnabled) {
        text += ' <span class="ai-search-indicator"><i class="fas fa-globe"></i> Web Search</span>';
    }
    
    messageDiv.innerHTML = text;
    
    // Add timestamp
    const timeDiv = document.createElement('div');
    timeDiv.classList.add('message-time');
    timeDiv.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    messageDiv.appendChild(timeDiv);
    
    aiChatMessages.appendChild(messageDiv);
    
    // Add to chat history
    aiState.chatHistory.push({
        sender,
        text,
        time: new Date()
    });
    
    // Keep only last 20 messages in context for API calls
    if (aiState.chatHistory.length > 20) {
        aiState.chatHistory = aiState.chatHistory.slice(-20);
    }
    
    // Update context for more relevant responses
    updateContext(text, sender);
    
    // Scroll to bottom
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

// Update context for more personalized responses
function updateContext(text, sender) {
    if (sender === 'user') {
        // Extract potential name from message
        if (!aiState.userName && (text.includes('name is') || text.includes('I am') || text.includes('I\'m'))) {
            const nameMatch = text.match(/(name is|I am|I'm) ([A-Za-z]+)/);
            if (nameMatch && nameMatch[2]) {
                aiState.userName = nameMatch[2];
                addMessage(`Nice to meet you, ${aiState.userName}! How can I assist you today?`, 'ai');
            }
        }
        
        // Store user interests based on messages
        if (text.includes('compost') || text.includes('recycl') || text.includes('waste')) {
            aiState.context.push('waste_management');
        }
        
        if (text.includes('educat') || text.includes('learn') || text.includes('teach')) {
            aiState.context.push('education');
        }
    }
}

// Enhanced AI Response Generator with Online Search Capability
async function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if we need to perform a web search
    const requiresSearch = aiState.webSearchEnabled && 
        (lowerMessage.includes('latest') || 
         lowerMessage.includes('recent') || 
         lowerMessage.includes('news') || 
         lowerMessage.includes('update') ||
         lowerMessage.includes('current') ||
         lowerMessage.includes('today') ||
         lowerMessage.includes('now') ||
         lowerMessage.includes('202') || // years like 2023, 2024
         lowerMessage.includes('statistics') ||
         lowerMessage.includes('data') ||
         lowerMessage.includes('research'));
    
    if (requiresSearch) {
        try {
            // Simulate web search (in a real implementation, this would call an API)
            const searchResults = await simulateWebSearch(userMessage);
            return `Based on current information: ${searchResults}\n\n*This response includes web search results to provide you with the most current information.*`;
        } catch (error) {
            console.error('Search error:', error);
            return "I encountered an issue while searching for current information. Here's what I know from my knowledge base:\n\n" + 
                   generateKnowledgeResponse(userMessage);
        }
    }
    
    // If no search required, use the knowledge base
    return generateKnowledgeResponse(userMessage);
}

// Simulate web search (in a real implementation, this would use an API)
async function simulateWebSearch(query) {
    // Show searching status
    aiStatus.style.background = '#9c27b0';
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Return simulated search results based on query
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('swachh bharat') || lowerQuery.includes('clean india')) {
        return "The Swachh Bharat Mission (Clean India Mission) is a nationwide campaign launched by the Government of India in 2014 to eliminate open defecation and improve solid waste management. As of 2023, the mission has resulted in the construction of over 100 million toilets and has significantly improved waste management infrastructure across Indian cities.";
    }
    
    if (lowerQuery.includes('statistics') || lowerQuery.includes('data')) {
        return "According to recent reports, India generates approximately 62 million tonnes of municipal solid waste annually. Only about 70% of this waste is collected, and just 30% is treated. The government aims to achieve 100% waste segregation at source by 2025 through various initiatives and public awareness campaigns.";
    }
    
    if (lowerQuery.includes('technology') || lowerQuery.includes('innovation')) {
        return "Recent innovations in waste management include AI-powered sorting systems, smart bins with IoT sensors for fill-level monitoring, advanced composting techniques like aerated static pile composting, and waste-to-energy technologies such as pyrolysis and gasification. Many Indian cities are adopting these technologies to improve efficiency.";
    }
    
    if (lowerQuery.includes('compost') || lowerQuery.includes('recycle')) {
        return "Current trends in composting include community composting initiatives, decentralized composting units in residential areas, and vermicomposting programs. For recycling, extended producer responsibility (EPR) regulations are being enforced, making manufacturers responsible for the end-of-life management of their products.";
    }
    
    // Default response for other queries
    return `I found some current information about "${query}". In recent developments, waste management in India has seen significant improvements with increased public participation, better infrastructure, and innovative technologies being implemented across various cities. The government continues to focus on sustainable waste management practices through policy initiatives and public awareness campaigns.`;
}

// Enhanced knowledge response generator
function generateKnowledgeResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Greetings
    if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('hey')) {
        return `Hello${aiState.userName ? ' ' + aiState.userName : ''}! I'm here to help with waste management and educational technology topics. What would you like to know about today?`;
    }
    
    // Educational Platform Topics
    if (lowerMessage.includes('education') || lowerMessage.includes('learning') || lowerMessage.includes('student') || 
        lowerMessage.includes('teacher') || lowerMessage.includes('classroom') || lowerMessage.includes('rural education')) {
        
        if (lowerMessage.includes('portal') || lowerMessage.includes('platform') || lowerMessage.includes('digital')) {
            return "Our educational platform provides three user logins: student, teacher, and parent. It focuses on improving rural education through technology with features like personalized learning, parental guidance, teacher training modules, and community engagement tools.";
        }
        
        if (lowerMessage.includes('student') || lowerMessage.includes('learn')) {
            return "The student portal provides access to tailored educational content, interactive lessons, and problem-solving sections. It enhances learning in low-resource environments and includes performance tracking with AI-driven personalized learning paths.";
        }
        
        if (lowerMessage.includes('teacher') || lowerMessage.includes('trainer')) {
            return "The teacher portal offers professional development resources, AI-based attendance systems, enhancement tools, and the ability to track student progress. It also provides handouts and community discussion forums for collaboration.";
        }
        
        if (lowerMessage.includes('parent')) {
            return "The parent portal connects parents with their children via a unique code, providing guidance on home education and allowing them to view student performance. It also includes community sections for parental support.";
        }
        
        if (lowerMessage.includes('monitoring') || lowerMessage.includes('sentinelskills') || lowerMessage.includes('classroom monitor')) {
            return "SentineSkills is our AI-powered classroom monitoring system that analyzes classroom dynamics in real-time. It tracks student engagement, evaluates trainer effectiveness, monitors infrastructure readiness, and provides real-time alerts to administrators for critical issues.";
        }
        
        return "Our educational initiatives focus on improving learning outcomes through technology. We offer platforms for students, teachers, and parents with features like personalized learning paths, performance analytics, and AI-driven classroom monitoring. What specific aspect are you interested in?";
    }
    
    // Technical Topics
    if (lowerMessage.includes('technical') || lowerMessage.includes('technology') || lowerMessage.includes('framework') || 
        lowerMessage.includes('tensorflow') || lowerMessage.includes('aws') || lowerMessage.includes('ai') || 
        lowerMessage.includes('database') || lowerMessage.includes('python') || lowerMessage.includes('docker')) {
        
        if (lowerMessage.includes('framework') || lowerMessage.includes('technology stack')) {
            return "Our technical stack includes TensorFlow for AI models, AWS for cloud infrastructure, Flask/Django for web frameworks, Docker for containerization, and PostgreSQL/MySQL for databases. We also use React for frontend development and Python/JavaScript for programming.";
        }
        
        if (lowerMessage.includes('ai') || lowerMessage.includes('tensorflow') || lowerMessage.includes('machine learning')) {
            return "We utilize AI and machine learning for various purposes including classroom monitoring, personalized learning paths, and performance analytics. Our AI systems use TensorFlow, computer vision for classroom dynamics analysis, and natural language processing for educational content.";
        }
        
        if (lowerMessage.includes('cloud') || lowerMessage.includes('aws') || lowerMessage.includes('infrastructure')) {
            return "Our cloud infrastructure is built on AWS and Google Cloud, providing flexibility, scalability, and ease of deployment. This allows us to support multiple institutions and expand across geographies without significant hardware investments.";
        }
        
        return "Our technical approach leverages modern technologies including AI frameworks like TensorFlow, cloud infrastructure on AWS, web frameworks like Flask and Django, and containerization with Docker. We focus on scalable, secure solutions for educational challenges.";
    }
    
    // Data Analytics
    if (lowerMessage.includes('data') || lowerMessage.includes('analytics') || lowerMessage.includes('tracking') || 
        lowerMessage.includes('performance') || lowerMessage.includes('resource management')) {
        
        return "Our data analytics capabilities include performance tracking that links past academic records with current performance to identify trends and customize learning strategies. We also offer infrastructure optimization through digital inventory management to minimize wastage and promote resource sharing across schools.";
    }
    
    // Feasibility and Challenges
    if (lowerMessage.includes('feasibility') || lowerMessage.includes('challenge') || lowerMessage.includes('risk') || 
        lowerMessage.includes('privacy') || lowerMessage.includes('security')) {
        
        if (lowerMessage.includes('privacy') || lowerMessage.includes('security') || lowerMessage.includes('data protection')) {
            return "We address data privacy and security through strong encryption, regular audits, GDPR compliance, and anonymization techniques. All sensitive student and teacher data is handled with the utmost care and protection.";
        }
        
        if (lowerMessage.includes('challenge') || lowerMessage.includes('risk')) {
            return "Potential challenges include data privacy concerns, resistance to technology adoption, technical failures, and AI bias. We address these through comprehensive training, reinforced infrastructure, backup systems, and continuous AI auditing for biases.";
        }
        
        return "Our solutions are technologically feasible using proven AI frameworks and cloud infrastructure. They're operationally feasible with easy integration into existing classroom setups, scalable across multiple institutions, and cost-efficient through cloud computing that minimizes upfront hardware investments.";
    }
    
    // Waste segregation
    if (lowerMessage.includes('segregat') || lowerMessage.includes('separat') || lowerMessage.includes('sort')) {
        return "Waste segregation means separating waste into different categories like wet, dry, and hazardous. This helps in proper recycling and disposal. Wet waste includes food scraps, dry waste includes recyclables like paper and plastic, and hazardous waste includes batteries and chemicals.";
    }
    
    // Wet waste
    if (lowerMessage.includes('wet') || lowerMessage.includes('organic') || lowerMessage.includes('food')) {
        return "Wet waste is biodegradable organic waste, mostly generated in kitchens. It includes fruit and vegetable peels, cooked food, tea leaves, eggshells, and garden waste. This can be composted to create nutrient-rich soil!";
    }
    
    // Dry waste
    if (lowerMessage.includes('dry') || lowerMessage.includes('recycl') || lowerMessage.includes('plastic') || lowerMessage.includes('paper')) {
        return "Dry waste includes recyclable materials like paper, cardboard, plastic containers, glass bottles, and metal cans. These should be kept clean and dry before recycling. Did you know recycling one aluminum can saves enough energy to run a TV for 3 hours?";
    }
    
    // Hazardous waste
    if (lowerMessage.includes('hazard') || lowerMessage.includes('batter') || lowerMessage.includes('chemical') || lowerMessage.includes('e-waste')) {
        return "Hazardous waste includes items that can be dangerous to health or environment, like batteries, medicines, electronic waste, chemicals, and fluorescent bulbs. These should never be mixed with regular waste and need special handling at designated collection points.";
    }
    
    // Composting
    if (lowerMessage.includes('compost') || lowerMessage.includes('fertiliz')) {
        return "Composting is a natural process that turns wet waste into nutrient-rich soil. You can compost at home using a compost bin or pit. Just add your food scraps, yard waste, and turn it occasionally. In 2-3 months, you'll have great compost for your plants!";
    }
    
    // Recycling process
    if (lowerMessage.includes('recycl') || lowerMessage.includes('process') || lowerMessage.includes('how')) {
        return "The recycling process involves: 1) Collection of materials, 2) Sorting by type, 3) Cleaning to remove contaminants, 4) Processing into raw materials, 5) Manufacturing new products. This saves resources and reduces landfill waste!";
    }
    
    // Benefits
    if (lowerMessage.includes('benefit') || lowerMessage.includes('why') || lowerMessage.includes('important')) {
        return "Proper waste management reduces pollution, conserves resources, saves energy, creates jobs, and protects our environment. It also reduces greenhouse gas emissions that contribute to climate change. Every small effort counts!";
    }
    
    // Locations
    if (lowerMessage.includes('where') || lowerMessage.includes('location') || lowerMessage.includes('center') || lowerMessage.includes('facility')) {
        return "You can find nearby waste management facilities using our app's locator feature. It shows recycling centers, compost plants, and hazardous waste collection points in your area. Would you like me to help you download the app?";
    }
    
    // Training
    if (lowerMessage.includes('train') || lowerMessage.includes('learn') || lowerMessage.includes('educat')) {
        return "Our app offers interactive training modules on waste segregation, composting, and recycling. You can take quizzes and earn certifications too! Learning proper waste management is easy and rewarding with GreenMitra.";
    }
    
    // Default response for unrelated questions
    if (lowerMessage.includes('how are you')) {
        return "I'm doing great! Ready to help you with waste management and educational technology topics. What can I assist you with today?";
    }
    
    // For questions not related to our topics
    if (!lowerMessage.includes('waste') && !lowerMessage.includes('trash') && !lowerMessage.includes('garbage') && 
        !lowerMessage.includes('recycl') && !lowerMessage.includes('compost') && !lowerMessage.includes('environment') &&
        !lowerMessage.includes('education') && !lowerMessage.includes('learning') && !lowerMessage.includes('student') &&
        !lowerMessage.includes('teacher') && !lowerMessage.includes('classroom')) {
        return "I'm specialized in waste management and educational technology topics. Could you ask me something about these areas? I'd be happy to help with that!";
    }
    
    // General fallback response
    return "That's an interesting question! I can help you with waste management topics like segregation, recycling, and composting, as well as educational technology solutions including digital learning platforms and classroom monitoring systems. What would you like to know more about?";
}