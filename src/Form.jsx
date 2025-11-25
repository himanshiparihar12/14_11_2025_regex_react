import React, { useState } from "react";

const Form = () => {
  const [personalData, setPersonalData] = useState({
    name: "",
    gender: "",
    agree: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!personalData.name) newErrors.name = "Name is required";
    if (!personalData.email) newErrors.email = "Email is required";
    if (!personalData.password) newErrors.password = "Password is required";
    if (!personalData.gender) newErrors.gender = "Gender is required";
    if (!personalData.agree) newErrors.agree = "You must agree to continue";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    localStorage.setItem("signup", JSON.stringify(personalData));
    alert("Data saved successfully!");
    console.log(personalData);

    setPersonalData({
      name: "",
      gender: "",
      agree: "",
      email: "",
      password: ""
    });
    setErrors({});
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto p-6 border border-gray-300 rounded-lg shadow-md bg-white space-y-6"
    >
      {/* Name */}
      <div className="flex flex-col space-y-1">
        <label className="text-pink-600 font-semibold">Name</label>
        <input
          type="text"
          name="name"
          value={personalData.name}
          onChange={(e) => setPersonalData({ ...personalData, name: e.target.value })}
          className="border border-black text-purple-800 px-3 py-2 rounded"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col space-y-1">
        <label className="text-pink-600 font-semibold">Email</label>
        <input
          type="email"
          name="email"
          value={personalData.email}
          onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
          className="border border-black text-purple-800 px-3 py-2 rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      {/* Password */}
      <div className="flex flex-col space-y-1">
        <label className="text-pink-600 font-semibold">Password</label>
        <input
          type="password"
          name="password"
          value={personalData.password}
          onChange={(e) => setPersonalData({ ...personalData, password: e.target.value })}
          className="border border-black text-purple-800 px-3 py-2 rounded"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
      </div>

      {/* Gender */}
      <div className="flex flex-col space-y-1">
        <label className="text-pink-600 font-semibold">Gender</label>
        <select
          name="gender"
          value={personalData.gender}
          onChange={(e) => setPersonalData({ ...personalData, gender: e.target.value })}
          className="border border-black text-purple-800 px-3 py-2 rounded"
        >
          <option value="">SELECT</option>
          <option value="male">MALE</option>
          <option value="female">FEMALE</option>
        </select>
        {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
      </div>

      
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          name="agree"
          checked={personalData.agree}
          onChange={(e) => setPersonalData({ ...personalData, agree: e.target.checked })}
          className="w-4 h-4"
        />
        <label className="text-pink-600 font-semibold">I Agree</label>
      </div>
      {errors.agree && <p className="text-red-500 text-sm">{errors.agree}</p>}

      <button
        type="submit"
        className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-4 py-2 rounded w-full transition-all duration-200"
      >
        Sign Up
      </button>
    </form>
  );
};

export default Form;
