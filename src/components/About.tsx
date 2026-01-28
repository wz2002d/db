import React from 'react';
import { skills } from '../data/skills';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold mb-4">Introduction</h3>
            <p className="text-gray-400 mb-6">
              I'm a passionate web developer with a focus on building modern, responsive, and user-friendly web applications.
              I have experience working with various technologies including React, TypeScript, Tailwind CSS, and more.
            </p>
            <p className="text-gray-400">
              I enjoy solving complex problems and creating elegant solutions. When I'm not coding, I like to explore new technologies,
              read books, and work on personal projects.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-medium">{skill.name}</h4>
                  <p className="text-gray-400 text-sm">{skill.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
