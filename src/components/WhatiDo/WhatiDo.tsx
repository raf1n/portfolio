import React from "react";

const WhatiDo = () => {
  return (
    <div className="mx-auto border-t-2 mt-10">
      <h2 className="text-2xl font-semibold mb-6 mt-4">What I do</h2>
      <div className="space-y-4">
        <div className="flex items-start space-x-4 p-4 bg-white shadow rounded-lg">
          <LaptopIcon className="text-[#6e57e0] text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Frontend Development</h3>
            <p className="text-gray-600">
              Crafting immersive and engaging frontend experiences that
              captivate users and deliver seamless interactions
            </p>
          </div>
        </div>
        <div className="flex items-start space-x-4 p-4 bg-white shadow rounded-lg">
          <BuildingIcon className="text-[#6e57e0] text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Backend Development</h3>
            <p className="text-gray-600">
              Building robust and scalable backend systems to power your
              applications and handle complex data processing
            </p>
          </div>
        </div>
        <div className="flex items-start space-x-4 p-4 bg-white shadow rounded-lg">
          <MousePointerIcon className="text-[#6e57e0] text-3xl" />
          <div>
            <h3 className="text-lg font-semibold">Full Stack Development</h3>
            <p className="text-gray-600">
              Creating end-to-end solutions by combining frontend and backend
              technologies to deliver complete and dynamic web applications
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatiDo;

function BuildingIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </svg>
  );
}

function LaptopIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
    </svg>
  );
}

function MousePointerIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
      <path d="m13 13 6 6" />
    </svg>
  );
}
