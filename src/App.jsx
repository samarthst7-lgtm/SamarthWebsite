import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";


export default function App() {


  return (

    <div

      className="

      min-h-screen


      bg-zinc-950

      text-white



      [html.light]:bg-white

      [html.light]:text-emerald-950


      "

    >


      <Navbar />


      <main>

        <Home />

      </main>


    </div>

  );


}