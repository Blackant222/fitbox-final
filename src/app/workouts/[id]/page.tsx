
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Share, Trash } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

// Mock data
const workoutData = {
  '1': {
    title: 'پرس سینه',
    date: '1403/07/26',
    details: [
      { exercise: 'پرس سینه', sets: 3, reps: 10, weight: 80 },
      { exercise: 'بالا سینه دمبل', sets: 3, reps: 12, weight: 25 },
      { exercise: 'پروانه دستگاه', sets: 4, reps: 15, weight: 50 },
    ],
    volume: (3 * 10 * 80) + (3 * 12 * 25) + (4 * 15 * 50),
    photos: [
        'https://picsum.photos/seed/workout1/600/400',
        'https://picsum.photos/seed/workout2/600/400'
    ]
  },
   '2': {
    title: 'اسکات',
    date: '1403/07/24',
    details: [
      { exercise: 'اسکات', sets: 4, reps: 8, weight: 100 },
    ],
    volume: 4 * 8 * 100,
    photos: []
  },
   '3': {
    title: 'ددلیفت',
    date: '1403/07/22',
    details: [
      { exercise: 'ددلیفت', sets: 3, reps: 5, weight: 120 },
    ],
    volume: 3 * 5 * 120,
    photos: []
  }
};


export default function WorkoutDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as keyof typeof workoutData;
  const workout = workoutData[id];

  if (!workout) {
    return (
      <div className="container mx-auto p-4 md:p-6 pb-24 text-center">
        <p>تمرین یافت نشد.</p>
        <Button onClick={() => router.back()} className="mt-4">
            <ArrowLeft className="ml-2 h-4 w-4" />
            بازگشت
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex gap-2">
            <Button variant="ghost" size="icon">
                <Share className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <Edit className="h-5 w-5" />
            </Button>
            <Button variant="destructive" size="icon">
                <Trash className="h-5 w-5" />
            </Button>
        </div>
      </div>
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl">{workout.title}</CardTitle>
          <CardDescription>{workout.date}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">جزئیات تمرین</h3>
            <ul className="space-y-2">
              {workout.details.map((item, index) => (
                <li key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                  <span>{item.exercise}</span>
                  <span className="text-sm text-muted-foreground">{item.sets} ست × {item.reps} تکرار با {item.weight} کیلوگرم</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-3 bg-primary/10 rounded-md text-center">
              <p className="text-sm text-primary-foreground/80">حجم کل تمرین</p>
              <p className="text-2xl font-bold text-primary">{workout.volume.toLocaleString()} کیلوگرم</p>
          </div>
          {workout.photos.length > 0 && (
             <div>
                <h3 className="font-semibold mb-2">گالری عکس</h3>
                <Carousel className="w-full">
                    <CarouselContent>
                    {workout.photos.map((photo, index) => (
                        <CarouselItem key={index}>
                            <Image
                                src={photo}
                                alt={`عکس تمرین ${index + 1}`}
                                width={600}
                                height={400}
                                className="rounded-lg object-cover w-full aspect-video"
                            />
                        </CarouselItem>
                    ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
