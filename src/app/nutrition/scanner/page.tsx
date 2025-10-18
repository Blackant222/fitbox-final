
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ScannerPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>اسکنر برچسب محصول</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">پیش‌نمایش دوربین و اسکن‌های اخیر در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
