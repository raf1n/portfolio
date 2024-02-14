import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4 px-8 sticky top-0">
      <div className="flex items-center space-x-8">
        <Link className="text-2xl font-bold" href="#">
          Rafin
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
          Contact us
        </Link>
      </div>
      <Button className="px-6 py-2 border rounded-full hover:bg-white hover:text-black">
        See my work
      </Button>
    </nav>
  );
}
