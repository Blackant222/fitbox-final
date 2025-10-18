
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CalorieTrackerPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>ردیاب کالری</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">نمودارها، وعده‌های اخیر و جستجو در اینجا نمایش داده می‌شود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
