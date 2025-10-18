
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Lightbulb, User, Users, Share2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

const challengeData = {
    id: '1',
    title: 'چالش ۳۰ روزه هسته',
    day: 5,
    totalDays: 30,
    tasks: [
        { id: 't1', text: 'پلانک - ۳۰ ثانیه', done: true },
        { id: 't2', text: 'کرانچ دوچرخه - ۲۰ تکرار', done: true },
        { id: 't3', text: 'بالا آوردن پا - ۱۵ تکرار', done: false },
    ],
    aiTip: "عالیه! عضلات شکمت رو در تمام طول پلانک منقبض نگه دار تا بیشترین نتیجه رو بگیری.",
    isTeam: false,
};

const teamLeaderboard = [
    { id: 'u1', name: 'علی', score: 450, avatar: 'https://picsum.photos/seed/user1/40/40' },
    { id: 'u2', name: 'سارا', score: 420, avatar: 'https://picsum.photos/seed/user2/40/40' },
    { id: 'u3', name: 'رضا', score: 380, avatar: 'https://picsum.photos/seed/user3/40/40' },
]


export default function ChallengeDetailPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [tasks, setTasks] = useState(challengeData.tasks);

  const handleTaskToggle = (taskId: string) => {
    setTasks(currentTasks => {
        const newTasks = currentTasks.map(task =>
            task.id === taskId ? { ...task, done: !task.done } : task
        );
        // check if all tasks are done
        if (newTasks.every(t => t.done)) {
            toast({
                title: "تبریک! 🎉",
                description: "تمام وظایف امروز رو انجام دادی!",
            });
        }
        return newTasks;
    });
  };
  
  const tasksDone = tasks.filter(t => t.done).length;
  const totalTasks = tasks.length;
  const dayProgress = (tasksDone / totalTasks) * 100;


  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold truncate mx-2">{challengeData.title}</h1>
        <Button variant="ghost" size="icon">
            <Share2 className="h-5 w-5" />
        </Button>
      </div>
      
      <Card className="glass-card">
        <CardHeader>
            <CardTitle>روز {challengeData.day} از {challengeData.totalDays}</CardTitle>
            <CardDescription>پیشرفت کلی شما در چالش</CardDescription>
        </CardHeader>
        <CardContent>
            <Progress value={(challengeData.day / challengeData.totalDays) * 100} className="h-2" />
        </CardContent>
      </Card>
      
      <Card className="glass-card">
        <CardHeader>
            <CardTitle>وظایف امروز</CardTitle>
            <CardDescription>
                {tasksDone} از {totalTasks} وظیفه انجام شده
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
             <Progress value={dayProgress} className="h-1" />
            {tasks.map(task => (
                <div key={task.id} className="flex items-center space-x-3 space-x-reverse">
                    <Checkbox id={task.id} checked={task.done} onCheckedChange={() => handleTaskToggle(task.id)} className="h-6 w-6"/>
                    <label htmlFor={task.id} className={`flex-1 text-sm font-medium leading-none ${task.done ? 'line-through text-muted-foreground' : ''}`}>
                       {task.text}
                    </label>
                </div>
            ))}
        </CardContent>
      </Card>
      
      <Card className="glass-card bg-primary/10 border-primary/20">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg"><Lightbulb className="text-yellow-400"/> نکته هوش مصنوعی</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground italic">"{challengeData.aiTip}"</p>
        </CardContent>
      </Card>

      {challengeData.isTeam && (
          <Card className="glass-card">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Users /> جدول امتیازات تیم</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                  {teamLeaderboard.map((member, index) => (
                      <div key={member.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="font-bold w-6 text-center">{index + 1}</span>
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={member.avatar} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{member.name}</span>
                          </div>
                           <span className="font-semibold text-primary">{member.score} امتیاز</span>
                      </div>
                  ))}
              </CardContent>
          </Card>
      )}

    </div>
  );
}
