import { useState } from 'react'

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'नमस्ते! Welcome to Dasauti Mandir. How can I help you?' }
  ])
  const [input, setInput] = useState('')

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { type: 'user', text: input }
    setMessages([...messages, userMessage])
    setInput('')

    // Simulate bot response (will integrate with OpenAI API later)
    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        text: 'Thank you for your interest in Dasauti Mandir. We are open 24 hours. How else can I assist you?'
      }
      setMessages(prev => [...prev, botResponse])
    }, 500)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-temple-gold text-temple-dark w-14 h-14 rounded-full shadow-lg hover:bg-temple-saffron transition flex items-center justify-center z-40"
      >
        <span className="text-2xl">💬</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-lg shadow-2xl flex flex-col z-40">
          {/* Header */}
          <div className="bg-temple-dark text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-bold">Chat with us</h3>
            <button onClick={() => setIsOpen(false)} className="text-xl">✕</button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.type === 'user'
                    ? 'bg-temple-gold text-temple-dark'
                    : 'bg-gray-200 text-gray-800'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-temple-gold"
            />
            <button
              onClick={handleSendMessage}
              className="bg-temple-gold text-temple-dark px-3 py-2 rounded-lg font-bold hover:bg-temple-saffron transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  )
}
