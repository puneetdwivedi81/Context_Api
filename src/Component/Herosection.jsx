import { useState, useContext } from "react";
import BalanceContext from "../Context/BalanceContext";





function Herosection() {
 const { balance } = useContext(BalanceContext);
  const { depositFun, withdrawFun } = useContext(BalanceContext);
  const [Money, setMoney] = useState(" ");


  return (
    <>
      <div className="">
        <h1 className="text-center text-3xl font-bold text-green-600 mt-10">
        Deposit / Withdraw Money: {balance}
        </h1>
        <div className="max-w-lg mt-10 mx-auto flex justify-center items-center my-10">
          <input
            type="number"
            id="amount"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            placeholder="Enter your amount"
            value={Money}
            onChange={(e) => {
              setMoney(e.target.value);
            }}
          />
        </div>
        <div className="flex justify-evenly">
          <button
            type="button"
            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 outline-none"
            onClick={() => {
              depositFun(Money);
            }}
          >
            Deposit
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 outline-none"
            onClick={() => {
             withdrawFun(Money);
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
