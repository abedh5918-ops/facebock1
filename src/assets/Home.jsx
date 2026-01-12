import Left from "./Left";
import Medel from "./Medel";
import Right from "./Right";
import Header from "./Header";
import Homepadge from "./Homepadge";
import { useState } from "react";
import Slider from "./Slider";
import Content from "./Content";
import { Link } from "react-router-dom";

export default function Home() {
  const [showimg,setshowimg]=useState(false)
  
  return (
    <div className="w-full bg-gray-300 position relative lg:flex lg:justify-center">
      <Header></Header>
      <Left></Left>
      <div className="lg:w-[42%] p-2.5 mt-[40px] overflow-auto flex flex-col justify-center items-center gap-3">
        <Link to={'/2'} className="w-[800px] h-20 bg-pink-600">
           
          

        </Link>
        <Slider></Slider>
        <Content></Content>
        
      </div>
      <Right></Right>
    </div>
  );
}
