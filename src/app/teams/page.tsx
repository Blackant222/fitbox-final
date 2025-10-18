
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Plus, QrCode, UserPlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

const myTeams = [
  { id: 1, name: "تیم قهرمانان", members: 5, rank: 1, progress: 80, avatar: "https://picsum.photos/seed/team1/100/100" },
  { id: 2, name: "جنگجویان آخر هفته", members: 3, rank: 3, progress: 45, avatar: "https://picsum.photos/seed/team2/100/100" },
];

const suggestedTeams = [
    { id: 3, name: "دوستان فیتنس", members: 8, avatar: "https://picsum.photos/seed/team3/100/100" },
    { id: 4, name: "همکاران فعال", members: 12, avatar: "https://picsum.photos/seed/team4/100/100" },
]

export default function TeamsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">تیم‌ها</h1>
        <Button variant="ghost">
            <Plus className="ml-2 h-4 w-4" />
            ایجاد تیم
        </Button>
      </div>
      
      <Card className="glass-card">
          <CardHeader>
              <CardTitle>تیم‌های من</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
              {myTeams.map(team => (
                  <Card key={team.id} className="p-4 flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                          <AvatarImage src={team.avatar} />
                          <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                          <div className="flex justify-between items-start">
                              <p className="font-semibold">{team.name}</p>
                              <p className="text-sm text-muted-foreground">رتبه: <span className="font-bold text-primary">{team.rank}</span></p>
                          </div>
                          <p className="text-xs text-muted-foreground">{team.members} عضو</p>
                          <Progress value={team.progress} className="h-2 mt-2" />
                      </div>
                  </Card>
              ))}
          </CardContent>
      </Card>

      <Card className="glass-card">
          <CardHeader>
              <CardTitle>پیوستن به تیم</CardTitle>
              <CardDescription>یک تیم جدید پیدا کنید یا با کد به آن ملحق شوید.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-2">
              <Button className="flex-1">
                  <UserPlus className="ml-2" />
                  جستجوی تیم
              </Button>
              <Button variant="outline" className="flex-1">
                  <QrCode className="ml-2" />
                  اسکن کد QR
              </Button>
          </CardContent>
      </Card>
      
       <Card className="glass-card">
          <CardHeader>
              <CardTitle>تیم‌های پیشنهادی</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
              {suggestedTeams.map(team => (
                  <div key={team.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar>
                            <AvatarImage src={team.avatar} />
                            <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{team.name}</p>
                            <p className="text-sm text-muted-foreground">{team.members} عضو</p>
                        </div>
                      </div>
                      <Button size="sm">پیوستن</Button>
                  </div>
              ))}
          </CardContent>
      </Card>

    </div>
  );
}
