import type { Project } from "../types/project.types";
import auctionHouseImage from "../../images/auctionhouse1.png";
import noroffShopImage from "../../images/noroffshop1.png";
import holidazeImage from "../../images/holidaze1.png";

export const projects: Project[] = [
  {
    id: "semester-project-2",
    title: "Semester Project 2",
    description:
      "An auction platform where users can register, browse listings, create auctions, and place bids. Built as a front-end project with API integration and responsive layouts.",
    image: auctionHouseImage,
    repoUrl: "https://github.com/ddyrnes/Semester-Project-2",
    liveUrl: "https://dd2-semester-project.netlify.app/",
    tags: ["HTML", "Tailwind CSS", "JavaScript", "Vite"],
  },
  {
    id: "javascript-frameworks-ca",
    title: "JavaScript Frameworks CA",
    description:
      "A React and TypeScript e-commerce application using the Noroff Online Shop API. Includes product search, product pages, cart handling, and a complete checkout flow.",
    image: noroffShopImage,
    repoUrl: "https://github.com/NoroffFEU/jsfw-2025-v1-ddyrnes-jsfw",
    liveUrl: "https://dd-noroffshop.netlify.app/",
    tags: ["React", "TypeScript", "Styled Components", "React Router"],
  },
  {
    id: "project-exam-2",
    title: "Project Exam 2 — Holidaze",
    description:
      "A venue booking app where customers can discover and book stays, while venue managers can create, edit, and manage venue listings and bookings.",
    image: holidazeImage,
    repoUrl: "https://github.com/ddyrnes/holidaze",
    liveUrl: "https://dd-holidaze.netlify.app/",
    tags: ["React", "TypeScript", "Styled Components", "Vite"],
  },
];
