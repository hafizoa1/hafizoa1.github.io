"use client";

import { useEffect, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects } from "@/lib/data";

const Projects = () => {
  const [tab, setTab] = useState(projects[0].id);

  // The board on the home page links to /projects#ludo and so on.
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1);
      if (projects.some((project) => project.id === id)) setTab(id);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const change = (id) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-[36px] md:text-[48px]">Projects</h1>
      <Tabs value={tab} onValueChange={change} className="mt-8 grid md:grid-cols-[240px_1fr] gap-8 lg:gap-14 items-start">
        <TabsList aria-label="Projects" className="flex-wrap md:flex-col md:items-stretch gap-3">
          {projects.map((project) => (
            <TabsTrigger key={project.id} value={project.id}>
              <span className="w-4 h-4 rounded-full border-2 border-white shrink-0" style={{ background: project.color }} />
              {project.name}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="min-h-[50vh]">
          {projects.map((project) => (
            <TabsContent key={project.id} value={project.id} className="overflow-hidden bg-mist">
              <div className="h-4" style={{ background: project.color }} />
              <div className="p-6 md:p-10 grid gap-4 max-w-[70ch]">
                <h2>{project.name}</h2>
                <p className="text-soft">{project.stack}</p>
                {project.text.map((line) => (
                  <p key={line} className="text-[18px]">{line}</p>
                ))}
                {project.code.length > 0 && (
                  <p className="flex flex-wrap gap-x-6 gap-y-2">
                    {project.code.map((item) => (
                      <a key={item.href} href={item.href} className="font-bold text-[#1b52b5] underline underline-offset-4">
                        {item.label}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
};

export default Projects;
