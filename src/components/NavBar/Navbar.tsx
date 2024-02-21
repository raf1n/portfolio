import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PiCodeFill } from "react-icons/pi";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-2 px-8 sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center space-x-8">
        <Link className="text-2xl flex items-center gap-1" href="#">
          <PiCodeFill size={30} />
          <p className="text-lg tracking-wide font-medium hover:text-gray-600">
            Rafin&apos;s Code Chronicle
          </p>
        </Link>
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
      <Button className="px-6 py-2 border rounded-full hover:bg-white hover:text-black">
        See my work
      </Button>
    </nav>
  );
}
