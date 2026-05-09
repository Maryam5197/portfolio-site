import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">

      <h1 className="text-2xl font-bold text-cyan-400">
        MyPortfolio
      </h1>

      <div className="flex items-center gap-6 text-sm font-medium">

        <Link
          href="/"
          className="hover:text-cyan-400 transition"
        >
          Home
        </Link>

        <Link
          href="/about"
          className="hover:text-cyan-400 transition"
        >
          About
        </Link>

        <Link
          href="/projects"
          className="hover:text-cyan-400 transition"
        >
          Projects
        </Link>

        <Link
          href="/contact"
          className="hover:text-cyan-400 transition"
        >
          Contact
        </Link>

      </div>
    </nav>
  );
}