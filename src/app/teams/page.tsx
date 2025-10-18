import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TeamsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>تیم‌ها</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">به زودی می توانید تیم ایجاد کنید، دوستان را دعوت کنید و با هم رقابت کنید!</p>
        </CardContent>
      </Card>
    </div>
  );
}
