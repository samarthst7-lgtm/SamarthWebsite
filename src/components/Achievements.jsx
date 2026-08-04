import { motion } from "framer-motion";


export default function Achievements() {


  const achievements = [
    {
      title: "Honorable Mention Award (Presentation)",
      event: "ICE Workshop (co-located with VLSID) 2024",
      name: "Samarth S T"
    },
    {
      title: "Best Demo Candidate Award",
      event: "IEEE ICEdge 2025 Conference",
      name: "Samarth S T"
    }
  ];



  return (

    <section

      id="achievements"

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

            [html.light_&]:text-emerald-600

            text-sm
            font-semibold
            "

          >

            Recognition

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

            Achievements

          </h2>


        </motion.div>







        <div

          className="
          grid
          md:grid-cols-2
          gap-8
          "

        >


          {achievements.map((item,index)=>(


            <motion.div

              key={index}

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
                  mass:0.7,
                },
              }}

              viewport={{
                once:true
              }}

              transition={{
                duration:0.5,
                delay:index*0.1
              }}

              style={{
                willChange:"transform",
              }}


              className="

              achievement-card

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


              <div

                className="
                text-4xl
                "

              >

                🏆

              </div>



              <h3

                className="
                mt-5
                text-2xl
                font-bold

                text-violet-300

                [html.light_&]:text-emerald-700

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

                {item.event}

              </p>




              <p

                className="
                mt-3

                text-zinc-300

                [html.light_&]:text-black

                font-semibold

                "

              >

                {item.name}

              </p>



            </motion.div>


          ))}


        </div>


      </div>


    </section>


  );

}