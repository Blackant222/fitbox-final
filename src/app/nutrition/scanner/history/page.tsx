
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ScanHistoryPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>تاریخچه اسکن‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">لیست قابل جستجوی اسکن‌های گذشته در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
