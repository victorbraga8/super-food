"use client"
import SearchBar from "@/components/search-bar";
import Image from "next/image";
import { motion } from "motion/react"
import FoodSlider from "@/components/slider/food";

export default function MainBanner() {

    return (
        <>
            <div className="relative w-full h-96 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-slate-950/90 z-10" />
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute top-0 left-0 w-full h-full object-cover z-0"
                >
                    <source src="/assets/video-bg-3.mp4" type="video/mp4" />
                </video>

                <div className="relative z-20 px-40 flex flex-row items-center gap-8 justify-center h-full">
                    <div className="flex flex-row justify-start gap-4 text-white">
                        <div>
                            <h1 className="text-4xl font-bold mb-4">Wanna try SuperFood Now?</h1>
                            <h4>Find the spot in the galaxy now</h4>
                            <SearchBar />
                        </div>
                        {/* <div className="float-right">
                            <Image src="/assets/food-bg.png" alt="food-bg" width={350} height={350} />
                        </div> */}
                        {/* <motion.div
                            whileHover={{ rotate: 2, scale: 1.1 }}
                            whileTap={{ scale: 0.8 }}
                        >
                            <FoodSlider />
                            <Image src="/assets/food-bg.png" alt="food-bg" width={350} height={350} />
                        </motion.div> */}

                    </div>
                    <div className="float-right">
                        <Image src="/assets/food-bg.png" alt="food-bg" width={350} height={350} />
                    </div>
                </div>
            </div>
        </>
    );
}