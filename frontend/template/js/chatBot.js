export function initChat(carsData) {
    try {
        const chatToggle = document.getElementById('chatToggle');
        const chatContainer = document.getElementById('chatContainer');
        const closeChat = document.getElementById('closeChat');
        const chatInput = document.getElementById('chatInput');
        const sendButton = document.getElementById('sendButton');
        const chatMessages = document.getElementById('chatMessages');
        const clearChat = document.getElementById('clearChat');
        const chatStatus = document.getElementById('chatStatus');

        if (!chatToggle || !chatContainer || !closeChat || !chatInput || !sendButton || !chatMessages || !clearChat) {
            throw new Error('Не все необходимые элементы чата найдены на странице');
        }

        // Открытие чата
        chatToggle.addEventListener('click', () => {
            chatContainer.classList.add('show');
            chatToggle.style.display = 'none';
            chatInput.focus();
        });

        // Закрытие чата
        closeChat.addEventListener('click', () => {
            chatContainer.classList.remove('show');
            chatToggle.style.display = 'flex';
        });

        // Очистка истории чата
        clearChat.addEventListener('click', () => {
            clearChatHistory(chatMessages);
        });

        // Обработка отправки сообщения
        sendButton.addEventListener('click', () => handleSendMessage(chatInput, chatMessages, chatStatus, carsData));
        
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSendMessage(chatInput, chatMessages, chatStatus, carsData);
            }
        });

        // Инициализация обработчиков кнопок консультации
        setTimeout(() => initConsultationButtons(carsData), 100);

    } catch (error) {
        console.error('Ошибка при инициализации чата:', error);
        throw error;
    }
}

function handleSendMessage(chatInput, chatMessages, chatStatus, carsData) {
    const message = chatInput.value.trim();
    
    if (!validateMessage(message)) {
        showStatus(chatStatus, 'Сообщение не может быть пустым', 'error');
        return;
    }
    
    addUserMessage(chatMessages, message);
    chatInput.value = '';
    
    // Блокируем ввод на время обработки
    disableChatInput(true, chatInput, document.getElementById('sendButton'));
    
    // Показываем индикатор "бот печатает"
    showTypingIndicator(chatStatus);
    
    // Имитируем задержку ответа
    setTimeout(() => {
        const botResponse = generateBotResponse(message, carsData);
        addBotMessage(chatMessages, botResponse);
        removeTypingIndicator(chatStatus);
        disableChatInput(false, chatInput, document.getElementById('sendButton'));
        scrollToBottom(chatMessages);
    }, getRandomDelay(1000, 2500));
}

function validateMessage(message) {
    if (!message || message.trim().length === 0) {
        return false;
    }
    
    if (message.length > 500) {
        return false;
    }
    
    return true;
}

function addUserMessage(chatMessages, message) {
    const userMessage = document.createElement('div');
    userMessage.className = 'user-message';
    userMessage.textContent = message;
    chatMessages.appendChild(userMessage);
    scrollToBottom(chatMessages);
}

function addBotMessage(chatMessages, message) {
    const botMessage = document.createElement('div');
    botMessage.className = 'bot-message';
    botMessage.textContent = message;
    chatMessages.appendChild(botMessage);
}

function showTypingIndicator(chatStatus) {
    chatStatus.textContent = 'Бот печатает...';
    chatStatus.className = 'chat-status typing';
}

function removeTypingIndicator(chatStatus) {
    chatStatus.className = 'chat-status';
    setTimeout(() => {
        chatStatus.textContent = '';
    }, 300);
}

function showStatus(chatStatus, message, type = 'info') {
    chatStatus.textContent = message;
    chatStatus.className = `chat-status ${type}`;
    setTimeout(() => {
        chatStatus.className = 'chat-status';
        chatStatus.textContent = '';
    }, 3000);
}

function disableChatInput(disabled, chatInput, sendButton) {
    const inputContainer = chatInput.parentElement;
    if (disabled) {
        inputContainer.classList.add('disabled');
        chatInput.disabled = true;
        sendButton.disabled = true;
    } else {
        inputContainer.classList.remove('disabled');
        chatInput.disabled = false;
        sendButton.disabled = false;
        chatInput.focus();
    }
}

function extractInventoryId(message) {
    // Извлекаем inventoryId из сообщения
    const match = message.match(/[A-Z0-9]{3,}-[A-Z0-9]{3,}/);
    return match ? match[0] : null;
}

function clearChatHistory(chatMessages) {
    try {
        const initialMessage = chatMessages.querySelector('.bot-message');
        const allMessages = chatMessages.querySelectorAll('.user-message, .bot-message:not(:first-child)');
        
        allMessages.forEach(message => message.remove());
        
        // Восстанавливаем приветственное сообщение, если оно было удалено
        if (!initialMessage || !chatMessages.contains(initialMessage)) {
            const welcomeMessage = document.createElement('div');
            welcomeMessage.className = 'bot-message';
            welcomeMessage.textContent = 'Привет! Я JAGIK - ваш консультант по японским автомобилям. Задайте мне вопросы о моделях, цене или наличии!';
            chatMessages.appendChild(welcomeMessage);
        }
        
        scrollToBottom(chatMessages);
    } catch (error) {
        console.error('Ошибка при очистке истории чата:', error);
    }
}

function scrollToBottom(element) {
    element.scrollTop = element.scrollHeight;
}

function getRandomDelay(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function initConsultationButtons(carsData) {
    const consultButtons = document.querySelectorAll('.car-consult-button');
    
    consultButtons.forEach(button => {
        button.addEventListener('click', function() {
            const carItem = this.closest('.car-item');
            const inventoryId = carItem?.dataset.inventoryId;
            
            if (!inventoryId) {
                console.error('Не найден inventoryId автомобиля');
                return;
            }
            
            // Находим название автомобиля
            const car = carsData.find(c => c.inventoryId === inventoryId);
            const carName = car ? car.modelName : 'автомобиле';
            
            // Открываем чат
            const chatContainer = document.getElementById('chatContainer');
            const chatToggle = document.getElementById('chatToggle');
            const chatMessages = document.getElementById('chatMessages');
            const chatInput = document.getElementById('chatInput');
            
            chatContainer.classList.add('show');
            chatToggle.style.display = 'none';
            
            // Создаем и отправляем сообщение
            const message = `привет, бот, хочу получить подробности об автомобиле ${inventoryId} (${carName})`;
            
            // Добавляем сообщение пользователя
            addUserMessage(chatMessages, message);
            
            // Блокируем ввод и показываем индикатор
            disableChatInput(true, chatInput, document.getElementById('sendButton'));
            const chatStatus = document.getElementById('chatStatus');
            showTypingIndicator(chatStatus);
            
            // Генерируем ответ
            setTimeout(() => {
                const botResponse = generateBotResponse(message, carsData);
                addBotMessage(chatMessages, botResponse);
                removeTypingIndicator(chatStatus);
                disableChatInput(false, chatInput, document.getElementById('sendButton'));
                scrollToBottom(chatMessages);
            }, getRandomDelay(1500, 2000));
        });
    });
}

function generateBotResponse(userMessage, carsData) {
    return "Спасибо за ваш вопрос! Я могу предоставить информацию о характеристиках, цене и наличии интересующего вас автомобиля";
}