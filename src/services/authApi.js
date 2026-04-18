import axios from "axios";
import { api } from "../api/axios";
import { toast } from "react-toastify";

export const register = async (data, setErrors) => {
  const checkUser = await api.get(`/users?mail=${data.mail}`);
  if (checkUser.data.length > 0) {
    setErrors({ mail: "Email already exists" });
    return false;
  }
  const res = await api.post("/users", {
    name : data.name,
    username : data.username,
    mail : data.mail,
    password : data.password,
    profile : data.profile,
    remember : data.remember,
    createdAt : Date.now()
  });
  return res.data;
};

export const login = async (email, password) => {
  try {
    const res = await api.get(`/users?mail=${email}&password=${password}`);
    if (res.data.length === 0) {
      return { user: false, message: "Invalid username and password" };
    }
    const user = res.data[0];
    return { user, message: "Logged in successfully" };
  } catch (error) {
    console.log(error);
    return null
  }
};

export const getCurrentUser = async (id) => {  
  try {
    const res = await api.get(`/users?id=${id}`);
    return res.data[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};
