import {
  Github,
  Linkedin,
  Facebook,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8">

      <div className="flex justify-center gap-6">

        <a
          href="https://github.com/Maryam5197?tab=repositories/"
          target="_blank"
          className="hover:text-cyan-400 transition"
        >
          <Github size={28} />
        </a>

        <a
          href="https://www.linkedin.com/in/maryam-mamtaz-98b429383//"
          target="_blank"
          className="hover:text-cyan-400 transition"
        >
          <Linkedin size={28} />
        </a>

        <a
          href="https://web.facebook.com/profile.php?id=61580798811169/"
          target="_blank"
          className="hover:text-cyan-400 transition"
        >
          <Facebook size={28} />
        </a>

      </div>

      <p className="text-center text-gray-500 mt-4 text-sm">
        © 2026 MyPortfolio. All rights reserved.
      </p>

    </footer>
  );
}