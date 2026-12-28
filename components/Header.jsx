import Link from "next/link";
import Nav from "@/components/Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  return (
    <header className="on-blue bg-primary text-white">
      <div className="container flex justify-between items-center py-5">
        <Link href="/" className="text-2xl md:text-3xl font-extrabold">
          Hafiz Abdulkareem<span className="text-ring">.</span>
        </Link>
        <Nav className="hidden md:flex gap-8" />
        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
