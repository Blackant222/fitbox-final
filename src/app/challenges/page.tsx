import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ChallengesPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>چالش‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">برای چالش‌های شخصی‌سازی شده با هوش مصنوعی و مسابقات تیمی آماده شوید. به زودی در دسترس خواهد بود!</p>
        </CardContent>
      </Card>
    </div>
  );
}
