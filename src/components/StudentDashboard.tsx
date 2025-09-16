import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Calendar, 
  Users, 
  BookOpen, 
  Download,
  Upload,
  Clock,
  User,
  MessageSquare,
  Accessibility,
  Play,
  Volume2,
  Hand,
  Zap
} from 'lucide-react';
import { generateMockTimetable, mockTeachers } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface StudentDashboardProps {
  onBack: () => void;
}

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ isOpen, onClose }) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  if (!isOpen) return null;

  const runSignLanguageDemo = () => {
    setActiveDemo('sign_language');
    setTimeout(() => setActiveDemo(null), 3000);
  };

  const runVoiceDemo = () => {
    setActiveDemo('voice');
    setTimeout(() => setActiveDemo(null), 4000);
  };

  const runHapticDemo = () => {
    setActiveDemo('haptic');
    setTimeout(() => setActiveDemo(null), 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="neumorphic max-w-4xl w-full p-8 relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 text-galaksi-muted hover:text-galaksi-white"
        >
          ×
        </Button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
            <Accessibility className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-display text-galaksi-white mb-2">Student Accessibility Options</h2>
          <p className="text-galaksi-muted">Choose your preferred accessibility mode</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sign Language Support */}
          <Card className="neumorphic-soft p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Hand className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-galaksi-white mb-2">Sign Language Support</h3>
              <p className="text-galaksi-muted mb-4 text-sm">
                Visual sign language interpretation for timetable classes
              </p>

              {activeDemo === 'sign_language' ? (
                <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
                  <div className="animate-pulse">
                    <div className="w-full h-20 bg-gradient-primary rounded mb-2 flex items-center justify-center">
                      <Hand className="w-8 h-8 text-white animate-bounce" />
                    </div>
                    <p className="text-galaksi-white text-sm">
                      "Computer Networking — Room 301"
                    </p>
                    <p className="text-xs text-galaksi-muted">Mock sign-language clip — 3s</p>
                  </div>
                </div>
              ) : (
                <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
                  <p className="text-galaksi-muted text-sm">
                    Demo: "Computer Networking — 10AM — Room 301" with sign language interpretation
                  </p>
                </div>
              )}

              <Button 
                onClick={runSignLanguageDemo}
                disabled={activeDemo === 'sign_language'}
                className="w-full bg-gradient-primary hover:opacity-90 text-white"
              >
                {activeDemo === 'sign_language' ? 'Playing Demo...' : 'Try Demo'}
              </Button>
            </div>
          </Card>

          {/* Voice Assistant */}
          <Card className="neumorphic-soft p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Volume2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-galaksi-white mb-2">Voice Assistant</h3>
              <p className="text-galaksi-muted mb-4 text-sm">
                Audio navigation and timetable readouts for visually impaired students
              </p>

              {activeDemo === 'voice' ? (
                <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
                  <div className="space-y-2">
                    <div className="text-galaksi-white text-sm">
                      👤 "What is my class now?"
                    </div>
                    <div className="text-galaksi-muted text-sm">
                      🤖 "Your current classroom is 301. You have Computer Networking with Dr. Priya R."
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <Play className="w-3 h-3 text-galaksi-accent1" />
                      <div className="flex gap-1">
                        {[...Array(10)].map((_, i) => (
                          <div 
                            key={i} 
                            className="w-1 h-3 bg-galaksi-accent1 rounded animate-pulse" 
                            style={{ animationDelay: `${i * 0.1}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
                  <p className="text-galaksi-muted text-sm">
                    Mock conversation with TTS voice assistant
                  </p>
                </div>
              )}

              <Button 
                onClick={runVoiceDemo}
                disabled={activeDemo === 'voice'}
                className="w-full bg-gradient-primary hover:opacity-90 text-white"
              >
                {activeDemo === 'voice' ? 'Playing Demo...' : 'Try Demo'}
              </Button>
            </div>
          </Card>

          {/* Haptic Vibration */}
          <Card className="neumorphic-soft p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-galaksi-white mb-2">Haptic Vibration</h3>
              <p className="text-galaksi-muted mb-4 text-sm">
                Tactile feedback patterns for class alerts and navigation
              </p>

              {activeDemo === 'haptic' ? (
                <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
                  <div className="text-center">
                    <div className="h-16 flex items-end justify-center gap-1 mb-2">
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 bg-galaksi-accent1 rounded-t animate-bounce`}
                          style={{ 
                            height: `${Math.random() * 40 + 10}px`,
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: '0.8s'
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-galaksi-white text-sm">
                      Pattern: short-long-short — 120Hz (simulated)
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
                  <p className="text-galaksi-muted text-sm">
                    Frequency visualization and vibration pattern controls
                  </p>
                </div>
              )}

              <Button 
                onClick={runHapticDemo}
                disabled={activeDemo === 'haptic'}
                className="w-full bg-gradient-primary hover:opacity-90 text-white"
              >
                {activeDemo === 'haptic' ? 'Simulating...' : 'Try Demo'}
              </Button>
            </div>
          </Card>
        </div>

        <div className="flex justify-center mt-8">
          <Button
            onClick={onClose}
            variant="outline"
            className="neumorphic-soft border-galaksi-glass text-galaksi-white px-8"
          >
            Close
          </Button>
        </div>
      </Card>
    </div>
  );
};

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'timetable' | 'mentor' | 'create'>('timetable');
  const [showAccessibility, setShowAccessibility] = useState(false);
  const [studentTimetable] = useState(generateMockTimetable("CAC A"));
  const [mentorForm, setMentorForm] = useState({
    mentor: '',
    date: '',
    time: '',
    doubt: ''
  });
  const { toast } = useToast();

  const handleMentorBooking = () => {
    toast({
      title: "Mentor Session Booked!",
      description: `Session with ${mentorForm.mentor} scheduled successfully.`,
    });
  };

  const handleUploadTimetable = () => {
    toast({
      title: "Timetable Uploaded!",
      description: "Timetable uploaded and validated (no clashes found).",
    });
  };

  const renderTimetableView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold text-galaksi-white">My Timetable</h3>
        <div className="flex gap-3">
          <Button
            onClick={() => setShowAccessibility(true)}
            className="bg-gradient-primary hover:opacity-90 text-white"
          >
            ♿ Accessibility
          </Button>
          <Button
            variant="outline"
            className="neumorphic-soft border-galaksi-glass text-galaksi-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button
            onClick={handleUploadTimetable}
            variant="outline"
            className="neumorphic-soft border-galaksi-glass text-galaksi-white"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </Button>
        </div>
      </div>

      <Card className="neumorphic overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-galaksi-glass">
                <th className="text-left p-4 text-galaksi-white font-semibold">Time</th>
                <th className="text-left p-4 text-galaksi-white font-semibold">Monday</th>
                <th className="text-left p-4 text-galaksi-white font-semibold">Tuesday</th>
                <th className="text-left p-4 text-galaksi-white font-semibold">Wednesday</th>
                <th className="text-left p-4 text-galaksi-white font-semibold">Thursday</th>
                <th className="text-left p-4 text-galaksi-white font-semibold">Friday</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(studentTimetable.days).map(([day, slots]) => 
                slots.map((slot, index) => (
                  <tr key={`${day}-${index}`} className="border-b border-galaksi-glass/50 hover:bg-galaksi-glass/30 transition-colors">
                    {index === 0 && (
                      <>
                        <td className="p-4">
                          <div className="flex items-center gap-2 text-galaksi-white font-medium">
                            <Clock className="w-4 h-4 text-galaksi-accent1" />
                            {slot.time}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="text-sm">
                            <Badge className="mb-1 bg-blue-500/20 text-blue-300 border-blue-500/30">
                              {slot.subject}
                            </Badge>
                            <p className="text-galaksi-muted">{slot.teacher}</p>
                            <p className="text-galaksi-muted text-xs">Room {slot.room}</p>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderMentorBooking = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-galaksi-white">Mentor Assistant</h3>
      
      <Card className="neumorphic p-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-semibold text-galaksi-white mb-2">Book Doubt Session</h4>
            <p className="text-galaksi-muted">Schedule a session with your mentor to resolve doubts</p>
          </div>

          <div className="space-y-6">
            <div>
              <Label className="text-galaksi-white">Select Mentor</Label>
              <Select onValueChange={(value) => setMentorForm({...mentorForm, mentor: value})}>
                <SelectTrigger className="search-pill text-galaksi-white">
                  <SelectValue placeholder="Choose a mentor" />
                </SelectTrigger>
                <SelectContent>
                  {mockTeachers.map(teacher => (
                    <SelectItem key={teacher.id} value={teacher.name}>
                      {teacher.name} - {teacher.subjects.join(', ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-galaksi-white">Date</Label>
                <Input
                  type="date"
                  value={mentorForm.date}
                  onChange={(e) => setMentorForm({...mentorForm, date: e.target.value})}
                  className="search-pill text-galaksi-white"
                />
              </div>
              <div>
                <Label className="text-galaksi-white">Time</Label>
                <Select onValueChange={(value) => setMentorForm({...mentorForm, time: value})}>
                  <SelectTrigger className="search-pill text-galaksi-white">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="14:00">2:00 PM</SelectItem>
                    <SelectItem value="15:00">3:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-galaksi-white">Doubt Description</Label>
              <Textarea
                value={mentorForm.doubt}
                onChange={(e) => setMentorForm({...mentorForm, doubt: e.target.value})}
                className="search-pill text-galaksi-white min-h-24"
                placeholder="Describe your doubt or question..."
              />
            </div>

            <Button
              onClick={handleMentorBooking}
              className="w-full bg-gradient-primary hover:opacity-90 text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Doubt Session
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderCreateSchedule = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-galaksi-white">Create Study Schedule</h3>
      
      <Card className="neumorphic p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h4 className="text-xl font-semibold text-galaksi-white mb-2">Personal Study Planner</h4>
          <p className="text-galaksi-muted mb-8">Create a customized study schedule based on your preferences</p>
          
          <Button className="bg-gradient-primary hover:opacity-90 text-white px-8">
            <Calendar className="w-4 h-4 mr-2" />
            Create Schedule (Coming Soon)
          </Button>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-galaksi-white hover:text-galaksi-accent1"
          >
            ← Back to Home
          </Button>
          <h1 className="text-3xl font-display text-galaksi-white">Student Dashboard</h1>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-galaksi-glass rounded-lg p-1 mb-8 max-w-md">
          {[
            { key: 'timetable', label: 'My Timetable', icon: Calendar },
            { key: 'mentor', label: 'Mentor', icon: Users },
            { key: 'create', label: 'Create', icon: BookOpen }
          ].map(({ key, label, icon: Icon }) => (
            <Button
              key={key}
              variant={activeTab === key ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab(key as any)}
              className={activeTab === key ? 'bg-gradient-primary text-white' : 'text-galaksi-muted hover:text-galaksi-white'}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </Button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'timetable' && renderTimetableView()}
        {activeTab === 'mentor' && renderMentorBooking()}
        {activeTab === 'create' && renderCreateSchedule()}

        {/* Accessibility Modal */}
        <AccessibilityModal 
          isOpen={showAccessibility}
          onClose={() => setShowAccessibility(false)}
        />
      </div>
    </div>
  );
};