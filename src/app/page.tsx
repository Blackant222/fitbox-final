import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import CaloriesOverview from '@/components/dashboard/calories-overview';
import StatCard from '@/components/dashboard/stat-card';
import { Dumbbell, Flame, Zap, Trophy, Lightbulb, Pizza, Clock } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const userAvatar: ImagePlaceholder | undefined = PlaceHolderImages.find(
  (p) => p.id === 'user-avatar'
);

const recentActivities = [
  {
    icon: Dumbbell,
    title: 'تمرین قدرتی',
    details: '۳ ست، ۱۰ تکرار پرس سینه',
    time: '۵ دقیقه پیش',
  },
  {
    icon: Pizza,
    title: 'ناهار',
    details: 'سالاد مرغ - ۴۵۰ کالری',
    time: '۲ ساعت پیش',
  },
  {
    icon: Clock,
    title: 'شروع روزه',
    details: 'روزه ۱۶:۸',
    time: '۸ ساعت پیش',
  },
];

const aiTips = [
  'برای افزایش انگیزه، یک هدف کوچک و قابل دستیابی برای این هفته تعیین کنید.',
  'نوشیدن آب کافی در طول روز به بهبود عملکرد ورزشی شما کمک می‌کند.',
  'یک پیاده‌روی کوتاه بعد از ناهار می‌تواند به هضم غذا و افزایش انرژی کمک کند.',
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">سلام، کاربر عزیز!</h1>
          <p className="text-muted-foreground">امروز برای موفقیت آماده‌ای؟</p>
        </div>
        <Avatar className="h-12 w-12">
           {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User avatar" />}
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="md:col-span-2 lg:col-span-2">
           <CaloriesOverview />
        </div>
        <StatCard
          title="روند تمرین"
          value="۱۲ روز"
          icon={Flame}
          footer="عالی ادامه بده!"
          color="text-orange-400"
        />
        <StatCard
          title="چالش فعال"
          value="۷۵٪"
          icon={Trophy}
          footer="چالش ۳۰ روزه"
          color="text-yellow-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card className="glass-card h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="text-yellow-400" />
                  نکته روز
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Carousel
                  opts={{
                    align: 'start',
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {aiTips.map((tip, index) => (
                      <CarouselItem key={index} className="flex items-center justify-center text-center p-6">
                        <p className="text-lg font-medium">{tip}</p>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="start-0" />
                  <CarouselNext className="end-0" />
                </Carousel>
              </CardContent>
            </Card>
        </div>
        <StatCard
          title="وضعیت روزه"
          value="۳:۴۵:۱۰"
          icon={Clock}
          footer="مانده تا پایان"
          color="text-purple-400"
        >
          <Button variant="outline" size="sm" className="mt-4">
            پایان روزه
          </Button>
        </StatCard>
      </div>
      
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>فعالیت‌های اخیر</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="bg-muted rounded-full p-2">
                  <activity.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.details}</p>
                </div>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
