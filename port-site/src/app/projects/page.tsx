import Link from "next/link";

const projects = [
  {
    title: "E-Commerce Website",
    description: "Full stack Next.js e-commerce project.",
    link: "https://github.com/Maryam5197/e-commerce",
  },
  {
    title: "AI Chat App",
    description: "Modern AI chatbot application.",
    link: "https://github.com/Maryam5197/maryam-gpt",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with Next.js.",
    link:"https://github.com/Maryam5197/portfolio",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-4xl font-bold mb-10">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-gray-800 rounded-2xl p-6 bg-gray-900 hover:border-white transition"
          >
            <h2 className="text-2xl font-semibold mb-3">
              {project.title}
            </h2>

            <p className="text-gray-400 mb-5">
              {project.description}
            </p>

            <Link
              href={project.link}
              target="_blank"
              className="inline-block bg-white text-black px-5 py-2 rounded-xl font-medium hover:bg-gray-300 transition"
            >
              Open Project
            </Link>
          </div>
        ))}

      </div>

    </div>
  );
}