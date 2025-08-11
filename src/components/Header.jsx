import React from "react";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import logo from "../assets/img/logo.png";

function Header({ onScroll, refs }) {
    const [toggle, setToggle] = useState(false);
    const [headerBg, setHeaderBg] = useState(false);

    useEffect(() => {
        const handleScroll = () => {

            if (refs.homeRef && refs.homeRef.current) {
                const photoHeight = refs.homeRef.current.offsetHeight;

                if (window.scrollY >= photoHeight) {
                    setHeaderBg(true);
                } else {
                    setHeaderBg(false);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [refs.homeRef]);

    return (
        <nav className="fixed w-full top-0 z-20">
            <div 
                className={`flex justify-between h-21 2xl:px-40 transition-all duration-300 ${
                    headerBg ? 'bg-stone-50 shadow-md' : 'bg-transparent'
                }`}
            >
                <div className="p-4 flex flex-row gap-5 ml-4 xl:ml-30 items-center">
                    <img src={logo} onClick={() => onScroll(refs.homeRef)} className="lg:h-[35px] h-[30px] flex items-center cursor-pointer"/>
                </div>
            
                <div className="p-7 sm:hidden cursor-pointer" onClick={() => setToggle(!toggle)}>
                    <Menu color={headerBg ? '#000' : '#FFF'} />
                    {toggle ? 
                        <div className="absolute right-4 mt-3 text-[#bbab3b] font-semibold bg-stone-50 border-1
                        border-gray-300 p-4 px-3 py-4 shadow-md rounded-lg">
                            <p className="cursor-pointer hover:text-[#e7d12b] p-3" onClick={() => onScroll(refs.aboutRef)}>Sobre</p>
                            <p className="cursor-pointer hover:text-[#e7d12b] p-3" onClick={() => onScroll(refs.companiesRef)}>Empresas</p>
                            <p className="cursor-pointer hover:text-[#e7d12b] p-3" onClick={() => onScroll(refs.segmentsRef)}>Segmentos</p>
                        </div>
                        : null
                    }
                </div>

                <div className={`flex gap-6 justify-center items-center mr-10 xl:mr-30 max-sm:hidden transition-colors duration-300 ${
                    headerBg ? 'text-black' : 'text-white'
                }`}>
                    <p className="cursor-pointer font-semibold" onClick={() => onScroll(refs.aboutRef)}>Sobre</p>
                    <p className="cursor-pointer font-semibold" onClick={() => onScroll(refs.companiesRef)}>Empresas</p>
                    <p className="cursor-pointer font-semibold" onClick={() => onScroll(refs.segmentsRef)}>Segmentos</p>
                </div>
            </div>
        </nav>
    );
}

export default Header;