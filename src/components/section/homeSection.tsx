import Image from "next/image";
import React from "react";
import codePhoto from "@/assets/image/code.jpg";
import { Button } from "../ui/button";
import Link from "next/link";

export default function HomeSection() {
  return (
    <div className="min-h-screen  flex items-center justify-center px-6 md:px-12 lg:px-16 py-20 md:py-0">
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-12 w-full max-w-6xl">
        {/* Kiri - Text */}
        <div className="flex flex-col gap-6 w-full md:max-w-xl text-center md:text-left">
          <label className="text-muted-foreground text-[12px] uppercase tracking-widest">
            Daffa Rihadatul Fairus
          </label>
          <h1 className="font-bold text-white text-[48px] sm:text-[60px] lg:text-[80px] leading-tight">
            Network <span className="text-primary">Engineering</span>&nbsp;& Web
            Developer
          </h1>
          <p className="text-secondary text-[16px] md:text-[18px]">
            I build high-performance, unapologetically brutalist digital
            systems. Specializing in highly scalable infrastructure and modern
            front-end architectures that prioritize structure over decoration.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
            <Link target="_BLANK" href={"https://github.com/Void423"}>
              <Button className="cursor-pointer p-6 rounded-none  hover:-translate-y-1 transition-transform active:translate-y-0">
                View Projects
              </Button>
            </Link>
            <Button
              variant="secondary"
              className="cursor-pointer p-6 border-accent bg-[#111412] text-white hover:text-[#111412] rounded-none font-bold hover:-translate-y-1 transition-transform active:translate-y-0"
            >
              Download CV
            </Button>
          </div>
        </div>

        {/* Kanan - Image */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg h-70 sm:h-95 md:h-125 rounded-2xl relative overflow-hidden shrink-0 border">
          <Image
            src={codePhoto}
            className="object-cover border"
            alt="Photo Code"
            loading="lazy"
            fill
          />
        </div>
      </div>
    </div>
  );
}
