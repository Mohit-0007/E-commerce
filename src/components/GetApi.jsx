import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (data.length === 0) {
      axios.get("http://localhost:3000/api/get")
        .then((res) => setData(res.data.data))
        .catch((err) => console.log(err));
    }
  }, [data.length]);

  return (
    <ApiContext.Provider value={{ data, setData }}>
      {children}
    </ApiContext.Provider>
  );
};

export const useApi = () => useContext(ApiContext);
