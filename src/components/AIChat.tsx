import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  User,
  Minimize2
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
  onMinimize: () => void;
}

export const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose, onMinimize }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m AssistMate AI. I can help you with timetable queries, accessibility features, and technical support. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I can help you generate a conflict-free timetable using our AI engine. Would you like to upload your course data?",
        "For accessibility features, you can enable Sign Language Mode, Haptic Vibration, or Voice Assistance. Which would you prefer?",
        "I can assist with teacher portal access, student timetable viewing, or mentor booking. What do you need help with?",
        "Our platform supports English, Hindi, and Kannada. You can switch languages anytime from the language selector."
      ];
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <Card className="fixed bottom-4 right-4 w-96 h-[500px] neumorphic z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-galaksi-glass">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-galaksi-white">AssistMate AI</h3>
            <p className="text-xs text-galaksi-muted">Customer Care & Support</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMinimize}
            className="w-8 h-8 text-galaksi-muted hover:text-galaksi-white"
          >
            <Minimize2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="w-8 h-8 text-galaksi-muted hover:text-galaksi-white"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.sender === 'bot' 
                ? 'bg-gradient-primary' 
                : 'bg-galaksi-card'
            }`}>
              {message.sender === 'bot' ? (
                <Bot className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-galaksi-white" />
              )}
            </div>
            <div className={`max-w-[80%] ${message.sender === 'user' ? 'text-right' : ''}`}>
              <div className={`p-3 rounded-xl ${
                message.sender === 'bot'
                  ? 'bg-galaksi-glass text-galaksi-white'
                  : 'bg-gradient-primary text-white'
              }`}>
                <p className="text-sm">{message.text}</p>
              </div>
              <p className="text-xs text-galaksi-muted mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-galaksi-glass">
        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message..."
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="search-pill text-galaksi-white placeholder:text-galaksi-muted border-0"
          />
          <Button
            onClick={handleSendMessage}
            size="icon"
            className="bg-gradient-primary hover:opacity-90 text-white flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

// Floating Chat Button
interface ChatButtonProps {
  onClick: () => void;
}

export const ChatButton: React.FC<ChatButtonProps> = ({ onClick }) => {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-4 right-4 w-14 h-14 rounded-full bg-gradient-primary hover:opacity-90 text-white shadow-elevated animate-float z-40"
    >
      <MessageCircle className="w-6 h-6" />
    </Button>
  );
};