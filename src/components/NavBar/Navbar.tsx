"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PiCodeFill } from "react-icons/pi";
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for menu visibility

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // Toggle menu state on button click
  };

  return (
    <nav className="flex justify-between items-center py-2 px-8 sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex justify-between items-center">
        <Link
          className="text-base lg:text-2xl flex justify-between items-center gap-6 lg:gap-1"
          href="#"
        >
          <div className="flex items-center gap-1">
            <PiCodeFill size={30} />
            <p className="text-lg tracking-wide font-medium hover:text-gray-600">
              Rafin&apos;s Code Chronicle
            </p>
          </div>
          <GiHamburgerMenu
            onClick={toggleMenu}
            className="ml-16 hidden"
            size={20}
          />
        </Link>

        {isMenuOpen && (
          <div className="lg:hidden flex flex-col items-center space-y-2 absolute top-10 right-4 bg-white shadow-md rounded-md p-4">
            <Link className="text-base hover:text-gray-600" href="#">
              Services
            </Link>
            <Link className="text-base hover:text-gray-600" href="#">
              Works
            </Link>
            <Link className="text-base hover:text-gray-600" href="#">
              About me
            </Link>
            <Link className="text-base hover:text-gray-600" href="#">
              Contact me
            </Link>
          </div>
        )}

        <div className="space-x-8 ml-8 hidden lg:flex">
          <Link className="text-base hover:text-gray-600" href="#">
            Services
          </Link>
          <Link className="text-base hover:text-gray-600" href="#">
            Works
          </Link>
          <Link className="text-base hover:text-gray-600" href="#">
            About me
          </Link>
          <Link className="text-base hover:text-gray-600" href="#">
            Contact me
          </Link>
        </div>
      </div>
      <Button className="px-6 py-2 border rounded-full hover:bg-white hover:text-black hidden lg:flex">
        See my work
      </Button>
    </nav>
  );
}
