import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function NutritionPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Tabs defaultValue="tracker" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tracker">ردیاب کالری</TabsTrigger>
          <TabsTrigger value="planner">برنامه‌ریز</TabsTrigger>
          <TabsTrigger value="scanner">اسکنر</TabsTrigger>
        </TabsList>
        <TabsContent value="tracker">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>ردیاب کالری</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">با عکس گرفتن از غذایتان یا به صورت دستی، کالری‌ها را ردیابی کنید.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="planner">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>آشپز شخصی</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">دستور پخت‌های جدید بر اساس موادی که دارید دریافت کنید.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="scanner">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>اسکنر برچسب محصول</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">برچسب‌های محصولات را برای اطلاعات تغذیه‌ای اسکن کنید.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
