import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    title: "E-Waste Management",
    category: "Lead Developer",
    tools: "Python, Django, SQLite, Django ORM, HTML5, CSS3, JavaScript, CSRF Security",
    image: "/images/ewaste.svg",
    link: "https://github.com",
  },
  {
    title: "Workout & Diet App",
    category: "Full Stack Developer",
    tools: "HTML5, CSS3, JavaScript, Responsive UI, Mobile Optimization, Nutrition Flow",
    image: "/images/workout.svg",
    link: "https://github.com",
  },
  {
    title: "AI-ML Virtual Lab",
    category: "Eduskills Internship",
    tools: "Python, Machine Learning, Data Preprocessing, Predictive Modeling, AI Tooling",
    image: "/images/aiml.svg",
    link: "https://github.com",
  },
  {
    title: "Cybersecurity Defense",
    category: "Cisco Netacad",
    tools: "Network Defense, Access Control, Vulnerability Mitigation, Threat Prevention",
    image: "/images/cybersecurity.svg",
    link: "https://github.com",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box || box.length === 0) return;
      const workContainer = document.querySelector(".work-container");
      if (!workContainer) return;
      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
