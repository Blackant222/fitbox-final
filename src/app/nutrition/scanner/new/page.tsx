
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function NewScanPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>اسکن جدید</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">نمای زنده دوربین برای اسکن برچسب در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
