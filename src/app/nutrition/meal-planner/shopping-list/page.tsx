
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ShoppingListPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>لیست خرید</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">لیست مواد قابل بررسی برای خرید در اینجا خواهد بود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
