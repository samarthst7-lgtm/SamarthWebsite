import { motion } from "framer-motion";
import samarthPhoto from "../assets/samarth.png";


export default function Hero() {

  return (

    <section

      className="
      min-h-screen
      flex
      items-center
      pt-32

      bg-zinc-950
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
        w-full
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


          {/* LEFT */}

          <motion.div

            initial={{opacity:0,y:40}}

            animate={{opacity:1,y:0}}

            transition={{duration:0.8}}

          >


            <p

              className="
              uppercase
              tracking-[0.35em]
              font-semibold

              text-purple-400

              [html.light_&]:text-emerald-600
              "

            >

              PhD Researcher • IISc Bengaluru

            </p>





            <h1

              className="
              mt-6
              text-6xl
              md:text-7xl
              font-black
              leading-tight

              text-white

              [html.light_&]:text-black

              "

            >

              Samarth
              <br/>
              Shivakumar Titti

            </h1>






            <h2

              className="
              mt-6
              text-2xl
              font-bold

              text-zinc-300

              [html.light_&]:text-emerald-900

              "

            >

              Analog & Mixed-Signal IC Design

              <br/>

              Hardware Security Researcher

            </h2>







            <p

              className="
              mt-8
              max-w-2xl
              text-lg
              leading-8

              text-zinc-400

              [html.light_&]:text-emerald-800

              "

            >

              Designing energy-efficient silicon systems through
              analog integrated circuits, secure hardware,
              MEMS interfaces and emerging communication systems.

            </p>








            <div

              className="
              mt-10
              flex
              gap-5
              flex-wrap
              "

            >





              {/* DOWNLOAD CV */}


              <a

                href="/Samarth_CV.pdf"

                download


                className="

                rounded-xl

                px-6
                py-3

                font-semibold


                bg-purple-600

                hover:bg-purple-500

                text-white



                [html.light_&]:bg-emerald-500

                [html.light_&]:hover:bg-emerald-400

                [html.light_&]:text-black


                "

              >

                Download CV ↓

              </a>







              {/* LAB WEBSITE */}


              <a

                href="https://labs.dese.iisc.ac.in/csrl/"

                target="_blank"

                rel="noreferrer"


                className="

                rounded-xl

                px-6

                py-3

                font-semibold


                border-2


                border-purple-400

                text-purple-300



                hover:bg-purple-500/10




                [html.light_&]:border-emerald-500

                [html.light_&]:text-black

                [html.light_&]:hover:bg-emerald-100


                "

              >

                Lab Website ↗

              </a>




            </div>


          </motion.div>









          {/* RIGHT */}


          <motion.div


            initial={{opacity:0,x:40}}

            animate={{opacity:1,x:0}}

            transition={{duration:0.8,delay:0.2}}


            className="
            flex
            flex-col
            items-center
            "

          >





            {/* IMAGE */}


            <div


              className="

              rounded-3xl

              p-3


              bg-purple-500/20

              shadow-xl

              shadow-purple-500/40



              [html.light_&]:bg-emerald-500/20

              [html.light_&]:shadow-emerald-500/40


              "

            >


              <img

                src={samarthPhoto}

                alt="Samarth Shivakumar Titti"


                className="
                w-72
                h-72
                rounded-3xl
                object-cover
                "

              />


            </div>








            {/* STATS */}


            <div

              className="
              grid
              grid-cols-2
              gap-5
              mt-8
              w-full
              "

            >


              {/* Silicon Tapeouts */}

              <div

                className="

                rounded-3xl

                p-6

                text-center


                bg-zinc-900

                border

                border-purple-500/30



                [html.light_&]:bg-white

                [html.light_&]:border-emerald-500/30

                "

              >

                <h3

                  className="

                  text-4xl

                  font-black


                  text-purple-300


                  [html.light_&]:text-emerald-600


                  "

                >

                  2+

                </h3>


                <p

                  className="

                  mt-2

                  text-zinc-400


                  [html.light_&]:text-black

                  "

                >

                  Silicon Tapeouts

                </p>


              </div>







              {/* IEEE Publications */}

              <div

                className="

                rounded-3xl

                p-6

                text-center


                bg-zinc-900

                border

                border-purple-500/30



                [html.light_&]:bg-white

                [html.light_&]:border-emerald-500/30

                "

              >

                <h3

                  className="

                  text-4xl

                  font-black


                  text-purple-300


                  [html.light_&]:text-emerald-600


                  "

                >

                  3+

                </h3>


                <p

                  className="

                  mt-2

                  text-zinc-400


                  [html.light_&]:text-black

                  "

                >

                  IEEE Publications

                </p>


              </div>


            </div>



          </motion.div>



        </div>


      </div>


    </section>

  );

}