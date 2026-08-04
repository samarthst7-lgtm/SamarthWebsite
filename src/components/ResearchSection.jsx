import { motion } from "framer-motion";
import researchAreas from "../data/researchAreas";


export default function ResearchSection() {

  return (

    <section
      id="research"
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
        max-w-7xl
        mx-auto
        px-6
        "
      >


        {/* Heading */}

        <motion.div

          initial={{
            opacity:0,
            y:30
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:0.6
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

            Research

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

            Research Areas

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

            My research spans integrated circuit design,
            secure hardware architectures, MEMS interfaces
            and emerging communication systems.

          </p>


        </motion.div>







        {/* Research Cards */}


        <div
          className="
          grid
          md:grid-cols-2
          gap-8
          "
        >


          {researchAreas.map((area,index)=>(


            <motion.div


              key={area.id}


              initial={{
                opacity:0,
                y:40
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              whileHover={{

                scale:1.03,

                transition:{

                  type:"spring",

                  stiffness:350,

                  damping:30,

                  mass:0.7

                }

              }}


              style={{
                willChange:"transform"
              }}


              viewport={{
                once:true
              }}


              transition={{
                duration:0.5,
                delay:index*0.1
              }}



              className="
              research-card
              rounded-3xl
              p-8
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


              {/* Icon */}


              <div
                className="
                text-5xl
                "
              >

                {area.icon}

              </div>
                            <h3
                className="
                mt-6
                text-2xl
                font-bold


                text-white

                [html.light_&]:text-emerald-900

                "
              >

                {area.title}

              </h3>







              <p
                className="
                mt-4

                text-zinc-400

                [html.light_&]:text-emerald-800

                leading-7
                "
              >

                {area.description}

              </p>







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

                Learn More → (Coming Soon)

              </button>




            </motion.div>



          ))}



        </div>



      </div>



    </section>

  );

}