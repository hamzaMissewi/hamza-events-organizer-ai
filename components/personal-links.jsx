"use client";
import { Button } from "@/components/ui/button";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ChevronDown, Mail, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { RiExportFill, RiNotionFill } from "react-icons/ri";
import { LiaHackerrank } from "react-icons/lia";
import { personalLinks } from "@/lib/constants";
import { CiLink } from "react-icons/ci";

export function LinksMenu({ menuText = "Links", showIcon = true, menuItems }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={"outline"}
          size="sm"
          // hover:bg-[#961515]
          className="bg-gray-100 px-2 py-0 font-semibold text-black transition-colors hover:border hover:border-white hover:bg-gray-800 hover:text-white"
        >
          {showIcon && <CiLink className="h-6 w-6 font-bold" />}
          <span className="text-xs font-bold">{menuText}</span>
          {!showIcon && <ChevronDown className="h-2 w-2" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="z-[999] max-h-[80vh] w-48 space-y-1 p-2"
        align="end"
        sideOffset={8}
      >
        {menuItems.map((item, index) => (
          <DropdownMenuItem
            key={index}
            inset={false}
            // className="cursor-pointer flex items-center gap-2 p-2 rounded-md hover:bg-gray-100"
            className="flex cursor-pointer items-center gap-2 rounded-md p-2 transition-colors hover:bg-gray-700 hover:font-bold hover:text-[#C9A13A]"
            onClick={() => window.open(item.link, "_blank")}
          >
            {item.icon && <item.icon className="h-4 w-4" />}
            <span>{item.title}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function MyPersonalLinks() {
  const menuItems = [
    {
      link: personalLinks.linktree,
      icon: FaGithub,
      title: "Linktree",
    },
    {
      // id: 2,
      link: personalLinks.projects_notion,
      icon: RiNotionFill,
      title: "My Projects",
    },
    {
      // id: 2,
      link: personalLinks.projects_2,
      icon: RiNotionFill,
      title: "Projects Notion",
    },
    {
      // id: 3,
      link: personalLinks.github,
      icon: FaGithub,
      title: "GitHub",
    },
    {
      // id: 4,
      link: personalLinks.linkedin,
      icon: FaLinkedin,
      title: "LinkedIn",
    },
    {
      // id: 5,
      link: "mailto:hamza.missaoui28@gmail.com",
      icon: Mail,
      title: "Email",
    },
    {
      // id: 6,
      link: personalLinks.hackerrank,
      icon: LiaHackerrank,
      title: "HackerRank",
    },
    {
      // id: 7,
      link: personalLinks.portfolio,
      icon: RiExportFill,
      title: "Portfolio",
    },
    {
      // id: 8,
      link: personalLinks.portfolio_2,
      icon: RiExportFill,
      title: "Portfolio 2",
    },
    {
      // id: 9,
      link: personalLinks.x,
      icon: X,
      title: "Twitter",
    },
  ];

  return (
    <LinksMenu
      menuText="Links"
      menuItems={menuItems}
      // onItemClick={handleLinkClick}
    />
  );
  // return <LinksMenu menuText="Links" menuItems={menuItems} />;
}
