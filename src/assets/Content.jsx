import React, { useState } from "react";
import Homepadge from "./Homepadge";

export default function Content() {
  const [images, setimages] = useState([
    { image: "src/assets/imajes/IMG-20250927-WA0024.jpg" },
    { image: "src/assets/imajes/IMG-20250927-WA0024.jpg" },
    { image: "src/assets/imajes/IMG-20250927-WA0024.jpg" },
  ]);
  let name = localStorage.getItem('www');

  

   const action=()=>{
     let copy = [...images]
     
     
     let rrr={image : name}
     copy.push(rrr)
     setimages(copy)
     console.log(images)
     


   }
 
  
  return (
    <div>
      <button onClick={action} className="btn bg-amber-400">add</button>  
      <div className="bg-indigo-700 ">
        {images.map((el, index) => (
          <Homepadge key={index} theimges={el}></Homepadge>
        ))}
      </div>
    </div>
  );
}
