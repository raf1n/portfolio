import { BriefcaseIcon } from "lucide-react";
import React from "react";

const Experience = () => {
  return (
    <div className="mt-10">
      <div className="border mb-4"></div>
      <h3 className="text-2xl font-semibold">Working experience</h3>
      <div className="mt-4 space-y-4">
        <div className="flex items-center space-x-4">
          <BriefcaseIcon className="h-6 w-6 text-[#FF6A3D]" />
          <div>
            <h4 className="font-semibold">MERN Stack Developer</h4>
            <p className="text-sm text-gray-600">AyyKori Digital Ltd.</p>
            <p className="text-sm text-gray-600">Aug 2023 - December 2023</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <BriefcaseIcon className="h-6 w-6 text-[#FF4757]" />
          <div>
            <h4 className="font-semibold">Full Stack Developer Intern</h4>
            <p className="text-sm text-gray-600">Rich IT</p>
            <p className="text-sm text-gray-600">December 2022 - May 2023</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
