import { motion } from "framer-motion";
import publications from "../data/publications";

export default function Publications() {

  return (

    <section
      id="publications"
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

            Research Output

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

            Publications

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

            Selected publications in hardware security,
            secure architectures and side-channel resistant systems.

          </p>



          {/* Google Scholar */}

          <a

            href="https://scholar.google.com/citations?user=CiwWSQsAAAAJ&hl=en"

            target="_blank"

            rel="noreferrer"

            className="

            inline-flex

            mt-8

            rounded-xl

            border

            border-violet-500/40

            px-5

            py-2


            text-violet-300

            font-semibold


            hover:border-violet-500

            hover:text-violet-200

            hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]


            [html.light_&]:border-emerald-500/40

            [html.light_&]:text-emerald-700

            [html.light_&]:hover:border-emerald-600

            [html.light_&]:hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]


            transition

            "

          >

            Google Scholar ↗

          </a>


        </motion.div>






        {/* Publication List */}


        <div

          className="
          space-y-8
          "

        >


          {publications.map((paper,index)=>(


            <motion.div

              key={paper.id}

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

              publication-card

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


              <div

                className="
                flex
                flex-wrap
                justify-between
                gap-6
                "

              >


                <div>

                  <span

                    className="
                    inline-flex

                    rounded-full

                    bg-violet-500/10

                    border

                    border-violet-500/30

                    px-3

                    py-1

                    text-sm

                    text-violet-300


                    [html.light_&]:bg-emerald-500/10

                    [html.light_&]:border-emerald-500/30

                    [html.light_&]:text-emerald-700

                    "

                  >

                    {paper.status}

                  </span>


                  <h3

                    className="
                    mt-5
                    text-2xl
                    font-bold

                    text-white

                    [html.light_&]:text-emerald-950

                    "

                  >

                    {paper.title}

                  </h3>


                </div>


                <div

                  className="
                  text-right
                  "

                >

                  <p

                    className="
                    text-violet-400

                    [html.light_&]:text-emerald-600

                    font-bold

                    text-lg

                    "

                  >

                    {paper.year}

                  </p>


                  <p

                    className="
                    text-zinc-400

                    [html.light_&]:text-emerald-800

                    "

                  >

                    {paper.venue}

                  </p>


                </div>


              </div>
                            {/* Authors */}


              <p

                className="
                mt-6

                text-zinc-300

                [html.light_&]:text-emerald-900

                "

              >

                {paper.authors.join(", ")}

              </p>








              {/* Tags */}



              <div

                className="
                mt-6
                flex
                flex-wrap
                gap-3
                "

              >



                {paper.tags.map((tag)=>(


                  <span

                    key={tag}

                    className="

                    rounded-full

                    bg-violet-500/10

                    border

                    border-violet-500/20

                    px-3

                    py-1

                    text-sm

                    text-violet-300



                    [html.light_&]:bg-emerald-500/10

                    [html.light_&]:border-emerald-500/30

                    [html.light_&]:text-emerald-700

                    "

                  >

                    {tag}

                  </span>



                ))}



              </div>









              {/* DOI Link */}



              <div

                className="
                mt-8
                flex
                gap-4
                "

              >




                <a

                  href={paper.links.doi}

                  target="_blank"

                  rel="noreferrer"

                  className="

                  rounded-xl

                  bg-violet-600

                  px-5

                  py-2

                  text-white

                  font-semibold

                  hover:bg-violet-500



                  [html.light_&]:bg-emerald-500

                  [html.light_&]:hover:bg-emerald-400

                  [html.light_&]:text-black


                  transition

                  "

                >

                  DOI ↗

                </a>



              </div>






            </motion.div>




          ))}





        </div>





      </div>




    </section>


  );


}