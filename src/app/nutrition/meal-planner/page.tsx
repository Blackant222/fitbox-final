
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Lightbulb, ChefHat, Loader2, AlertTriangle, Plus, Trash } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateRecipeIdeas } from '@/ai/flows/recipe-generation-from-ingredients';
import type {
  RecipeGenerationInput,
  RecipeIdea,
} from '@/ai/prompts/recipe-generation-from-ingredients.prompt';
import Link from 'next/link';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

type WeeklyPlan = {
    [key: string]: RecipeIdea[];
};

const daysOfWeek = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
const dayAbbreviations = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

export default function MealPlannerPage() {
  const { toast } = useToast();
  const [ingredients, setIngredients] = useState('');
  const [preferences, setPreferences] = useState({ vegetarian: false, vegan: false, glutenFree: false });
  const [goals, setGoals] = useState('weight loss');
  const [recipeIdeas, setRecipeIdeas] = useState<RecipeIdea[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>({});

  useEffect(() => {
    const storedPlan = localStorage.getItem('weeklyMealPlan');
    if (storedPlan) {
      setWeeklyPlan(JSON.parse(storedPlan));
    }
  }, []);

  const updateWeeklyPlan = (plan: WeeklyPlan) => {
    setWeeklyPlan(plan);
    localStorage.setItem('weeklyMealPlan', JSON.stringify(plan));
  };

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
      } else if (result.recipeIdeas) {
        setRecipeIdeas(result.recipeIdeas);
        localStorage.setItem('generatedRecipes', JSON.stringify(result.recipeIdeas));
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
  
  const addRecipeToDay = (recipe: RecipeIdea, day: string) => {
    const newPlan = { ...weeklyPlan };
    if (!newPlan[day]) {
      newPlan[day] = [];
    }
    newPlan[day].push(recipe);
    updateWeeklyPlan(newPlan);
    toast({ title: `"${recipe.name}" به ${day} اضافه شد.` });
  };

  const removeRecipeFromDay = (recipeName: string, day: string) => {
    const newPlan = { ...weeklyPlan };
    if (newPlan[day]) {
        newPlan[day] = newPlan[day].filter(r => r.name !== recipeName);
        updateWeeklyPlan(newPlan);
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

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>مولد رژیم غذایی کامل</CardTitle>
          <CardDescription>یک برنامه غذایی کامل و متعادل بر اساس اهداف شما.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button disabled className="w-full">
            به زودی...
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

      {recipeIdeas && (
        <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2"><Lightbulb className="text-yellow-400" /> دستورپخت‌های پیشنهادی</h2>
            {recipeIdeas.map((idea, index) => (
                <Card key={index} className="glass-card">
                    <CardHeader>
                        <CardTitle className="text-lg">{idea.name}</CardTitle>
                        <CardDescription>{idea.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex gap-2">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button size="sm"><Plus className="ml-2 h-4 w-4" /> افزودن به برنامه</Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <div className="flex flex-col">
                                {daysOfWeek.map(day => (
                                    <Button key={day} variant="ghost" className="justify-start" onClick={() => addRecipeToDay(idea, day)}>
                                        {day}
                                    </Button>
                                ))}
                                </div>
                            </PopoverContent>
                        </Popover>
                        <Button variant="outline" size="sm" asChild>
                            <Link href={`/nutrition/meal-planner/${encodeURIComponent(idea.name)}`}>مشاهده دستور پخت</Link>
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
      )}

      <Card className="glass-card">
          <CardHeader>
              <CardTitle>برنامه‌ریز هفتگی</CardTitle>
              <CardDescription>دستورپخت‌ها را به روزهای هفته اضافه کنید.</CardDescription>
          </CardHeader>
          <CardContent>
              <div className="grid grid-cols-7 gap-2 text-center">
                  {daysOfWeek.map((day, i) => (
                      <div key={day} className="p-2 rounded-lg bg-muted/50">
                          <p className="font-semibold">{dayAbbreviations[i]}</p>
                          <div className="mt-2 h-32 border-2 border-dashed rounded-md flex flex-col items-center p-1 text-muted-foreground text-xs space-y-1 overflow-y-auto">
                              {(weeklyPlan[day] && weeklyPlan[day].length > 0) ? weeklyPlan[day].map(recipe => (
                                <div key={recipe.name} className="group relative w-full text-center p-1 bg-background rounded-sm text-xs cursor-pointer">
                                  <p className="truncate">{recipe.name}</p>
                                  <Button variant="destructive" size="icon" className="absolute -top-1 -right-1 h-4 w-4 opacity-0 group-hover:opacity-100" onClick={() => removeRecipeFromDay(recipe.name, day)}>
                                    <Trash className="h-2 w-2" />
                                  </Button>
                                </div>
                              )) : (
                                <span className="m-auto">جای خالی</span>
                              )}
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
