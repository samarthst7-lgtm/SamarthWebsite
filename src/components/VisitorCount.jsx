import { useEffect, useState } from "react";


export default function VisitorCount() {

  const [visits, setVisits] = useState(null);


  useEffect(() => {

    fetch("https://api.countapi.xyz/hit/samarth-portfolio/visits")

      .then(res => res.json())

      .then(data => {

        setVisits(data.value);

      })

      .catch(() => {

        setVisits(null);

      });


  }, []);



  return (

    <p

      className="

      mt-8

      text-sm

      text-zinc-500


      [html.light_&]:text-emerald-700

      "

    >

      👁️ Visitors: {visits ?? "—"}

    </p>

  );

}