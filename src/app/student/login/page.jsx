'use client';

import axios from 'axios';
import FingerprintJS from "@fingerprintjs/fingerprintjs";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCookies } from 'react-cookie';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [cookies, setCookie] = useCookies(['jwt']);
    const router = useRouter();

    function handleEmail(event) {
        setEmail(event.target.value);
    }

    function handlePassword(event) {
        setPassword(event.target.value);
    }
    // Function to get a unique device ID
const getDeviceId = async () => {
  const fp = await FingerprintJS.load();
  const result = await fp.get();
  const deviceId = result.visitorId; // Unique fingerprint

  // Store in localStorage for persistence
  localStorage.setItem("deviceId", deviceId);

  return deviceId;
};

// Function to detect if the user is on a laptop or mobile
const getDeviceType = () => {
  const userAgent = navigator.userAgent.toLowerCase();
  if (/mobile|android|iphone|ipad/.test(userAgent)) return "mobile";
  return "laptop";
};

    
const loginStudent = async (event) => {
        event.preventDefault();
        setErrorMessage('');
        const deviceId = localStorage.getItem("deviceId") || (await getDeviceId());
        const deviceType = getDeviceType();

        axios.post('/api/auth/student/login', { email, password ,deviceId , deviceType  })
            .then((response) => {
              if (response.status === 200) {  // Check if the request was successful
                //alert(`message: ${ response.data.message}  registeredDevices: ${response.data.registeredDevices} newDevice: ${response.data.newDevice} deviceId: ${ response.data.deviceId} hasLaptop: ${ response.data.hasLaptop} hasMobile: ${response.data.hasMobile}`)
                const token = response.data.token;
                setCookie('jwt', token);
                router.push('/student');
            } else {
                setErrorMessage('Unexpected response. Please try again.');
            }
            })
            .catch((error) => {
                setErrorMessage('Invalid email or password. Please try again.');
            });
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
          <div className="relative w-full max-w-4xl rounded-lg shadow-md bg-white flex flex-col lg:flex-row overflow-hidden">
            {/* Left Section - Moves to top on small screens */}
            <div
              className="relative w-full lg:w-1/2 bg-yellow-500 p-6 lg:p-10 flex flex-col justify-center items-center text-center rounded-b-[80px] lg:rounded-b-none lg:rounded-r-[80px]"
            >
              <img
                className="mx-auto h-24 lg:h-32 w-auto mb-4 lg:mb-6"
                src="/images/logo/oracle-logo.png"
                alt="Logo"
              />
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 lg:mb-6">
                Welcome to FORSA
              </h2>
              <p className="text-base lg:text-lg text-white mb-6">
                To register with us, please contact technical support.
              </p>
              {/* WhatsApp Contact Button */}
              <a
                href="https://wa.me/201092041291"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-auto rounded-md bg-white py-2 lg:py-3 px-4 lg:px-5 text-sm lg:text-base font-semibold text-yellow-500 shadow hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              >
                Contact for Registration
              </a>
            </div>
      
            {/* Right Section */}
            <div className="flex flex-col justify-center w-full lg:w-1/2 p-6 lg:p-10">
              <div className="text-center mb-6 lg:mb-8">
                <h2 className="mt-4 lg:mt-6 text-2xl lg:text-3xl font-bold text-gray-900">
                  Sign in to your account
                </h2>
              </div>
      
              <form onSubmit={loginStudent} className="space-y-4 lg:space-y-6">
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
                    className="mt-1 lg:mt-2 block w-full rounded-md border border-gray-300 p-2 lg:p-3 focus:border-yellow-500 focus:ring-yellow-500 sm:text-base"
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
                    className="mt-1 lg:mt-2 block w-full rounded-md border border-gray-300 p-2 lg:p-3 focus:border-yellow-500 focus:ring-yellow-500 sm:text-base"
                  />
                </div>
      
                {/* Error Message */}
                {errorMessage && (
                  <p className="text-center text-sm text-red-500">{errorMessage}</p>
                )}
      
                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full rounded-md bg-yellow-500 py-2 lg:py-3 px-4 text-base font-semibold text-white shadow hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
                >
                  Sign In
                </button>
              </form>
            </div>
          </div>
        </div>
      );
      
      
}
