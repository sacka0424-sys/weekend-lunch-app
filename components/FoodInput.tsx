'use client';

import { FormEvent, useEffect, useState } from 'react';
import { FridgeItem, getFridgeItems, saveFridgeItems } from '@/lib/storage';

const examples = ['卵', 'ツナ缶', '玉ねぎ', 'うどん', 'そうめん', 'ご飯'];

export function FoodInput() {
  const [items, setItems] = useState<FridgeItem[]>([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    setItems(getFridgeItems());
  }, []);

  const updateItems = (nextItems: FridgeItem[]) => {
    setItems(nextItems);
    saveFridgeItems(nextItems);
  };

  const addItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    updateItems([
      { id: crypto.randomUUID(), name: trimmedName, amount: amount.trim() || undefined },
      ...items,
    ]);
    setName('');
    setAmount('');
  };

  const removeItem = (id: string) => {
    updateItems(items.filter((item) => item.id !== id));
  };

  const addExample = (example: string) => {
    if (items.some((item) => item.name === example)) return;
    updateItems([{ id: crypto.randomUUID(), name: example }, ...items]);
  };

  return (
    <section className="space-y-6">
      <form onSubmit={addItem} className="rounded-[2rem] bg-white p-5 shadow-soft">
        <label className="block text-lg font-black text-navy" htmlFor="food-name">
          食材名
        </label>
        <input
          id="food-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="例：卵"
          className="mt-3 w-full rounded-2xl border-2 border-navy/10 bg-white px-4 py-4 text-lg font-bold outline-none focus:border-sunshine"
        />

        <label className="mt-5 block text-lg font-black text-navy" htmlFor="food-amount">
          個数・量（任意）
        </label>
        <input
          id="food-amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="例：3個、1袋、少し"
          className="mt-3 w-full rounded-2xl border-2 border-navy/10 bg-white px-4 py-4 text-lg font-bold outline-none focus:border-sunshine"
        />

        <button className="mt-5 w-full rounded-2xl bg-sunshine px-5 py-4 text-xl font-black text-navy shadow-soft" type="submit">
          冷蔵庫に追加
        </button>
      </form>

      <div className="rounded-[2rem] bg-white p-5 shadow-soft">
        <h2 className="text-xl font-black text-navy">よくある食材</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => addExample(example)}
              className="rounded-full border-2 border-navy/10 px-4 py-2 text-base font-bold text-navy"
            >
              ＋ {example}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[2rem] bg-white p-5 shadow-soft">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-xl font-black text-navy">登録済み食材</h2>
          <p className="font-bold text-navy/60">{items.length}件</p>
        </div>
        {items.length === 0 ? (
          <p className="mt-5 rounded-2xl bg-sunshine/25 p-4 font-bold text-navy/70">
            まずは家にある食材を入れてください。
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 rounded-2xl bg-navy/5 p-4">
                <div>
                  <p className="text-lg font-black text-navy">{item.name}</p>
                  {item.amount ? <p className="text-sm font-bold text-navy/60">{item.amount}</p> : null}
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="rounded-full bg-white px-4 py-2 text-sm font-black text-navy shadow"
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
