'use client';

import { useRouter } from 'next/navigation';
import { saveSelectedMenuName, saveShoppingList } from '@/lib/storage';
import type { SuggestedMenu } from '@/lib/suggest';

const ScoreDots = ({ label, score }: { label: string; score: number }) => (
  <div className="rounded-2xl bg-navy/5 p-3">
    <p className="text-xs font-black text-navy/60">{label}</p>
    <p className="mt-1 text-lg font-black text-navy">{'★'.repeat(score)}</p>
  </div>
);

export function MenuCard({ menu, rank }: { menu: SuggestedMenu; rank: number }) {
  const router = useRouter();

  const chooseMenu = () => {
    saveShoppingList(menu.missingIngredients);
    saveSelectedMenuName(menu.name);
    router.push('/shopping');
  };

  return (
    <article className="rounded-[2rem] bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black text-sunshine">おすすめ {rank}</p>
          <h2 className="mt-1 text-2xl font-black leading-tight text-navy">{menu.name}</h2>
        </div>
        <div className="rounded-2xl bg-navy px-3 py-2 text-center text-white">
          <p className="text-xs font-bold">調理</p>
          <p className="text-lg font-black">{menu.timeMinutes}分</p>
        </div>
      </div>

      <p className="mt-4 rounded-2xl bg-sunshine/25 p-4 font-bold text-navy/75">{menu.note}</p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <ScoreDots label="安さ" score={menu.cheapness} />
        <ScoreDots label="腹持ち" score={menu.fullness} />
        <ScoreDots label="子供向け" score={menu.kidFriendly} />
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <h3 className="font-black text-navy">使う食材</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {menu.ingredients.map((ingredient) => {
              const isAvailable = menu.availableIngredients.includes(ingredient);
              return (
                <span
                  key={ingredient}
                  className={`rounded-full px-3 py-2 text-sm font-bold ${
                    isAvailable ? 'bg-sunshine text-navy' : 'bg-navy/5 text-navy/65'
                  }`}
                >
                  {ingredient}
                </span>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-black text-navy">足りない食材</h3>
          <p className="mt-2 rounded-2xl bg-navy/5 p-3 font-bold text-navy/75">
            {menu.missingIngredients.length > 0 ? menu.missingIngredients.join('、') : '買い足しなしで作れます！'}
          </p>
        </div>
      </div>

      <button onClick={chooseMenu} className="mt-6 w-full rounded-2xl bg-navy px-5 py-4 text-xl font-black text-white">
        これにする
      </button>
    </article>
  );
}
