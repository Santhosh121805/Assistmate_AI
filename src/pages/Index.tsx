import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { LanguageSelector } from '@/components/LanguageSelector';
import { AccessibilityMode } from '@/components/AccessibilityMode';
import { AIChat, ChatButton } from '@/components/AIChat';
import { UserTypeSelector } from '@/components/UserTypeSelector';
import { TimetableDisplay } from '@/components/TimetableDisplay';
import { VoiceAssistant } from '@/components/VoiceAssistant';
import { TeacherDashboard } from '@/components/TeacherDashboard';
import { StudentDashboard } from '@/components/StudentDashboard';
import astronautImg from '@/assets/astronaut-3d.png';
import rocketImg from '@/assets/rocket-3d.png';
import planetImg from '@/assets/planet-3d.png';
import spaceBackground from '@/assets/space-bg.jpg';
import { 
  Search, 
  ChevronDown, 
  Home, 
  Grid, 
  Settings, 
  User, 
  ArrowRight,
  Accessibility,
  Calendar,
  Bot,
  Users,
  BookOpen,
  Upload,
  Brain,
  Globe,
  Volume2,
  Hand,
  Zap
} from 'lucide-react';

const Index = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showUserSelector, setShowUserSelector] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'timetable' | 'teacher' | 'student'>('home');
  const [userType, setUserType] = useState<'teacher' | 'student' | null>(null);

  const translations = {
    en: {
      title: "ASSIST-MATE",
      subtitle: "AI Automatic Timetable Generator",
      description: "World's first accessible timetable platform with AI-powered scheduling, multilingual support, and revolutionary accessibility features for disabled students.",
      search: "How can AssistMate help you?",
      login: "LOGIN",
      signup: "SIGN UP",
      features: "FEATURES",
      scroll: "SCROLL",
      accessibility: "Accessibility Mode",
      demo: "VIEW DEMO"
    },
    hi: {
      title: "असिस्ट-मेट",
      subtitle: "AI स्वचालित समय सारणी जेनरेटर",
      description: "विकलांग छात्रों के लिए AI-संचालित शेड्यूलिंग, बहुभाषी समर्थन और क्रांतिकारी पहुंच सुविधाओं के साथ दुनिया का पहला सुलभ समय सारणी मंच।",
      search: "असिस्ट-मेट आपकी कैसे मदद कर सकता है?",
      login: "लॉगिन",
      signup: "साइन अप",
      features: "विशेषताएं",
      scroll: "स्क्रॉल",
      accessibility: "सुगम्यता मोड",
      demo: "डेमो देखें"
    },
    kn: {
      title: "ಅಸಿಸ್ಟ್-ಮೇಟ್",
      subtitle: "AI ಸ್ವಯಂಚಾಲಿತ ಟೈಮ್‌ಟೇಬಲ್ ಜನರೇಟರ್",
      description: "ವಿಕಲಾಂಗ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ AI-ಚಾಲಿತ ಶೆಡ್ಯೂಲಿಂಗ್, ಬಹುಭಾಷಾ ಬೆಂಬಲ ಮತ್ತು ಕ್ರಾಂತಿಕಾರಿ ಪ್ರವೇಶಾರ್ಹತೆ ವೈಶಿಷ್ಟ್ಯಗಳೊಂದಿಗೆ ವಿಶ್ವದ ಮೊದಲ ಪ್ರವೇಶಿಸಬಹುದಾದ ಟೈಮ್‌ಟೇಬಲ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್.",
      search: "ಅಸಿಸ್ಟ್‌ಮೇಟ್ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      login: "ಲಾಗಿನ್",
      signup: "ಸೈನ್ ಅಪ್",
      features: "ವೈಶಿಷ್ಟ್ಯಗಳು",
      scroll: "ಸ್ಕ್ರಾಲ್",
      accessibility: "ಪ್ರವೇಶಾರ್ಹತೆ ಮೋಡ್",
      demo: "ಡೆಮೋ ವೀಕ್ಷಿಸಿ"
    }
  };

  const t = translations[currentLanguage as keyof typeof translations];

  const handleUserLogin = (type: 'teacher' | 'student') => {
    setUserType(type);
    setShowUserSelector(false);
    if (type === 'teacher') {
      setCurrentView('teacher');
    } else {
      setCurrentView('student');
    }
  };

  const handleVoiceCommand = (utterance: string, action: any) => {
    console.log('Voice command:', utterance, action);
    
    switch (action.action) {
      case 'SHOW_TIMETABLE':
        setCurrentView('timetable');
        setUserType('student');
        break;
      case 'OPEN_PORTAL':
        if (action.target === 'teacher') {
          setCurrentView('teacher');
          setUserType('teacher');
        } else {
          setCurrentView('student');
          setUserType('student');
        }
        break;
      case 'LOGIN':
        setShowUserSelector(true);
        break;
      case 'SHOW_ACCESSIBILITY':
        setShowAccessibility(true);
        break;
      case 'GENERATE_TIMETABLE':
        setCurrentView('teacher');
        setUserType('teacher');
        break;
      default:
        console.log('Unknown voice command:', action);
    }
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setUserType(null);
  };

  // Render different views based on current state
  if (currentView === 'teacher') {
    return (
      <>
        <TeacherDashboard onBack={handleBackToHome} />
        <VoiceAssistant onVoiceCommand={handleVoiceCommand} />
        {!showChat && <ChatButton onClick={() => setShowChat(true)} />}
        <AIChat 
          isOpen={showChat} 
          onClose={() => setShowChat(false)}
          onMinimize={() => setShowChat(false)}
        />
      </>
    );
  }

  if (currentView === 'student') {
    return (
      <>
        <StudentDashboard onBack={handleBackToHome} />
        <VoiceAssistant onVoiceCommand={handleVoiceCommand} />
        {!showChat && <ChatButton onClick={() => setShowChat(true)} />}
        <AIChat 
          isOpen={showChat} 
          onClose={() => setShowChat(false)}
          onMinimize={() => setShowChat(false)}
        />
      </>
    );
  }

  if (currentView === 'timetable' && userType) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-7xl mx-auto">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-8">
            <Button 
              variant="ghost" 
              onClick={handleBackToHome}
              className="text-galaksi-white hover:text-galaksi-accent1"
            >
              ← Back to Home
            </Button>
            <LanguageSelector onLanguageChange={setCurrentLanguage} />
          </nav>
          
          <TimetableDisplay userType={userType} />
        </div>
        
        <VoiceAssistant onVoiceCommand={handleVoiceCommand} />
        {!showChat && <ChatButton onClick={() => setShowChat(true)} />}
        <AIChat 
          isOpen={showChat} 
          onClose={() => setShowChat(false)}
          onMinimize={() => setShowChat(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col">
        {/* Navigation Bar */}
        <nav className="relative z-10 p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Search Bar */}
              <div className="search-pill px-6 py-3 flex items-center gap-3 w-80">
                <Search className="w-5 h-5 text-galaksi-muted" />
                <input 
                  type="text" 
                  placeholder={t.search}
                  className="bg-transparent border-none outline-none text-galaksi-white placeholder:text-galaksi-muted flex-1"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <LanguageSelector onLanguageChange={setCurrentLanguage} />
              <Button
                variant="outline"
                onClick={() => setShowAccessibility(true)}
                className="neumorphic-soft hover-lift flex items-center gap-2 text-galaksi-white border-galaksi-glass"
              >
                <Accessibility className="w-4 h-4" />
                {t.accessibility}
              </Button>
            </div>
          </div>
        </nav>

        {/* Main Hero Content */}
        <div className="flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Title & Search */}
            <div className="space-y-8">
              <div className="relative">
                <h1 className="text-6xl lg:text-8xl font-display text-galaksi-white text-shadow-3d mb-4">
                  {t.title}
                </h1>
                <div className="absolute -top-4 right-0 text-2xl text-galaksi-accent1 font-script italic opacity-70">
                  AI Powered
                </div>
              </div>
              
              <p className="text-xl text-galaksi-muted leading-relaxed max-w-lg">
                {t.description}
              </p>

              <div className="flex gap-4">
                <Button 
                  onClick={() => setShowUserSelector(true)}
                  className="bg-gradient-primary hover:opacity-90 text-white px-8 py-3 text-lg hover-lift"
                >
                  {t.login}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setCurrentView('timetable')}
                  className="neumorphic-soft border-galaksi-glass text-galaksi-white px-8 py-3 text-lg hover-lift"
                >
                  {t.demo}
                </Button>
              </div>
            </div>

            {/* Right Column - Info Card with Floating Astronaut */}
            <div className="relative">
              <Card className="neumorphic p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0">
                  <img 
                    src={astronautImg} 
                    alt="3D Astronaut" 
                    className="w-32 h-32 animate-float opacity-90"
                  />
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold text-galaksi-white mb-4">
                    ASSISTMATE FEATURES
                  </h3>
                  <p className="text-galaksi-muted mb-6 leading-relaxed">
                    Revolutionary AI-powered timetable generation with world-first accessibility features. 
                    Supporting sign language, haptic feedback, and voice assistance for inclusive education.
                  </p>
                  
                  <div className="flex gap-3">
                    <Button 
                      size="sm"
                      onClick={() => setShowUserSelector(true)}
                      className="bg-gradient-primary hover:opacity-90 text-white"
                    >
                      Get Started
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="neumorphic-soft border-galaksi-glass text-galaksi-white"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Navigation Icons */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
          <div className="flex gap-4">
            {[Home, Grid, Settings, User].map((Icon, index) => (
              <button
                key={index}
                className="w-14 h-14 neumorphic rounded-xl flex items-center justify-center text-galaksi-white hover-lift transition-all duration-300"
              >
                <Icon className="w-6 h-6" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-galaksi-white text-shadow-3d mb-6">
              INNOVATIVE FEATURES
            </h2>
            <p className="text-xl text-galaksi-muted max-w-3xl mx-auto">
              Discover the revolutionary capabilities that make AssistMate the world's most advanced and accessible timetable platform
            </p>
          </div>

          {/* Two-Column Feature Layout */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Left: Feature Cards */}
            <div className="space-y-6">
              <Card className="neumorphic-soft p-6 hover-lift">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-galaksi-white mb-2">AI-Powered Generation</h3>
                    <p className="text-galaksi-muted">
                      Advanced algorithms create conflict-free timetables instantly, optimizing resources and eliminating scheduling conflicts.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="neumorphic-soft p-6 hover-lift">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Hand className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-galaksi-white mb-2">Sign Language Support</h3>
                    <p className="text-galaksi-muted">
                      World's first timetable with integrated sign language videos and visual cues for deaf and hard-of-hearing students.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="neumorphic-soft p-6 hover-lift">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Volume2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-galaksi-white mb-2">Voice Assistance</h3>
                    <p className="text-galaksi-muted">
                      Complete audio navigation and timetable readouts for visually impaired students with natural voice synthesis.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right: Explanation Card with Planet */}
            <div className="relative">
              <img 
                src={planetImg} 
                alt="3D Planet" 
                className="absolute -top-16 -right-8 w-24 h-24 animate-float opacity-60"
              />
              
              <Card className="neumorphic p-8">
                <div className="text-center">
                  <h3 className="text-3xl font-semibold text-galaksi-white mb-6">
                    Revolutionary Accessibility
                  </h3>
                  <p className="text-galaksi-muted mb-8 leading-relaxed">
                    AssistMate breaks barriers in education technology by providing unprecedented accessibility features. 
                    Our platform ensures every student, regardless of their abilities, can access and interact with their timetables effectively.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-galaksi-accent1 mb-1">3</div>
                      <div className="text-sm text-galaksi-muted">Accessibility Modes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-galaksi-accent1 mb-1">12+</div>
                      <div className="text-sm text-galaksi-muted">Languages Supported</div>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => setShowAccessibility(true)}
                    className="bg-gradient-primary hover:opacity-90 text-white"
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Explore Accessibility
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Scroll Button */}
          <div className="text-center">
            <Button
              variant="outline"
              className="neumorphic-soft border-galaksi-glass text-galaksi-white px-8 py-4 rounded-full hover-lift"
            >
              {t.scroll}
              <ChevronDown className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Small Gallery Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="neumorphic-soft aspect-square p-6 hover-lift group cursor-pointer">
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Upload className="w-8 h-8 text-galaksi-accent1 mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-galaksi-white mb-2">CSV Upload</h4>
                  <p className="text-sm text-galaksi-muted">Import existing data</p>
                </div>
              </Card>
              
              <Card className="neumorphic-soft aspect-square p-6 hover-lift group cursor-pointer">
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Calendar className="w-8 h-8 text-galaksi-accent1 mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-galaksi-white mb-2">Smart Scheduling</h4>
                  <p className="text-sm text-galaksi-muted">AI optimization</p>
                </div>
              </Card>
              
              <Card className="neumorphic-soft aspect-square p-6 hover-lift group cursor-pointer">
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Users className="w-8 h-8 text-galaksi-accent1 mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-galaksi-white mb-2">Multi-User</h4>
                  <p className="text-sm text-galaksi-muted">Teachers & Students</p>
                </div>
              </Card>
              
              <Card className="neumorphic-soft aspect-square p-6 hover-lift group cursor-pointer">
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Globe className="w-8 h-8 text-galaksi-accent1 mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-galaksi-white mb-2">Multilingual</h4>
                  <p className="text-sm text-galaksi-muted">Global accessibility</p>
                </div>
              </Card>
            </div>

            {/* Right: Large Hero Card */}
            <div className="relative">
              <img 
                src={rocketImg} 
                alt="3D Rocket" 
                className="absolute -top-8 right-8 w-20 h-20 animate-float"
              />
              
              <Card className="neumorphic p-0 overflow-hidden hover-lift">
                <div 
                  className="h-64 bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${spaceBackground})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-galaksi-deep/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-16">
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      Launch Your Timetable Journey
                    </h3>
                    <p className="text-galaksi-muted mb-4">
                      Experience the future of educational scheduling with AI-powered automation and world-class accessibility.
                    </p>
                    <Button 
                      onClick={() => setShowUserSelector(true)}
                      size="sm"
                      className="bg-galaksi-white text-galaksi-deep hover:bg-galaksi-muted"
                    >
                      Get Started
                    </Button>
                  </div>
                  <Button
                    size="icon"
                    className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-galaksi-white text-galaksi-deep hover:bg-galaksi-muted"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-galaksi-glass">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-galaksi-muted text-sm">
            CREATED BY CRAZY DEVELOPERS • SMART INDIA HACKATHON 2025
          </div>
          <div className="text-galaksi-muted text-xs mt-2">
            Problem Statement ID: 25091 • AI-Based Timetable Generation System
          </div>
        </div>
      </footer>

      {/* Voice Assistant */}
      <VoiceAssistant onVoiceCommand={handleVoiceCommand} />

      {/* Modals */}
      <AccessibilityMode 
        isOpen={showAccessibility} 
        onClose={() => setShowAccessibility(false)} 
      />
      
      <UserTypeSelector 
        isOpen={showUserSelector} 
        onClose={() => setShowUserSelector(false)}
        onLogin={handleUserLogin}
      />

      {/* Chat */}
      {!showChat && <ChatButton onClick={() => setShowChat(true)} />}
      <AIChat 
        isOpen={showChat} 
        onClose={() => setShowChat(false)}
        onMinimize={() => setShowChat(false)}
      />
    </div>
  );
};

export default Index;