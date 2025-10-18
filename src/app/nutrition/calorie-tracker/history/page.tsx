
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MealHistoryPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>تاریخچه وعده‌های غذایی</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">لیست قابل جستجو از وعده‌های غذایی و نمودار روند در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
