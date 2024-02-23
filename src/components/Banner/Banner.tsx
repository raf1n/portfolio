import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <div className="space-y-6">
      <div>
        <Image
          style={{ borderRadius: "10%", height: 150, objectFit: "cover" }}
          height={200}
          content="responsive"
          width={200}
          alt="rafin"
          src="https://i.ibb.co/S7ymFJm/1707917711838.jpg"
        />
      </div>
      <h1 className="text-4xl font-bold">I’m Rahim Uddin Rafin</h1>
      <p className="text-xl">
        Software Developer Based
        <br /> <span>in Dhaka, Bangladesh.</span>
      </p>
    </div>
  );
};

export default Banner;
