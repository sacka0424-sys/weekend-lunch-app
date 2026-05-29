'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { MenuCard } from '@/components/MenuCard';
import { getFridgeItems, type FridgeItem } from '@/lib/storage';
import { suggestMenus, type SuggestedMenu } from '@/lib/suggest';

export default function SuggestPage() {
  const [fridgeItems, setFridgeItems] = useState<FridgeItem[]>([]);
  const [suggestions, setSuggestions] = useState<SuggestedMenu[]>([]);

  useEffect(() => {
    const storedItems = getFridgeItems();
    setFridgeItems(storedItems);
    setSuggestions(suggestMenus(storedItems, 3));
  }, []);

  return (
    <main className="min-h-screen pb-10">
      <Header title="昼飯のおすすめ3つ" subtitle="家にある食材に近く、30分以内で作りやすい順に並べました。" />

      <section className="mx-auto max-w-xl px-5 py-7">
        <div className="rounded-[2rem] bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black text-navy/60">登録食材</p>
              <p className="mt-1 text-xl font-black text-navy">{fridgeItems.length}件から提案</p>
            </div>
            <Link href="/fridge" className="rounded-full bg-sunshine px-4 py-2 text-sm font-black text-navy">
              変更
            </Link>
          </div>
          {fridgeItems.length > 0 ? (
            <p className="mt-3 font-bold text-navy/70">{fridgeItems.map((item) => item.name).join('、')}</p>
          ) : (
            <p className="mt-3 font-bold text-navy/70">未登録でも定番メニューから提案します。</p>
          )}
        </div>

        <div className="mt-6 space-y-5">
          {suggestions.map((menu, index) => (
            <MenuCard key={menu.id} menu={menu} rank={index + 1} />
          ))}
        </div>
      </section>
    </main>
  );
}
