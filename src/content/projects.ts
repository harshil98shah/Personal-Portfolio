import myDoor from "../../public/assets/projects/mydoor.png";
import webGen from "../../public/assets/projects/webgen.png";
import aaos from "../../public/assets/projects/aaos.png";
import ezdoor from "../../public/assets/projects/ezdoor.png";
import hddc from "../../public/assets/projects/hddc.png";
import type { StaticImageData } from "next/image";

export type Project = {
  image?: StaticImageData;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
};

export const projectData: Project[] = [
  {
    image: ezdoor,
    title: "EZDoor",
    description:
      "A responsive door visualization platform that lets users preview Clopay garage and entry doors on a house image. The application supports location-based product availability, door browsing and customization, specification review, quotes, and design sharing.",
    technologies: [
      "Angular(V16.2.4)",
      "TypeScript",
      "RxJS",
      "Bootstrap(V5.1.3)",
      "Bootstrap Icons(V1.11.1)",
      "Google Maps",
      "Google Tag Manager",
      "RESTful APIs",
    ],
    liveUrl: "https://test-ezdoor.clopay.com",
  },
  {
    image: myDoor,
    title: "MyDoor3.0",
    description:
      "A high-performance web application built using Angular and TypeScript. Designed with modern UI/UX for seamless shopping experience of buying Residential or Garage Door, real-time door collection updates.",
    technologies: [
      "Angular(V16)",
      "TypeScript",
      "HTML5, CSS3",
      "NgRx",
      "RESTful APIs",
    ],
  },
  {
    image: webGen,
    title: "WebGen3.0",
    description:
      "This high-performance Angular-based web application provides a modern, intuitive UI/UX for purchasing Rolling and Sectional Doors, focusing on commercial and industrial users and enabling real-time door collection updates",
    technologies: [
      "Angular(V16)",
      "TypeScript",
      "HTML5, SCSS",
      "NgRx",
      "RESTful APIs",
    ],
  },
  {
    image: aaos,
    title: "AAOS",
    description:
      "Created a responsive Launchpad interface for the American Academy of Orthopaedic Surgeons, with full cross-browser and cross-device compatibility. Converted Figma mockups into production-ready code using HTML, CSS, Bootstrap, and JavaScript. Maintained a modular and scalable codebase to support long-term maintainability and performance",
    technologies: [
      "HTML5, CSS3",
      "Bootstrap",
      "JavaScript",
      "Responsive Design",
      "Cross-Browser Compatibility",
    ],
  },
  {
    image: hddc,
    title: "HDDC Refresh",
    description:
      "Enterprise Angular 16 application refresh with multilingual English, French, and Canadian support. Includes NgRx state management, Angular HTTP Client REST API integration, reusable components, and Figma-to-production UI implementation.",
    technologies: [
      "Angular(V16)",
      "TypeScript",
      "SCSS",
      "Bootstrap",
      "NgRx",
      "REST APIs",
      "Multilingual UX",
    ],
  },
];
