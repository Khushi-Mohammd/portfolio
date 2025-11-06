import React from "react";
import { education } from "../../assets/assets";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans skills-gradient clip-path-custom-2"
    >
      {/* title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">EDUCATION</h2>

        <div className="w-24 h-1 bg-accent mx-auto mt-2"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background
        </p>
      </div>

      <div className="flex flex-wrap gap-x-2 lg:gap-x-5 py-10 justify-center">
        {education.map((edu, index) => (
          <div
            key={index}
            className="bg-gray-900/30 backdrop-blur-md px-6 sm:px-6 py-8 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0,0.3)]"
          >
            <div className="flex flex-col mb-1">
              <p className="text-xl sm:text-2xl font-semibold text-white mb-2 ">
                {edu.degree}
              </p>
              <p className="sm:text-sm text-gray-300">{edu.school}</p>
            </div>

            <div className="flex justify-between">
              <p className="sm:text-sm text-gray-300">{edu.date}</p>
              <p className="text-gray-400 font-bold">Grade: {edu.grade}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
