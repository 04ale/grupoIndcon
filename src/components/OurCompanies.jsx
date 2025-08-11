import React from "react";
import makeHome from '../assets/img/companies/make-home.png'
import bmImports from '../assets/img/companies/bm-imports.png'
import bmShop from '../assets/img/companies/bm-shop.png'
import construBank from '../assets/img/companies/constru-bank.png'
import construInvest from '../assets/img/companies/constru-invest.png'

function OurCompanies() {
  return (
    <div className="flex px-8 sm:px-20 xl:px-40 2xl:px-55 flex-col pt-9 py-16 justify-center items-center bg-white">
      <h1 className="font-bold text-xl lg:text-2xl mt-4">Nossas Empresas</h1>
      <p className="px-5 my-3 sm:px-20 xl:px-85 text-lg lg:text-xl text-justify">
        Mais de 10 empresas compões nosso grupo, atuando em diversos segmentos
        do mercado com excelência e inovação.
      </p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <div className="flex flex-col bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 pb-4 rounded-lg m-2 items-center shadow-md">
          <img src={makeHome} className="scale-90"/>
          <p className="font-semibold text-lg">Make Home</p>
        </div>
        <div className="flex flex-col bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 pb-4 rounded-lg m-2 items-center shadow-md">
          <img src={construBank} className="scale-90"/>
          <p className="font-semibold text-lg">ConstruBank</p>
        </div>
        <div className="flex flex-col bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 pb-4 rounded-lg m-2 items-center shadow-md">
          <img src={construInvest} className="scale-90"/>
          <p className="font-semibold text-lg">ConstruInvest</p>
        </div>
        <div className="flex flex-col bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 pb-4 rounded-lg m-2 items-center shadow-md">
          <img src={bmImports} className="scale-90"/>
          <p className="font-semibold text-lg">BM Imports</p>
        </div>
        <div className="flex flex-col bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 pb-4 rounded-lg m-2 items-center shadow-md">
          <img src={bmShop} className="scale-90"/>
          <p className="font-semibold text-lg">BM Shop</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 6</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 7</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 8</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 9</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 10</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 11</p>
        </div>
        <div className="bg-gray-100 hover:scale-110 duration-300 hover:bg-gray-200 cursor-pointer border-1 border-gray-300 rounded-lg p-10 m-2 lg:p-15 xl:p-20 2xl:p-25 shadow-md">
          <img src="" alt="" />
          <p>Empresa 12</p>
        </div>
      </div>
    </div>
  );
}

export default OurCompanies;
