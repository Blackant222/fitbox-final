
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, Send, Smile, Trophy, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

const teamData = {
  id: '1',
  name: 'تیم قهرمانان',
  goal: 'چالش ۱۰,۰۰۰ قدم روزانه',
  progress: 80,
  members: [
    { id: 'u1', name: 'علی', score: 1250, avatar: 'https://picsum.photos/seed/user1/40/40' },
    { id: 'u2', name: 'سارا', score: 1180, avatar: 'https://picsum.photos/seed/user2/40/40' },
    { id: 'u3', name: 'رضا', score: 1100, avatar: 'https://picsum.photos/seed/user3/40/40' },
    { id: 'u4', name: 'مریم', score: 950, avatar: 'https://picsum.photos/seed/user4/40/40' },
    { id: 'u5', name: 'نیما', score: 800, avatar: 'https://picsum.photos/seed/user5/40/40' },
  ],
  chat: [
    { id: 'c1', userId: 'u2', text: 'بچه‌ها امروز عالی بودید! 💪', timestamp: '۱۰:۳۰' },
    { id: 'c2', userId: 'u1', text: 'مرسی سارا! تو هم همینطور. فردا بیشترم میریم.', timestamp: '۱۰:۳۲' },
    { id: 'c3', userId: 'u3', text: 'پایه‌ام!', timestamp: '۱۰:۳۵' },
  ],
};


export default function TeamDetailPage() {
  const router = useRouter();
  const [message, setMessage] = useState('');

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold truncate mx-2">{teamData.name}</h1>
        <Button variant="ghost" size="icon">
            <Users className="h-5 w-5" />
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>{teamData.goal}</CardTitle>
          <CardDescription>پیشرفت کلی تیم</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={teamData.progress} className="h-2" />
          <p className="text-center text-sm text-muted-foreground mt-2">{teamData.progress}% تکمیل شده</p>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Trophy className="text-yellow-400" /> جدول امتیازات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {teamData.members.map((member, index) => (
              <div key={member.id} className="flex items-center justify-between hover:bg-muted/50 p-2 -m-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="font-bold w-6 text-center text-muted-foreground">{index + 1}</span>
                  <Avatar className="h-9 w-9">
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

        <Card className="glass-card flex flex-col h-[500px]">
          <CardHeader>
            <CardTitle>چت گروهی</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {teamData.chat.map((msg) => {
                  const member = teamData.members.find(m => m.id === msg.userId);
                  const isMe = msg.userId === 'u1'; // Assuming 'u1' is the current user
                  return (
                    <div key={msg.id} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                      {!isMe && member && (
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${isMe ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-muted rounded-bl-none'}`}>
                        <p className="text-sm">{msg.text}</p>
                         <p className={`text-xs mt-1 ${isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.timestamp}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
            <div className="p-4 border-t">
              <div className="relative">
                <Input 
                  placeholder="پیام خود را بنویسید..." 
                  dir="rtl" 
                  className="pr-10" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                  <Smile className="h-5 w-5 text-muted-foreground" />
                </Button>
                 <Button variant="ghost" size="icon" className="absolute left-1 top-1/2 -translate-y-1/2 h-8 w-8">
                  <Send className="h-5 w-5 text-primary" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

