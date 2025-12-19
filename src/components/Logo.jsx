import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/">
      <Image
        src="/logo.png"
        height={56}
        width={120}
        loading="eager"
        alt="Logo"
        className="w-30 h-14"
      />
    </Link>
  );
}
