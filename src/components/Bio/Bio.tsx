import React from "react";
import { Button } from "../ui/button";

const Bio = () => {
  return (
    <>
      <h2 className="text-5xl font-bold leading-tight">
        Passionate engineer creating outstanding Digital Products.
      </h2>
      <div className="mt-6 flex space-x-4">
        <Button variant={"default"}>Talk with me</Button>
        <Button variant="outline">See my work</Button>
      </div>
    </>
  );
};

export default Bio;
