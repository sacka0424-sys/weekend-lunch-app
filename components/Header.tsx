'use client';

import Link from 'next/link';

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="rounded-b-[2rem] bg-navy px-5 pb-8 pt-5 text-white shadow-soft">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <Link href="/" className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold">
          ホーム
        </Link>
        <p className="rounded-full bg-sunshine px-3 py-1 text-xs font-black text-navy">7人家族向け</p>
      </div>
      <div className="mx-auto mt-7 max-w-xl">
        <p className="text-sm font-bold text-sunshine">週末昼飯決定アプリ</p>
        <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight">{title}</h1>
        {subtitle ? <p className="mt-3 text-base font-medium text-white/85">{subtitle}</p> : null}
      </div>
    </header>
  );
}
