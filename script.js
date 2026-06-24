 import Chatbot from "https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js"
    Chatbot.init({
        chatflowid: "44b11b6f-bc9d-4b6c-80a7-cf73718ef68e",
        apiHost: "https://cloud.flowiseai.com",
 
    chatflowConfig: {},
 
    theme: {
        button: {
            backgroundColor: "#1976d2",
            right: 20,
            bottom: 20,
            size: 50
        },
 
        chatWindow: {
            welcomeMessage:
                "Hello 👋 I am your Research Assistant. How can I help you today?",
 
            backgroundColor: "#ffffff",
 
            botMessage: {
                backgroundColor: "#f7f8ff"
            },
 
            userMessage: {
                backgroundColor: "#1976d2"
            }
        }
    }
});