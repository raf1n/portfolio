import Banner from "@/components/Banner/Banner";
import Bio from "@/components/Bio/Bio";
import Experience from "@/components/Experience/Experience";
import WhatiDo from "@/components/WhatiDo/WhatiDo";
import Works from "@/components/Works/Works";

export default function Home() {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-10 lg:px-20 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Banner />
          <div>
            <Bio />
            <Experience />
            <WhatiDo />
            <Works />
          </div>
        </div>
      </div>
    </div>
  );
}
