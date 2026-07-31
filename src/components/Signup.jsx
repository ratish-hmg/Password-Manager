import React from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'

const Signup = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    try {
        console.log(data);

        let res = await fetch("http://localhost:3000/user/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                UserName: data.username,  
                email: data.email,
                Password: data.password,   
            }),
        });

        let result = await res.json();

        if (!res.ok) {
            setError("myform", { message: result.error || "Signup failed" });
            return;
        }
        window.location.href = "/login";

    } catch {
        setError("myform", { message: "Something went wrong. Try again!" });
    }
};

  return (
    <div className="min-h-[86.7vh] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">

      {/* Glass Card */}
      <div className="relative w-[90vw] max-w-[450px] backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl shadow-purple-500/10 p-10 my-6">

        {/* Glow Effect */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>

        {/* Logo */}
        <div className="text-center mb-2">
          <span className="text-green-400 text-2xl font-bold">&lt;</span>
          <span className="text-white text-2xl font-bold">PassWordu</span>
          <span className="text-yellow-300 text-2xl font-bold">/&gt;</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center mb-2 bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
          Create Account
        </h1>
        <p className="text-gray-400 text-center text-sm mb-8">
          Join us and secure your passwords
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Error Message */}
          {errors.myform && (
            <div className="p-3 bg-red-500/20 border border-red-400 rounded-lg mb-4">
              <p className="text-red-400 text-sm">
                ⚠ {errors.myform.message}
              </p>
            </div>
          )}

          {/* Username Field */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 text-sm font-medium ml-1">
              Username
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                @
              </span>
              <input
                type="text"
                placeholder="johndoe123"
                {...register("username", {
                  required: { value: true, message: "Username is required" },
                  minLength: { value: 3, message: "Minimum 3 characters" },
                  pattern: {
                    value: /^[a-zA-Z0-9_]+$/,
                    message: "Only letters, numbers & underscores",
                  },
                })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 
                           rounded-xl text-white text-sm placeholder-gray-500
                           focus:outline-none focus:border-purple-400 focus:ring-1 
                           focus:ring-purple-400/50 transition-all duration-300"
              />
            </div>
            {errors.username && (
              <p className="text-red-400 text-xs ml-1 mt-1">
                ⚠ {errors.username.message}
              </p>
            )}
          </div>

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
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 
                           rounded-xl text-white text-sm placeholder-gray-500
                           focus:outline-none focus:border-purple-400 focus:ring-1 
                           focus:ring-purple-400/50 transition-all duration-300"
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
                placeholder="Min 8 characters"
                {...register("password", {
                  required: { value: true, message: "Password is required" },
                  minLength: { value: 8, message: "Minimum 8 characters" },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                    message: "Must include uppercase, lowercase & number",
                  },
                })}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 
                           rounded-xl text-white text-sm placeholder-gray-500
                           focus:outline-none focus:border-purple-400 focus:ring-1 
                           focus:ring-purple-400/50 transition-all duration-300"
              />
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs ml-1 mt-1">
                ⚠ {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password Field */}
          

          {/* Terms Checkbox */}
          <div className="flex items-start gap-2 mt-1">
            <input
              type="checkbox"
              id="terms"
              {...register("terms", {
                required: { value: true, message: "You must accept the terms" },
              })}
              className="mt-1 accent-purple-500 cursor-pointer"
            />
            <label htmlFor="terms" className="text-gray-400 text-xs cursor-pointer">
              I agree to the{" "}
              <a href="#" className="text-purple-400 hover:text-purple-300 hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-purple-400 hover:text-purple-300 hover:underline">
                Privacy Policy
              </a>
            </label>
          </div>
          {errors.terms && (
            <p className="text-red-400 text-xs ml-1 -mt-2">
              ⚠ {errors.terms.message}
            </p>
          )}

          {/* Submit Button */}
          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-400 
                       text-white font-bold text-sm rounded-xl mt-2
                       hover:from-purple-400 hover:to-pink-300 
                       hover:shadow-lg hover:shadow-purple-500/25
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
                Creating Account...
              </span>
            ) : (
              "Create Account 🚀"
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

        {/* Login Link */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-400 font-semibold hover:text-purple-300 
                       hover:underline transition-all duration-200"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup