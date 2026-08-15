import { useState } from 'react'

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [language, setLanguage] = useState('en') // 'en' or 'hi'
  const [messages, setMessages] = useState([
    { 
      type: 'bot', 
      text: language === 'hi' 
        ? 'नमस्ते! दसौती मंदीर में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?'
        : 'Namaste! Welcome to दसौती मंदीर. How can I help you?'
    }
  ])
  const [input, setInput] = useState('')

  const faqDatabase = {
    openingHours: {
      en: 'The opening hours of दसौती मंदीर are 6 AM to 9 PM daily. On special occasions like Mahashivratri, the temple remains open for 24 hours.',
      hi: 'दसौती मंदीर के खुलने का समय सुबह 6 बजे से रात 9 बजे तक है। महाशिवरात्रि जैसे विशेष अवसरों पर मंदिर 24 घंटे खुला रहता है।'
    },
    location: {
      en: 'दसौती मंदीर is located at Dasauti village in Amba, Bihar 824111, India.',
      hi: 'दसौती मंदीर दसौती गाँव में अंबा, बिहार 824111, भारत में स्थित है।'
    },
    bestTimeToVisit: {
      en: 'The best time to visit दसौती मंदीर is any season throughout the year. It is advisable to visit between 8 AM to 2 PM in the afternoon for a peaceful and serene experience.',
      hi: 'दसौती मंदीर का दौरा करने का सबसे अच्छा समय पूरे वर्ष कोई भी मौसम है। दोपहर में शांतिपूर्ण अनुभव के लिए सुबह 8 बजे से दोपहर 2 बजे के बीच आने की सलाह दी जाती है।'
    },
    familyAndChildren: {
      en: 'Yes, of course! Families and children are always welcome at दसौती मंदीर. We encourage devotees of all ages to visit the temple and experience the divine atmosphere and blessings.',
      hi: 'हाँ, बिल्कुल! दसौती मंदीर में परिवार और बच्चों का हमेशा स्वागत है। हम सभी उम्र के भक्तों को मंदिर का दौरा करने और दिव्य वातावरण और आशीर्वाद का अनुभव करने के लिए प्रोत्साहित करते हैं।'
    },
    history: {
      en: 'The Story of दसौती मंदीर: Shrisav was a renowned Zamindar of Dasauti village. Despite his prosperity and respect, he had no children. He arranged a Brahmin Bhoj for 108 Brahmins seeking divine blessings. However, mistakes occurred and the Brahmins said he would be blessed with a daughter instead of a son. Shrisav humbly requested a remedy, and the Brahmins advised him to construct a temple dedicated to Lord Shiva. After building this temple, the Brahmins blessed him with four sons: Shri Shyam Bihari Prasad, Shri Awadh Bihari Prasad, Shri Gauri Shankar Prasad, and Shri Laxmi Narayan Prasad. He also had two daughters: Mathura and Sushila. This temple stands as a testament to his devotion and faith in Lord Shiva.',
      hi: 'दसौती मंदीर की कहानी: श्रीशव दसौती गाँव के एक प्रसिद्ध जमींदार थे। अपनी समृद्धि और सम्मान के बावजूद, उनके पास कोई संतान नहीं थी। उन्होंने दिव्य आशीर्वाद की मांग करते हुए 108 ब्राह्मणों के लिए एक भोज का आयोजन किया। हालांकि, कुछ गलतियां हुईं और ब्राह्मणों ने कहा कि उन्हें बेटे के बजाय बेटी का आशीर्वाद मिलेगा। श्रीशव ने विनम्रतापूर्वक एक उपाय मांगा, और ब्राह्मणों ने उन्हें भगवान शिव को समर्पित एक मंदिर बनाने की सलाह दी। इस मंदिर के निर्माण के बाद, ब्राह्मणों ने उन्हें चार बेटों का आशीर्वाद दिया: श्री श्याम बिहारी प्रसाद, श्री अवध बिहारी प्रसाद, श्री गौरी शंकर प्रसाद, और श्री लक्ष्मी नारायण प्रसाद। उनकी दो बेटियां भी थीं: मथुरा और सुशीला। यह मंदिर उनकी भगवान शिव में श्रद्धा और विश्वास का प्रमाण है।'
    }
  }

  const translations = {
    en: {
      chatHeader: 'Chat with us',
      placeholder: 'Type a message...',
      send: 'Send',
      greeting: 'Namaste! Welcome to दसौती मंदीर. How can I help you?',
      response: 'Thank you for your interest in दसौती मंदीर. We are open 24 hours. How else can I assist you?',
      language: 'हिंदी'
    },
    hi: {
      chatHeader: 'हमसे बात करें',
      placeholder: 'संदेश लिखें...',
      send: 'भेजें',
      greeting: 'नमस्ते! दसौती मंदीर में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?',
      response: 'दसौती मंदीर में आपकी रुचि के लिए धन्यवाद। हम 24 घंटे खुले हैं। मैं आपकी और कैसे मदद कर सकता हूँ?',
      language: 'English'
    }
  }

  // Function to detect FAQ questions
  const detectFAQ = (userText) => {
    const text = userText.toLowerCase()
    
    // Opening hours keywords
    if (text.includes('opening') || text.includes('hours') || text.includes('time') || 
        text.includes('खुल') || text.includes('समय') || text.includes('आप कब')) {
      return 'openingHours'
    }
    
    // Location keywords
    if (text.includes('location') || text.includes('located') || text.includes('where') ||
        text.includes('स्थित') || text.includes('कहाँ') || text.includes('पता')) {
      return 'location'
    }
    
    // Best time to visit keywords
    if (text.includes('best time') || text.includes('visit') || text.includes('when to visit') ||
        text.includes('कब आ') || text.includes('सर्वोत्तम समय') || text.includes('जाने का समय')) {
      return 'bestTimeToVisit'
    }
    
    // Family and children keywords
    if (text.includes('family') || text.includes('children') || text.includes('kids') ||
        text.includes('परिवार') || text.includes('बच्च') || text.includes('बेटा') || text.includes('बेटी')) {
      return 'familyAndChildren'
    }
    
    // History and significance keywords
    if (text.includes('history') || text.includes('historical') || text.includes('significance') ||
        text.includes('story') || text.includes('built') || text.includes('founded') ||
        text.includes('इतिहास') || text.includes('कहानी') || text.includes('निर्माण')) {
      return 'history'
    }
    
    return null
  }

  // Function to get FAQ response
  const getFAQResponse = (faqType, lang) => {
    if (faqDatabase[faqType]) {
      return faqDatabase[faqType][lang]
    }
    return null
  }

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { type: 'user', text: input }
    setMessages([...messages, userMessage])
    setInput('')

    // Detect if user is asking an FAQ question
    const detectedFAQ = detectFAQ(input)
    
    setTimeout(() => {
      let botResponse = {}
      
      if (detectedFAQ) {
        // Get FAQ answer
        const faqAnswer = getFAQResponse(detectedFAQ, language)
        botResponse = {
          type: 'bot',
          text: faqAnswer
        }
      } else {
        // Default response
        botResponse = {
          type: 'bot',
          text: language === 'hi' 
            ? 'दसौती मंदीर में आपकी रुचि के लिए धन्यवाद। हम 24 घंटे खुले हैं। मैं आपकी और कैसे मदद कर सकता हूँ?'
            : 'Thank you for your interest in दसौती मंदीर. We are open 24 hours. How else can I assist you?'
        }
      }
      
      setMessages(prev => [...prev, botResponse])
    }, 500)
  }

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'hi' : 'en'
    setLanguage(newLanguage)
    setMessages([
      { 
        type: 'bot', 
        text: newLanguage === 'hi' 
          ? 'नमस्ते! दसौती मंदीर में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?'
          : 'Namaste! Welcome to दसौती मंदीर. How can I help you?'
      }
    ])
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
            <h3 className="font-bold">{translations[language].chatHeader}</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleLanguage}
                className="text-xs bg-temple-gold text-temple-dark px-2 py-1 rounded hover:bg-temple-saffron transition font-bold"
              >
                {translations[language].language}
              </button>
              <button onClick={() => setIsOpen(false)} className="text-xl">✕</button>
            </div>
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
              placeholder={translations[language].placeholder}
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-temple-gold"
            />
            <button
              onClick={handleSendMessage}
              className="bg-temple-gold text-temple-dark px-3 py-2 rounded-lg font-bold hover:bg-temple-saffron transition"
            >
              {translations[language].send}
            </button>
          </div>
        </div>
      )}
    </>
  )
}

