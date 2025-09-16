import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { 
  Accessibility, 
  Eye, 
  Hand, 
  Volume2, 
  Settings,
  X
} from 'lucide-react';

interface AccessibilityModeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityMode: React.FC<AccessibilityModeProps> = ({ isOpen, onClose }) => {
  const [signLanguage, setSignLanguage] = useState(false);
  const [hapticMode, setHapticMode] = useState(false);
  const [voiceAssist, setVoiceAssist] = useState(false);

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
            <Accessibility className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-display text-galaksi-white mb-2">Accessibility Mode</h2>
          <p className="text-galaksi-muted">World's first accessible timetable platform</p>
        </div>

        <div className="space-y-6">
          {/* Sign Language Mode */}
          <div className="neumorphic-soft rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Hand className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-galaksi-white">Sign Language Mode</h3>
                  <p className="text-galaksi-muted">Visual sign language for timetable slots</p>
                </div>
              </div>
              <Switch
                checked={signLanguage}
                onCheckedChange={setSignLanguage}
                className="data-[state=checked]:bg-galaksi-accent1"
              />
            </div>
            {signLanguage && (
              <div className="text-sm text-galaksi-muted bg-galaksi-glass rounded-lg p-3">
                Demo: "Math – 10AM – Room 201" will display with sign language icons/videos
              </div>
            )}
          </div>

          {/* Haptic Vibration Mode */}
          <div className="neumorphic-soft rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-galaksi-white">Haptic Vibration Mode</h3>
                  <p className="text-galaksi-muted">Tactile feedback for schedule alerts</p>
                </div>
              </div>
              <Switch
                checked={hapticMode}
                onCheckedChange={setHapticMode}
                className="data-[state=checked]:bg-galaksi-accent1"
              />
            </div>
            {hapticMode && (
              <div className="text-sm text-galaksi-muted bg-galaksi-glass rounded-lg p-3">
                Haptic feedback active at 250Hz for class reminders
              </div>
            )}
          </div>

          {/* Voice Assistance Mode */}
          <div className="neumorphic-soft rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Volume2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-galaksi-white">Voice Assistance Mode</h3>
                  <p className="text-galaksi-muted">Audio readout for visually impaired students</p>
                </div>
              </div>
              <Switch
                checked={voiceAssist}
                onCheckedChange={setVoiceAssist}
                className="data-[state=checked]:bg-galaksi-accent1"
              />
            </div>
            {voiceAssist && (
              <div className="text-sm text-galaksi-muted bg-galaksi-glass rounded-lg p-3">
                Voice assistant will read timetable slots aloud
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 neumorphic-soft border-galaksi-glass text-galaksi-white hover:text-galaksi-white"
          >
            Cancel
          </Button>
          <Button
            onClick={onClose}
            className="flex-1 bg-gradient-primary hover:opacity-90 text-white"
          >
            Save Settings
          </Button>
        </div>
      </Card>
    </div>
  );
};