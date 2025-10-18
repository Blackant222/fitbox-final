
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Download, Plus, Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';

const mockShoppingList = {
  'سالاد کینوا با مرغ': [
    { id: 1, name: 'کینوا', checked: true },
    { id: 2, name: 'سینه مرغ', checked: false },
    { id: 3, name: 'خیار', checked: false },
    { id: 4, name: 'گوجه گیلاسی', checked: true },
    { id: 5, name: 'پنیر فتا', checked: false },
  ],
  'اسموتی پروتئین': [
    { id: 6, name: 'پودر پروتئین', checked: true },
    { id: 7, name: 'موز', checked: false },
    { id: 8, name: 'شیر بادام', checked: true },
  ],
  'موارد اضافه شده': [
    { id: 9, name: 'نان تست', checked: false },
  ]
};

type Item = { id: number; name: string; checked: boolean };
type ShoppingList = typeof mockShoppingList;

export default function ShoppingListPage() {
  const router = useRouter();
  const [list, setList] = useState<ShoppingList>(mockShoppingList);
  const [customItem, setCustomItem] = useState('');

  const handleToggle = (recipe: keyof ShoppingList, itemId: number) => {
    setList(prevList => {
      const newList = { ...prevList };
      const items = newList[recipe].map(item =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      );
      return { ...newList, [recipe]: items };
    });
  };

  const handleAddCustomItem = () => {
    if (customItem.trim()) {
      const newItem: Item = {
        id: Date.now(),
        name: customItem.trim(),
        checked: false,
      };
      setList(prev => ({
        ...prev,
        'موارد اضافه شده': [...prev['موارد اضافه شده'], newItem]
      }));
      setCustomItem('');
    }
  };
  
   const handleDeleteItem = (recipe: keyof ShoppingList, itemId: number) => {
    setList(prevList => {
      const newList = { ...prevList };
      newList[recipe] = newList[recipe].filter(item => item.id !== itemId);
      return newList;
    });
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">لیست خرید</h1>
        <Button variant="ghost" size="icon" onClick={() => window.print()}>
          <Download className="h-5 w-5" />
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
            <CardTitle>مواد لازم</CardTitle>
            <CardDescription>بر اساس برنامه غذایی هفتگی شما.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(list).map(([recipe, items]) => (
            items.length > 0 && (
              <div key={recipe}>
                <h3 className="font-semibold mb-2">{recipe}</h3>
                <div className="space-y-3">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center justify-between group">
                       <div className="flex items-center gap-3">
                          <Checkbox
                            id={`item-${item.id}`}
                            checked={item.checked}
                            onCheckedChange={() => handleToggle(recipe as keyof ShoppingList, item.id)}
                            dir="rtl"
                          />
                          <Label
                            htmlFor={`item-${item.id}`}
                            className={`transition-colors ${item.checked ? 'text-muted-foreground line-through' : ''}`}
                          >
                            {item.name}
                          </Label>
                       </div>
                       <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive opacity-0 group-hover:opacity-100" onClick={() => handleDeleteItem(recipe as keyof ShoppingList, item.id)}>
                           <Trash className="h-4 w-4" />
                       </Button>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
              </div>
            )
          ))}

          <div>
             <Label htmlFor="customItem" className="mb-2 block">افزودن مورد دلخواه</Label>
             <div className="flex gap-2">
                <Input 
                    id="customItem"
                    dir="rtl"
                    placeholder="مثلا: دستمال کاغذی"
                    value={customItem}
                    onChange={(e) => setCustomItem(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomItem()}
                />
                <Button size="icon" onClick={handleAddCustomItem}><Plus /></Button>
             </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
