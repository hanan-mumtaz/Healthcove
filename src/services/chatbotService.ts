// Chatbot Service for Gemini AI Integration
import API from './api';

interface GeminiMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export const sendMessageToChatbot = async (userMessage: string, conversationHistory: GeminiMessage[] = []): Promise<string> => {
  try {
    const response = await API.post('/chat', { message: userMessage, history: conversationHistory });
    return response.data.reply || 'I could not generate a response. Please try again.';
  } catch {
    return 'The nutrition assistant is temporarily unavailable. Please try again shortly.';
  }
};

// Pre-defined FAQ responses for quick replies (fallback)
export const faqResponses: Record<string, string> = {
  'hello': 'Hello! 👋 I\'m HealthCove\'s nutrition assistant. How can I help you with your nutrition journey today?',
  'hi': 'Hi there! Welcome to HealthCove. What would you like to know about nutrition or our services?',
  'help': 'I can help you with: nutrition guidance, diet plans, health concerns (PCOS, pregnancy, weight loss), recipe ideas, and booking consultations. What interests you?',
  'pcos': 'PCOS is manageable with proper nutrition! Areej creates science-backed plans specifically tailored for hormonal balance and the Pakistani lifestyle. Would you like her WhatsApp number to book a session?',
  'pregnancy': 'Pregnancy nutrition is crucial! Areej offers specialized Pregnancy & Maternal Nutrition plans. Would you like to learn more?',
  'book': 'Great! You can book a virtual consultation with Areej via Zoom or Google Meet. Please message her on WhatsApp at +92 349 1526911 to check availability!',
  'consultation': 'Consultations are fully virtual and usually available within 3-5 business days. Interested in booking?',
  'thank': 'You\'re welcome! Is there anything else I can help you with?',
  'bye': 'Goodbye! Feel free to reach out anytime you need nutrition advice. Take care! 💚',
};
