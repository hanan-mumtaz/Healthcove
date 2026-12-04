
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User, } from "lucide-react";
import API, { AUTH_BASE_URL } from "../services/api";
import ParticleBackground from '../components/ParticleBackground';

const SignUp: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
    const response = await API.post("/users/register", {
          name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", response.data.token);
      window.location.href = `${import.meta.env.BASE_URL}#/`; // Redirect to homepage after signup
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  const [googleLoading, setGoogleLoading] = useState(false);

  return (
    <section className="mt-10 min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_88%_8%,rgba(255,253,242,0.96)_0%,rgba(209,250,229,0.62)_18%,rgba(71,121,110,0.16)_40%,transparent_62%),linear-gradient(135deg,#e9f1ed_0%,#edf0f7_54%,#e2e8f0_100%)]">
        <ParticleBackground />
      
      <div className="group relative w-full max-w-md mx-auto px-3 py-4">
        <div aria-hidden="true" className="absolute inset-3 translate-x-1.5 translate-y-2 rounded-[2rem] border border-white/15 bg-[#123830]/14 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2.5" />
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-t-white/70 border-r-white/55 border-l-[#123830]/35 border-b-[#123830]/30 bg-[#47796e] p-8 shadow-[-12px_14px_26px_-14px_rgba(8,32,27,0.48)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_8%,rgba(255,253,242,0.20)_0%,rgba(255,253,242,0.05)_38%,transparent_70%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(255,253,242,0.12)_0%,transparent_48%,rgba(15,46,39,0.26)_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_96%,rgba(12,38,32,0.34)_0%,rgba(12,38,32,0.10)_42%,transparent_72%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/20" />
        <div className="relative z-10">
        <h2 className="text-3xl font-bold text-center mb-6 text-white">
          Create Your <span className="text-Dg">Account</span>
        </h2>

        {error && (
          <div className="bg-red-500/15 text-red-100 p-3 rounded-lg mb-4 border border-red-200/25">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <User className="absolute top-3 left-3 w-5 h-5 text-emerald-800/70" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/90 bg-white/90 text-slate-900 font-medium placeholder:text-slate-600 placeholder:opacity-100 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-300/25"
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute top-3 left-3 w-5 h-5 text-emerald-800/70" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/90 bg-white/90 text-slate-900 font-medium placeholder:text-slate-600 placeholder:opacity-100 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-300/25"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute top-3 left-3 w-5 h-5 text-emerald-800/70" />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/90 bg-white/90 text-slate-900 font-medium placeholder:text-slate-600 placeholder:opacity-100 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-300/25"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute top-3 left-3 w-5 h-5 text-emerald-800/70" />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/90 bg-white/90 text-slate-900 font-medium placeholder:text-slate-600 placeholder:opacity-100 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-300/25"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-Mg to-Lg text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <div className="text-center my-4 text-emerald-100/65">Or sign up with</div>

        {/* OAuth Buttons */}
        <div className="flex flex-col space-y-3">
          {/* Google Login */}

<button
  className="w-full flex items-center justify-center bg-white text-black px-8 py-3 rounded-lg font-semibold border border-Lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
  style={{ maxWidth: "100%" }}
  disabled={googleLoading}
  onClick={() => {
    setGoogleLoading(true);
    window.location.href = `${AUTH_BASE_URL}/google`;
  }}
>
  {googleLoading ? (
    <span>Redirecting...</span>
  ) : (
    <>
      <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        className="w-5 h-5 mr-2"
      >
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        ></path>
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
        ></path>
        <path
          fill="#FBBC05"
          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
        ></path>
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
        ></path>
        <path fill="none" d="M0 0h48v48H0z"></path>
      </svg>
      <span>Continue with Google</span>
    </>
  )}
</button>



        </div>

        <p className="text-center mt-6 text-emerald-50/85">
          Already have an account?{" "}
          <Link to="/signin" className="font-semibold text-Dg hover:text-white hover:underline">
            Sign In
          </Link>
        </p>
        </div>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
