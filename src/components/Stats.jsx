import { motion } from "framer-motion";


const stats = [

  {
    value:"3+",
    title:"Silicon Implementations",
    description:"TSMC 65nm ASIC design and validation experience"
  },


  {
    value:"3+",
    title:"IEEE Publications",
    description:"Research contributions in hardware security"
  },


  {
    value:"65nm",
    title:"ASIC Technology",
    description:"Secure cryptographic hardware implementation"
  },


  {
    value:"100kx",
    title:"Leakage Reduction",
    description:"Improvement demonstrated through TVLA analysis"
  }

];



export default function Stats(){


  return (

    <section

      className="
      bg-zinc-900
      py-20
      text-white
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
          md:grid-cols-4
          gap-6
          "

        >





          {stats.map((item,index)=>(



            <motion.div


              key={item.title}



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
              info-card
              rounded-3xl
              p-7
              text-center
              "

            >





              <h3

                className="
                text-4xl
                font-black
                text-violet-400
                "

              >

                {item.value}

              </h3>






              <h4

                className="
                mt-4
                text-lg
                font-bold
                "

              >

                {item.title}

              </h4>







              <p

                className="
                mt-3
                text-sm
                text-zinc-400
                leading-6
                "

              >

                {item.description}

              </p>






            </motion.div>




          ))}





        </div>




      </div>




    </section>


  );


}