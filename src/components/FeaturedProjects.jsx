import { motion } from "framer-motion";
import projects from "../data/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="
      bg-zinc-900
      py-24
      text-white

      [html.light_&]:bg-white
      [html.light_&]:text-black
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        "
      >
        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
          text-center
          mb-16
          "
        >
          <p
            className="
            uppercase
            tracking-[0.3em]

            text-violet-400

            [html.light_&]:text-emerald-600

            text-sm
            font-semibold
            "
          >
            Portfolio
          </p>

          <h2
            className="
            mt-4
            text-5xl
            font-black

            text-white

            [html.light_&]:text-black
            "
          >
            Featured Projects
          </h2>

          <p
            className="
            mt-6
            max-w-3xl
            mx-auto

            text-zinc-400

            [html.light_&]:text-emerald-800

            text-lg
            leading-8
            "
          >
            Selected research projects spanning analog IC design,
            hardware security, MEMS interfaces and communication systems.
          </p>
        </motion.div>

        {/* Project Cards */}

        <div
          className="
          grid
          lg:grid-cols-3
          gap-8
          "
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              whileHover={{
                scale: 1.04,
                transition: {
                  type: "spring",
                  stiffness: 420,
                  damping: 24,
                },
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              style={{
                willChange: "transform",
              }}
              className="
              project-card

              rounded-3xl

              p-8

              transition

              duration-300

              bg-zinc-950

              border

              border-violet-500/30

              shadow-lg

              shadow-violet-500/20

              [html.light_&]:bg-white

              [html.light_&]:border-emerald-500/30

              [html.light_&]:shadow-emerald-500/25
              "
            >
              <p
                className="
                text-violet-400

                [html.light_&]:text-emerald-600

                text-sm
                font-semibold
                "
              >
                {project.subtitle}
              </p>

              <h3
                className="
                mt-4
                text-2xl
                font-bold

                text-white

                [html.light_&]:text-emerald-950
                "
              >
                {project.title}
              </h3>

              <p
                className="
                mt-5

                text-zinc-400

                [html.light_&]:text-emerald-800

                leading-7
                "
              >
                {project.description}
              </p>

              {/* Technologies */}

              <div
                className="
                mt-8
                flex
                flex-wrap
                gap-2
                "
              >
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                    rounded-full

                    border

                    border-violet-500/30

                    bg-violet-500/10

                    px-3

                    py-1

                    text-sm

                    text-violet-300

                    [html.light_&]:border-emerald-500/40

                    [html.light_&]:bg-emerald-500/10

                    [html.light_&]:text-emerald-700
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                className="
                mt-8

                text-violet-400

                hover:text-violet-300

                [html.light_&]:text-emerald-600

                [html.light_&]:hover:text-emerald-700

                font-semibold

                transition
                "
              >
                Explore Project → (Coming Soon)
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}