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
      "
    >

      <div className="
      max-w-7xl
      mx-auto
      px-6
      ">


        {/* Header */}

        <div className="mb-16">


          <p className="
          uppercase
          tracking-[0.3em]
          text-violet-400
          text-sm
          font-semibold
          ">
            Expertise
          </p>


          <h2 className="
          mt-4
          text-4xl
          md:text-5xl
          font-black
          ">
            Technical Skills
          </h2>


          <p className="
          mt-6
          max-w-3xl
          text-zinc-400
          text-lg
          leading-8
          ">
            Circuit design expertise, security architectures,
            sensor interfaces and semiconductor design tools
            developed through research and silicon implementation.
          </p>


        </div>




        {/* Skill Cards */}


        <div className="
        grid
        md:grid-cols-2
        gap-8
        ">



          {Object.entries(skills).map(
            ([category,items],index)=>(


            <motion.div

            key={category}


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
              duration:0.5,
              delay:index*0.1
            }}


            className="
            rounded-3xl
            border
            border-zinc-800
            bg-zinc-900/50
            p-8
            hover:border-violet-500/50
            transition
            "

            >



              <h3 className="
              text-xl
              font-bold
              text-violet-300
              ">
                {category}
              </h3>




              <div className="
              mt-6
              flex
              flex-wrap
              gap-3
              ">


                {items.map((skill)=>(


                  <span

                  key={skill}

                  className="
                  rounded-full
                  border
                  border-zinc-700
                  bg-zinc-950
                  px-4
                  py-2
                  text-sm
                  text-zinc-300
                  hover:border-violet-500
                  transition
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