import Link from 'next/link';
import { Header } from '@/components/Header';

const actions = [
  {
    href: '/suggest',
    label: '今日の昼を決める',
    description: '冷蔵庫の中身から3つ提案します',
    primary: true,
  },
  {
    href: '/fridge',
    label: '冷蔵庫の中身を入力',
    description: '卵、ツナ缶、うどんなどを登録',
  },
  {
    href: '/shopping',
    label: '買い物リストを見る',
    description: '足りない食材をLINEに貼れます',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen pb-10">
      <Header title="今日の昼ごはんを30秒で決める" subtitle="安く、腹持ちよく、土日の昼に作りやすい献立を選びます。" />

      <section className="mx-auto max-w-xl px-5 py-7">
        <div className="rounded-[2rem] bg-white p-5 shadow-soft">
          <p className="text-sm font-black text-navy/60">家族構成</p>
          <h2 className="mt-2 text-2xl font-black text-navy">大人4人 + 子供3人</h2>
          <p className="mt-2 font-bold text-navy/70">13歳・5歳・1.5歳の子供も食べやすいメニューを優先します。</p>
        </div>

        <div className="mt-6 space-y-4">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`block rounded-[1.75rem] p-5 shadow-soft transition active:scale-[0.99] ${
                action.primary ? 'bg-sunshine text-navy' : 'bg-white text-navy'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black">{action.label}</h2>
                  <p className="mt-2 font-bold opacity-75">{action.description}</p>
                </div>
                <span className="text-3xl font-black">›</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
