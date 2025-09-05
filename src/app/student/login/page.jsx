'use client';

import axios from 'axios';
import FingerprintJS from "@fingerprintjs/fingerprintjs";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCookies } from 'react-cookie';
import Link from 'next/link';
import { FaGraduationCap } from 'react-icons/fa';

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
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="w-32 h-32 flex items-center justify-center">
                  <img
                    src="/images/edunora-logo.png"
                    alt="Edunora Logo"
                    className="w-28 h-28"
                  />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to Edunora</h1>
              <p className="text-lg text-gray-600">Student Portal - Sign in to access your courses</p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Left Side - Student Info */}
                <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 p-8 lg:p-12">
                  <div className="h-full flex flex-col justify-center">
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-4">Student Portal</h2>
                      <p className="text-white/90 text-lg">Access your courses and learning materials</p>
                    </div>
                    
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center space-x-3 text-white/90">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span>Access all your enrolled courses</span>
                      </div>
                      <div className="flex items-center space-x-3 text-white/90">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <span>Watch video lessons and content</span>
                      </div>
                      <div className="flex items-center space-x-3 text-white/90">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <span>Track your learning progress</span>
                      </div>
                    </div>
                    
                    {/* Contact Support */}
                    <div className="p-4 bg-white/10 rounded-xl">
                      <p className="text-white/90 text-sm mb-3">Don't have an account? Create one now</p>
                      <Link
                        href="/student/register"
                        className="inline-flex items-center space-x-2 bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
                      >
                        <FaGraduationCap className="w-4 h-4" />
                        <span>Register Now</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="p-8 lg:p-12">
                  <div className="max-w-md mx-auto">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in to your account</h2>
                      <p className="text-gray-600">Enter your credentials to access your courses</p>
                    </div>

                    <form onSubmit={loginStudent} className="space-y-6">
                      {/* Email Input */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                            </svg>
                          </div>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            onChange={handleEmail}
                            required
                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                            placeholder="Enter your email"
                          />
                        </div>
                      </div>

                      {/* Password Input */}
                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                          Password
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                          </div>
                          <input
                            id="password"
                            name="password"
                            type="password"
                            onChange={handlePassword}
                            required
                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                            placeholder="Enter your password"
                          />
                        </div>
                      </div>

                      {/* Error Message */}
                      {errorMessage && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <div className="ml-3">
                              <p className="text-sm text-red-800">{errorMessage}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center space-x-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                        <span>Sign In</span>
                      </button>
                    </form>

                    {/* Additional Info */}
                    <div className="mt-8 text-center">
                      <p className="text-sm text-gray-500">
                        Don't have an account?{' '}
                        <a href="https://wa.me/201221587243" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 font-medium">
                          Contact support for registration
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
      
      
}
