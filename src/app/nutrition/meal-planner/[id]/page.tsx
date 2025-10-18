
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RecipeDetailPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>جزئیات دستور پخت</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">مواد، مراحل و اطلاعات تغذیه‌ای در اینجا نمایش داده می‌شود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
