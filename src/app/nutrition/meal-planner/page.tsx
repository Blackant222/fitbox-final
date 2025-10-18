
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MealPlannerPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>برنامه‌ریز وعده غذایی</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">ورودی مواد، کارت‌های دستور پخت و برنامه‌ریز هفتگی در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
