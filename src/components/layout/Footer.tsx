import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import Menubar from "@/components/navigation/Menubar";
import SocialsMenu from "@/components/navigation/SocialsMenu";

const Footer = () => {
  return (
    <footer className="border-t border-[#e7e9ee] bg-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2 className="display-title mt-5 max-w-xl text-4xl font-black md:text-6xl">
            Have a project in mind?
          </h2>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#7055d9]">
              Get in touch
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/harshilShahResume.pdf" target="_blank" className="inline-flex items-center gap-2 rounded-full border border-[#d9dde6] px-5 py-3 text-sm font-bold text-[#344054] transition hover:border-[#7055d9] hover:text-[#7055d9]">
              <Download size={16} />
              Resume
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-start gap-6 md:items-end">
          <Menubar isContactVisible />
          <SocialsMenu />
        </div>
      </div>
      <div className="border-t border-[#edf0f4]">
        <div className="container-shell flex flex-col gap-2 py-5 text-xs text-[#98a2b3] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Harshil Shah. All rights reserved.</span>
          <span>Frontend development · Angular · UX</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
