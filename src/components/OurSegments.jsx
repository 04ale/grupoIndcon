import React from "react";
import {
  Ellipsis,
  ShoppingCart,
  Truck,
  DollarSign,
  Hammer,
} from "lucide-react";

function OurSegments() {
  return (
    <div className="flex flex-col ">
      <div className="flex flex-col py-7 px-5 gap-2 justify-center items-center">
        <h1 className="text-xl font-bold">Nossos Segmentos</h1>
        <p className="text-lg text-justify lg:px-20">
          Atuamos em diversos segmentos do mercado, sempre buscando a excelência
          e inovação em cada área de negócio.
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 2xl-gap-16 p-3 md:px-8 lg:px-12 2xl:px-35">
        <div className="flex flex-col xl:py-7 lg:py-5 justify-center items-center gap-3 border-1 border-gray-300 shadow-md bg-white rounded-xl p-3">
          <Hammer className="w-14 h-14 p-3 bg-blue-700 rounded-lg shadow-md text-white" />
          <p className="font-bold text-lg">Construção</p>
          <p className="text-justify">
            Empresas especializadas em construção civil, engenharia e
            infraestrutura.
          </p>
        </div>
        <div className="flex flex-col xl:p-7 lg:p-5 justify-center items-center gap-3 border-1 border-gray-300 shadow-md bg-white rounded-xl p-3">
          <DollarSign className="w-14 h-14 p-3 bg-green-600 rounded-lg shadow-md text-white" />
          <p className="font-bold text-lg">Finanças e Investimentos</p>
          <p className="">Soluções financeiras, investimentos e gestão de patrimônio.</p>
        </div>
        <div className="flex flex-col xl:p-7 lg:p5 justify-center items-center gap-3 border-1 border-gray-300 shadow-md bg-white rounded-xl p-3">
          <Truck className="w-14 h-14 p-3 bg-purple-500 rounded-lg shadow-md text-white" />
          <p className="font-bold text-lg">Importação e Exportação</p>
          <p className="">Comércio internacional e logística de importação e exportação.</p>
        </div>
        <div className="flex flex-col xl:p-7 lg:p-5 justify-center items-center gap-3 border-1 border-gray-300 shadow-md bg-white rounded-xl p-3">
          <ShoppingCart className="w-14 h-14 p-3 bg-red-600 rounded-lg shadow-md text-white" />
          <p className="font-bold text-lg">Vendas</p>
          <p className="">Empresas focadas em vendas e comercialização de produtos.</p>
        </div>
        <div className="flex flex-col xl:p-7 lg:p-5 justify-stcenter items-center gap-3 border-1 border-gray-300 shadow-md bg-white rounded-xl p-3">
          <Ellipsis className="w-14 h-14 p-2 bg-gray-600 rounded-lg shadow-md text-white" />
          <p className="font-bold text-lg">Outros Segmentos</p>
          <p className="">Diversas outras áreas de atuação em constante expansão.</p>
        </div>
      </div>
    </div>
  );
}

export default OurSegments;
