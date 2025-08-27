"use client"
import { motion } from "framer-motion"
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function Hero(){
    
        const [text] = useTypewriter({
        words: [
        "Full-Stack Developer",
        "React & Next.js Enthusiast",
        "Loves Animations"
        ],
        loop: true,
        typeSpeed: 50,
        deleteSpeed: 30,
        delaySpeed: 1500,
    })

    return (
        <section className="flex flex-col items-center justify-center h-screen text-center">
            <motion.h1
                className="text-5xl font-bold"
                initial={{opacity: 0, y: -50}}
                animate={{opacity:1 , y: 0}}
                transition={{duration: 1}}>
                    Hi, I'm Shivam
            </motion.h1>

            <h2 className="mt-4 text-xl">
                {text}
                <Cursor cursorStyle="|" />
            </h2>

        </section>
    )
}