import { Button } from "@/components/ui/button";
import { email, github, linkedin } from "@/lib/data";

export const metadata = { title: "Contact" };

const Contact = () => {
  return (
    <div className="container py-12 md:py-16 min-h-[60vh]">
      <h1 className="text-[36px] md:text-[48px]">Contact</h1>
      <p className="mt-6 text-[19px] max-w-[46ch]">Email is the best way to reach me, or message me on LinkedIn.</p>
      <Button asChild size="lg" className="mt-6">
        <a href={`mailto:${email}`}>{email}</a>
      </Button>
      <p className="mt-6 flex gap-6 font-bold text-[#1b52b5]">
        <a href={linkedin} className="underline underline-offset-4">LinkedIn</a>
        <a href={github} className="underline underline-offset-4">GitHub</a>
      </p>
    </div>
  );
};

export default Contact;
