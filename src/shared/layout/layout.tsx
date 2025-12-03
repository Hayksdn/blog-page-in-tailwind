import type { ReactNode } from "react";
import Navbar from "../components/navbar";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full h-fit min-h-full flex flex-col mx-auto ">
      <Navbar />
      <div className="flex flex-col h-full flex-1 gap-16">{children}</div>
    </div>
  );
};
