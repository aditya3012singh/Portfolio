"use client";

import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const experienceData = [
  {
    company: "CPBYTE KIET",
    type: "Student Organisation",
    website: "https://cpbytestudentportal.netlify.app/login", // Replace with correct URL if different
    duration: "Jun 2025 - Present",

    role: "Full Stack Developer",
    description:
      "Developed a portal for managing students attendance, assignments, leetcode rankings, github profiles, and more using React, Tailwind CSS, Express.js. Implemented user authentication and real-time data updates.",
      logo: "/works/image.png", // Optional
  },
  {
  company: "Freelance",
  type: "Client Projects",
  website: "https://github.com/3012singh", // or your portfolio link
  duration: "June 2024 - Present",
  role: "Full Stack Developer",
  description:
    "Completed 8+ freelance projects across domains like e-commerce, landing pages, admin panels, and dynamic web apps using MERN stack and Next.js. Delivered high-performance, fully responsive solutions tailored to client needs.",
  logo: "https://cdn-icons-png.flaticon.com/512/921/921347.png", // Optional generic freelance icon
}

];

export default function ExperienceSection() {
  return (
    <section className="text-white pt-30 md:px-4  md:max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 font-medium mb-2">
          <Briefcase size={22} />
          <h2 className="text-2xl font-bold">My Experience</h2>
        </div>
        <p className="text-[#999999] font-medium text-sm ">
Worked across diverse environments to build scalable web apps.        </p>


<div className="w-full border-b border-dashed border-[#202021] my-6"></div>

        <div className="space-y-6">
          {experienceData.map((exp, i) => (
            <motion.div
              key={i}
              className="bg-[#0A0A0B] border border-[#202021] md:px-8 px-4 py-6 rounded-2xl flex flex-col gap-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
            >
              <div className="flex md:flex-row flex-col  justify-between items-center">
                <div className="flex md:w-[70%] w-full items-center gap-3">
                  <div className="md:w-[10%] w-[20%] bg-white  rounded-xl flex items-center justify-center">
                    {exp.logo ? <Image
                      src={exp.logo || "/default-logo.png"}
                      alt={`${exp.company} logo`}
                      className="m-0 p-0 rounded-xl"
                      width={500}
                      height={500}
                    /> : 
                    <p className="text-2xl font-bold text-[#141415]">
                        {exp.company.charAt(0).toUpperCase()}
                    </p>
                    }
                  </div>
                  <div >
                    <div className="font-semibold    text-lg">
                      {exp.company}
                    </div>
                    <div className="text-xs bg-[#141415] text-[#999999] rounded-full px-2 py-0.5 inline-block mt-1 font-semibold">
                      {exp.type}
                    </div>
                  </div>
                </div>
                <div className="md:text-right mt-4 md:mt-0 md:w-[30%] w-full font-semibold text-white/80">
                  {exp.duration}
                </div>
              </div>

              <div className="bg-[#050505] border border-[#202021]  rounded-xl px-4 py-3">
                <div className="font-semibold mb-1 text-white/80 text-md">{exp.role}</div>
                <div className="text-[#999999] text-sm leading-relaxed">
                  {exp.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
