import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Calendar, Edit3 } from 'lucide-react';
import { Task, TodoItem } from '@/contexts/TimeTrackingContext';
import { formatDuration, formatTime, formatDate } from '@/utils/timeUtil';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MarkdownDisplay } from '@/components/MarkdownDisplay';
import { ArchiveConfirmDialog } from '@/components/ArchiveConfirmDialog';

interface DaySummaryProps {
  tasks: Task[];
  totalDuration: number;
  dayStartTime: Date;
  currentTask: Task | null;
  todoItems: TodoItem[];
  onPostDay: (notes?: string) => void;
}

export const DaySummary: React.FC<DaySummaryProps> = ({
  tasks,
  totalDuration,
  dayStartTime,
  currentTask,
  todoItems,
  onPostDay
}) => {
  const [notes, setNotes] = useState("");
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handlePostClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirm = (dialogNotes?: string) => {
    const finalNotes = dialogNotes || notes.trim() || undefined;
    onPostDay(finalNotes);
    setShowConfirmDialog(false);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-green-800">
            <Calendar className="w-5 h-5" />
            <span>Day Complete!</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-sm text-gray-600">
              <p>{formatDate(dayStartTime)}</p>
              <p>Started at {formatTime(dayStartTime)}</p>
            </div>

            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">
                {formatDuration(totalDuration)}
              </span>
              <span className="text-gray-600">total time</span>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Tasks completed:</h4>
              <div className="space-y-1">
                {tasks.map((task) => (
                  <div key={task.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{task.title}</span>
                    <span className="text-gray-600">
                      {formatDuration(task.duration || 0)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Edit3 className="w-4 h-4" />
                归档备注 (可选)
              </Label>
              <Tabs defaultValue="edit" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="edit">编辑</TabsTrigger>
                  <TabsTrigger value="preview">预览</TabsTrigger>
                </TabsList>
                <TabsContent value="edit">
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="添加关于今天的备注 (支持 Markdown)..."
                    className="min-h-[80px] resize-none"
                  />
                </TabsContent>
                <TabsContent value="preview">
                  <div className="w-full min-h-[80px] p-3 border rounded-md bg-background">
                    {notes ? (
                      <MarkdownDisplay content={notes} />
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        暂无备注可预览
                      </p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <Button
              onClick={handlePostClick}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              Post Time to Archive
            </Button>
          </div>
        </CardContent>
      </Card>

      <ArchiveConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirm}
        currentTask={currentTask}
        tasks={tasks}
        todoItems={todoItems}
        dayStartTime={dayStartTime}
      />
    </div>
  );
};
