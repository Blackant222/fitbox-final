import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WorkoutsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>تمرینات</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">اینجا بخش تمرینات قدرتی شماست. به زودی گزارش‌ها، نمودارهای پیشرفت و موارد دیگر را در اینجا خواهید دید.</p>
        </CardContent>
      </Card>
    </div>
  );
}
