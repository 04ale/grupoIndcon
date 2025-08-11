import React, { forwardRef } from "react";
import image from "../assets/img/image.jfif";

const IndconGroup = forwardRef(({ refs, onScroll }, ref) => {
  return (
    <div
      ref={ref}
      className="relative h-screen w-full bg-cover bg-center z-10 py-7"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 flex h-full flex-col justify-around items-center text-center text-white p-4 md:p-8">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-5xl lg:text-7xl font-bold">
            Grupo <span className="text-[#bbab3b]">Indcon</span>
          </h1>
          <p className="mt-4 text-lg text-gray-300 md:text-xl lg:text-2xl">
            Holding empresarial sediada em Atibaia, São Paulo, com mais de 15
            anos de experiência em gestão e criação de novas empresas.
          </p>
          <p className="font-semibold mt-5 text-xl md:text-2xl lg:text-4xl">
            <span className="text-[#bbab3b]">| </span> "Somos um, mas também,{" "}
            <span className="text-[#bbab3b]">somos muitos.</span>"
          </p>
          <div className="flex justify-around mt-10">
            <div className="flex flex-col justify-center items-center">
              <p className="font-bold text-2xl text-[#bbab3b] md:text-3xl lg:text-5xl">
                +15
              </p>
              <p className="text-gray-400 overflow-hidden text-clip">
                Anos de Experiência
              </p>
            </div>
            <div className="flex flex-col justify-center items-center p-1">
              <p className="font-bold text-2xl text-[#bbab3b] md:text-3xl lg:text-5xl">
                +10
              </p>
              <p className="text-gray-400 overflow-hidden text-clip">
                Empresas no Grupo
              </p>
            </div>
            <div className="flex flex-col justify-center items-center p-1">
              <p className="font-bold text-2xl text-[#bbab3b] md:text-3xl lg:text-5xl">
                +5
              </p>
              <p className="text-gray-400 md:text-lg lg-text-xl">Segmentos</p>
            </div>
          </div>
          <div className="flex flex-row justify-center items-center gap-5 mt-20">
            <button
              onClick={() => onScroll(refs.companiesRef)}
              className="border-1 font-bold cursor-pointer hover:p-4 hover:bg-[#c4b231] transition-all ease-linear border-[#bbab3b] bg-[#bbab3b] rounded-xl p-3 md:px-8 md:hover:px-9 md:hover:py-4 xl:py-4 xl:hover:py-5"
            >
              Conhecer Empresas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default IndconGroup;
