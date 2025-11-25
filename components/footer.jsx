// import React from "react";
// import dynamic from "next/dynamic";
import { Mail, WholeWord } from "lucide-react";
import { CiLinkedin, CiTwitter } from "react-icons/ci";
import { FaBlog, FaGithub } from "react-icons/fa";
import { personalLinks } from "../lib/constants";

// const MyPersonalLinks = dynamic(() => import("./personal-links"), {
//   ssr: false,
//   loading: () => <div className="w-16 h-8 bg-gray-200 animate-pulse rounded" />,
// });

const Footer = () => {
  return (
    <footer className="border-t border-gray-800/50 py-8 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-6 text-sm text-gray-400">
        <span className="flex items-center gap-2">
          {/* ❤️ Made with Passion by Hamza Missaoui */}
          Created by Dev Hamza Missaoui
        </span>
      </div>

      <div className="flex items-center gap-4">
        {/* <MyPersonalLinks /> */}
        <a href={personalLinks.projects_notion} className="text-gray-400">
          <FaBlog className="w-5 h-5" />
        </a>
        <a href={personalLinks.x} className="text-gray-400">
          <CiTwitter className="w-5 h-5" />
        </a>
        <a href={personalLinks.linkedin} className="text-gray-400">
          <CiLinkedin className="w-5 h-5" />
        </a>
        <a href={personalLinks.portfolio} className="text-gray-400">
          <WholeWord className="w-5 h-5" />
        </a>
        <a href={personalLinks.github} className="text-gray-400">
          <FaGithub className="w-5 h-5" />
        </a>
        <a href={personalLinks.mail} className="text-gray-400">
          <Mail className="w-5 h-5" />
        </a>
        {/* <a
          href="https://www.youtube.com/roadsidecoder"
          className="text-gray-400"
        >
          <Youtube />
        </a>
        <a
          href="https://www.instagram.com/roadsidecoder"
          className="text-gray-400"
        >
          <Instagram className="w-5 h-5" />
        </a> */}
      </div>
    </footer>
  );
};

export default Footer;
