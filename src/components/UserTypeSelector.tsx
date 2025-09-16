import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Calendar,
  X,
  ArrowRight
} from 'lucide-react';

interface UserTypeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin?: (type: 'teacher' | 'student') => void;
}

export const UserTypeSelector: React.FC<UserTypeSelectorProps> = ({ isOpen, onClose, onLogin }) => {
  const [selectedType, setSelectedType] = useState<'teacher' | 'student' | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    institutionId: '',
    name: ''
  });

  if (!isOpen) return null;

  const handleLogin = () => {
    // Handle authentication logic here
    console.log('Login attempt:', { type: selectedType, ...formData });
    
    // Call the onLogin callback with the selected type
    if (selectedType && onLogin) {
      onLogin(selectedType);
    }
    
    onClose();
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
          <X className="w-5 h-5" />
        </Button>

        {!selectedType ? (
          // User Type Selection
          <div className="text-center">
            <h2 className="text-4xl font-display text-galaksi-white mb-2 text-shadow-3d">
              Choose Your Role
            </h2>
            <p className="text-galaksi-muted mb-12">
              Access your personalized AssistMate dashboard
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              {/* Teacher Card */}
              <Card 
                className="neumorphic-soft p-8 hover-lift cursor-pointer group transition-all duration-300"
                onClick={() => setSelectedType('teacher')}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-galaksi-white mb-4">Teacher Portal</h3>
                  <ul className="text-galaksi-muted space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-galaksi-accent1" />
                      Generate AI Timetables
                    </li>
                    <li className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-galaksi-accent1" />
                      Upload CSV/PDF Data
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-galaksi-accent1" />
                      Online Mentoring
                    </li>
                  </ul>
                  <div className="flex items-center justify-center text-galaksi-accent1 group-hover:text-galaksi-white transition-colors">
                    <span className="mr-2">Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Card>

              {/* Student Card */}
              <Card 
                className="neumorphic-soft p-8 hover-lift cursor-pointer group transition-all duration-300"
                onClick={() => setSelectedType('student')}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-galaksi-white mb-4">Student Portal</h3>
                  <ul className="text-galaksi-muted space-y-2 mb-6">
                    <li className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-galaksi-accent1" />
                      View Timetables
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-galaksi-accent1" />
                      Book Mentor Sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-galaksi-accent1" />
                      Accessibility Features
                    </li>
                  </ul>
                  <div className="flex items-center justify-center text-galaksi-accent1 group-hover:text-galaksi-white transition-colors">
                    <span className="mr-2">Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        ) : (
          // Login Form
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                {selectedType === 'teacher' ? (
                  <GraduationCap className="w-8 h-8 text-white" />
                ) : (
                  <BookOpen className="w-8 h-8 text-white" />
                )}
              </div>
              <h2 className="text-3xl font-display text-galaksi-white mb-2">
                {selectedType === 'teacher' ? 'Teacher Login' : 'Student Login'}
              </h2>
              <p className="text-galaksi-muted">
                Sign in to access your dashboard
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-galaksi-white">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="search-pill text-galaksi-white"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-galaksi-white">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="search-pill text-galaksi-white"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-galaksi-white">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="search-pill text-galaksi-white"
                  placeholder="Enter your password"
                />
              </div>

              <div>
                <Label htmlFor="institutionId" className="text-galaksi-white">Institution ID</Label>
                <Input
                  id="institutionId"
                  value={formData.institutionId}
                  onChange={(e) => setFormData({...formData, institutionId: e.target.value})}
                  className="search-pill text-galaksi-white"
                  placeholder="Enter institution ID"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                variant="outline"
                onClick={() => setSelectedType(null)}
                className="flex-1 neumorphic-soft border-galaksi-glass text-galaksi-white"
              >
                Back
              </Button>
              <Button
                onClick={handleLogin}
                className="flex-1 bg-gradient-primary hover:opacity-90 text-white"
              >
                Sign In
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};