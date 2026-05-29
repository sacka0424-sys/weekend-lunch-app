import Link from 'next/link';
import { FoodInput } from '@/components/FoodInput';
import { Header } from '@/components/Header';

export default function FridgePage() {
  return (
    <main className="min-h-screen pb-10">
      <Header title="冷蔵庫の中身を入力" subtitle="食材名だけでOK。個数や量は任意です。" />
      <section className="mx-auto max-w-xl px-5 py-7">
        <FoodInput />
        <Link
          href="/suggest"
          className="mt-6 block rounded-2xl bg-navy px-5 py-4 text-center text-xl font-black text-white shadow-soft"
        >
          今日の昼を決める
        </Link>
      </section>
    </main>
  );
}
