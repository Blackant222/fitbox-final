
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Lightbulb, ChefHat, Loader2, AlertTriangle, Plus, Trash, X } from 'lucide-react';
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
import { AnimatePresence, motion } from 'framer-motion';

type WeeklyPlan = {
    [key: string]: RecipeIdea[];
};

const daysOfWeek = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];

export default function MealPlannerPage() {
  const { toast } = useToast();
  const [ingredients, setIngredients] = useState('');
  const [preferences, setPreferences] = useState({ vegetarian: false, vegan: false, glutenFree: false });
  const [goals, setGoals] = useState('weight loss');
  const [recipeIdeas, setRecipeIdeas] = useState<RecipeIdea[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>({});
  const [addingRecipe, setAddingRecipe] = useState<string | null>(null); // Holds name of recipe being added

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
    // Avoid adding duplicates
    if (!newPlan[day].some(r => r.name === recipe.name)) {
        newPlan[day].push(recipe);
        updateWeeklyPlan(newPlan);
        toast({ title: `"${recipe.name}" به ${day} اضافه شد.` });
    } else {
        toast({ variant: "destructive", title: "دستور پخت تکراری", description: `"${recipe.name}" از قبل در برنامه ${day} وجود دارد.` });
    }
    setAddingRecipe(null); // Close the day selector
  };

  const removeRecipeFromDay = (recipeName: string, day: string) => {
    const newPlan = { ...weeklyPlan };
    if (newPlan[day]) {
        newPlan[day] = newPlan[day].filter(r => r.name !== recipeName);
        if(newPlan[day].length === 0) {
            delete newPlan[day];
        }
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
                <Card key={index} className="glass-card overflow-hidden">
                    <CardHeader>
                        <CardTitle className="text-lg">{idea.name}</CardTitle>
                        <CardDescription>{idea.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <AnimatePresence>
                        {addingRecipe === idea.name && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="p-2 bg-muted/50 rounded-lg">
                                    <Label className="px-1 pb-2 block text-xs">افزودن به روز:</Label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {daysOfWeek.map(day => (
                                            <Button key={day} size="sm" variant="outline" onClick={() => addRecipeToDay(idea, day)}>
                                                {day}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                        </AnimatePresence>
                         <div className="flex gap-2">
                            <Button size="sm" onClick={() => setAddingRecipe(addingRecipe === idea.name ? null : idea.name)}>
                                {addingRecipe === idea.name ? <X className="ml-2 h-4 w-4"/> : <Plus className="ml-2 h-4 w-4" />}
                                {addingRecipe === idea.name ? 'لغو' : 'افزودن به برنامه'}
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/nutrition/meal-planner/${encodeURIComponent(idea.name)}`}>مشاهده دستور پخت</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      )}

      <Card className="glass-card">
          <CardHeader>
              <CardTitle>برنامه‌ریز هفتگی</CardTitle>
              <CardDescription>برنامه غذایی هفته خود را اینجا مشاهده و مدیریت کنید.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              {daysOfWeek.map((day) => (
                  <Card key={day} className="bg-muted/30">
                      <CardHeader className="p-4">
                          <CardTitle className="text-base">{day}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                          {weeklyPlan[day] && weeklyPlan[day].length > 0 ? (
                              <div className="space-y-2">
                                  {weeklyPlan[day].map(recipe => (
                                      <div key={recipe.name} className="flex items-center justify-between p-2 bg-background/70 rounded-md">
                                          <Link href={`/nutrition/meal-planner/${encodeURIComponent(recipe.name)}`} className="text-sm font-medium hover:underline">
                                            {recipe.name}
                                          </Link>
                                          <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => removeRecipeFromDay(recipe.name, day)}>
                                              <Trash className="h-4 w-4" />
                                          </Button>
                                      </div>
                                  ))}
                              </div>
                          ) : (
                              <p className="text-sm text-muted-foreground text-center py-2">هیچ وعده‌ای برای این روز برنامه‌ریزی نشده.</p>
                          )}
                      </CardContent>
                  </Card>
              ))}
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

    