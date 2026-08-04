import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import Skills from "./components/Skills";
import ResearchSection from "./components/ResearchSection";
import FeaturedProjects from "./components/FeaturedProjects";
import Publications from "./components/Publications";
import Talks from "./components/Talks";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";



export default function App(){

  return(

    <BrowserRouter>


      <Navbar />


      <Routes>


        <Route

          path="/"

          element={<Home />}

        />



        <Route

          path="/skills"

          element={<Skills />}

        />



        <Route

          path="/research"

          element={<ResearchSection />}

        />



        <Route

          path="/projects"

          element={<FeaturedProjects />}

        />



        <Route

          path="/publications"

          element={<Publications />}

        />



        <Route

          path="/talks"

          element={<Talks />}

        />



        <Route

          path="/achievements"

          element={<Achievements />}

        />



        <Route

          path="/contact"

          element={<Contact />}

        />


      </Routes>


    </BrowserRouter>

  );

}