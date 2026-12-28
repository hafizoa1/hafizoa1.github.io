import Link from "next/link";
import { FiDownload } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import Board from "@/components/Board";
import Photo from "@/components/Photo";
import Socials from "@/components/Socials";
import { cvPath, email, experience } from "@/lib/data";

const Home = () => {
  return (
    <>
      <section className="on-blue bg-primary text-white">
        <div className="container grid md:grid-cols-2 gap-10 lg:gap-16 items-center pt-4 pb-14 md:pb-20">
          <div>
            <Photo className="w-[132px] h-[132px] md:w-[160px] md:h-[160px]" />
            <h1 className="mt-6 text-[38px] lg:text-[56px]">Hafiz Abdulkareem</h1>
            <p className="mt-4 text-[19px] max-w-[32em]">
              I&apos;m a software engineer in London, building Java and Spring Boot services for the NHS. Before
              that I worked on demand forecasting at THG and in electricity at Silicon Grid.
            </p>
            <p className="mt-4">
              <strong>Main skills:</strong> Java, Spring Boot, Python, SQL, PostgreSQL
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                {cvPath ? (
                  <a href={cvPath} download>
                    <FiDownload className="mr-2 text-xl" aria-hidden="true" />
                    Download CV
                  </a>
                ) : (
                  <Link href="/resume">See my experience</Link>
                )}
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${email}`}>Email me</a>
              </Button>
              <Socials />
            </div>
          </div>
          <Board />
        </div>
      </section>

      <section className="container py-14 md:py-20">
        <h2>Work</h2>
        <ul className="mt-8 border-b-2 border-ink">
          {experience.map((job) => (
            <li key={job.company} className="border-t-2 border-ink py-5 grid md:grid-cols-[150px_1fr_1.2fr] gap-x-8 gap-y-1">
              <span className="font-bold">{job.duration}</span>
              <span>
                <strong className="block text-xl leading-snug">{job.company}</strong>
                <span className="text-soft">{job.position}</span>
              </span>
              <span>{job.summary}</span>
            </li>
          ))}
        </ul>
        <Link href="/resume" className="inline-block mt-6 font-bold text-[#1b52b5] underline underline-offset-4">
          Full experience and skills
        </Link>
      </section>
    </>
  );
};

export default Home;
