import { createContext, useContext, useState } from "react";
import { transactions } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(transactions);
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  return (
    <AppContext.Provider
      value={{
        transactions: data,
        setData,
        role,
        setRole,
        filter,
        setFilter,
        search,
        setSearch,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);