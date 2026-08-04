import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChefHat, Mail, Lock, Eye, EyeOff, ArrowRight, UtensilsCrossed, Flame } from "lucide-react";
import api from "../../services/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.username || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    // Mock auth — replace with real API call
   try {
    const {data} = await api.post("/admin/login", form);
    window.sessionStorage.setItem("token", data.token);
    navigate({ to: "/admin" });
   } catch (error) {
    setLoading(false);
    const errMsg = error.response?.data?.error || error.message;
    setError(errMsg)
   }
  };
  
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      {/* Warm gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50" />
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange-400/20 blur-3xl" />
      <div className="absolute top-1/2 -right-32 w-[28rem] h-[28rem] rounded-full bg-red-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl" />

      {/* Floating decorative icons */}
      <div className="absolute top-[12%] left-[10%] text-orange-300/40 animate-bounce">
        <UtensilsCrossed className="w-10 h-10" />
      </div>
      <div className="absolute bottom-[15%] right-[8%] text-red-300/40 animate-pulse">
        <Flame className="w-12 h-12" />
      </div>
      <div className="absolute top-[20%] right-[15%] text-amber-300/30">
        <ChefHat className="w-8 h-8" />
      </div>

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl shadow-2xl shadow-orange-900/10 p-8 sm:p-10">
          {/* Brand header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/30 mb-4">
              <ChefHat className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back to Savora</h1>
            <p className="text-muted-foreground mt-2 text-sm">
              Sign in to reorder your favorites and track deliveries.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">username</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="username"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-input bg-background/60 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium">Password</label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-input bg-background/60 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition disabled:opacity-60 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
            >
              {loading ? "Signing in..." : (<>Sign in <ArrowRight className="w-4 h-4" /></>)}
            </button>
          </form>

        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()} Savora Kitchen · Crafted with fire & love
        </p>
      </div>
    </div>
  );
}
