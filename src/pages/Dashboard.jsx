import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/AuthApi";
import { toast } from "react-toastify";
import Loading from "../components/Loading";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const { logOut, getUser, isLoading, setIsLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const specificUser = getUser();

  useEffect(() => {
    async function fetchUser() {
      setIsLoading(true);
      const res = await getCurrentUser(specificUser);
      setUser(res);
      setIsLoading(false);
    }
    if (specificUser) {
      fetchUser();
    }
  }, []);

  if (isLoading) return <Loading />;

  function logoutHandler() {
    logOut();
    toast.success("Logout successfully");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-black/90 text-white flex flex-col">
      <div className="flex flex-1 items-center justify-center">
        <div className="bg-black/80 p-8 rounded-2xl shadow-lg w-full max-w-md">
          <div className="flex flex-col items-center mb-4">
            <img
              src={user?.profile || ""}
              alt="profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-green-400"
            />
          </div>

          <div className="space-y-3 flex flex-col items-center text-gray-300">
            <p className="text-xl">
              <span className="text-white font-semibold">Name:</span>{" "}
              {user?.name}
            </p>

            <p className="text-sm">
              <span className="text-white font-semibold">Username:</span>{" "}
              {user?.username}
            </p>

            <p className="text-sm">
              <span className="text-white font-semibold">Email:</span>{" "}
              {user?.mail}
            </p>

            <button
              onClick={logoutHandler}
              className="bg-red-500 cursor-pointer hover:bg-red-600 px-4 py-1 rounded-lg text-sm mt-4"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
