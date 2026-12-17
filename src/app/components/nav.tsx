import Link from "next/link";

const navLink = "no-underline opacity-70 hover:opacity-100 transition-opacity";

export default function Nav() {
  return (
    <header className="w-full flex justify-center border-b border-line">
      <nav className="flex flex-row items-center justify-between w-[310px] md:w-[600px] lg:w-[700px] py-4 text-base">
        <Link href="/" className="no-underline font-semibold">
          Brian Cao
        </Link>
        <div className="flex flex-row space-x-6">
          <Link href="/writing" className={navLink}>
            Writing
          </Link>
          <Link href="/projects" className={navLink}>
            Projects
          </Link>
        </div>
      </nav>
    </header>
  );
}
