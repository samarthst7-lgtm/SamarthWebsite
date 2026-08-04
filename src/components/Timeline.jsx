import { motion } from "framer-motion";
import timeline from "../data/timeline";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="
      bg-zinc-950
      py-24
      text-white
      [html.light_&]:bg-white
      [html.light_&]:text-black
      "
    >
      <div
        className="
        max-w-6xl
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
            Journey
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
            Research Timeline
          </h2>

        </motion.div>


        {/* Timeline */}

        <div className="relative">

          <div className="space-y-10">

            {timeline.map((item, index) => (

              <motion.div
                key={item.year}

                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -40 : 40,
                }}

                whileInView={{
                  opacity: 1,
                  x: 0,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  duration: 0.6,
                }}

                className="
                flex
                gap-6
                items-start
                "
              >

                {/* Year Badge */}

                <div
                  className="
                  flex
                  flex-col
                  items-center
                  "
                >

                  <div
                    className="
                    w-16
                    h-16
                    rounded-full
                    flex
                    items-center
                    justify-center
                    bg-violet-600
                    text-white
                    font-black
                    shadow-lg
                    shadow-violet-500/30
                    [html.light_&]:bg-emerald-500
                    [html.light_&]:shadow-emerald-500/30
                    [html.light_&]:text-black
                    "
                  >
                    {item.year}
                  </div>

                </div>


                {/* Timeline Card */}

                <motion.div

                  whileHover={{
                    scale: 1.03,

                    transition: {
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                      mass: 0.7,
                    },
                  }}

                  style={{
                    willChange: "transform",
                  }}

                  className="
                  timeline-card
                  rounded-3xl
                  p-8
                  flex-1
                  transition
                  duration-300
                  bg-zinc-900
                  border
                  border-violet-500/30
                  shadow-lg
                  shadow-violet-500/20
                  [html.light_&]:bg-white
                  [html.light_&]:border-emerald-500/30
                  [html.light_&]:shadow-emerald-500/25
                  "
                >

                  <h3
                    className="
                    text-2xl
                    font-bold
                    text-white
                    [html.light_&]:text-emerald-950
                    "
                  >
                    {item.title}
                  </h3>


                  <p
                    className="
                    mt-4
                    text-zinc-400
                    [html.light_&]:text-emerald-800
                    leading-7
                    "
                  >
                    {item.description}
                  </p>


                </motion.div>


              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}