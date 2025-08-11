import React from "react";
import image3 from "../assets/img/image3.jfif";

function Strategy() {
  return (
    <div className="bg-white border-1 border-gray-300 mx-4 py-7 shadow-md rounded-xl flex flex-col lg:flex-row 2xl:mx-35">
      <div className="flex flex-col justify-start px-4 py-2 gap-4 lg:w-1/2 lg:pl-15 2xl:pl-30 lg:justify-center">
        <h1 className="text-xl lg:text-2xl font-bold">Diversificação Estratégica</h1>
        <p className="text-lg lg:text-xl text-justify">
          Nossa estratégia de diversificação permite que o Grupo Indcon
          mantenha-se resiliente e aproveite oportunidades em diferentes
          mercados, oferecendo estabilidade e crescimento sustentável para todas
          as empresas do grupo
        </p>
        <ul className="list-disc marker:text-[#bbab3b]">
          <li className="text-lg lg:text-xl ml-4 text-justify">Redução de riscos através da diversificação</li>
          <li className="text-lg lg:text-xl ml-4 text-justify">Aproveitamento de sinergias entre empresas</li>
          <li className="text-lg lg:text-xl ml-4 text-justify">Crescimento sustentável e inovação constante</li>
        </ul>
      </div>
      <div className="flex p-3 justify-center lg:items-center lg:w-1/2 lg:h-150">
        <img src={image3} className="rounded-xl lg:w-150 lg:h-150"/>
      </div>
    </div>
  );
}

export default Strategy;
