import React, { useState } from "react";
import { useBalance } from "../Context/BalanceContext";

function Herosection() {
  const { Balance, setBalance } = useBalance();
  const [Money ,setMoney] =useState(" ")

  function Deposit(rs){

    // let Balance = Balance+rs;
    setBalance(Balance + Number(rs));
    setMoney("")
 }

 function withdraw(rs){

    if(rs<=Balance){
        setBalance(Balance-Number(rs))
        setMoney(" ")
    }
    else{
        alert('Insufficient amount')
    }


 }



  return (
    <>
      <div className="">
        <h1 className="text-center text-3xl font-bold text-green-600 mt-10">
          Diposit/withdraw Money {Balance}
        </h1>
        <div className="max-w-lg mt-10 mx-auto flex justify-center items-center my-10">
          <input
            type="number"
            id="amount"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            placeholder="Enter your amount" value={Money}

            onChange={(e)=>{
                setMoney(e.target.value)

            }}


          />
        </div>
        <div className="flex justify-evenly">
          <button
            type="button"
            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 outline-none"
         onClick={()=>{
            Deposit(Money)
         }}
         
         >
            Deposit
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 outline-none"
        
            onClick={()=>{
                withdraw(Money)



            }}
        
        >
            Withdraw
          </button>
        </div>
      </div>
    </>
  );
}

export default Herosection;
