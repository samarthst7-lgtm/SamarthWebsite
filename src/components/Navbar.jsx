import { useEffect, useState } from "react";


const navItems = [

  {
    name:"About",
    link:"#about"
  },

  {
    name:"Research",
    link:"#research"
  },

  {
    name:"Projects",
    link:"#projects"
  },

  {
    name:"Publications",
    link:"#publications"
  },

  {
    name:"Achievements",
    link:"#achievements"
  },

  {
    name:"Contact",
    link:"#contact"
  }

];



export default function Navbar() {


  const [light,setLight] = useState(() => {

    return localStorage.getItem("theme") === "light";

  });



  useEffect(()=>{


    if(light){

      document.documentElement.classList.add("light");

      localStorage.setItem(
        "theme",
        "light"
      );

    }

    else{

      document.documentElement.classList.remove("light");

      localStorage.setItem(
        "theme",
        "dark"
      );

    }


  },[light]);






  return (

    <nav

      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-zinc-950/90
      backdrop-blur-md
      border-b
      border-zinc-800
      "

    >


      <div

        className="
        max-w-7xl
        mx-auto
        px-6
        h-20
        flex
        items-center
        justify-between
        "

      >






        {/* Logo */}

        <a

          href="#"

          className="
          text-2xl
          font-black
          text-violet-400
          "

        >

          SST

        </a>








        {/* Navigation */}

        <div

          className="
          hidden
          md:flex
          items-center
          gap-8
          "

        >

          {navItems.map((item)=>(


            <a

              key={item.name}

              href={item.link}

              className="
              text-zinc-300
              hover:text-violet-400
              transition
              font-medium
              "

            >

              {item.name}

            </a>


          ))}


        </div>








        {/* Theme Toggle */}

        <button


          onClick={()=>setLight(!light)}


          className="
          rounded-xl
          border
          border-zinc-700
          px-4
          py-2
          text-xl
          transition
          hover:scale-110

          [html.light_&]:border-emerald-500
          "

        >

          {light ? "🌙" : "☀️"}

        </button>





      </div>


    </nav>


  );

}