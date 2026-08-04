import { motion } from "framer-motion";
import { useState } from "react";
import talks from "../data/talks";

export default function Talks() {
  return (
    <section id="talks" className="bg-zinc-950 py-24 text-white [html.light_&]:bg-white [html.light_&]:text-black">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:0.6}}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.3em] text-violet-400 [html.light_&]:text-emerald-600 text-sm font-semibold">
            Presentations
          </p>

          <h2 className="mt-4 text-5xl font-black text-white [html.light_&]:text-black">
            Talks & Presentations
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-zinc-400 [html.light_&]:text-emerald-800 text-lg leading-8">
            Research talks, conference presentations and technical discussions.
          </p>
        </motion.div>

        <div
          className={`
          grid
          ${talks.length === 1 ? "grid-cols-1 justify-items-center" : "lg:grid-cols-2"}
          gap-10
          `}
        >
          {talks.map((talk,index)=>(
            <TalkCard
              key={index}
              talk={talk}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}


function TalkCard({talk,index}) {

  const [hovered,setHovered] = useState(false);

  return (
    <motion.div
      initial={{opacity:0,y:40}}
      whileInView={{opacity:1,y:0}}
      whileHover={{
        scale:1.03,
        transition:{
          type:"spring",
          stiffness:350,
          damping:30,
          mass:0.7
        }
      }}
      viewport={{once:true}}
      transition={{
        duration:0.5,
        delay:index*0.1
      }}
      style={{willChange:"transform"}}
      className="
      research-card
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
        className="aspect-video relative"
        onMouseEnter={()=>setHovered(true)}
        onMouseLeave={()=>setHovered(false)}
      >

        {hovered ? (
          <iframe
            src={`${talk.video}?autoplay=1&mute=1&controls=0`}
            title={talk.title}
            className="w-full h-full"
            frameBorder="0"
            allow="autoplay; encrypted-media;"
          />
        ) : (
          <>
            <img
              src={`https://img.youtube.com/vi/${talk.videoId}/maxresdefault.jpg`}
              className="w-full h-full object-cover"
              alt={talk.title}
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="
              w-16
              h-16
              rounded-full
              bg-violet-600/90
              flex
              items-center
              justify-center
              text-white
              text-2xl
              shadow-lg
              ">
                ▶
              </div>
            </div>
          </>
        )}

      </div>


      <div className="p-8">

        <p className="text-violet-400 [html.light_&]:text-emerald-600 text-sm font-semibold">
          🎤 {talk.year}
        </p>

        <h3 className="mt-4 text-2xl font-bold text-white [html.light_&]:text-emerald-950">
          {talk.title}
        </h3>

        <p className="mt-4 text-zinc-400 [html.light_&]:text-emerald-800 leading-7">
          {talk.description}
        </p>

        <p className="mt-5 text-zinc-300 [html.light_&]:text-black font-semibold">
          📍 {talk.venue}
        </p>

      </div>

    </motion.div>
  );
}