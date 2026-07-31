import React from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'

const Login = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Important: sends/receives cookies
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      // If server returns an error status
      if (!response.ok) {
        setError("myform", {
          message: result.message || "Invalid email or password!",
        });
        return; // Stop execution, don't redirect
      }

      window.location.href = "/";
    } catch {
      setError("myform", { message: "Something went wrong. Try again!" });
    }
  }

  return (
    <div className="min-h-[86.7vh] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">

      {/* Glass Card */}
      <div className="relative w-[90vw] max-w-[420px] backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl shadow-green-500/10 p-5">

        {/* Glow Effect */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-green-500/20 rounded-full blur-3xl"></div>


        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center mb-2 bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-center text-sm mb-8">
          Sign in to your account
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          {/* Error Message */}
          {errors.myform && (
            <div className="p-3 bg-red-500/20 border border-red-400 rounded-lg">
              <p className="text-red-400 text-sm">
                ⚠ {errors.myform.message}
              </p>
            </div>
          )}

          {/* Email Field */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-sm font-medium ml-1">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                📧
              </span>
              <input
                type="email"
                placeholder="johndoe@gmail.com"
                {...register("email", {
                  required: { value: true, message: "Email is required" },
                })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 
                           rounded-xl text-white text-sm placeholder-gray-500
                           focus:outline-none focus:border-green-400 focus:ring-1 
                           focus:ring-green-400/50 transition-all duration-300"
              />
            </div>
            {errors.email && (
              <p className="text-red-400 text-xs ml-1 mt-1">
                ⚠ {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-sm font-medium ml-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔒
              </span>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", {
                  required: { value: true, message: "Password is required" },
                  minLength: { value: 8, message: "Minimum 8 characters" },
                })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 
                           rounded-xl text-white text-sm placeholder-gray-500
                           focus:outline-none focus:border-green-400 focus:ring-1 
                           focus:ring-green-400/50 transition-all duration-300"
              />
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs ml-1 mt-1">
                ⚠ {errors.password.message}
              </p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <a
              href="#"
              className="text-green-400 text-xs hover:text-green-300 
                         hover:underline transition-all duration-200"
            >
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-400 
                       text-gray-900 font-bold text-sm rounded-xl
                       hover:from-green-400 hover:to-emerald-300 
                       hover:shadow-lg hover:shadow-green-500/25
                       active:scale-[0.98] transition-all duration-300
                       disabled:opacity-50 disabled:cursor-not-allowed
                       cursor-pointer"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12" cy="12" r="10"
                    stroke="currentColor" strokeWidth="4" fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>

          {/* Form Error */}
          {errors.myform && (
            <p className="text-red-400 text-sm text-center">
              ❌ {errors.myform.message}
            </p>
          )}
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10"></div>
          <span className="text-gray-500 text-xs">OR</span>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>
{/* 
        GitHub Login
        <button
          className="w-full py-3 bg-white/5 border border-white/10 
                     rounded-xl text-white text-sm font-medium
                     hover:bg-white/10 hover:border-white/20
                     transition-all duration-300 flex items-center 
                     justify-center gap-2 cursor-pointer"
        >
          <img className="w-5" src="icons/github.svg" alt="GitHub" />
          Continue with GitHub
        </button> */}

        {/* Sign Up Link */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-green-400 font-semibold hover:text-green-300 
                       hover:underline transition-all duration-200"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login