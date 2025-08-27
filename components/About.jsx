"use client"
import { motion } from "framer-motion"

export default function About(){
    return (
        <section className="py-20 px-6 bg-black/30 backdrop-blur-md">
                <motion.h2
                    className="text-4xl font-bold text-center mb-8"
                    initial={{opacity:1, y:20}}
                    whileInView={{opacity:1, y:0}}
                    transition={{duration: 0.6}}
                    viewport={{once:true}}>
                        About Me
               </motion.h2>

               <motion.div  
                    className="max-w-3xl mx-auto text-center text-lg  leading-relaxed"
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{duration: 0.8, delay: 0.2}}
                    viewport={{once: true}}
                >
                    <p className="mb-6">
                        Hi 👋, I’m <span className="font-semibold text-indigo-600 dark:text-indigo-400">Shivam Sahray</span>, 
                        a passionate <span className="font-semibold">Full-Stack Developer</span> and{" "}
                        <span className="font-semibold">Software Engineer</span>.
                    </p>
                    <p className="mb-6">
                        I have built projects like {" "}.
                        <span className="font-medium">Paytm Clone</span>,{" "}
                        <span className="font-medium">Medium Blog Website</span>,{" "}
                        <span className="font-medium">3D Solar System Simulation</span>, and {" "
                        }
                        <span className="font-medium">Sweetdish</span>.
                    </p>
                    <p className="mb-6">
                        My goal is to create impactful software that solves real-world problems.  
                        I’m also preparing for opportunities in **Software Engineering & Full-Stack Development**. 🚀
                    </p>
                </motion.div>
        </section>
    )
}