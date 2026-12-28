"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CiMenuFries } from "react-icons/ci";
import Nav from "./Nav";

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Open menu" className="w-11 h-11 flex items-center justify-center">
        <CiMenuFries className="text-[30px] text-accent" />
      </SheetTrigger>
      <SheetContent aria-describedby={undefined} className="on-blue flex flex-col text-white">
        <SheetTitle className="mt-24 mb-10 text-center text-2xl font-extrabold text-white">Hafiz Abdulkareem</SheetTitle>
        <Nav onNavigate={() => setOpen(false)} className="flex flex-col items-center gap-6 text-xl" />
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
