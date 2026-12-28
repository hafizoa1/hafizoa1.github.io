import { email } from "@/lib/data";

const Footer = () => {
  return (
    <footer className="on-blue bg-primary text-white">
      <div className="container py-8 flex flex-wrap justify-between gap-x-8 gap-y-2">
        <p>Hafiz Abdulkareem, London</p>
        <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>
      </div>
    </footer>
  );
};

export default Footer;
