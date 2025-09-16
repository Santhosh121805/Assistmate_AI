import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, 
  Download, 
  Calendar, 
  Users, 
  BookOpen, 
  Settings,
  FileText,
  CheckCircle,
  Brain,
  Edit3
} from 'lucide-react';
import { mockSubjects, mockTeachers, mockRooms, mockSections, generateMockTimetable, GeneratedTimetable } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface TeacherDashboardProps {
  onBack: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    subjects: '5',
    teachers: '6', 
    rooms: '4',
    students: '150',
    sections: '3'
  });
  const [generatedTimetables, setGeneratedTimetables] = useState<GeneratedTimetable[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation process
    setTimeout(() => {
      const timetables = mockSections.map(section => 
        generateMockTimetable(section.name)
      );
      setGeneratedTimetables(timetables);
      setIsGenerating(false);
      toast({
        title: "Timetables Generated Successfully!",
        description: `Generated ${timetables.length} conflict-free timetables using AI optimization.`,
      });
    }, 3000);
  };

  const handleDownloadSingle = (sectionName: string) => {
    setIsDownloading(true);
    setDownloadProgress(0);
    
    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          toast({
            title: "Download Ready!",
            description: `${sectionName}_Timetable_v1.pdf is ready for download.`,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDownloadAll = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    
    // Simulate bulk download
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          toast({
            title: "All Timetables Downloaded!",
            description: "Complete_Timetables_Bundle.zip is ready.",
          });
          return 100;
        }
        return prev + 5;
      });
    }, 300);
  };

  const renderTimetableCard = (timetable: GeneratedTimetable) => (
    <Card key={timetable.section} className="neumorphic-soft p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <Input
              defaultValue={timetable.section}
              className="text-lg font-semibold bg-transparent border-none p-0 h-auto text-galaksi-white"
            />
            <p className="text-sm text-galaksi-muted">Generated Timetable</p>
          </div>
        </div>
        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
          <CheckCircle className="w-3 h-3 mr-1" />
          No Conflicts
        </Badge>
      </div>

      {/* Sample Timetable Preview */}
      <div className="bg-galaksi-glass rounded-lg p-4 mb-4">
        <h4 className="text-galaksi-white font-semibold mb-3">Monday Schedule Preview</h4>
        <div className="space-y-2">
          {timetable.days.Monday?.slice(0, 3).map((slot, index) => (
            <div key={index} className="flex justify-between items-center text-sm">
              <span className="text-galaksi-muted">P{slot.period} ({slot.time})</span>
              <span className="text-galaksi-white">{slot.subject}</span>
              <span className="text-galaksi-muted">{slot.teacher}</span>
              <Badge variant="outline" className="text-xs">Room {slot.room}</Badge>
            </div>
          ))}
          <p className="text-xs text-galaksi-muted italic">+ 3 more periods...</p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 neumorphic-soft border-galaksi-glass text-galaksi-white"
        >
          <Edit3 className="w-4 h-4 mr-2" />
          Edit
        </Button>
        <Button
          onClick={() => handleDownloadSingle(timetable.section)}
          size="sm"
          className="flex-1 bg-gradient-primary hover:opacity-90 text-white"
        >
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>
    </Card>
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
          <h1 className="text-3xl font-display text-galaksi-white">Teacher Dashboard</h1>
        </div>

        {/* Generation Form */}
        <Card className="neumorphic p-8 mb-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-galaksi-white mb-2">AI Timetable Generator</h2>
            <p className="text-galaksi-muted">Enter your requirements and let AI create conflict-free timetables</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
            <div>
              <Label className="text-galaksi-white">Subjects</Label>
              <Input
                value={formData.subjects}
                onChange={(e) => setFormData({...formData, subjects: e.target.value})}
                className="search-pill text-galaksi-white"
                placeholder="5"
              />
            </div>
            <div>
              <Label className="text-galaksi-white">Teachers</Label>
              <Input
                value={formData.teachers}
                onChange={(e) => setFormData({...formData, teachers: e.target.value})}
                className="search-pill text-galaksi-white"
                placeholder="6"
              />
            </div>
            <div>
              <Label className="text-galaksi-white">Classrooms</Label>
              <Input
                value={formData.rooms}
                onChange={(e) => setFormData({...formData, rooms: e.target.value})}
                className="search-pill text-galaksi-white"
                placeholder="4"
              />
            </div>
            <div>
              <Label className="text-galaksi-white">Students</Label>
              <Input
                value={formData.students}
                onChange={(e) => setFormData({...formData, students: e.target.value})}
                className="search-pill text-galaksi-white"
                placeholder="150"
              />
            </div>
            <div>
              <Label className="text-galaksi-white">Sections</Label>
              <Input
                value={formData.sections}
                onChange={(e) => setFormData({...formData, sections: e.target.value})}
                className="search-pill text-galaksi-white"
                placeholder="3"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-gradient-primary hover:opacity-90 text-white px-8 py-3"
            >
              {isGenerating ? (
                <>
                  <Settings className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Generate Timetables
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              className="neumorphic-soft border-galaksi-glass text-galaksi-white px-8 py-3"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload CSV
            </Button>
            
            <Button
              variant="outline"
              className="neumorphic-soft border-galaksi-glass text-galaksi-white px-8 py-3"
            >
              <FileText className="w-4 h-4 mr-2" />
              Preview Timetable
            </Button>
            
            {generatedTimetables.length > 0 && (
              <Button
                onClick={handleDownloadAll}
                disabled={isDownloading}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
              >
                <Download className="w-4 h-4 mr-2" />
                Download All
              </Button>
            )}
          </div>

          {/* Generation Progress */}
          {isGenerating && (
            <div className="mt-6 p-4 bg-galaksi-glass rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <Settings className="w-4 h-4 text-galaksi-accent1 animate-spin" />
                <span className="text-galaksi-white">AI is optimizing your timetables...</span>
              </div>
              <Progress value={66} className="h-2" />
            </div>
          )}

          {/* Download Progress */}
          {isDownloading && (
            <div className="mt-6 p-4 bg-galaksi-glass rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <Download className="w-4 h-4 text-galaksi-accent1" />
                <span className="text-galaksi-white">Preparing downloads...</span>
              </div>
              <Progress value={downloadProgress} className="h-2" />
            </div>
          )}
        </Card>

        {/* Generated Timetables */}
        {generatedTimetables.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold text-galaksi-white mb-6">Generated Timetables</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedTimetables.map(renderTimetableCard)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};