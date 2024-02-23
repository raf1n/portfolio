"use client";
import React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { Button } from "../ui/button";
import Link from "next/link";

const Works = () => {
  const plugin = React.useRef(Autoplay({ delay: 2000 }));

  return (
    <div className="mx-auto mt-10 border-t-2">
      <h2 className="text-2xl font-semibold mb-6 mt-4">Selected Works</h2>
      <div className="mt-6 grid gap-16 lg:grid-cols-1 lg:gap-x-5 lg:gap-y-12">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <div className="bg-white shadow rounded-lg space-x-4 p-4">
              <div className=" block">
                <div className="">
                  <div className="max-h-[400px] rounded-lg overflow-hidden hover:overflow-y-scroll">
                    <Image
                      alt="Akuntana website screenshot"
                      className="rounded-lg"
                      height={400}
                      src="/assets/ecom-image-1.png"
                      layout="fixed"
                      objectFit="cover"
                      width={600}
                    />
                  </div>
                </div>

                <p className="text-xl mt-4 font-semibold text-gray-900">
                  EaseShopping
                </p>
                <p className="mt-3 text-base text-gray-500">
                  A multi-vendor e-commerce system. It is a platform that allows
                  the user to buy and sell products online.
                </p>
              </div>
            </div>
          </AlertDialogTrigger>
          <AlertDialogContent style={{ maxWidth: "80vw" }}>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-center space-y-4 mb-2">
                EaseShopping - A Multivendor E-Commerce Website
              </AlertDialogTitle>
              <AlertDialogDescription className="text-base">
                <ul className="list-disc pl-4 text-gray-600">
                  <li>
                    Developed an innovative e-commerce platform using Next.js,
                    Redux, Nest.js, and MongoDB.
                  </li>
                  <li>
                    Features a visually appealing interface showcasing
                    top-rated, popular, featured, and new products across
                    diverse categories like electronics, fashion, and more.
                  </li>
                  <li>
                    Seamless navigation enables users to explore multiple
                    product categories, add items to their cart, wishlist and
                    report, and securely complete transactions via SSL Commerce
                    payment getaway.
                  </li>
                  <li>
                    Comprehensive profile dashboard allows users to track
                    orders, update profiles, manage addresses, and leave product
                    reviews.
                  </li>
                  <li>
                    Advanced filtering and search functionalities empower users
                    to refine search results and easily find desired products.
                  </li>
                  <li>
                    Prioritizes functionality, usability, and aesthetics,
                    delivering a superior shopping experience to users.
                  </li>
                </ul>
                <div className="flex items-center gap-2 mt-6">
                  <p className="font-medium text-gray-700 ">Technologies: </p>
                  <p className="space-x-2">
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      Next.js
                    </span>
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      Redux
                    </span>
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      Nest.js
                    </span>
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      MongoDB
                    </span>
                  </p>
                </div>
              </AlertDialogDescription>
              <Link
                className="block mx-auto "
                target="_"
                href={"https://ecommerce-nextjs-frontend-seven.vercel.app/"}
              >
                <Button className="px-6 mt-4 py-2 border rounded-md hover:bg-white hover:text-black">
                  Live Link
                </Button>
              </Link>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <div className="bg-white shadow rounded-lg space-x-4 p-4">
              <div className=" block">
                <Carousel
                  plugins={[plugin.current]}
                  className="w-full"
                  onMouseEnter={plugin.current.stop}
                  onMouseLeave={plugin.current.reset}
                >
                  <CarouselContent>
                    {Array.from({ length: 2 }).map((_, index) => (
                      <CarouselItem key={index}>
                        <div className="">
                          <div className="max-h-[400px] rounded-lg hover:overflow-y-scroll">
                            <Image
                              alt="Akuntana website screenshot"
                              className="rounded-lg"
                              height={400}
                              src="/assets/ecom-image-1.png"
                              layout="fixed"
                              objectFit="cover"
                              width={600}
                            />
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>

                <p className="text-xl mt-4 font-semibold text-gray-900">
                  EaseShopping
                </p>
                <p className="mt-3 text-base text-gray-500">
                  A multi-vendor e-commerce system. It is a platform that allows
                  the user to buy and sell products online.
                </p>
              </div>
            </div>
          </AlertDialogTrigger>
          <AlertDialogContent style={{ maxWidth: "80vw" }}>
            <AlertDialogHeader>
              <AlertDialogTitle className="text-center space-y-4 mb-2">
                EaseShopping - A Multivendor E-Commerce Website
              </AlertDialogTitle>
              <AlertDialogDescription className="text-base">
                <ul className="list-disc pl-4 text-gray-600">
                  <li>
                    Developed an innovative e-commerce platform using Next.js,
                    Redux, Nest.js, and MongoDB.
                  </li>
                  <li>
                    Features a visually appealing interface showcasing
                    top-rated, popular, featured, and new products across
                    diverse categories like electronics, fashion, and more.
                  </li>
                  <li>
                    Seamless navigation enables users to explore multiple
                    product categories, add items to their cart, wishlist and
                    report, and securely complete transactions via SSL Commerce
                    payment getaway.
                  </li>
                  <li>
                    Comprehensive profile dashboard allows users to track
                    orders, update profiles, manage addresses, and leave product
                    reviews.
                  </li>
                  <li>
                    Advanced filtering and search functionalities empower users
                    to refine search results and easily find desired products.
                  </li>
                  <li>
                    Prioritizes functionality, usability, and aesthetics,
                    delivering a superior shopping experience to users.
                  </li>
                </ul>
                <div className="flex items-center gap-2 mt-6">
                  <p className="font-medium text-gray-700">Technologies: </p>
                  <p className="space-x-2">
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      Next.js
                    </span>
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      Redux
                    </span>
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      Nest.js
                    </span>
                    <span className="border px-2 py-2 rounded-md shadow text-gray-700">
                      MongoDB
                    </span>
                  </p>
                </div>
              </AlertDialogDescription>
              <Link
                className="block mx-auto "
                target="_"
                href={"https://ecommerce-nextjs-frontend-seven.vercel.app/"}
              >
                <Button className="px-6 mt-4 py-2 border rounded-md hover:bg-white hover:text-black">
                  Live Link
                </Button>
              </Link>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default Works;
