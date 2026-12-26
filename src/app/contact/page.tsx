import { Mail,  MapPin, Phone } from "lucide-react";
import profileImg from "../../../public/profile.jpg";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Contact | Harshil Shah - Frontend Developer",
  description:
    "Get in touch with Harshil Shah for web development projects, collaborations, and job opportunities.",
  keywords: [
    "Contact Harshil Shah",
    "Angular Developer Contact",
    "Work with Harshil Shah",
  ],
  robots: "index, follow",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact | Harshil Shah",
    description: "Contact Senior Frontend Developer Harshil Shah for frontend roles and web development projects.",
    images: [{ url: "/profile.jpg", alt: "Harshil Shah" }],
  },
  twitter: {
    card: "summary",
    title: "Contact | Harshil Shah",
    description: "Get in touch with Harshil Shah for frontend development opportunities.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

const Contact = () => {
  return (
    <main className="container-shell grid min-h-[760px] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1fr_420px]">
      <section>
        <p className="eyebrow">Contact</p>
        <h1 className="display-title mt-6 text-[clamp(4.5rem,9vw,8.5rem)] font-black">Let&apos;s<span className="block text-[#7055d9]">connect.</span></h1>
        <p className="mt-7 max-w-xl text-lg leading-8 text-[#667085]">
          Available for frontend roles, product collaborations, and interface development engagements.
        </p>
        <div className="mt-10 grid max-w-2xl gap-px border border-[#e7e9ee] bg-[#e7e9ee] sm:grid-cols-2">
          <Link href="mailto:harshil98shah@gmail.com" className="group bg-white p-6">
            <Mail className="text-[#7055d9]" size={22} />
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#98a2b3]">Email</p>
            <p className="mt-2 break-all text-sm font-black group-hover:text-[#7055d9]">harshil98shah@gmail.com</p>
          </Link>
          <Link href="tel:+919586095789" className="group bg-white p-6">
            <Phone className="text-[#7055d9]" size={22} />
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#98a2b3]">Phone</p>
            <p className="mt-2 text-sm font-black group-hover:text-[#7055d9]">+91 95860 95789</p>
          </Link>
          <div className="bg-white p-6 sm:col-span-2">
            <MapPin className="text-[#7055d9]" size={22} />
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#98a2b3]">Location</p>
            <p className="mt-2 text-sm font-black">Hyderabad, India</p>
          </div>
        </div>
      </section>
      <aside className="relative mx-auto w-full max-w-[420px]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#ebe9df]">
          <Image src={profileImg} alt="Harshil Shah" fill priority sizes="420px" className="object-cover" />
        </div>
        <div className="surface-line absolute -bottom-5 left-6 right-6 rounded-2xl p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#98a2b3]">Availability</p>
          <p className="mt-2 text-sm font-black">Open to opportunities</p>
        </div>
      </aside>
    </main>
  );
};

export default Contact;
