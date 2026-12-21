import Link from "next/link";
export function ShowcaseBar({ name }: { name: string }) {
  return <div className="flex items-center justify-between gap-3 bg-[#242420] px-5 py-2 text-[11px] text-[#f3eee4]"><Link href="/" className="font-semibold hover:underline">← Justin Studio</Link><span>{name} · Portfolio concept</span></div>;
}
