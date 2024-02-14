import Banner from "@/components/Banner/Banner";
import Bio from "@/components/Bio/Bio";
import Experience from "@/components/Experience/Experience";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <div className="max-w-7xl mx-auto p-10">
        <div className="grid grid-cols-2 gap-10">
          <Banner />
          <div>
            <Bio />
            <Experience />
          </div>
        </div>
      </div>
    </div>
  );
}
