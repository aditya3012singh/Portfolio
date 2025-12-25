"use client";

import { Github, Link, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const showcaseData = [

  {
    title: "CPBYTE Official Website",
    image:
      "/works/image.png",
    description:
      "Official website for CPBYTE student organization showcasing events, alumni, projects, learning resources, and club updates with a scalable and responsive UI.",
    tags: [
      "React",
      "Tailwind CSS",
      "Frontend",
      "Student Organization",
    ],
    link: "https://cpbyte.in",
    linkLabel: "Visit Website",
  },
  {
    title: "E-Cell KIET Event Platform",
    image:
      "https://firebasestorage.googleapis.com/v0/b/endevaour-2023.appspot.com/o/webassets%2Fblack%20logo%20br.png?alt=media&token=d45e4438-bc54-47dd-9d9c-14f4d41991d1",
    description:
      "Built a Devfolio-like event registration system from scratch, automating workflows and scaling to support 2,000+ participants during flagship E-Cell KIET events.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "Event Platform",
      "Scalable Systems",
    ],
    link: "https://e-cell.in",
    linkLabel: "View Platform",
  },
    {
    title: "CPBYTE Student Portal",
    image:
      "/cpbyte/image.png",
    description:
      "Full-stack student portal for managing attendance, assignments, LeetCode rankings, GitHub profiles, and academic resources with secure authentication and real-time updates.",
    tags: [
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    link: "https://cpbytestudentportal.netlify.app/login",
    linkLabel: "Visit Portal",
  },
  {
    title: "Freelance Full Stack Projects",
    image:
      "https://cdn-icons-png.flaticon.com/512/921/921347.png",
    description:
      "Delivered 8+ freelance projects including e-commerce platforms, landing pages, admin dashboards, and dynamic web apps using MERN stack and Next.js.",
    tags: [
      "MERN Stack",
      "Next.js",
      "Client Projects",
      "Full Stack",
    ],
    link: "https://github.com/3012singh",
    linkLabel: "View Work",
  },
];


export default function WorkPageSection() {
  return (
    <section className="md:w-[90%] text-white mx-auto md:py-10 md:px-16">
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
              <div className="w-full md:w-1/2" onClick={() => window.open(item.link , "_blank")}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={500}
                  className="rounded-xl object-cover w-full cursor-pointer"
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-between gap-1">
                <div>
                  <div className="text-xl flex items-center cursor-pointer gap-2 text-white/80 font-semibold">
                    <p className="mr-2">{item.title}</p>
                    {/* {item.github && (
                      <Github
                        className="p-1 border border-[#202021] text-[#999999] duration-500 hover:bg-black bg-[#141415] rounded-full"
                        onClick={() => window.open(item.github, "_blank")}
                      />
                    )} */}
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
        </div>
      </motion.div>
    </section>
  );
}
