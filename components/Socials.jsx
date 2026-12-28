import { FaGithub, FaLinkedin } from "react-icons/fa";
import { github, linkedin } from "@/lib/data";

const socials = [
  { icon: <FaGithub />, label: "GitHub", href: github },
  { icon: <FaLinkedin />, label: "LinkedIn", href: linkedin },
];

const Socials = () => {
  return (
    <div className="flex gap-3">
      {socials.map((item) => (
        <a
          key={item.label}
          href={item.href}
          aria-label={item.label}
          className="w-12 h-12 border-2 border-white rounded-full flex justify-center items-center text-xl hover:bg-accent hover:border-accent hover:text-ink transition-colors"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default Socials;
