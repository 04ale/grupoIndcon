import React, { useRef } from "react";
import { Target, Eye, Medal, ChevronLeft, ChevronRight } from "lucide-react";

function AboutUs() {

  return (
    <div className="flex flex-col xl:justify-center xl:items-center overflow-auto pt-14 pb-7">
        <p className="flex items-center pb-9 justify-center font-bold text-xl lg:text-2xl">Missão, Visão e Valores</p>
      <div className="flex xl:justify-center xl:items-center overflow-auto pb-3">
        <div
          className="flex flex-col justify-center items-center border-1 border-gray-200 
        rounded-lg p-6 bg-white w-[370px] hover:scale-101 hover:shadow-lg duration-300 mx-4 flex-shrink-0 shadow-md"
        >
          <Target className="text-[#bbab3b] mb-2" size={64} />
          <h1 className="font-bold lg:text-xl">Nossa Missão</h1>
          <p className="lg:text-lg text-justify">
            Ampliar nossa visão em diversos nichos empresariais, estabelecendo
            valores sólidos em todas as nossas marcas e oferecendo soluções
            diferenciadas.
          </p>
        </div>
        <div
          className="flex flex-col justify-center items-center border-1 border-gray-200 
        rounded-lg w-[370px] p-6 hover:scale-101 hover:shadow-lg duration-300 bg-white mx-4 flex-shrink-0 shadow-md"
        >
          <Eye className="text-[#bbab3b] mb-2" size={64} />
          <h1 className="font-bold lg:text-xl">Nossa Visão</h1>
          <p className="lg:text-lg text-justify">
            Ser reconhecida como uma holding de referência no mercado,
            promovendo crescimento sustentável e inovação em todos os segmentos
            de atuação.
          </p>
        </div>
        <div
          className="flex flex-col justify-center items-center border-1 border-gray-200 
        rounded-lg w-[370px] p-6 hover:scale-101 hover:shadow-lg duration-300 bg-white mx-4 flex-shrink-0 shadow-md"
        >
          <Medal className="text-[#bbab3b] mb-2" size={64} />
          <h1 className="font-bold lg:text-xl">Nossos Valores</h1>
          <p className="lg:text-lg text-justify">
            Excelência, integridade, inovação e responsabilidade social. Sempre
            buscando o diferencial em nossos produtos e serviços.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
