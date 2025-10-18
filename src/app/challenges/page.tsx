
"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Filter, Flame, Plus, Users, Zap, Star, UserPlus, Loader2, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser, useFirestore } from '@/firebase';
import { useCollection } from '@/firebase/firestore';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { type PersonalizedFitnessChallengesOutput, personalizedFitnessChallenges } from '@/ai/flows/personalized-fitness-challenges';
import { useToast } from '@/hooks/use-toast';

type Challenge = {
    id: string;
    progress?: number;
    total?: number;
} & PersonalizedFitnessChallengesOutput;


export default function ChallengesPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [suggestedChallenges, setSuggestedChallenges] = useState<Challenge[]>([]);
  const [teamChallenges, setTeamChallenges] = useState<Challenge[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(true);
  const [loadingTeams, setLoadingTeams] = useState(true);

  // Real data from Firestore for user's challenges
  const { data: myChallenges, loading: loadingMyChallenges } = useCollection<Challenge>(
    user && firestore ? collection(firestore, `users/${user.uid}/challenges`) : null
  );

  const generateSuggestions = useCallback(async (type: 'personal' | 'team') => {
      if (type === 'personal') setLoadingSuggestions(true);
      if (type === 'team') setLoadingTeams(true);

      try {
            const result = await personalizedFitnessChallenges({
                fitnessLevel: type === 'personal' ? 'intermediate' : 'beginner',
                preferences: type === 'personal' ? 'general' : 'walking',
                goals: type === 'personal' ? 'fitness' : 'team activity',
                availableTime: type === 'personal' ? '30 minutes' : 'any'
            });
            const newChallenge: Challenge = {
                ...result,
                id: `${type}-${Date.now()}`,
                progress: type === 'personal' ? 5 : 60,
                total: type === 'personal' ? 30 : 100,
            };

            if (type === 'personal') {
                setSuggestedChallenges([newChallenge]);
            } else {
                setTeamChallenges([newChallenge]);
            }
      } catch (e) {
          toast({ variant: 'destructive', title: "خطا در دریافت چالش‌ها" })
      } finally {
          if (type === 'personal') setLoadingSuggestions(false);
          if (type === 'team') setLoadingTeams(false);
      }
  }, [toast]);

  useEffect(() => {
    // Generate initial challenges on component mount
    generateSuggestions('personal');
    generateSuggestions('team');
  }, [generateSuggestions]);


  const handleSaveChallenge = async (challenge: Challenge) => {
    if (!user || !firestore) {
        toast({variant: 'destructive', title: 'برای ذخیره چالش باید وارد شوید.'});
        return;
    }
    
    try {
        const challengesRef = collection(firestore, `users/${user.uid}/challenges`);
        await addDoc(challengesRef, {
            ...challenge,
            progress: 1, // Start at day 1
            total: 30, // Assume 30 days
            createdAt: serverTimestamp(),
        });
        toast({ title: "چالش ذخیره شد!", description: `"${challenge.challengeName}" به چالش‌های شما اضافه شد.`});
    } catch(e) {
        console.error("Error saving challenge:", e);
        toast({ variant: "destructive", title: "خطا در ذخیره چالش" });
    }
  }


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
                <Section 
                    title="چالش‌های پیشنهادی" 
                    icon={Star} 
                    challenges={suggestedChallenges} 
                    isLoading={loadingSuggestions}
                    onSave={handleSaveChallenge}
                    onGenerateMore={() => generateSuggestions('personal')}
                />
                <Section 
                    title="چالش‌های شخصی شما" 
                    icon={Zap} 
                    challenges={myChallenges || []} 
                    isLoading={loadingMyChallenges}
                    isPersonal
                />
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
                <Section 
                    title="چالش‌های تیمی پیشنهادی" 
                    icon={Users} 
                    challenges={teamChallenges}
                    isLoading={loadingTeams}
                    onSave={handleSaveChallenge}
                    onGenerateMore={() => generateSuggestions('team')}
                 />
            </TabsContent>
        </Tabs>
    </div>
  );
}

interface SectionProps {
    title: string;
    icon: React.ElementType;
    challenges: Challenge[];
    isLoading: boolean;
    onSave?: (challenge: Challenge) => void;
    isPersonal?: boolean;
    onGenerateMore?: () => void;
}

function Section({ title, icon: Icon, challenges, isLoading, onSave, isPersonal = false, onGenerateMore }: SectionProps) {

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex items-center justify-center p-8">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            );
        }

        if (challenges.length === 0) {
            if (isPersonal) {
                return (
                    <Card className="glass-card text-center p-6">
                        <CardDescription>
                            شما هنوز چالشی نساخته‌اید.
                            <br/>
                            <Button variant="link" asChild><Link href="/challenges/new">یکی بسازید!</Link></Button>
                        </CardDescription>
                    </Card>
                );
            }
             return (
                 <Card className="glass-card text-center p-6">
                    <CardDescription>
                       پیشنهادی یافت نشد. دوباره تلاش کنید.
                    </CardDescription>
                </Card>
             );
        }

        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {challenges.map(challenge => (
                    <ChallengeCard key={challenge.id} challenge={challenge} onSave={onSave} isPersonal={isPersonal} />
                ))}
            </div>
        );
    }


    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Icon className="h-5 w-5 text-primary" />
                    {title}
                </h2>
                {onGenerateMore && (
                    <Button variant="ghost" size="sm" onClick={onGenerateMore} disabled={isLoading}>
                        <RefreshCw className={`ml-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                        پیشنهاد جدید
                    </Button>
                )}
            </div>
            {renderContent()}
        </div>
    )
}


function ChallengeCard({ challenge, onSave, isPersonal }: { challenge: Challenge, onSave?: (challenge: Challenge) => void, isPersonal: boolean }) {
    const color = isPersonal ? 'text-purple-400' : (challenge.id.includes('team') ? 'text-blue-400' : 'text-orange-400');
    const Icon = isPersonal ? Zap : (challenge.id.includes('team') ? Users : Star);

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>) => {
        sessionStorage.setItem('selectedChallenge', JSON.stringify(challenge));
    };

    return (
        <Card className="glass-card hover:bg-muted/30 transition-colors h-full flex flex-col">
            <Link href={`/challenges/${challenge.id}`} onClick={handleNavigation} className="flex flex-col flex-grow">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{challenge.challengeName}</CardTitle>
                        <Icon className={`h-6 w-6 ${color}`} />
                    </div>
                    <CardDescription className="line-clamp-2 pt-1">{challenge.challengeDescription}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                    {challenge.progress !== undefined && challenge.total !== undefined ? (
                        <>
                            <div className="flex justify-between items-center text-xs text-muted-foreground">
                                <span>پیشرفت</span>
                                <span>روز {challenge.progress}/{challenge.total}</span>
                            </div>
                            <Progress value={(challenge.progress / challenge.total) * 100} className="h-1.5 mt-1" />
                        </>
                    ): (
                        <p className="text-xs text-muted-foreground">{challenge.weeklySchedule}</p>
                    )}
                </CardContent>
            </Link>
            {!isPersonal && onSave && (
                 <div className="p-4 pt-0">
                    <Button variant="secondary" size="sm" className="w-full" onClick={() => onSave(challenge)}>
                        <Plus className="ml-2 h-4 w-4" />
                        ذخیره در چالش‌های من
                    </Button>
                </div>
            )}
        </Card>
    );
}

    