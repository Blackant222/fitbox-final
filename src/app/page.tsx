
"use client";

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import CaloriesOverview from '@/components/dashboard/calories-overview';
import StatCard from '@/components/dashboard/stat-card';
import { Dumbbell, Flame, Trophy, Lightbulb, Pizza, Award, Bot, ArrowRight } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { UserOnboardingData } from '@/lib/types';
import UpdateProfileModal from '@/components/dashboard/update-profile-modal';
import { type WeeklyWorkoutPlanOutputSchema } from '@/ai/prompts/ai-workout-plan-generator.prompt';

const userAvatar: ImagePlaceholder | undefined = PlaceHolderImages.find(
  (p) => p.id === 'user-avatar'
);

const recentActivities = [
  {
    icon: Pizza,
    title: 'وعده غذایی ثبت شد',
    details: 'ناهار: ۴۵۰ کیلوکالری',
    time: '۱ ساعت پیش',
    href: '/nutrition',
  },
  {
    icon: Trophy,
    title: 'چالش روز ۳ انجام شد',
    details: 'چالش ۳۰ روزه تناسب اندام',
    time: '۳ ساعت پیش',
    href: '/challenges',
  },
  {
    icon: Dumbbell,
    title: 'تمرین قدرتی',
    details: '۳ ست، ۱۰ تکرار پرس سینه',
    time: 'دیروز',
    href: '/workouts',
  },
];

const aiTips = [
  'عالیه علی! برای امروز یک کشش ۱۰ دقیقه‌ای رو امتحان کن!',
  'برای افزایش انگیزه، یک هدف کوچک و قابل دستیابی برای این هفته تعیین کنید.',
  'نوشیدن آب کافی در طول روز به بهبود عملکرد ورزشی شما کمک می‌کند.',
];

const myTeams = [
    { id: '1', name: 'تیم قهرمانان', userScore: 1250, rank: 1, avatar: "https://picsum.photos/seed/team1/100/100" },
    { id: '2', name: "جنگجویان آخر هفته", userScore: 850, rank: 3, avatar: "https://picsum.photos/seed/team2/100/100" },
];


export default function DashboardPage() {
    const { toast } = useToast();
    const [userData, setUserData] = React.useState<UserOnboardingData | null>(null);
    const [workoutPlan, setWorkoutPlan] = React.useState<WeeklyWorkoutPlanOutputSchema | null>(null);
    const [isUpdateModalOpen, setUpdateModalOpen] = React.useState(false);

    React.useEffect(() => {
        const storedUserData = localStorage.getItem('userData');
        if (storedUserData) {
            const parsedData: UserOnboardingData = JSON.parse(storedUserData);
            setUserData(parsedData);

            const lastUpdateCheck = localStorage.getItem('lastUpdateCheck');
            const now = new Date().getTime();
            const oneWeek = 7 * 24 * 60 * 60 * 1000;

            if (!lastUpdateCheck || (now - parseInt(lastUpdateCheck, 10)) > oneWeek) {
                setUpdateModalOpen(true);
            }
        }
        
        const storedWorkoutPlan = localStorage.getItem('workoutPlan');
        if (storedWorkoutPlan) {
            setWorkoutPlan(JSON.parse(storedWorkoutPlan));
        }

    }, []);
    
    const handleModalClose = (action: 'updated' | 'snoozed' | 'skipped') => {
        setUpdateModalOpen(false);
        const now = new Date().getTime();
        
        if (action === 'updated') {
            toast({
                title: "پروفایل شما به‌روز شد!",
                description: "توصیه‌های شما مجدداً محاسبه خواهند شد.",
            });
            localStorage.setItem('lastUpdateCheck', now.toString());
             const storedUserData = localStorage.getItem('userData');
             if(storedUserData) setUserData(JSON.parse(storedUserData));
        } else if (action === 'snoozed') {
            const tomorrow = now + (24 * 60 * 60 * 1000);
            localStorage.setItem('lastUpdateCheck', tomorrow.toString());
        } else { // skipped
             localStorage.setItem('lastUpdateCheck', now.toString());
        }
    };


  return (
    <>
    {userData && <UpdateProfileModal isOpen={isUpdateModalOpen} onClose={handleModalClose} userData={userData} />}
    <div className="flex flex-col gap-4 p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">سلام، {userData?.name || 'کاربر'}!</h1>
          <p className="text-muted-foreground">امروز برای موفقیت آماده‌ای؟</p>
        </div>
        <Avatar className="h-12 w-12">
           {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User avatar" />}
          <AvatarFallback>{userData?.name?.charAt(0) || 'U'}</AvatarFallback>
        </Avatar>
      </div>

      <div className="grid grid-cols-2 grid-rows-auto gap-4">
        <div className="col-span-2">
           <CaloriesOverview />
        </div>
        <StatCard
          title="حجم تمرین"
          value="۱۲۰۰ کیلوگرم"
          icon={Flame}
          footer="این هفته"
          color="text-orange-400"
          className="col-span-1"
        >
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                <Award className="w-4 h-4 text-yellow-400" />
                <span>۳ روز متوالی</span>
            </div>
        </StatCard>
        <StatCard
          title="چالش فعال"
          value="روز ۵/۳۰"
          icon={Trophy}
          footer="چالش ۳۰ روزه"
          color="text-yellow-400"
          className="col-span-1"
        >
            <Progress value={(5/30)*100} className="mt-2 h-2" />
        </StatCard>

        <div className="col-span-2">
            <Link href="/workouts/ai-coach">
              <Card className="glass-card bg-primary/10 border-primary/30 hover:bg-primary/20 transition-colors">
                 {workoutPlan ? (
                    <>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Bot className="text-primary" />
                          برنامه تمرینی امروز
                        </CardTitle>
                        <CardDescription>روز {new Date().getDay() + 1} از ۷</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="font-semibold text-lg">{workoutPlan.plan[new Date().getDay()].focus}</p>
                        <p className="text-sm text-muted-foreground mb-4">{workoutPlan.plan[new Date().getDay()].exercises.length} حرکت</p>
                        <Button className="w-full">
                           مشاهده برنامه کامل
                           <ArrowRight className="mr-2 h-4 w-4" />
                        </Button>
                      </CardContent>
                    </>
                 ) : (
                    <>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <Bot className="text-primary" />
                          مربی هوش مصنوعی
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">برنامه تمرینی ۷ روزه شخصی خود را بر اساس اهداف و سطح آمادگی‌تان دریافت کنید.</p>
                        <Button className="w-full">ساختن برنامه من</Button>
                      </CardContent>
                    </>
                 )}
              </Card>
            </Link>
        </div>

        <div className="col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>تیم‌های من</span>
                  <Link href="/teams" className="text-sm font-normal text-primary hover:underline">
                    مشاهده همه
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {myTeams.map(team => (
                  <Link href={`/teams/${team.id}`} key={team.id}>
                    <div className="flex items-center justify-between p-2 -m-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={team.avatar} />
                          <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{team.name}</p>
                          <p className="text-sm text-muted-foreground">امتیاز شما: <span className="text-primary font-bold">{team.userScore}</span></p>
                        </div>
                      </div>
                      <div className="text-center">
                          <p className="text-xs text-muted-foreground">رتبه</p>
                          <p className="font-bold text-lg">{team.rank}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
        </div>
        
        <Card className="glass-card col-span-2 flex flex-col items-center justify-center text-center p-4">
            <div className="flex items-center gap-2">
                <Lightbulb className="text-yellow-400" />
                <h3 className="font-semibold">نکته هوش مصنوعی</h3>
            </div>
            <p className="text-sm text-muted-foreground mt-2">{aiTips[0]}</p>
        </Card>
      </div>
      
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>فعالیت‌های اخیر</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <Link href={activity.href} key={index} className="flex items-start gap-4 transition-colors hover:bg-muted/50 p-2 rounded-lg -m-2">
                <div className="bg-muted rounded-full p-2">
                  <activity.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.details}</p>
                </div>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</p>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
    </>
  );
}
