
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Link as LinkIcon, QrCode, Users, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function NewTeamPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [teamName, setTeamName] = useState('');
  const [teamGoal, setTeamGoal] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [inviteLink, setInviteLink] = useState('');
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateLink = () => {
    const link = `https://fitbox.app/join/${Math.random().toString(36).substring(2, 10)}`;
    setInviteLink(link);
    setShowQr(false);
    toast({ title: 'لینک دعوت ساخته شد!' });
  };
  
  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const handleCreateTeam = () => {
    if (!teamName || !teamGoal) {
      toast({ variant: 'destructive', title: 'لطفا تمام فیلدها را پر کنید.' });
      return;
    }
    // API call to create team would go here
    toast({ title: `تیم "${teamName}" با موفقیت ساخته شد!` });
    router.push('/teams');
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">ایجاد تیم جدید</h1>
        <div className="w-9" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>اطلاعات تیم</CardTitle>
          <CardDescription>یک نام و هدف برای تیم خود مشخص کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="team-name">نام تیم</Label>
            <Input id="team-name" value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="مثلا: قهرمانان سحرخیز" dir="rtl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="team-goal">هدف تیم</Label>
            <Input id="team-goal" value={teamGoal} onChange={(e) => setTeamGoal(e.target.value)} placeholder="مثلا: چالش ۱۰,۰۰۰ قدم روزانه" dir="rtl" />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="private-team">تیم خصوصی</Label>
              <p className="text-sm text-muted-foreground">فقط با لینک دعوت می‌توان عضو شد.</p>
            </div>
            <Switch id="private-team" checked={isPrivate} onCheckedChange={setIsPrivate} dir="rtl" />
          </div>

           <div className="space-y-2">
            <Label htmlFor="team-members">افزودن عضو</Label>
             <div className="relative">
                <Users className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="team-members" placeholder="جستجوی کاربر..." className="pr-9" dir="rtl" />
             </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={handleGenerateLink} variant="outline" className="flex-1">
              <LinkIcon className="ml-2 h-4 w-4" />
              ساختن لینک دعوت
            </Button>
             <Button onClick={() => inviteLink && setShowQr(true)} variant="secondary" className="flex-1" disabled={!inviteLink}>
              <QrCode className="ml-2 h-4 w-4" />
              نمایش کد QR
            </Button>
          </div>

          {inviteLink && (
            <div className="p-3 bg-muted/50 rounded-lg space-y-3">
                <div className="flex items-center gap-2">
                    <Input value={inviteLink} readOnly dir="ltr" className="flex-1" />
                    <Button size="icon" onClick={handleCopyToClipboard}>
                        {copied ? <Check className="text-green-500" /> : <LinkIcon />}
                    </Button>
                </div>
              {showQr && (
                <div className="flex justify-center p-4 bg-white rounded-md">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(inviteLink)}`} alt="QR Code" />
                </div>
              )}
            </div>
          )}

          <Button onClick={handleCreateTeam} className="w-full">ایجاد تیم</Button>
        </CardContent>
      </Card>
    </div>
  );
}
