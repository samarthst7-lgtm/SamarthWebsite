import skills from "../data/skills";
import { motion } from "framer-motion";


export default function Skills() {


  return (

    <section

      id="skills"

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



        {/* Header */}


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

            Expertise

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

            Technical Skills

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

            Circuit design expertise, security architectures,
            sensor interfaces and semiconductor design tools
            developed through research and silicon implementation.

          </p>



        </motion.div>








        {/* Skill Cards */}



        <div

          className="
          grid
          md:grid-cols-2
          gap-8
          "

        >



          {Object.entries(skills).map(
            ([category,items],index)=>(



            <motion.div


              key={category}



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



              viewport={{
                once:true
              }}



              transition={{
                duration:0.5,
                delay:index*0.1
              }}



              style={{
                willChange:"transform"
              }}



              className="

              research-card

              rounded-3xl

              p-8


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

                text-violet-300

                [html.light_&]:text-emerald-700

                "

              >

                {category}

              </h3>








              <div

                className="
                mt-6
                flex
                flex-wrap
                gap-3
                "

              >



                {items.map((skill)=>(


                  <span


                    key={skill}


                    className="

                    rounded-full

                    border

                    border-violet-500/30

                    bg-violet-500/10

                    px-4

                    py-2

                    text-sm

                    text-violet-300



                    hover:border-violet-500

                    transition



                    [html.light_&]:border-emerald-500/30

                    [html.light_&]:bg-emerald-500/10

                    [html.light_&]:text-emerald-700

                    "

                  >

                    {skill}

                  </span>



                ))}



              </div>




            </motion.div>



          ))}



        </div>



      </div>


    </section>


  );

}