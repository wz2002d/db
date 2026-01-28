export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  link: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Project 1",
    description: "This is a description of Project 1",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    link: "#",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=project%20screenshot%20modern%20web%20application&image_size=square_hd",
  },
  {
    id: 2,
    name: "Project 2",
    description: "This is a description of Project 2",
    technologies: ["Vue", "JavaScript", "Bootstrap"],
    link: "#",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=project%20screenshot%20modern%20web%20application&image_size=square_hd",
  },
  {
    id: 3,
    name: "Project 3",
    description: "This is a description of Project 3",
    technologies: ["Node.js", "Express", "MongoDB"],
    link: "#",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=project%20screenshot%20modern%20web%20application&image_size=square_hd",
  },
];
