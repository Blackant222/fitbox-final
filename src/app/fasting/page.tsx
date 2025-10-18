import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FastingPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>روزه متناوب</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">زمان‌سنج روزه، برنامه‌های قابل تنظیم و تاریخچه شما به زودی در این بخش قرار خواهد گرفت.</p>
        </CardContent>
      </Card>
    </div>
  );
}
