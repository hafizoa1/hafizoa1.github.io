"use client";

import { useState } from "react";
import { FaAws, FaDocker, FaGitAlt, FaJava, FaPython, FaReact } from "react-icons/fa";
import { SiLiquibase, SiPostgresql, SiSpring, SiTypescript } from "react-icons/si";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { about, experience } from "@/lib/data";

const skills = [
  {
    title: "Used at work",
    items: [
      { icon: <FaJava />, name: "Java" },
      { icon: <SiSpring />, name: "Spring Boot" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <FaPython />, name: "Python" },
      { icon: <SiLiquibase />, name: "Liquibase" },
      { icon: <FaDocker />, name: "Docker" },
      { icon: <FaGitAlt />, name: "Git" },
    ],
  },
  {
    title: "Used in my own projects",
    items: [
      { icon: <FaReact />, name: "React" },
      { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <FaAws />, name: "AWS Lambda" },
    ],
  },
];

const Resume = () => {
  const [open, setOpen] = useState([0]);
  const toggle = (index) =>
    setOpen(open.includes(index) ? open.filter((i) => i !== index) : [...open, index]);

  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-[36px] md:text-[48px]">Resume</h1>
      <Tabs defaultValue="experience" className="mt-8 grid md:grid-cols-[220px_1fr] gap-8 lg:gap-14 items-start">
        <TabsList aria-label="Resume sections" className="flex-wrap md:flex-col md:items-stretch gap-3">
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="about">About me</TabsTrigger>
        </TabsList>

        <div className="min-h-[60vh]">
          <TabsContent value="experience">
            <ul className="grid gap-5">
              {experience.map((job, index) => {
                const expanded = open.includes(index);
                return (
                  <li key={job.company} className="bg-mist rounded-xl p-6">
                    <span className="font-bold text-[#1b52b5]">{job.duration}</span>
                    <h2 className="mt-1 !text-2xl">{job.company}</h2>
                    <p className="text-soft">{job.position}</p>
                    <button
                      className="mt-2 min-h-[44px] font-bold text-[#1b52b5] underline underline-offset-4"
                      aria-expanded={expanded}
                      aria-controls={`job-${index}`}
                      onClick={() => toggle(index)}
                    >
                      {expanded ? "Hide responsibilities" : "View responsibilities"}
                    </button>
                    <ul id={`job-${index}`} className={`mt-2 list-disc pl-5 gap-2 max-w-[68ch] ${expanded ? "grid" : "hidden"}`}>
                      {job.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </TabsContent>

          <TabsContent value="skills">
            {skills.map((group) => (
              <section key={group.title} className="mb-10">
                <h2 className="!text-2xl">{group.title}</h2>
                <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {group.items.map((skill) => (
                    <li key={skill.name} className="bg-mist rounded-xl h-[130px] flex flex-col justify-center items-center gap-2">
                      <span className="text-5xl text-primary" aria-hidden="true">{skill.icon}</span>
                      <span className="font-medium">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </TabsContent>

          <TabsContent value="about">
            <div className="grid gap-4 max-w-[62ch] text-[19px]">
              {about.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Resume;
