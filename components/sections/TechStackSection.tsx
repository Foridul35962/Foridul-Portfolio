"use client";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiSocketdotio,
  SiApachekafka,
  SiMysql,
  SiMongodb,
  SiMongoose,
  SiRedis,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiK6,
  SiGit,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiCloudinary,
  SiStripe,
} from "react-icons/si";
import { Plug, Boxes } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

interface Skill {
  name: string;
  icon: IconType | typeof Plug;
  color: string;
}

interface Category {
  title: string;
  color: string;
  border: string;
  badge: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    title: "Frontend Development",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/20",
    badge: "text-blue-300 bg-blue-500/10",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
    ],
  },
  {
    title: "Backend Development",
    color: "from-indigo-500/20 to-purple-500/20",
    border: "border-indigo-500/20",
    badge: "text-indigo-300 bg-indigo-500/10",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "REST APIs", icon: Plug, color: "#38BDF8" },
      { name: "Microservices", icon: Boxes, color: "#A78BFA" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF" },
      { name: "Socket.IO", icon: SiSocketdotio, color: "#FFFFFF" },
      { name: "Kafka", icon: SiApachekafka, color: "#FFFFFF" },
    ],
  },
  {
    title: "Database Management",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-500/20",
    badge: "text-emerald-300 bg-emerald-500/10",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", icon: SiMongoose, color: "#880000" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
    ],
  },
  {
    title: "DevOps & Infra",
    color: "from-rose-500/20 to-pink-500/20",
    border: "border-rose-500/20",
    badge: "text-rose-300 bg-rose-500/10",
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "k6", icon: SiK6, color: "#7D64FF" },
    ],
  },
  {
    title: "Tools & Platforms",
    color: "from-orange-500/20 to-amber-500/20",
    border: "border-orange-500/20",
    badge: "text-orange-300 bg-orange-500/10",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
      { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
    ],
  },
];

export default function TechStackSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Tools of the Trade"
          description="A curated set of technologies I use to build production-grade applications."
        />

        <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.15}>
          {categories.map((cat, i) => {
            const isLastOdd =
              categories.length % 2 === 1 && i === categories.length - 1;
            return (
              <StaggerItem key={cat.title} className={isLastOdd ? "md:col-span-2" : ""}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className={`glass rounded-2xl p-6 border ${cat.border} bg-gradient-to-br ${cat.color} group h-full`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {cat.title}
                    </h3>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${cat.badge} ${cat.border}`}>
                      {cat.skills.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <motion.div
                          key={skill.name}
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-all cursor-default select-none"
                        >
                          <Icon
                            size={16}
                            aria-hidden
                            className="shrink-0"
                            style={{ color: skill.color }}
                          />
                          <span>{skill.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* DSA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 glass rounded-2xl p-6 border border-white/5 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-cyan-500/5"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-lg mb-1">
                DSA & Competitive Programming
              </p>
              <p className="text-slate-400 text-sm">
                Algorithms · Data Structures · Dynamic Programming · Graph Theory · System Design
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="font-mono text-2xl font-bold text-gradient">300+</p>
                <p className="text-slate-500 text-xs font-mono uppercase">LeetCode</p>
              </div>
              <div className="text-center">
                <p className="font-mono text-2xl font-bold text-gradient">Top 15%</p>
                <p className="text-slate-500 text-xs font-mono uppercase">Ranking</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}