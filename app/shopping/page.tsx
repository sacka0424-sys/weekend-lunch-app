'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Header } from '@/components/Header';
import {
  getSelectedMenuName,
  getShoppingItems,
  saveShoppingItems,
  type ShoppingItem,
} from '@/lib/storage';

export default function ShoppingPage() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [selectedMenuName, setSelectedMenuName] = useState('');

  useEffect(() => {
    setItems(getShoppingItems());
    setSelectedMenuName(getSelectedMenuName());
  }, []);

  const copyText = useMemo(() => {
    const title = selectedMenuName ? `今日の昼：${selectedMenuName}` : '今日の昼の買い物リスト';
    const lines = items.length > 0 ? items.map((item) => `□ ${item.name}`) : ['買い足しなし'];
    return [title, ...lines].join('\n');
  }, [items, selectedMenuName]);

  const toggleItem = (id: string) => {
    const nextItems = items.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item));
    setItems(nextItems);
    saveShoppingItems(nextItems);
  };

  return (
    <main className="min-h-screen pb-10">
      <Header title="買い物リスト" subtitle="LINEやメモに貼りやすいテキストも用意しました。" />

      <section className="mx-auto max-w-xl px-5 py-7">
        <div className="rounded-[2rem] bg-white p-5 shadow-soft">
          <p className="text-sm font-black text-navy/60">選んだ献立</p>
          <h2 className="mt-2 text-2xl font-black text-navy">{selectedMenuName || 'まだ選ばれていません'}</h2>
          {!selectedMenuName ? (
            <Link href="/suggest" className="mt-4 block rounded-2xl bg-sunshine px-5 py-4 text-center text-lg font-black text-navy">
              献立を選ぶ
            </Link>
          ) : null}
        </div>

        <div className="mt-6 rounded-[2rem] bg-white p-5 shadow-soft">
          <h2 className="text-xl font-black text-navy">足りない食材</h2>
          {items.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-sunshine/25 p-4 font-bold text-navy/75">
              買い足しなしで作れます。すごい！
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li key={item.id} className="rounded-2xl bg-navy/5 p-4">
                  <label className="flex items-center gap-3 text-lg font-black text-navy">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => toggleItem(item.id)}
                      className="h-6 w-6 accent-navy"
                    />
                    <span className={item.checked ? 'text-navy/35 line-through' : ''}>{item.name}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 rounded-[2rem] bg-white p-5 shadow-soft">
          <h2 className="text-xl font-black text-navy">コピー用テキスト</h2>
          <textarea
            readOnly
            value={copyText}
            className="mt-4 h-44 w-full rounded-2xl border-2 border-navy/10 bg-white p-4 text-base font-bold leading-7 text-navy outline-none"
          />
          <p className="mt-3 text-sm font-bold text-navy/60">長押しで選択して、LINEや家族チャットに貼り付けできます。</p>
        </div>
      </section>
    </main>
  );
}
