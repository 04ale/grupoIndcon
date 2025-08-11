import React from "react";
import { MapPin } from "lucide-react";
import image2 from "../assets/img/image2.jfif";
import { Quote } from "lucide-react";

function Description() {
  return (
    <div className="bg-stone-50 px-2 py-7 lg:gap-3 xl:gap-4 2xl:gap-6">
      <div className="flex flex-col gap-2 lg:gap-3 xl:gap-4 2xl:gap-6 2xl:pb-6 items-center justify-center p-3">
        <h1 className="font-bold text-xl lg:text-2xl">
          O Grupo Indcon
        </h1>
        <p className="text-lg lg:text-xl lg:px-20 xl:px-70 2xl:px-100 text-justify">
          Como uma sociedade gestora matriz de participações sociais, o Grupo
          Indcon se destava pela excelência em gestão empresarial e visão
          estratégia de mercado.
        </p>
      </div>
      <div className="p-3 flex flex-col gap-8 lg:flex-row lg:justify-center lg:items-center">
        <img
          src={image2}
          alt=""
          className="rounded-lg lg:w-150 shadow-md lg:h-150 xl:ml-6 2xl:ml-24"
        />
        <div className="flex flex-col gap-4 xl:px-6 2xl:mx-24">
          <div className="flex gap-2">
            <MapPin className="text-[#bbab3b]" />
            <p className="font-semibold text-lg lg:text-xl">
              Atibaia, São Paulo
            </p>
          </div>
          <p className="text-lg lg:text-xl text-justify">
            Sediada na cidade de Atibaia, São Paulo, o Grupo Indcon conta com
            mais de 15 anos de experiêcia sólida em gestão e criação de novas
            empresas, estabelecendo-se como uma referência no mercado de
            holdings empresariais.
          </p>
          <p className="text-lg lg:text-xl text-justify">
            Nossa holding engloba mais de 10 empresas de diferentes segmentos,
            incluindo construção, finanças e investimentos, importação e
            exportação, venda, entre outros. Essa diversificação nos premite
            oferecer soluções completas e inovadoras para o mercado.
          </p>
          <div className="bg-white mt-1 rounded-lg shadow-md 2xl:text-2xl p-5 border-l-4 border-l-[#bbab3b]">
            <Quote className="text-[#bbab3b]" />
            <p className="py-2 lg:text-xl">
              "Temos como objetivo ampliar nossa visão em diversos nichos e
              estabelecer valores em todas as nossas marcas, trazendo sempre um
              diferencial em nossos produtos e serviços, afinal, somos um, mas
              também, somos muitos."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Description;
