
"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Filter, Flame, Plus, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const challenges = [
  {
    id: '1',
    title: 'چالش ۳۰ روزه هسته',
    type: 'personal',
    difficulty: 'medium',
    progress: 5,
    total: 30,
    icon: Flame,
    color: 'text-orange-400',
  },
  {
    id: '2',
    title: 'سم‌زدایی از قند',
    type: 'personal',
    difficulty: 'hard',
    progress: 10,
    total: 21,
    icon: Award,
     color: 'text-green-400',
  },
    {
    id: '3',
    title: 'چالش تیمی قدم‌ها',
    type: 'team',
    difficulty: 'easy',
    progress: 60,
    total: 100,
    icon: Users,
    color: 'text-blue-400',
  },
    {
    id: '4',
    title: 'تمرینات ۵ دقیقه‌ای دفتر',
    type: 'personal',
    difficulty: 'easy',
    progress: 2,
    total: 7,
    icon: Zap,
    color: 'text-yellow-400',
  },
];

const activeChallenge = challenges[0];

export default function ChallengesPage() {
  const [typeFilter, setTypeFilter] = useState({ personal: true, team: true });
  const [difficultyFilter, setDifficultyFilter] = useState({ easy: true, medium: true, hard: true });

  const filteredChallenges = challenges.filter(c => {
      const typeMatch = (typeFilter.personal && c.type === 'personal') || (typeFilter.team && c.type === 'team');
      const difficultyMatch = (difficultyFilter.easy && c.difficulty === 'easy') || (difficultyFilter.medium && c.difficulty === 'medium') || (difficultyFilter.hard && c.difficulty === 'hard');
      return typeMatch && difficultyMatch;
  });

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 relative space-y-6">
       <Card className="glass-card mb-6 border-primary/30 bg-primary/10">
        <CardHeader>
          <CardTitle>چالش فعال شما</CardTitle>
           <CardDescription>{activeChallenge.title}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary">روز {activeChallenge.progress} از {activeChallenge.total}</span>
            <span className="text-sm font-bold text-primary">%{Math.round((activeChallenge.progress / activeChallenge.total) * 100)}</span>
          </div>
          <Progress value={(activeChallenge.progress / activeChallenge.total) * 100} className="h-2" />
           <Button asChild className="w-full mt-4">
               <Link href={`/challenges/${activeChallenge.id}`}>مشاهده چالش</Link>
            </Button>
        </CardContent>
      </Card>

      <Link href="/teams">
        <Card className="glass-card hover:bg-muted/30 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between p-4">
                <div className="space-y-1">
                    <CardTitle className="text-lg">چالش‌های تیمی</CardTitle>
                    <CardDescription>با دوستان خود رقابت کنید و به اهداف مشترک برسید.</CardDescription>
                </div>
                <Users className="h-8 w-8 text-blue-400" />
            </CardHeader>
        </Card>
      </Link>
      
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">کاوش در چالش‌ها</h2>
        <DropdownMenu dir="rtl">
          <DropdownMenuTrigger asChild>
             <Button variant="ghost" size="sm">
                <Filter className="h-4 w-4 ml-1" />
                فیلتر
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>نوع چالش</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={typeFilter.personal}
              onCheckedChange={(checked) => setTypeFilter(prev => ({...prev, personal: !!checked}))}
            >
              شخصی
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={typeFilter.team}
               onCheckedChange={(checked) => setTypeFilter(prev => ({...prev, team: !!checked}))}
            >
              تیمی
            </DropdownMenuCheckboxItem>
             <DropdownMenuLabel className="mt-2">سختی</DropdownMenuLabel>
            <DropdownMenuSeparator />
             <DropdownMenuCheckboxItem
              checked={difficultyFilter.easy}
               onCheckedChange={(checked) => setDifficultyFilter(prev => ({...prev, easy: !!checked}))}
            >
              آسان
            </DropdownMenuCheckboxItem>
             <DropdownMenuCheckboxItem
              checked={difficultyFilter.medium}
              onCheckedChange={(checked) => setDifficultyFilter(prev => ({...prev, medium: !!checked}))}
            >
              متوسط
            </DropdownMenuCheckboxItem>
             <DropdownMenuCheckboxItem
              checked={difficultyFilter.hard}
              onCheckedChange={(checked) => setDifficultyFilter(prev => ({...prev, hard: !!checked}))}
            >
              سخت
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredChallenges.map(challenge => (
          <Link href={`/challenges/${challenge.id}`} key={challenge.id}>
            <Card className="glass-card hover:bg-muted/30 transition-colors h-full flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{challenge.title}</CardTitle>
                  <challenge.icon className={`h-6 w-6 ${challenge.color}`} />
                </div>
                <CardDescription className="capitalize">
                    {challenge.type === 'team' ? 'تیمی' : 'شخصی'} &middot; {
                        challenge.difficulty === 'easy' ? 'آسان' :
                        challenge.difficulty === 'medium' ? 'متوسط' : 'سخت'
                    }
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-end">
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>پیشرفت</span>
                       <span>روز {challenge.progress}/{challenge.total}</span>
                  </div>
                 <Progress value={(challenge.progress / challenge.total) * 100} className="h-1.5 mt-1" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Link href="/challenges/new">
        <Button
          size="icon"
          className="fixed bottom-24 right-6 z-50 rounded-full h-16 w-16 bg-accent text-accent-foreground shadow-2xl hover:bg-accent/90 transition-transform duration-300 active:scale-95"
        >
          <Plus className="h-8 w-8" />
          <span className="sr-only">شروع چالش جدید</span>
        </Button>
      </Link>
    </div>
  );
}
