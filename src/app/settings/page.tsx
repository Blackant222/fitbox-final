import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>تنظیمات</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">تنظیمات پروفایل، اعلان‌ها و پوسته در اینجا قرار خواهند گرفت.</p>
        </CardContent>
      </Card>
    </div>
  );
}
