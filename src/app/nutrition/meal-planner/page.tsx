
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Lightbulb, ChefHat, Loader2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateRecipeIdeas } from '@/ai/flows/recipe-generation-from-ingredients';
import type {
  RecipeGenerationInput,
  RecipeGenerationOutput,
} from '@/ai/prompts/recipe-generation-from-ingredients.prompt';
import Link from 'next/link';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function MealPlannerPage() {
  const { toast } = useToast();
  const [ingredients, setIngredients] = useState('');
  const [preferences, setPreferences] = useState({ vegetarian: false, vegan: false, glutenFree: false });
  const [goals, setGoals] = useState('weight loss');
  const [recipeIdeas, setRecipeIdeas] = useState<RecipeGenerationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!ingredients) {
      toast({
        variant: "destructive",
        title: "خطا",
        description: "لطفاً حداقل یک ماده اولیه وارد کنید.",
      });
      return;
    }
    
    setIsLoading(true);
    setRecipeIdeas(null);
    setAiError(null);

    const dietaryPreferences = Object.entries(preferences)
      .filter(([, value]) => value)
      .map(([key]) => key)
      .join(', ');

    const input: RecipeGenerationInput = {
      ingredients,
      dietaryPreferences: dietaryPreferences || 'none',
      goals,
    };

    try {
      const result = await generateRecipeIdeas(input);
      if (result.error) {
        setAiError(result.error);
      } else {
        setRecipeIdeas(result);
      }
    } catch (error) {
      console.error(error);
      setAiError("خطا در ارتباط با هوش مصنوعی. لطفا دوباره تلاش کنید.");
      toast({
        variant: "destructive",
        title: "خطا در ارتباط با هوش مصنوعی",
        description: "لطفاً دوباره امتحان کنید.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
       <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ChefHat /> آشپز شخصی شما</CardTitle>
          <CardDescription>موادی که در خانه دارید را وارد کنید تا هوش مصنوعی برایتان دستور پخت پیشنهاد دهد.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ingredients">مواد اولیه</Label>
            <Input
              id="ingredients"
              dir="rtl"
              placeholder="مثلا: مرغ، برنج، گوجه..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>
          
           <div className="space-y-3">
              <Label>ترجیحات غذایی</Label>
              <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="vegetarian" dir="rtl" checked={preferences.vegetarian} onCheckedChange={(c) => setPreferences(p => ({...p, vegetarian: c}))} />
                    <Label htmlFor="vegetarian">گیاهخواری</Label>
                  </div>
                   <div className="flex items-center space-x-2">
                    <Switch id="vegan" dir="rtl" checked={preferences.vegan} onCheckedChange={(c) => setPreferences(p => ({...p, vegan: c}))} />
                    <Label htmlFor="vegan">وگان</Label>
                  </div>
                   <div className="flex items-center space-x-2">
                    <Switch id="glutenFree" dir="rtl" checked={preferences.glutenFree} onCheckedChange={(c) => setPreferences(p => ({...p, glutenFree: c}))} />
                    <Label htmlFor="glutenFree">بدون گلوتن</Label>
                  </div>
              </div>
           </div>

          <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : <Sparkles className="ml-2 h-4 w-4" />}
            ایده بگیر
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="text-center p-8">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">در حال یافتن بهترین دستور پخت‌ها برای شما...</p>
        </div>
      )}

      {aiError && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>خطا</AlertTitle>
          <AlertDescription>
            {aiError}
          </AlertDescription>
        </Alert>
      )}

      {recipeIdeas && recipeIdeas.recipeIdeas && (
        <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2"><Lightbulb className="text-yellow-400" /> دستورپخت‌های پیشنهادی</h2>
            {recipeIdeas.recipeIdeas.map((idea, index) => (
                 <Link href="/nutrition/meal-planner/1" key={index}>
                    <Card className="glass-card hover:border-primary transition-colors cursor-pointer">
                        <CardHeader>
                            <CardTitle className="text-lg">{idea.split(':')[0]}</CardTitle>
                            <CardDescription>{idea.substring(idea.indexOf(':') + 1)}</CardDescription>
                        </CardHeader>
                    </Card>
                 </Link>
            ))}
        </div>
      )}

      {/* Weekly Planner Placeholder */}
      <Card className="glass-card">
          <CardHeader>
              <CardTitle>برنامه‌ریز هفتگی</CardTitle>
              <CardDescription>دستورپخت‌ها را اینجا بکشید و رها کنید.</CardDescription>
          </CardHeader>
          <CardContent>
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 text-center">
                  {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(day => (
                      <div key={day} className="p-2 rounded-lg bg-muted/50">
                          <p className="font-semibold">{day}</p>
                          <div className="mt-2 h-16 border-2 border-dashed rounded-md flex items-center justify-center text-muted-foreground text-xs">
                              جای خالی
                          </div>
                      </div>
                  ))}
              </div>
               <Button variant="link" className="w-full mt-2" asChild>
                    <Link href="/nutrition/meal-planner/shopping-list">
                        مشاهده لیست خرید
                    </Link>
                </Button>
          </CardContent>
      </Card>
    </div>
  );
}
