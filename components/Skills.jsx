"use client"
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiExpress } from "react-icons/si";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: <FaReact className="text-sky-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
      { name: "Express.js", icon: <SiExpress className="text-gray-700 dark:text-gray-300" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
      { name: "SQL", icon: <FaDatabase className="text-blue-700" /> },
    ],
  },
];
export default function Skills(){
    return (
        <section className="py-20 px-6 bg-black/20 backdrop-blur-md">
            <motion.h2
                className="text-4xl font-bold text-center mb-12"
                initial={{opacity: 0, y:-20}}
                whileInView={{opacity:1, y:0}}
                transition={{duration: 0.6}}
            
            >
                Skills
            </motion.h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {skills.map((group,index) => {
                    return (
                        <motion.div 
                            key={index}
                            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition cursor-pointer"
                            initial={{opacity: 0, y:40}}
                            animate={{opacity: 1, y: 0}}
                            transition={{delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true, amount: 0.2}}
                        >
                            <h3 className="text-2xl font-semibold mb-6">{group.category}</h3>
                            <div className="grid grid-cols-2 gap-6">
                                {group.items.map((skill, i) => {
                                    return (
                                        <motion.div
                                            key={i}
                                            className="flex flex-col items-center gap-2 group"
                                            whileHover={{scale: 1.1}}>
                                                <div className="text-5xl group-hover:drop-shadow-glow">{skill.icon}</div>
                                                <p className="text-white">{skill.name}</p>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </motion.div>
                    )
                })}
            </div>

        </section>
    )
}