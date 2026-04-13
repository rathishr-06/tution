import { useState } from 'react';
import { 
  Search, 
  Plus, 
  Users, 
  Clock, 
  User, 
  ChevronRight,
  BookOpen,
  FileText,
  CheckSquare
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockBatches } from '@/lib/mock-data';

export function Batches() {
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBatches = mockBatches.filter(batch => 
    batch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    batch.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedBatch) {
    const batch = mockBatches.find(b => b.id === selectedBatch);
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setSelectedBatch(null)}>
            <ChevronRight className="h-4 w-4 rotate-180 mr-1" /> Back to Batches
          </Button>
          <h2 className="text-2xl font-bold">{batch?.name}</h2>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-none shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Teacher</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{batch?.teacher}</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Timing</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{batch?.timing}</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Students</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{batch?.studentCount} Enrolled</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates from this batch</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: 'New material uploaded', time: '2 hours ago', icon: FileText },
                    { action: 'Attendance marked for today', time: '5 hours ago', icon: CheckSquare },
                    { action: 'New task assigned: Algebra Quiz', time: 'Yesterday', icon: BookOpen },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                        <item.icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{item.action}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tasks" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Assigned Tasks</h3>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" /> Create Task
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Algebra Practice Set', due: 'Apr 12', status: 'Active', submissions: '18/25' },
                { title: 'Geometry Quiz', due: 'Apr 15', status: 'Upcoming', submissions: '0/25' },
              ].map((task, i) => (
                <Card key={i} className="border-none shadow-sm">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">{task.title}</CardTitle>
                      <Badge variant={task.status === 'Active' ? 'default' : 'secondary'}>{task.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Due: {task.due}</span>
                      <span>{task.submissions} Submissions</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="ghost" size="sm" className="w-full">View Details</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="materials" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Study Materials</h3>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" /> Upload File
              </Button>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Chapter 1: Linear Equations.pdf', size: '2.4 MB', type: 'PDF' },
                { name: 'Practice Worksheet - Week 4.docx', size: '1.1 MB', type: 'DOCX' },
                { name: 'Formula Sheet - Trigonometry.pdf', size: '450 KB', type: 'PDF' },
              ].map((file, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg bg-card">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size} • {file.type}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">Download</Button>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search batches..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Create Batch
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBatches.map((batch) => (
          <Card 
            key={batch.id} 
            className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => setSelectedBatch(batch.id)}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <Badge variant="outline" className="mb-2">{batch.subject}</Badge>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <CardTitle>{batch.name}</CardTitle>
              <CardDescription>{batch.teacher}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {batch.timing}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {batch.studentCount} Students
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 bg-muted/10">
              <div className="flex justify-between w-full text-xs text-muted-foreground">
                <span>Next Class: Tomorrow</span>
                <span className="text-primary font-medium">View Details</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
