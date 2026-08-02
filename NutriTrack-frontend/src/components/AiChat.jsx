import { useEffect, useRef, useState } from "react";
import { chatWithAI } from "../services/api";
import "../styles/aichat.css";

function AiChat() {

    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "Hi 👋 I'm Nutri AI.\nAsk me anything about nutrition, protein, calories, meal planning or healthy eating."
        }
    ]);

    const [input, setInput] = useState("");

    const [loading, setLoading] = useState(false);
    const suggestions = [
    "🍳 Suggest a high protein breakfast",
    "🥗 Create today's meal plan",
    "💪 How much protein do I still need?",
    "🔥 Can I lose weight with today's diet?",
    "🍕 Can I eat pizza today?",
    "🥛 Suggest a healthy evening snack"
];

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    const sendMessage = async () => {

        if (!input.trim()) return;

        const question = input;

        setMessages(prev => [
            ...prev,
            {
                sender: "user",
                text: question
            }
        ]);

        setInput("");

        setLoading(true);

        try {

            const userId = localStorage.getItem("userId");

            const response = await chatWithAI(
                userId,
                question
            );

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: response.reply
                }
            ]);

        } catch (e) {

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "Sorry, something went wrong."
                }
            ]);

        }

        setLoading(false);
    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter") {

            sendMessage();

        }

    };
    const sendSuggestion = (text) => {

    setInput(text.replace(/^.. /, ""));

    setTimeout(() => {

        document
            .querySelector(".chat-input input")
            ?.focus();

    },100);

};

    return (

        <div className="ai-chat">

            <div className="chat-header">

                🤖 Nutri AI Assistant

            </div>

            <div className="chat-body">
                {messages.length === 1 && (

<div className="suggestions">

<h4>Try asking</h4>

<div className="suggestion-grid">

{suggestions.map((s,index)=>(

<button
key={index}
className="suggestion-btn"
onClick={()=>sendSuggestion(s)}
>

{s}

</button>

))}

</div>

</div>

)}

                {messages.map((msg, i) => (

                    <div
                        key={i}
                        className={`message ${msg.sender}`}
                    >

                        {msg.text}

                    </div>

                ))}

                {loading && (

                    <div className="message ai">

                        Thinking...

                    </div>

                )}

                <div ref={bottomRef}></div>

            </div>

            <div className="chat-input">

                <input
                    placeholder="Ask about nutrition..."
                    value={input}
                    onChange={(e) =>
                        setInput(e.target.value)
                    }
                    onKeyDown={handleKeyDown}
                />

                <button
                    onClick={sendMessage}
                >

                    Send

                </button>

            </div>

        </div>

    );

}
export default AiChat;