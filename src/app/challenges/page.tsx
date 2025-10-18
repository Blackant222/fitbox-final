
"use client"

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Filter, Flame, Plus, Users, Zap, Bot, Star, UserPlus, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser } from '@/firebase';
import { useCollection } from '@/firebase/firestore';
import { collection, query, where } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { type PersonalizedFitnessChallengesOutput, personalizedFitnessChallenges } from '@/ai/flows/personalized-fitness-challenges';
import { useToast } from '@/hooks/use-toast';

// This is now a type, not mock data
type Challenge = {
    id: string;
    progress?: number;
    total?: number;
} & PersonalizedFitnessChallengesOutput;


export default function ChallengesPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [featuredChallenges, setFeaturedChallenges] = useState<Challenge[]>([]);
  const [teamChallenges, setTeamChallenges] = useState<Challenge[]>([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingTeams, setLoadingTeams] = useState(true);

  // Real data from Firestore for user's challenges
  const { data: myChallenges, loading: loadingMyChallenges } = useCollection<Challenge>(
    user && firestore ? collection(firestore, `users/${user.uid}/challenges`) : null
  );

  useEffect(() => {
    // Generate featured challenges on component mount
    const generateFeatured = async () => {
        setLoadingFeatured(true);
        try {
            const result = await personalizedFitnessChallenges({
                fitnessLevel: 'intermediate',
                preferences: 'general',
                goals: 'fitness',
                availableTime: '30 minutes'
            });
            // We give it a temporary ID for the key, and some mock progress
            setFeaturedChallenges([{ ...result, id: 'featured-1', progress: 5, total: 30 }]);
        } catch(e) {
            toast({ variant: 'destructive', title: "خطا در دریافت چالش‌های ویژه" })
        } finally {
            setLoadingFeatured(false);
        }
    }
    generateFeatured();
  }, [toast]);

  useEffect(() => {
    // Generate team challenges on component mount
    const generateTeam = async () => {
        setLoadingTeams(true);
        try {
            const result = await personalizedFitnessChallenges({
                fitnessLevel: 'beginner',
                preferences: 'walking',
                goals: 'team activity',
                availableTime: 'any'
            });
            setTeamChallenges([{ ...result, id: 'team-1', progress: 60, total: 100 }]);
        } catch (e) {
             toast({ variant: 'destructive', title: "خطا در دریافت چالش‌های تیمی" })
        } finally {
            setLoadingTeams(false);
        }
    }
    generateTeam();
  }, [toast])

  const handleSaveChallenge = (challenge: Challenge) => {
    if (!user || !firestore) {
        toast({variant: 'destructive', title: 'برای ذخیره چالش باید وارد شوید.'});
        return;
    }
    // In a real app, you would use addDoc here to save it to Firestore
    console.log("Saving challenge:", challenge);
    toast({ title: "چالش ذخیره شد!", description: `"${challenge.challengeName}" به چالش‌های شما اضافه شد.`});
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
                    title="چالش‌های ویژه" 
                    icon={Star} 
                    challenges={featuredChallenges} 
                    isLoading={loadingFeatured}
                    onSave={handleSaveChallenge}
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
                    title="چالش‌های تیمی" 
                    icon={Users} 
                    challenges={teamChallenges}
                    isLoading={loadingTeams}
                    onSave={handleSaveChallenge}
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
}

function Section({ title, icon: Icon, challenges, isLoading, onSave, isPersonal = false }: SectionProps) {
    if (isLoading) {
        return (
            <div>
                <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                    <Icon className="h-5 w-5 text-primary" />
                    {title}
                </h2>
                <div className="flex items-center justify-center p-8">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            </div>
        )
    }

    if (challenges.length === 0 && isPersonal) {
        return (
             <div>
                <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                    <Icon className="h-5 w-5 text-primary" />
                    {title}
                </h2>
                <Card className="glass-card text-center p-6">
                    <CardDescription>
                        شما هنوز چالشی نساخته‌اید.
                        <br/>
                        <Button variant="link" asChild><Link href="/challenges/new">یکی بسازید!</Link></Button>
                    </CardDescription>
                </Card>
            </div>
        )
    }

    if (challenges.length === 0) return null;

    return (
        <div>
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Icon className="h-5 w-5 text-primary" />
                {title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {challenges.map(challenge => (
                    <ChallengeCard key={challenge.id} challenge={challenge} onSave={onSave} isPersonal={isPersonal} />
                ))}
            </div>
        </div>
    )
}


function ChallengeCard({ challenge, onSave, isPersonal }: { challenge: Challenge, onSave?: (challenge: Challenge) => void, isPersonal: boolean }) {
    const getIcon = (type?: string) => {
        if (isPersonal) return Zap;
        if (type === 'team') return Users;
        return Flame;
    }
    const color = isPersonal ? 'text-purple-400' : (challenge.id.includes('team') ? 'text-blue-400' : 'text-orange-400');
    const Icon = getIcon(challenge.id);

    // Prepare challenge data for navigation
    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // Store the full challenge object to be read by the detail page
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
            {onSave && (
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

