import { Star } from "lucide-react";
import React from "react";
import Marquee from "react-fast-marquee";

const Myplace = () => {
  return (
    <section className="pb-20">
      <div className="mt-8  grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[40%_60%]">
        <div className="w-full">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">My Stack.</h3>
          <div className="flex flex-col flex-nowrap justify-center gap-5 items-baseline w-full h-64 sm:h-80 lg:h-[250px] overflow-hidden rounded-lg bg-[#b8b8b8]">
            <Marquee speed={30}>
              <div className="flex gap-5 items-center">
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Responsive Design
                </div>
                <Star className="text-purple-600" />
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  HTML5/CSS3 Mastery
                </div>
                <Star className="text-purple-600" />
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  UI/UX Expertise
                </div>
                <Star className="text-purple-600" />
                <span></span>
              </div>
            </Marquee>
            <Marquee direction="right" speed={30}>
              <div className="flex gap-5 items-center">
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Helping Team Mates
                </div>
                <Star className="text-purple-600" />
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Collaborative Team Player
                </div>
                <Star className="text-purple-600" />
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Figma
                </div>
                <Star className="text-purple-600" />
                <span></span>
              </div>
            </Marquee>
            <Marquee speed={30}>
              <div className="flex gap-5 items-center">
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Azure
                </div>
                <Star className="text-purple-600" />
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Problem Solving
                </div>
                <Star className="text-purple-600" />
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg">
                  Attention to Detail
                </div>
                <Star className="text-purple-600" />
                <span></span>
              </div>
            </Marquee>
          </div>
        </div>
        <div className="w-full">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            My Special Place.
          </h3>
          <div className="relative w-full h-64 sm:h-80 lg:h-[250px] overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58662.59955440464!2d72.46095248037426!3d23.228072831479686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c25e6c08bf663%3A0xff94e46a22aeb386!2sKalol%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1769412550407!5m2!1sen!2sin"
              className="absolute top-0 left-0 w-full h-full"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Myplace;
