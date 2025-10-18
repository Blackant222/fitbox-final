import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";


export default function OnboardingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-[350px] glass-card">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">به فیت‌باکس خوش آمدید</CardTitle>
          <CardDescription>بیایید سفر سلامتی شما را شخصی‌سازی کنیم.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            در چند مرحله بعدی، ما اهداف و ترجیحات شما را برای ایجاد یک برنامه کاملاً متناسب با شما تنظیم خواهیم کرد.
          </p>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full">
            <Link href="/">شروع کنیم</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}