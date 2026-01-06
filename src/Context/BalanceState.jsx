import React, { useState } from "react";
import BalanceContext from "./BalanceContext";

function BalanceState({ children }) {
  const [Balance, setBalance] = useState(1500);

  const obj = {
    Balance: Balance,
    setBalance: setBalance,
  };

  return (
    <BalanceContext.Provider value={obj}>
      {children}
    </BalanceContext.Provider>
  );
}

export default BalanceState;