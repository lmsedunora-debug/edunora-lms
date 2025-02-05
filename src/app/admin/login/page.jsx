"use client";

import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCookies } from "react-cookie";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // State for error message

  const [cookies, setCookie] = useCookies(["jwt"]);
  const router = useRouter();

  const handleEmail = (event) => {
    setEmail(event.target.value);
  };

  const handlePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setErrorMessage("");

    axios
      .post("/api/auth/admin/login", { email, password })
      .then((response) => {
        const token = response.data.token;
        console.log("Login Successful:", response.data.message);
        setCookie("jwt", token);
        router.push("/admin"); // Navigate to dashboard or home page
      })
      .catch((error) => {
        console.error("Login Error:", error);
        setErrorMessage("Invalid email or password. Please try again.");
      });
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="relative w-full max-w-4xl rounded-lg shadow-md bg-white flex overflow-hidden">
        {/* Left Section */}
        <div
          className="relative w-1/2 bg-yellow-500 p-10 flex flex-col justify-center"
          style={{ borderTopRightRadius: "80px", borderBottomRightRadius: "80px" }}
        >
          <img
            className="mx-auto h-32 w-auto mb-6"
            src="/images/logo/oracle-logo.png"
            alt="Logo"
          />
          <h2 className="text-4xl font-bold text-white mb-6">Welcome to FORSA</h2>
          <p className="text-lg text-white">
            To register with us, please contact technical support.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-center w-1/2 p-10">
          <div className="text-center mb-8">
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Sign in to your account
            </h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                onChange={handleEmail}
                required
                className="mt-2 block w-full rounded-md border border-gray-300 p-3 focus:border-yellow-500 focus:ring-yellow-500 sm:text-base"
              />
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                onChange={handlePassword}
                required
                className="mt-2 block w-full rounded-md border border-gray-300 p-3 focus:border-yellow-500 focus:ring-yellow-500 sm:text-base"
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <p className="text-center text-sm text-red-500">{errorMessage}</p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-md bg-yellow-500 py-3 px-4 text-base font-semibold text-white shadow hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
