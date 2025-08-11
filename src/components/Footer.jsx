import { MapPin, Mail } from "lucide-react";

function Footer({ onScroll, refs }) {
  return (
    <div className="w-full bg-[#0f172f] text-white flex flex-col py-7">
      <div className="p-3 pt-5 gap-5 flex flex-col lg:flex-row lg:p-8 justify-center lg:gap-20 2xl:gap-40">
        <div className="flex gap-3 flex-col lg:flex-col">
          <div className="flex flex-row gap-2">
            <div className="bg-[#bbab3b] border-1 h-11 font-bold w-11 p-2 rounded-xl border-[#bbab3b]">
              <p className="flex items-center justify-center">GI</p>
            </div>
            <div>
              <p className="font-bold text-lg">Grupo Indcon</p>
              <p className="text-sm text-gray-300 text-justify">Holding Empresarial</p>
            </div>
          </div>

          <p className="text-sm text-gray-300">
            Mais de 15 anos de experiência com gestão <br /> empresarial, com
            +15 empresas em diversos <br /> segmentos
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-lg font-bold">Navegação</p>
          <p className="text-sm text-gray-300 cursor-pointer" onClick={() => onScroll(refs.aboutRef)}>Sobre</p>
          <p className="text-sm text-gray-300 cursor-pointer" onClick={() => onScroll(refs.companiesRef)}>Empresas</p>
          <p className="text-sm text-gray-300 cursor-pointer" onClick={() => onScroll(refs.segmentsRef)}>Segmentos</p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-lg font-bold">Segmentos</p>
          <p className="text-sm text-gray-300"><a href="https://www.make-home.com.br/" target="_blank" rel="noopener noreferrer">Construção</a></p>
          <p className="text-sm text-gray-300"><a href="https://construbank.net.br/" target="_blank" rel="noopener noreferrer">Finanças e Investimentos</a></p>
          <p className="text-sm text-gray-300"><a href="https://bmimports.com.br/" target="_blank" rel="noopener noreferrer">Importação e Exportação</a></p>
          <p className="text-sm text-gray-300"><a href="https://www.bmshopbrasil.com.br/" target="_blank" rel="noopener noreferrer">Vendas</a></p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-lg font-bold">Contato</p>
          <div className="flex flex-row gap-2">
            <MapPin className="text-[#bbab3b]" size={25} />
            <p className="text-sm text-gray-300">Atibaia, São Paulo</p>
          </div>
          <div className="flex flex-row gap-2">
            <Mail className="text-[#bbab3b]" size={25} />
            <p className="text-sm text-gray-300">contato@grupoindcon.com.br</p>
          </div>
          
        </div>
        <div className="flex flex-col gap-4">
            <p className="text-lg font-bold">Políticas</p>
            <p className="text-sm text-gray-300">Política de Privacidade</p>
            <p className="text-sm text-gray-300">Termos de uso</p>
          </div>
      </div>
      <hr className="text-gray-300"/>
        <div className="text-sm p-4 text-gray-300 flex justify-center items-center lg:py-10 lg:px-35">
          <p>© 2024 Grupo Indcon. DevTech Software. Todos os direitos reservados.</p>
        </div>
    </div>
  );
}

export default Footer;
