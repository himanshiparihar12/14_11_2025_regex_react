import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();
    alert("You have been logged out. All saved data is deleted.");  
    navigate("/");
  }, [navigate]);

  return (
    <div className="text-center mt-10">
      <h2 className="text-2xl font-bold text-pink-700">
        Logging out...
      </h2>
    </div>
  );
};

export default Logout;
