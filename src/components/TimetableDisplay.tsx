import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Download,
  Grid,
  List,
  Image
} from 'lucide-react';

interface TimeSlot {
  time: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
}

const sampleTimetable: TimeSlot[] = [
  {
    time: '8:00 AM',
    monday: 'Math',
    tuesday: 'Science',
    wednesday: 'English',
    thursday: 'Math',
    friday: 'History'
  },
  {
    time: '9:30 AM',
    monday: 'Break',
    tuesday: 'Break',
    wednesday: 'Break',
    thursday: 'Break',
    friday: 'Break'
  },
  {
    time: '9:45 AM',
    monday: 'History',
    tuesday: 'Math',
    wednesday: 'Science',
    thursday: 'English',
    friday: 'Math'
  },
  {
    time: '11:15 AM',
    monday: 'Lunch',
    tuesday: 'Lunch',
    wednesday: 'Lunch',
    thursday: 'Lunch',
    friday: 'Lunch'
  },
  {
    time: '12:15 PM',
    monday: 'English',
    tuesday: 'History',
    wednesday: 'Math',
    thursday: 'Science',
    friday: 'English'
  },
  {
    time: '1:45 PM',
    monday: 'Break',
    tuesday: 'Break',
    wednesday: 'Break',
    thursday: 'Break',
    friday: 'Break'
  },
  {
    time: '2:00 PM',
    monday: 'Science',
    tuesday: 'English',
    wednesday: 'History',
    thursday: 'Math',
    friday: 'Science'
  }
];

interface TimetableDisplayProps {
  userType: 'teacher' | 'student';
}

export const TimetableDisplay: React.FC<TimetableDisplayProps> = ({ userType }) => {
  const [viewMode, setViewMode] = useState<'table' | 'image'>('table');

  const getSubjectColor = (subject: string) => {
    const colors = {
      'Math': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      'Science': 'bg-green-500/20 text-green-300 border-green-500/30',
      'English': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      'History': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      'Break': 'bg-gray-500/20 text-gray-300 border-gray-500/30',
      'Lunch': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    };
    return colors[subject as keyof typeof colors] || 'bg-galaksi-glass text-galaksi-white border-galaksi-glass';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display text-galaksi-white mb-2">
            {userType === 'teacher' ? 'Generated Timetable' : 'My Timetable'}
          </h2>
          <p className="text-galaksi-muted">
            {userType === 'teacher' 
              ? 'AI-generated conflict-free schedule' 
              : 'Your weekly class schedule'
            }
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-galaksi-glass rounded-lg p-1">
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('table')}
              className={viewMode === 'table' ? 'bg-gradient-primary text-white' : 'text-galaksi-muted hover:text-galaksi-white'}
            >
              <Grid className="w-4 h-4 mr-2" />
              Table
            </Button>
            <Button
              variant={viewMode === 'image' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('image')}
              className={viewMode === 'image' ? 'bg-gradient-primary text-white' : 'text-galaksi-muted hover:text-galaksi-white'}
            >
              <Image className="w-4 h-4 mr-2" />
              Visual
            </Button>
          </div>
          
          <Button
            variant="outline"
            className="neumorphic-soft border-galaksi-glass text-galaksi-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {viewMode === 'table' ? (
        /* Table View */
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
                {sampleTimetable.map((slot, index) => (
                  <tr key={index} className="border-b border-galaksi-glass/50 hover:bg-galaksi-glass/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-galaksi-white font-medium">
                        <Clock className="w-4 h-4 text-galaksi-accent1" />
                        {slot.time}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={getSubjectColor(slot.monday)}>{slot.monday}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={getSubjectColor(slot.tuesday)}>{slot.tuesday}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={getSubjectColor(slot.wednesday)}>{slot.wednesday}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={getSubjectColor(slot.thursday)}>{slot.thursday}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge className={getSubjectColor(slot.friday)}>{slot.friday}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        /* Visual/Image View */
        <Card className="neumorphic p-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-galaksi-white mb-4">Visual Timetable</h3>
            <p className="text-galaksi-muted mb-8">
              Generate a visual representation of your timetable for better accessibility
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                <Card key={day} className="neumorphic-soft p-4">
                  <h4 className="font-semibold text-galaksi-white mb-3">{day}</h4>
                  <div className="space-y-2">
                    {sampleTimetable.slice(0, 3).map((slot, i) => (
                      <div key={i} className="text-xs">
                        <div className="text-galaksi-muted">{slot.time}</div>
                        <Badge className={`text-xs ${getSubjectColor(slot[day.toLowerCase() as keyof TimeSlot])}`}>
                          {slot[day.toLowerCase() as keyof TimeSlot]}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
            
            <Button className="bg-gradient-primary hover:opacity-90 text-white">
              <Image className="w-4 h-4 mr-2" />
              Generate Visual Timetable
            </Button>
          </div>
        </Card>
      )}

      {/* Stats for Teachers */}
      {userType === 'teacher' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="neumorphic-soft p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-galaksi-white">0</p>
                <p className="text-galaksi-muted text-sm">Schedule Conflicts</p>
              </div>
            </div>
          </Card>
          
          <Card className="neumorphic-soft p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-galaksi-white">5</p>
                <p className="text-galaksi-muted text-sm">Classrooms Used</p>
              </div>
            </div>
          </Card>
          
          <Card className="neumorphic-soft p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-galaksi-white">12</p>
                <p className="text-galaksi-muted text-sm">Teachers Scheduled</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};