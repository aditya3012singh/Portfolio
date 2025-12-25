"use client";

import { ArrowRight, Github, Link, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useCurrPage } from "@/lib/store";
import AnimatedSection from "../framer/AnimatedSection";

const showcaseData = [
  {
    title: "Endeavour Website",
    image:
      "/new/image.png", // Replace with actual preview if available
    description:
      "Full-stack event website with Devfolio-style team registration system.",
    tags: ["React", "MongoDB", "Node.js", "Tailwind"],
    link: "http://e-cell.in/endeavour",
    linkLabel: "Visit Site",
  },
  {
  title: "NoteNexus",
  image:
    "https://github.com/aditya3012singh/NoteNexus-CollegeNoteSharing/blob/main/my-project/public/notes.png?raw=true",
  description:
    "Full-stack academic platform for sharing notes, study tips, and academic resources with secure authentication and fast file access.",
  tags: [
    "Express.js",
    "React",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "AWS S3",
    "JWT",
  ],
  link: "https://notesnexuskiet.netlify.app",
  github: "https://github.com/aditya3012singh/NoteNexus-CollegeNoteSharing",
  linkLabel: "Live Website",
},
  {
    title: "HelloDost : Real-Time Chat App",
    image:
      "https://github.com/aditya3012singh/Chat-App/blob/main/frontend/public/image.png?raw=true",
    description:
      "Real-time one-to-one chat application with instant messaging, authentication, and online presence tracking.",
    tags: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MongoDB",
      "JWT",
    ],
    link: "https://hellodost.netlify.app",
    github: "https://github.com/aditya3012singh/Chat-App",
    linkLabel: "Live Website",
  },
];

export default function MyWorks() {
  const { setPage } = useCurrPage();
  return (
    <section className="text-white pt-30 md:px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 font-medium mb-2">
          <Rocket size={22} />
          <h2 className="text-2xl font-bold">Dev Work Showcase</h2>
        </div>
        <p className="text-[#999999] font-medium text-sm">
          A glimpse into my best web projects—clean, functional, and modern.
        </p>

        <div className="w-full border-b border-dashed border-[#202021] my-6"></div>

        <div className="space-y-2">
          {showcaseData.map((item, i) => (
            <motion.div
              key={i}
              className="bg-[#0A0A0B] border  justify-center items-center h-full border-[#202021] rounded-2xl p-4 flex flex-col md:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
            >
              <div className="w-full md:w-1/2">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={500}
                  className="rounded-xl object-cover w-full"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-between gap-1">
                <div>
                  <div className="text-xl flex items-center cursor-pointer gap-2 text-white/80 font-semibold">
                    <p className="mr-2">{item.title}</p>
                    {item.github && (
                      <Github
                        className="p-1 border border-[#202021] text-[#999999] duration-500 hover:bg-black bg-[#141415] rounded-full"
                        onClick={() => window.open(item.github, "_blank")}
                      />
                    )}
                    {item.link && (
                      <Link
                        className="p-1 text-[#999999] border border-[#202021] duration-500 hover:bg-black bg-[#141415] rounded-full"
                        onClick={() => window.open(item.link, "_blank")}
                      ></Link>
                    )}
                  </div>
                  <div className="flex flex-wrap border-t-1 border-b-1 py-3 border-[#202021] border-dashed gap-2 text-xs text-[#999999] font-medium my-2">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="after:content-['•'] last:after:content-[''] after:mx-2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-[#999999]">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
          <AnimatedSection>
            <div
              className=" flex w-full rounded-lg text-sm gap-2 items-center group justify-between group-hover:bg-[#141415] transition-all duration-300 p-3 cursor-pointer mt-4"
              onClick={() => {setPage("work")
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <p>View more work!</p>
              <ArrowRight
                size={16}
                className="text-[#999999] transition-all  duration-500 group-hover:rotate-315 "
              />
            </div>
          </AnimatedSection>
        </div>
      </motion.div>
    </section>
  );
}
