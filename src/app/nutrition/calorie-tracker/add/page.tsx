
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AddMealPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>افزودن وعده غذایی</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">دوربین برای عکس گرفتن از غذا و فرم ورود دستی در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
