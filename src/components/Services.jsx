import { useEffect, useState } from "react";

function ServiceDetails({ paragraphs = [] , technologies = [] }) {
  return (
    <div className="space-y-3 text-gray-600 dark:text-gray-300">
      {paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}

      {technologies && (
        <>
          <h3 className="font-bold">Technologies used</h3>
          <ul className="list-disc pl-5 space-y-1">
            {technologies.map((tech, i) => (
              <li key={i}>{tech}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  //Disable background scroll when dialog box open
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (selectedService) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      html.style.overflow = "auto";
      body.style.overflow = "auto";
    }

    return () => {
      html.style.overflow = "auto";
      body.style.overflow = "auto";
    };
  }, [selectedService]);

  const services = [
    {
      name: "Web Design",
      icon: "./assets/web-icon.png",
      description:
        "Build responsive and scalable web applications using React, JavaScript, HTML5, and CSS3, ensuring clean code and modern UI standards",
      paragraphs: [
        "I develop modern, responsive web applications using technologies such as ReactJS, JavaScript, HTML5, and CSS3. My focus is on creating clean and maintainable code while delivering user-friendly interfaces that work smoothly across different browsers and devices.",
        "I have experience building reusable components, implementing responsive layouts, and integrating frontend interfaces with backend services. My development approach focuses on performance, accessibility, and scalability to ensure the applications remain efficient as they grow.",
        "I also follow modern development practices such as component-based  architecture, version control using Git, and collaborative workflows within Agile teams.",
      ],
      technologies: [
        "ReactJS",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Webpack",
        "Github",
      ],
    },
    {
      name: "Mobile app",
      icon: "./assets/mobile-phone.png",
      description:
        "Showcasing intuitive and responsive mobile app designs with a focus on seamless user experience, and functional interactions across platforms.",
        paragraphs : ["I have experience in developing mobile applications using Flutter and basic React Native, creating cross-platform apps with responsive UI and smooth user interactions. I focus on implementing core features, integrating APIs, and ensuring consistent performance across iOS and Android devices."],
        technologies: ["Flutter", "Dart", "React Native", "JavaScript"],
    },
    {
      name: "UI/ UX design",
      icon: "./assets/user-interface.png",
      description:
        "Create user-friendly and mobile-responsive interfaces that provide consistent experiences across devices and browsers.",
      paragraphs:["Creating responsive and accessible interfaces is an important part of modern web development. I design and implement layouts that adapt seamlessly across desktops, tablets, and mobile devices", "By using modern CSS techniques such as Flexbox and Grid, I ensure that applications remain visually consistent and easy to use on all screen sizes. I also follow UI/UX best practices to create intuitive navigation, clear layouts, and user-focused design", "My work often involves collaborating with designers and backend teams to ensure the frontend implementation accurately reflects design systems and business requirements."],
      technologies : ["Responsive design principles", "UI prototyping with Figma", "Cross-browser compatibility testing", "Mobile-first development"],
    },
    {
      name: "API Integration",
      icon: "./assets/cloud-computing.png",
      description: "Integrate REST APIs and backend services to deliver dynamic and data-driven web applications",
      paragraphs: ["Modern web applications rely heavily on communication between frontend interfaces and backend services. I have experience integrating REST APIs to build dynamic and data-driven web applications.", "This includes fetching and displaying data, managing asynchronous requests, and ensuring smooth interaction between frontend components and backend systems. I work closely with backend developers to ensure efficient data flow and maintain application performance.", "I also use tools such as Postman to test APIs and verify responses during development."],
      technologies : ["REST APIs", "JSON", "Postman", "Backend integration workflows"],
      
    },
    {
      name: "Performance Optimization",
      icon: "./assets/performance.png",
      description:
        "Improve website performance through techniques like code splitting, lazy loading, and SEO optimisation to enhance user experience.",
      paragraphs:["Website performance plays a critical role in user experience and search engine visibility. I focus on improving application performance through efficient coding practices and modern optimisation techniques.", "My work includes reducing load times, implementing code-splitting, and optimising React components to ensure applications run smoothly even under heavy usage. I also apply SEO best practices to improve website visibility and organic traffic.", "These techniques help deliver fast-loading and scalable web applications that provide better user engagement."],
      technologies : ["Code splitting", "SEO optimisation", "Lazy loading", "Performance monitoring", "React component optimisation"],
    },
    {
      name: "Debugging & Maintenance",
      icon: "./assets/debug.png",
      description:
        "Identify and resolve issues in existing applications, refactor legacy code, and ensure smooth functionality in production environments.",
      paragraphs:["Maintaining and improving existing applications is an essential part of software development. I have experience working with legacy codebases, identifying issues, and implementing fixes without affecting system stability.", "This includes debugging frontend issues, resolving performance problems, and improving code quality through refactoring. I am comfortable analysing existing systems and collaborating with development teams to ensure reliable and stable application performance.", "My background in technical support has also strengthened my troubleshooting and problem-solving skills when working with live applications."],
      technologies : ["Browser developer tools", "Code debugging", "Git version control", "Issue tracking and collaboration"],
    },
  ];
  
  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">What i offer</h4>
      <h2 className="text-center text-5xl font-Ovo">My services</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        I bring strong technical skills and development expertise with more than
        4 years of experience in building responsive web applications,
        integrating APIs, and delivering reliable digital solutions using modern
        technologies.
      </p>
      {/* Service Cards */}
      <div className="grid grid-cols-auto gap-6 my-10">
        {services.map((service) => (
          <div
            key={service.name}
            className="border border-gray-300 dark:border-white/30 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white"
          >
            <img src={service.icon} alt="" className="w-10" />
            <h3 className="text-lg my-4 text-gray-700 dark:text-white">
              {service.name}
            </h3>
            <p className="text-sm text-gray-600 leading-5 dark:text-white/80">
              {service.description}
            </p>
            <a
              href={service.link}
              onClick={(e) => {
                e.preventDefault();
                setSelectedService(service);
              }}
              className="flex items-center gap-2 text-sm mt-5"
            >
              Read more{" "}
              <img src="./assets/right-arrow.png" alt="" className="w-4" />
            </a>
          </div>
        ))}
      </div>
      {/* Popup Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 touch-none">
          <div
            className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white p-8 rounded-lg w-[90%] max-w-3xl max-h-[80vh] overflow-y-auto relative"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-3 right-4 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold mb-4">
              {selectedService.name}
            </h2>
            <ServiceDetails
              paragraphs={selectedService.paragraphs}
              technologies={selectedService.technologies}
            />
          </div>
        </div>
      )}
    </div>
  );
}
