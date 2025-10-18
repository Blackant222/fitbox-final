
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Lightbulb, Share2, Loader2, AlertTriangle, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { type PersonalizedFitnessChallengesOutput } from '@/ai/flows/personalized-fitness-challenges';

type Challenge = PersonalizedFitnessChallengesOutput & {
    id: string;
    progress?: number;
    total?: number;
};

// Mock data, in a real app this would come from Firestore
const teamLeaderboard = [
    { id: 'u1', name: 'علی', score: 450, avatar: 'https://picsum.photos/seed/user1/40/40' },
    { id: 'u2', name: 'سارا', score: 420, avatar: 'https://picsum.photos/seed/user2/40/40' },
    { id: 'u3', name: 'رضا', score: 380, avatar: 'https://picsum.photos/seed/user3/40/40' },
]


export default function ChallengeDetailPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [tasks, setTasks] = useState<{ id: string, text: string, done: boolean }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Retrieve the challenge data from sessionStorage
    const storedChallenge = sessionStorage.getItem('selectedChallenge');
    if (storedChallenge) {
        const parsedChallenge: Challenge = JSON.parse(storedChallenge);
        setChallenge(parsedChallenge);
        const initialTasks = parsedChallenge.dailyActivities.map((activity, index) => ({
            id: `task-${index}`,
            text: activity,
            done: false,
        }));
        setTasks(initialTasks);
    }
    setLoading(false);
  }, []);

  const handleTaskToggle = (taskId: string) => {
    setTasks(currentTasks => {
        const newTasks = currentTasks.map(task =>
            task.id === taskId ? { ...task, done: !task.done } : task
        );
        if (newTasks.every(t => t.done)) {
            toast({
                title: "تبریک! 🎉",
                description: "تمام وظایف امروز رو انجام دادی!",
            });
        }
        return newTasks;
    });
  };
  
  if (loading) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (!challenge) {
      return (
          <div className="container mx-auto p-4 text-center">
              <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>خطا</AlertTitle>
                  <CardDescription>چالش مورد نظر یافت نشد. ممکن است منقضی شده باشد.</CardDescription>
              </Alert>
              <Button onClick={() => router.back()} className="mt-4">
                  <ArrowLeft className="ml-2 h-4 w-4" /> بازگشت
              </Button>
          </div>
      )
  }

  const tasksDone = tasks.filter(t => t.done).length;
  const totalTasks = tasks.length;
  const dayProgress = totalTasks > 0 ? (tasksDone / totalTasks) * 100 : 0;
  const totalProgress = (challenge.progress || 1) / (challenge.total || 30) * 100;
  const isTeamChallenge = challenge.id.includes('team');


  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold truncate mx-2">{challenge.challengeName}</h1>
        <Button variant="ghost" size="icon">
            <Share2 className="h-5 w-5" />
        </Button>
      </div>
      
      <Card className="glass-card">
        <CardHeader>
            <CardTitle>روز {challenge.progress || 1} از {challenge.total || 30}</CardTitle>
            <CardDescription>پیشرفت کلی شما در چالش</CardDescription>
        </CardHeader>
        <CardContent>
            <Progress value={totalProgress} className="h-2" />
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
            <CardTitle className="flex items-center gap-2 text-lg"><Lightbulb className="text-yellow-400"/> نکته روز</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground italic">"{challenge.challengeDescription}"</p>
        </CardContent>
      </Card>

      {isTeamChallenge && (
          <Card className="glass-card">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Users /> جدول امتیازات تیم</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                  {teamLeaderboard.map((member, index) => (
                      <div key={member.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="font-bold w-6 text-center">{index + 1}</span>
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
