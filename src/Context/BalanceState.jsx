import React, { useState } from "react";
import BalanceContext from "./BalanceContext";

function BalanceState({ children }) {
  const [balance, Setbalance] = useState(Number(localStorage.getItem("balance")) || 500);
 

  const depositFun =(rs) =>{
    const amount =Number(rs);

   if(amount > 0){
     const newBal = amount +balance;
       Setbalance(newBal);
    localStorage.setItem("balance",newBal)
    
  

   }
  }


  const withdrawFun =(rs) =>{
    const amount =Number(rs)


    if(amount >0 &&   amount<=balance){
      const newBal =balance -amount
      Setbalance(newBal)
      localStorage.setItem("balance" ,newBal)

     
    }
    else if (amount > balance){
      alert("Insufficient balance")
    }





  }





  const obj = {
    balance: balance,
    Setbalance: Setbalance,
    depositFun,
   withdrawFun
  };

  return (
    <BalanceContext.Provider value={obj}>
      {children}
    </BalanceContext.Provider>
  );
}

export default BalanceState;




