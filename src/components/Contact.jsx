import { motion } from "framer-motion";


export default function Contact() {


  const cardHover = {

    scale:1.03,

    transition:{
      type:"spring",
      stiffness:350,
      damping:30,
      mass:0.7
    }

  };


  return (

    <section

      id="contact"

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
            text-sm
            font-semibold

            [html.light_&]:text-emerald-600
            "

          >

            Contact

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

            Let's Connect

          </h2>




          <p

            className="
            mt-6
            text-zinc-400
            text-lg

            [html.light_&]:text-emerald-800
            "

          >

            Interested in semiconductor research,
            integrated circuits, hardware security
            or collaborative projects?

          </p>


        </motion.div>








        <div

          className="
          grid
          md:grid-cols-2
          gap-10
          "

        >







          {/* Location Card */}



          <motion.div

            whileHover={cardHover}

            style={{
              willChange:"transform"
            }}

            className="
            info-card

            rounded-3xl

            overflow-hidden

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



            <div

              className="
              p-8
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

                Location

              </h3>




              <p

                className="
                mt-4
                text-zinc-400
                leading-7

                [html.light_&]:text-emerald-800
                "

              >

                Room No. 135, CSRL<br/>
                Circuits & Security Research Lab<br/>
                Department of Electronic Systems Engineering<br/>
                IISc Bangalore 560012

              </p>


            </div>





            <iframe

              title="IISc Location"

              src="https://www.google.com/maps?q=Department+of+Electronic+Systems+Engineering,+IISc+Bangalore&output=embed"

              className="
              w-full
              h-64
              border-0
              "

              loading="lazy"

              allowFullScreen

            />


          </motion.div>









          {/* Connect Card */}



          <motion.div


            whileHover={cardHover}


            style={{
              willChange:"transform"
            }}


            className="
            info-card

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

              Connect

            </h3>






            <div

              className="
              mt-8
              space-y-7
              "

            >





              <div>


                <p

                  className="
                  font-semibold
                  text-white

                  [html.light_&]:text-black
                  "

                >

                  Email

                </p>



                <a

                  href="mailto:samarthst@iisc.ac.in"

                  className="
                  text-zinc-400
                  hover:text-violet-400
                  transition

                  [html.light_&]:text-emerald-800

                  "

                >

                  samarthst@iisc.ac.in

                </a>


              </div>








              <div>


                <p

                  className="
                  font-semibold
                  text-white

                  [html.light_&]:text-black
                  "

                >

                  LinkedIn

                </p>



                <a

                  href="https://www.linkedin.com/in/samarth-s-t-a64249203"

                  target="_blank"

                  rel="noreferrer"

                  className="
                  text-zinc-400
                  hover:text-violet-400
                  transition

                  [html.light_&]:text-emerald-800

                  "

                >

                  Professional Profile ↗

                </a>


              </div>








              <div>


                <p

                  className="
                  font-semibold
                  text-white

                  [html.light_&]:text-black
                  "

                >

                  Publications

                </p>



                <a

                  href="https://scholar.google.com/citations?user=CiwWSQsAAAAJ&hl=en"

                  target="_blank"

                  rel="noreferrer"

                  className="
                  text-zinc-400
                  hover:text-violet-400
                  transition

                  [html.light_&]:text-emerald-800

                  "

                >

                  Google Scholar ↗

                </a>


              </div>





            </div>


          </motion.div>




        </div>


      </div>


    </section>


  );

}