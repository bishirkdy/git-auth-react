import React, { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const setUser = (id, remember) => {
    if (remember) {
      localStorage.setItem("user", JSON.stringify(id));
      sessionStorage.removeItem("user");
    } else {
      sessionStorage.setItem("user", JSON.stringify(id));
      localStorage.removeItem("user");
    }
  };

const getUser = () => {
  const localUser = localStorage.getItem("user");
  const sessionUser = sessionStorage.getItem("user");

  return JSON.parse(localUser || sessionUser);
};

const logOut = () => {
  localStorage.removeItem("user");
  sessionStorage.removeItem("user");
};
  return (
    <AuthContext.Provider
      value={{ setUser, getUser, logOut, isLoading, setIsLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
