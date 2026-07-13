import Link from "next/link";
import Image from "next/image";

export function TardigradeMark({
  size = 30,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/tardigrade.svg"
      width={size}
      height={size}
      alt="tardigrade"
      priority
      unoptimized
      className={className}
    />
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <TardigradeMark size={30} className="transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-mono text-[15px] tracking-tight text-ink whitespace-nowrap">
        tardigrade
        <span className="text-ink-3 hidden sm:inline">-agent</span>
      </span>
    </Link>
  );
}
