"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { signIn } from "next-auth/react";

const signUpSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["user", "provider"], "Please select a role"),
});

const signInSchema = z.object({
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function AuthForm() {
  const router = useRouter();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const [signUpData, setSignUpData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "user",
  });

  const [signInData, setSignInData] = useState({
    email: "",
    password: "",
  });

  // Sign Up handler
  const handleSignUp = async (e) => {
    e.preventDefault();
    const result = signUpSchema.safeParse(signUpData);

    if (!result.success) {
      showToast(result.error.errors[0].message, "error");
      return;
    }

    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signUpData),
    });
    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      showToast(data.error || "Error creating account", "error");
      return;
    }

    showToast("Account created successfully. You can now log in.", "success");
    setIsLogin(true);
  };

  // Sign In handler
  // Sign In handler
const handleSignIn = async (e) => {
  e.preventDefault();
  const result = signInSchema.safeParse(signInData);

  if (!result.success) {
    showToast(result.error.errors[0].message, "error");
    return;
  }

  setLoading(true);

  try {
    // Sign in using credentials provider
    const res = await signIn("credentials", {
      redirect: false, // handle manually
      email: signInData.email,
      password: signInData.password,
    });

    setLoading(false);

    // ✅ Generic error toast
    if (res?.error) {
      showToast("Invalid email or password", "error");
      console.log("Login failed:", res.error); // only logged in console
      return;
    }

    // ✅ Success toast
    showToast("Welcome back 👋 You’ve successfully signed in.", "success");
    router.push("/"); // redirect to dashboard or home
  } catch (err) {
    setLoading(false);
    console.error("Sign in error:", err);
    showToast("Something went wrong. Please try again.", "error");
  }
};


  return (
    <div className="min-h-screen bg-[#F3F7F5] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#173629] to-[#88C5AC] flex items-center justify-center text-white font-bold text-xl">
            FN
          </div>
          <h1 className="text-2xl font-bold text-[#173629] mt-4">
            Welcome to FixNaija
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Connect with trusted service providers
          </p>
        </div>

        {/* Toggle Sign In / Sign Up */}
        <div className="grid grid-cols-2 mb-6 border rounded-lg overflow-hidden">
          <button
            onClick={() => setIsLogin(true)}
            className={`py-2 font-medium ${
              isLogin ? "bg-[#FA8E40] text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`py-2 font-medium ${
              !isLogin ? "bg-[#FA8E40] text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        {isLogin ? (
          /* SIGN IN FORM */
          <form onSubmit={handleSignIn} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={signInData.email}
                  onChange={(e) =>
                    setSignInData({ ...signInData, email: e.target.value })
                  }
                  className="pl-10 w-full border rounded-lg p-2"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={signInData.password}
                  onChange={(e) =>
                    setSignInData({ ...signInData, password: e.target.value })
                  }
                  className="pl-10 pr-10 w-full border rounded-lg p-2"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => router.push("/forgot-password")}
                className="text-sm text-[#FA8E40] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FA8E40] text-white py-2 rounded-md"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        ) : (
          /* SIGN UP FORM */
          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={signUpData.fullName}
                  onChange={(e) =>
                    setSignUpData({ ...signUpData, fullName: e.target.value })
                  }
                  className="pl-10 w-full border rounded-lg p-2"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={signUpData.email}
                  onChange={(e) =>
                    setSignUpData({ ...signUpData, email: e.target.value })
                  }
                  className="pl-10 w-full border rounded-lg p-2"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={signUpData.password}
                  onChange={(e) =>
                    setSignUpData({ ...signUpData, password: e.target.value })
                  }
                  className="pl-10 pr-10 w-full border rounded-lg p-2"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-gray-500">
                Must be at least 6 characters
              </p>
            </div>

            {/* Role Selection */}
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">I am a:</label>
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="role"
                    value="user"
                    checked={signUpData.role === "user"}
                    onChange={() =>
                      setSignUpData({ ...signUpData, role: "user" })
                    }
                  />
                  <span>Regular User</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="role"
                    value="provider"
                    checked={signUpData.role === "provider"}
                    onChange={() =>
                      setSignUpData({ ...signUpData, role: "provider" })
                    }
                  />
                  <span>Provider</span>
                </label>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded text-[#88C5AC]" required />
              <span className="text-sm text-gray-600">
                I agree to the{" "}
                <button
                  type="button"
                  onClick={() => router.push("/terms")}
                  className="text-[#FA8E40] hover:underline"
                >
                  Terms & Conditions
                </button>
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FA8E40] text-white py-2 rounded-md"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
