import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const navItems = [

  {
    name:"Home",
    link:"/"
  },

  {
    name:"Research",
    link:"/research"
  },

  {
    name:"Projects",
    link:"/projects"
  },

  {
    name:"Publications",
    link:"/publications"
  },

  {
    name:"Talks",
    link:"/talks"
  },

  {
    name:"Achievements",
    link:"/achievements"
  },

  {
    name:"Contact",
    link:"/contact"
  }

];



export default function Navbar() {


  const [light,setLight] = useState(() => {

    return localStorage.getItem("theme") === "light";

  });


  const [menuOpen,setMenuOpen] = useState(false);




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

      z-[999]


      bg-zinc-950/90

      backdrop-blur-md


      border-b

      border-zinc-800



      [html.light_&]:bg-white/90

      [html.light_&]:border-emerald-200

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



        <Link

          to="/"

          className="

          text-2xl

          font-black


          text-violet-400


          [html.light_&]:text-emerald-600

          "

        >

          SST

        </Link>








        {/* Desktop Menu */}



        <div

          className="

          hidden

          md:flex


          items-center


          gap-8

          "

        >



          {navItems.map((item)=>(


            <Link

              key={item.name}

              to={item.link}


              className="


              text-zinc-300


              hover:text-violet-400


              transition

              duration-300


              font-medium



              hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]


              [html.light_&]:text-emerald-800


              [html.light_&]:hover:text-emerald-600


              [html.light_&]:hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]


              "

            >

              {item.name}

            </Link>


          ))}


        </div>









        {/* Right Controls */}



        <div

          className="

          flex

          items-center

          gap-4

          "

        >




          {/* Mobile Button */}



          <button


            onClick={()=>setMenuOpen(!menuOpen)}


            className="

            md:hidden


            text-2xl


            text-violet-400


            hover:scale-110


            transition


            [html.light_&]:text-emerald-600

            "

          >

            {menuOpen ? "✕" : "☰"}

          </button>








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





      </div>









      {/* Mobile Menu */}



      {menuOpen && (


        <div


          className="


          md:hidden


          absolute


          top-20


          left-0


          w-full



          bg-zinc-950


          border-b


          border-zinc-800



          px-6


          py-6



          space-y-5




          [html.light_&]:bg-white


          [html.light_&]:border-emerald-200


          "


        >



          {navItems.map((item)=>(



            <Link


              key={item.name}


              to={item.link}


              onClick={()=>setMenuOpen(false)}


              className="



              block


              text-zinc-300


              hover:text-violet-400



              transition


              duration-300



              font-medium



              hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]




              [html.light_&]:text-emerald-800


              [html.light_&]:hover:text-emerald-600


              "

            >

              {item.name}

            </Link>


          ))}



        </div>


      )}




    </nav>


  );

}