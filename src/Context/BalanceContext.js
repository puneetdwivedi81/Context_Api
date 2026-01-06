import { createContext,  useContext } from "react";

const BalanceContext = createContext();

export default BalanceContext;

export function useBalance(){
    
    return useContext(BalanceContext);
}




// export function useBalance(){
//  return useContext(balanceContext)
// }