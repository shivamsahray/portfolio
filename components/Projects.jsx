"use client"
import { motion } from "framer-motion"
import Image from "next/image"

const projects = [{
    title: "Paytm Clone",
    description: "A frontend clone of Paytm built with Next.js and Tailwind CSS.",
    image: "/paytm.png",
    link: "https://github.com/shivamsahray/nextpaytm"
},{
    title: "Meddium Blog Website",
    description: "A Medium-style blogging platform built with React, allowing users to create, read, and manage blogs.",
    image: "/medium.png",
    link: "https://meddium.netlify.app"
},{
    title: "Marriott Hotel Homepage",
    description: "A frontend clone of Hotel Homepage built with React and Tailwind CSS.",
    image: "/marriott.png",
    link: "https://vermillion-cassata-963951.netlify.app/"
},{
    title: "Sweetdish",
    description: "A Resturant website made using React and Tailwind CSS.",
    image: "/sweetdish.png",
    link: "https://www.sweetdish.netlify.app"
}]

export default function Project(){
    return (
        <section id="projects" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                <motion.h2
                    initial={{opacity: 0, y:-20}}
                    whileInView={{opacity: 1, y:0}}
                    transition={{duration: 0.6}}
                    className="text-4xl font-bold text-center mb-12"
                >
                    My Projects
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-10">
                    {projects.map((project, index) => {
                        return (
                            <motion.div
                                key={index}
                                initial={{opacity: 0, y:20}}
                                whileInView={{opacity: 1, y:0}}
                                transition={{duration: 0.6, delay: index * 0.2}}
                                className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition"
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-48 object-cover" />
                                <div className="p-6">
                                    <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                                    <p className="text-xl text-gray-600 mb-4">{project.description}</p>

                                    <a href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-indigo-600 font-medium hover-underline">
                                            View Project →
                                        </a>

                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}