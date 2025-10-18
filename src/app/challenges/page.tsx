
"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Filter, Flame, Plus, Users, Zap, Bot, Star, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock data, in a real app this would come from Firestore
const featuredChallenges = [
  {
    id: '1',
    title: 'چالش ۳۰ روزه هسته',
    type: 'personal',
    difficulty: 'medium',
    progress: 5,
    total: 30,
    icon: Flame,
    color: 'text-orange-400',
    description: 'مرکز بدن خود را در ۳۰ روز تقویت کنید.',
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
    description: 'عادات قندی خود را برای سلامتی بهتر کنار بگذارید.',
  },
];

const teamChallenges = [
    {
    id: '3',
    title: 'چالش تیمی قدم‌ها',
    type: 'team',
    difficulty: 'easy',
    progress: 60,
    total: 100,
    icon: Users,
    color: 'text-blue-400',
    description: 'با تیم خود برای رسیدن به ۱ میلیون قدم رقابت کنید.'
  },
];

const myChallenges = [
    {
    id: '4',
    title: 'تمرینات ۵ دقیقه‌ای دفتر',
    type: 'personal',
    difficulty: 'easy',
    progress: 2,
    total: 7,
    icon: Bot,
    color: 'text-purple-400',
    description: 'یک چالش سریع و موثر که توسط هوش مصنوعی برای شما ساخته شده.'
  },
]

export default function ChallengesPage() {

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 relative space-y-6">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">چالش‌ها</h1>
            <Button asChild>
                <Link href="/challenges/new">
                    <Plus className="ml-2 h-4 w-4" />
                    ساختن چالش
                </Link>
            </Button>
        </div>
        
        <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="personal">شخصی</TabsTrigger>
                <TabsTrigger value="team">تیمی</TabsTrigger>
            </TabsList>
            <TabsContent value="personal" className="space-y-6 mt-4">
                <Section title="چالش‌های ویژه" icon={Star} challenges={featuredChallenges} />
                <Section title="چالش‌های شخصی شما" icon={Bot} challenges={myChallenges} />
            </TabsContent>
             <TabsContent value="team" className="space-y-6 mt-4">
                 <Link href="/teams/new">
                    <Card className="glass-card hover:bg-muted/30 transition-colors cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between p-4">
                            <div className="space-y-1">
                                <CardTitle className="text-lg">ایجاد یا پیوستن به تیم</CardTitle>
                                <CardDescription>با دوستان خود رقابت کنید و به اهداف مشترک برسید.</CardDescription>
                            </div>
                            <UserPlus className="h-8 w-8 text-blue-400" />
                        </CardHeader>
                    </Card>
                  </Link>
                <Section title="چالش‌های تیمی" icon={Users} challenges={teamChallenges} />
            </TabsContent>
        </Tabs>
    </div>
  );
}


interface SectionProps {
    title: string;
    icon: React.ElementType;
    challenges: typeof featuredChallenges;
}

function Section({ title, icon: Icon, challenges }: SectionProps) {
    if (challenges.length === 0) return null;
    return (
        <div>
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Icon className="h-5 w-5 text-primary" />
                {title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {challenges.map(challenge => (
                  <Link href={`/challenges/${challenge.id}`} key={challenge.id}>
                    <Card className="glass-card hover:bg-muted/30 transition-colors h-full flex flex-col">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{challenge.title}</CardTitle>
                          <challenge.icon className={`h-6 w-6 ${challenge.color}`} />
                        </div>
                        <CardDescription className="line-clamp-2 pt-1">{challenge.description}</CardDescription>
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
        </div>
    )
}
