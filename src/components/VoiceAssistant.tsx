import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  X, 
  Play,
  Square,
  User,
  Bot
} from 'lucide-react';
import { voiceCommands } from '@/data/mockData';

interface VoiceAssistantProps {
  onVoiceCommand?: (command: string, action: any) => void;
}

interface VoiceAvatarProps {
  isActive: boolean;
  onClick: () => void;
}

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  lastUtterance: string;
  lastOutput: string;
  isListening: boolean;
  onToggleListening: () => void;
}

// Voice Avatar Component (Top-right corner)
export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({ isActive, onClick }) => {
  return (
    <Button
      onClick={onClick}
      className={`fixed top-6 right-6 w-14 h-14 rounded-full z-50 shadow-elevated transition-all duration-300 ${
        isActive 
          ? 'bg-gradient-primary animate-pulse text-white' 
          : 'neumorphic text-galaksi-white hover:text-white'
      }`}
    >
      <Volume2 className={`w-6 h-6 ${isActive ? 'animate-bounce' : ''}`} />
    </Button>
  );
};

// Voice Modal Component
const VoiceModal: React.FC<VoiceModalProps> = ({ 
  isOpen, 
  onClose, 
  lastUtterance, 
  lastOutput, 
  isListening, 
  onToggleListening 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="neumorphic max-w-2xl w-full p-8 relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 text-galaksi-muted hover:text-galaksi-white"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
            <Volume2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-display text-galaksi-white mb-2">AssistMate Voice</h2>
          <p className="text-galaksi-muted">Speak naturally to control your timetable</p>
        </div>

        {/* Microphone Control */}
        <div className="text-center mb-8">
          <Button
            onClick={onToggleListening}
            className={`w-20 h-20 rounded-full transition-all duration-300 ${
              isListening 
                ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                : 'bg-gradient-primary hover:opacity-90'
            } text-white`}
          >
            {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
          </Button>
          <p className="text-galaksi-muted mt-4">
            {isListening ? 'Listening... Speak now' : 'Click to start listening'}
          </p>
        </div>

        {/* Conversation Display */}
        <div className="space-y-4 max-h-60 overflow-y-auto">
          {lastUtterance && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-galaksi-card flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-galaksi-white" />
              </div>
              <div className="flex-1">
                <div className="bg-gradient-primary text-white p-3 rounded-xl">
                  <p className="text-sm">{lastUtterance}</p>
                </div>
              </div>
            </div>
          )}
          
          {lastOutput && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="bg-galaksi-glass text-galaksi-white p-3 rounded-xl">
                  <p className="text-sm">{lastOutput}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Button size="sm" variant="ghost" className="p-1 h-6 text-galaksi-muted">
                      <Play className="w-3 h-3" />
                    </Button>
                    <div className="flex gap-1">
                      {[...Array(20)].map((_, i) => (
                        <div 
                          key={i} 
                          className="w-1 h-2 bg-galaksi-accent1 rounded animate-pulse" 
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Supported Commands */}
        <div className="mt-6 p-4 bg-galaksi-glass rounded-lg">
          <h4 className="text-galaksi-white font-semibold mb-2">Try saying:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm text-galaksi-muted">
            <p>• "Show me the timetable"</p>
            <p>• "Open teacher portal"</p>
            <p>• "Student login"</p>
            <p>• "Generate timetable"</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Main Voice Assistant Component
export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onVoiceCommand }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [lastUtterance, setLastUtterance] = useState('');
  const [lastOutput, setLastOutput] = useState('');

  const handleToggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        const mockCommands = [
          "Show me the timetable",
          "Open teacher portal", 
          "Generate timetable with 5 subjects",
          "Enable sign language mode"
        ];
        const mockUtterance = mockCommands[Math.floor(Math.random() * mockCommands.length)];
        setLastUtterance(mockUtterance);
        
        // Process command
        const command = mockUtterance.toLowerCase();
        const matchedCommand = Object.keys(voiceCommands).find(key => 
          command.includes(key.toLowerCase())
        );
        
        if (matchedCommand) {
          const action = voiceCommands[matchedCommand as keyof typeof voiceCommands];
          setLastOutput(`Executing: ${mockUtterance}`);
          onVoiceCommand?.(mockUtterance, action);
        } else {
          setLastOutput("Sorry, I didn't understand that command. Please try again.");
        }
        
        setIsListening(false);
      }, 2000);
    }
  };

  useEffect(() => {
    // Simulate periodic voice activity
    const interval = setInterval(() => {
      setIsActive(prev => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <VoiceAvatar 
        isActive={isActive || isListening} 
        onClick={() => setIsModalOpen(true)} 
      />
      
      <VoiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        lastUtterance={lastUtterance}
        lastOutput={lastOutput}
        isListening={isListening}
        onToggleListening={handleToggleListening}
      />
    </>
  );
};