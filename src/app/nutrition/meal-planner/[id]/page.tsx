
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChefHat, Clock, Flame, ListChecks, PlayCircle, PlusSquare, Share2 } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import type { RecipeIdea } from '@/ai/prompts/recipe-generation-from-ingredients.prompt';
import { Loader2 } from 'lucide-react';

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [recipe, setRecipe] = useState<RecipeIdea | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const storedRecipesString = localStorage.getItem('generatedRecipes');
      if (storedRecipesString) {
        const storedRecipes: RecipeIdea[] = JSON.parse(storedRecipesString);
        // The 'id' from the URL is the recipe name in this implementation
        const foundRecipe = storedRecipes.find(r => r.name === decodeURIComponent(id));
        if (foundRecipe) {
          setRecipe(foundRecipe);
        }
      }
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
    )
  }

  if (!recipe) {
    return (
      <div className="container mx-auto p-4 md:p-6 pb-24 text-center">
        <p>دستور پخت یافت نشد.</p>
        <Button onClick={() => router.back()} className="mt-4">
            <ArrowLeft className="ml-2 h-4 w-4" />
            بازگشت
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
       <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold truncate">{recipe.name}</h1>
         <Button variant="ghost" size="icon">
          <Share2 className="h-5 w-5" />
        </Button>
      </div>
      
      <Card className="glass-card overflow-hidden">
        <CardHeader>
          <CardTitle className="text-2xl">{recipe.name}</CardTitle>
          <CardDescription>{recipe.description}</CardDescription>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-1"><Flame className="h-4 w-4 text-orange-400" /> {recipe.calories} kcal</div>
            <div className="flex items-center gap-1"><Clock className="h-4 w-4 text-blue-400" /> {recipe.time} دقیقه</div>
            <div className="flex items-center gap-1"><ChefHat className="h-4 w-4 text-green-400" /> پروتئین بالا</div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <Separator />
            <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><ListChecks /> مواد لازم</h3>
                <ul className="space-y-2 list-disc list-inside marker:text-primary">
                    {recipe.ingredients.map((ing, i) => <li key={i} className="text-muted-foreground">{ing}</li>)}
                </ul>
            </div>
            <Separator />
            <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><PlayCircle /> مراحل پخت</h3>
                <div className="space-y-4">
                    {recipe.steps.map((step, i) => (
                        <div key={i} className="flex gap-3 items-start">
                            <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm mt-1">{i + 1}</div>
                            <p className="text-muted-foreground">{step}</p>
                        </div>
                    ))}
                </div>
            </div>
             <Button className="w-full mt-4">
                <PlusSquare className="ml-2 h-5 w-5" />
                افزودن به برنامه غذایی
             </Button>
        </CardContent>
      </Card>
    </div>
  );
}
