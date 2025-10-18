
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Camera, Loader2, Sparkles, X, AlertTriangle, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { productLabelNutritionalScan, ProductLabelNutritionalScanOutput } from '@/ai/flows/product-label-nutritional-scan';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function NewScanPage() {
  const router = useRouter();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanResult, setScanResult] = useState<ProductLabelNutritionalScanOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'دسترسی به دوربین رد شد',
          description: 'لطفا برای استفاده از این قابلیت، دسترسی به دوربین را فعال کنید.',
        });
      }
    };
    getCameraPermission();
    
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const handleCapture = async () => {
    if (videoRef.current && canvasRef.current) {
      setError(null);
      setScanResult(null);
      setIsProcessing(true);

      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      
      const dataUri = canvas.toDataURL('image/jpeg');
      
      try {
        const result = await productLabelNutritionalScan({ photoDataUri: dataUri });
        setScanResult(result);
        toast({ title: "اسکن موفقیت آمیز بود!" });
      } catch (e) {
        console.error(e);
        setError("تحلیل برچسب ناموفق بود. لطفا دوباره با یک تصویر واضح‌تر امتحان کنید.");
        toast({ variant: 'destructive', title: 'خطا در اسکن' });
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">اسکن جدید</h1>
        <div className="w-9" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>اسکن برچسب محصول</CardTitle>
          <CardDescription>دوربین را روی برچسب محصول نگه دارید و دکمه اسکن را بزنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            <canvas ref={canvasRef} className="hidden" />
            {hasCameraPermission === false && (
              <Alert variant="destructive" className="w-auto m-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>دوربین لازم است</AlertTitle>
                <AlertDescription>لطفا دسترسی به دوربین را فعال کنید.</AlertDescription>
              </Alert>
            )}
             {isProcessing && (
                <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="mt-2 font-semibold">در حال پردازش...</p>
                </div>
            )}
          </div>
          <Button onClick={handleCapture} className="w-full" disabled={isProcessing || hasCameraPermission !== true}>
            <Camera className="ml-2 h-5 w-5" />
            {isProcessing ? 'در حال اسکن...' : 'اسکن کن'}
          </Button>

          {error && <Alert variant="destructive"><AlertTitle>خطا</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

          {scanResult && (
            <Card className="bg-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-xl">
                  <span className="flex items-center gap-2"><Sparkles className="text-yellow-400" />نتایج اسکن</span>
                  <Button variant="ghost" size="icon"><Star className="h-5 w-5" /></Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                    <h4 className="font-semibold mb-1">اطلاعات تغذیه‌ای:</h4>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{scanResult.nutritionalInformation}</p>
                </div>
                {scanResult.healthWarnings && (
                    <div>
                        <h4 className="font-semibold mb-1">هشدارها:</h4>
                        <Badge variant="destructive" className="text-sm">
                            <AlertTriangle className="h-4 w-4 ml-1" />
                            {scanResult.healthWarnings}
                        </Badge>
                    </div>
                )}
                <Button className="w-full">ذخیره در تاریخچه</Button>
              </CardContent>
            </Card>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
