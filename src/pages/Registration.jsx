import React, { useContext, useState } from "react";
import { api } from "../api/axios";
import { validateInput } from "../utils/validation";
import { register } from "../services/AuthApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Loading from "../components/Loading";
const Register = () => {
  const [data, setData] = useState({
    profile: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    name: "",
    username: "",
    mail: "",
    password: "",
    "password-confirm": "",
    remember: false,
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { setUser , isLoading , setIsLoading } = useContext(AuthContext);

  if(isLoading) return <Loading/>

  function handleChange(e) {
    const { name, value, checked, type } = e.target;

    setData((prev) => ({
      ...prev,
      [name]:  type === "checkbox" ? checked : value,
    }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const isValid = validateInput(data, setErrors);
      if (!isValid) return;
      setIsLoading(true)
      const res = await register(data, setErrors);
      if (!res) return;
      setUser(res.id , res.remember);
      navigate("/");
      toast.success("Form Updated successfully");

      setData({
        name: "",
        mail: "",
        password: "",
        "password-confirm": "",
      });
    } catch (error) {
      toast.error(error);
    }finally{
      setIsLoading(false)
    }
  }
  return (
    <div className="min-h-screen bg-black/90 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-black/80 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-green-400 text-center mb-6">
          Register
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-gray-300 text-sm mb-1">Full Name</label>
            <input
              name="name"
              onChange={(e) => handleChange(e)}
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="text-gray-300 text-sm mb-1">Username</label>
            <input
              name="username"
              onChange={(e) => handleChange(e)}
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.username && (
              <p className="text-red-400 text-xs mt-1">{errors.username}</p>
            )}
          </div>
          <div>
            <label className="text-gray-300 text-sm mb-1">Email</label>
            <input
              name="mail"
              onChange={(e) => handleChange(e)}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.mail && (
              <p className="text-red-400 text-xs mt-1">{errors.mail}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">Password</label>
            <input
              name="password"
              onChange={(e) => handleChange(e)}
              type="password"
              placeholder="Enter password"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-1">
              Confirm Password
            </label>
            <input
              name="password-confirm"
              onChange={(e) => handleChange(e)}
              type="password"
              placeholder="Confirm password"
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.confirm && (
              <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>
            )}
          </div>
          <div>
            <div className="flex flex-row items-center gap-2">
              <input
                name="remember"
                onChange={(e) => handleChange(e)}
                type="checkbox"
                className=""
              />
              <p className="text-white">Remember Me</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 transition duration-200 text-white py-2 rounded-lg font-semibold"
          >
             {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
