import { motion } from "framer-motion";


export default function About() {


  return (

    <section

      id="about"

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





        <div

          className="
          grid
          lg:grid-cols-2
          gap-12
          items-center
          "

        >






          {/* Left Content */}





          <motion.div


            initial={{
              opacity:0,
              x:-40
            }}


            whileInView={{
              opacity:1,
              x:0
            }}


            viewport={{
              once:true
            }}


            transition={{
              duration:0.6
            }}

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

              About Me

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

              Designing Efficient and Secure Communication Systems

            </h2>









            <p

              className="
              mt-6

              text-zinc-400

              [html.light_&]:text-emerald-800

              text-lg
              leading-8
              "

            >

              I am a PhD researcher in the Department of Electronic
              Systems Engineering at the Indian Institute of Science
              (IISc), Bengaluru.

            </p>









            <p

              className="
              mt-5

              text-zinc-400

              [html.light_&]:text-emerald-800

              text-lg
              leading-8
              "

            >

              My research focuses on energy-efficient integrated
              circuits, secure hardware architectures, MEMS interfaces
              and emerging biomedical communication systems.

            </p>








            <p

              className="
              mt-5

              text-zinc-400

              [html.light_&]:text-emerald-800

              text-lg
              leading-8
              "

            >

              I work at the intersection of transistor-level circuit
              design and practical silicon implementation, developing
              hardware solutions for next-generation intelligent systems.

            </p>






          </motion.div>









          {/* Right Cards */}





          <motion.div


            initial={{
              opacity:0,
              x:40
            }}


            whileInView={{
              opacity:1,
              x:0
            }}


            viewport={{
              once:true
            }}


            transition={{
              duration:0.6
            }}



            className="
            grid
            gap-6
            "

          >







            <div

              className="
              info-card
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



              <h3

                className="
                text-xl
                font-bold

                text-violet-300

                [html.light_&]:text-emerald-700

                "

              >

                Education

              </h3>





              <p

                className="
                mt-4

                text-zinc-400

                [html.light_&]:text-emerald-800

                leading-7
                "

              >

                PhD Researcher<br/>

                Electronics Systems Engineering<br/>

                Indian Institute of Science (IISc), Bengaluru

              </p>



            </div>









            <div

              className="
              info-card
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



              <h3

                className="
                text-xl
                font-bold

                text-violet-300

                [html.light_&]:text-emerald-700

                "

              >

                Research Focus

              </h3>






              <p

                className="
                mt-4

                text-zinc-400

                [html.light_&]:text-emerald-800

                leading-7
                "

              >

                Analog & Mixed-Signal IC Design<br/>

                Hardware Security<br/>

                MEMS Interfaces<br/>

                Ultra-Low-Power Systems<br/>

                Biomedical Electronics

              </p>




            </div>









            <div

              className="
              info-card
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




              <h3

                className="
                text-xl
                font-bold

                text-violet-300

                [html.light_&]:text-emerald-700

                "

              >

                Design Experience

              </h3>







              <p

                className="
                mt-4

                text-zinc-400

                [html.light_&]:text-emerald-800

                leading-7
                "

              >

                ASIC design and silicon validation<br/>

                TSMC 65nm implementations<br/>

                Analog front-end design<br/>

                Low-power sensor interfaces

              </p>





            </div>








          </motion.div>






        </div>





      </div>





    </section>


  );


}