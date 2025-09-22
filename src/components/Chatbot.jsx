import React, { useState } from "react";

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! Ask me about library, labs, office hours or bus pass procedure." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input) return;
    const newMessages = [...messages, { from: "user", text: input }];
    let botReply = "Sorry, I don't know that.";

    if (input.toLowerCase().includes("library"))
      botReply = "Library is open 8 AM - 6 PM.";
    else if (input.toLowerCase().includes("office hours"))
      botReply = "Office hours: 10 AM - 4 PM.";
    else if (input.toLowerCase().includes("labs"))
      botReply = "CMPN Dept Labs are on 3rd floor.";
    else if (input.toLowerCase().includes("bus pass"))
      botReply = "Get a printout of the form. -> Get your HOD's signature. -> Take the form to the principal office to get the stamp. -> Upload on your bus app (eg: Chalo App";

    setMessages([...newMessages, { from: "bot", text: botReply }]);
    setInput("");
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-[#945034] max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-[#5F8B4C] mb-6">Campus Chatbot</h1>
      <div className="h-80 overflow-y-auto border rounded-xl p-4 mb-4 bg-[#FFDDAB]">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`my-2 flex ${
              m.from === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <span
              className={`px-4 py-2 rounded-xl ${
                m.from === "user"
                  ? "bg-[#FF9A9A] text-white rounded-br-none"
                  : "bg-[#5F8B4C] text-white rounded-bl-none"
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border-2 border-[#945034] p-2 rounded-l-xl"
          placeholder="Ask me something..."
        />
        <button
          onClick={handleSend}
          className="bg-[#5F8B4C] text-white px-4 rounded-r-xl"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatbotPage;