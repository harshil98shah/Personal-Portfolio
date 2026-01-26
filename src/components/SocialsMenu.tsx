import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import React from "react";

const SocialsMenu = () => {
  return (
    <nav>
      <ul className="flex space-x-6 font-bold text-[20px] text-[#4e525a]">
        <li className="hover:text-purple-600">
          <Link
            href="https://linkedin.com/in/harshil-98-shah"
            target="_blank"
          >
            <Linkedin />
          </Link>
        </li>
        <li className="hover:text-purple-600">
          <Link href="https://github.com/shahharshil123" target="_blank">
            <Github />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default SocialsMenu;
