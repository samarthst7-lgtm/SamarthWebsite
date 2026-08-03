import { motion } from "framer-motion";


export default function Contact() {


  return (

    <section

      id="contact"

      className="
      bg-zinc-950
      py-24
      text-white
      "

    >



      <div

        className="
        max-w-5xl
        mx-auto
        px-6
        "

      >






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
          "

        >






          <p

            className="
            uppercase
            tracking-[0.3em]
            text-violet-400
            text-sm
            font-semibold
            "

          >

            Contact

          </p>







          <h2

            className="
            mt-4
            text-5xl
            font-black
            "

          >

            Let's Connect

          </h2>







          <p

            className="
            mt-6
            text-zinc-400
            text-lg
            "

          >

            Interested in semiconductor research,
            integrated circuits, hardware security
            or collaborative projects?

          </p>





        </motion.div>









        <motion.div


          initial={{
            opacity:0,
            y:40
          }}


          whileInView={{
            opacity:1,
            y:0
          }}


          viewport={{
            once:true
          }}


          transition={{
            duration:0.6,
            delay:0.2
          }}



          className="
          info-card
          mt-12
          rounded-3xl
          p-10
          grid
          md:grid-cols-2
          gap-8
          "

        >








          <div>


            <h3

              className="
              text-xl
              font-bold
              text-violet-300
              "

            >

              Email

            </h3>



            <a

              href="mailto:samarthst@iisc.ac.in"

              className="
              mt-3
              block
              text-zinc-400
              hover:text-violet-400
              transition
              "

            >

              samarthst@iisc.ac.in

            </a>


          </div>









          <div>


            <h3

              className="
              text-xl
              font-bold
              text-violet-300
              "

            >

              Phone

            </h3>



            <a

              href="tel:+919108734473"

              className="
              mt-3
              block
              text-zinc-400
              hover:text-violet-400
              transition
              "

            >

              +91 9108734473

            </a>


          </div>









          <div>


            <h3

              className="
              text-xl
              font-bold
              text-violet-300
              "

            >

              Google Scholar

            </h3>



            <a

              href="https://scholar.google.com/citations?user=CiwWSQsAAAAJ&hl=en"

              target="_blank"

              rel="noreferrer"

              className="
              mt-3
              block
              text-zinc-400
              hover:text-violet-400
              transition
              "

            >

              View Publications ↗

            </a>


          </div>









          <div>


            <h3

              className="
              text-xl
              font-bold
              text-violet-300
              "

            >

              LinkedIn

            </h3>



            <a

              href="https://www.linkedin.com/in/samarth-s-t-a64249203"

              target="_blank"

              rel="noreferrer"

              className="
              mt-3
              block
              text-zinc-400
              hover:text-violet-400
              transition
              "

            >

              Professional Profile ↗

            </a>


          </div>







        </motion.div>






      </div>





    </section>


  );


}