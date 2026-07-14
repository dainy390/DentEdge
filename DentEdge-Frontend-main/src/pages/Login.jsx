import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  IdCard,
} from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import dentalBg from "../assets/services2.webp";
import { loginUser } from "../services/auth";
import { loginDoctorApi } from "../services/doctorAuth";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login, loginDoctor } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    role: "patient",
    email: "",
    password: "",
    doctorId: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  // ===========================
  // Doctor Login (real API)
  // ===========================
  if (formData.role === "doctor") {
    if (!formData.doctorId.trim()) {
      toast.error("Doctor ID is required");
      return;
    }

    if (loading) return;
    setLoading(true);
    const toastId = toast.loading("Logging in...");

    try {
      const data = await loginDoctorApi({
        doctorId: formData.doctorId.trim(),
        password: formData.password,
      });

      loginDoctor(data.doctor, data.accessToken, data.refreshToken);

      toast.update(toastId, {
        render: "Doctor Login Successful",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });

      navigate("/doctor/dashboard", { replace: true });
    } catch (error) {
      toast.update(toastId, {
        render: error.message || "Invalid Doctor ID or Password",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }

    return;
  }

  // ===========================
  // Patient Login (Existing API)
  // ===========================
  if (loading) return;

  setLoading(true);

  const toastId = toast.loading("Logging in...");

  try {
    const data = await loginUser({
      email: formData.email,
      password: formData.password,
      role: "patient",
    });

    login(
      data.patient || data.user,
      data.accessToken,
      data.refreshToken
    );

    toast.update(toastId, {
      render: "Login successful 🎉",
      type: "success",
      isLoading: false,
      autoClose: 3000,
    });

    navigate("/dashboard", {
      replace: true,
    });
  } catch (err) {
    toast.update(toastId, {
      render:
        err.response?.data?.message ||
        "Login failed",
      type: "error",
      isLoading: false,
      autoClose: 3000,
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="flex min-h-screen">
      {/* LEFT IMAGE */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={dentalBg}
          alt="Modern dental clinic"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 to-primary/40" />

        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">
            Your Smile,
            <br />
            Our Priority
          </h2>

          <p className="text-lg opacity-90 max-w-md">
            Access your appointments,
            treatment plans and dental
            records — all in one place.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold">
              Welcome Back
            </h1>

            <p className="text-muted-foreground">
              Login to your dental portal
            </p>
          </div>

          {/* ROLE BUTTONS */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() =>
                handleRoleChange("patient")
              }
              className={`flex-1 p-3 rounded-lg border ${
                formData.role === "patient"
                  ? "bg-primary text-white"
                  : "bg-muted"
              }`}
            >
              Patient
            </button>

            <button
              type="button"
              onClick={() =>
                handleRoleChange("doctor")
              }
              className={`flex-1 p-3 rounded-lg border ${
                formData.role === "doctor"
                  ? "bg-primary text-white"
                  : "bg-muted"
              }`}
            >
              Doctor
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* PATIENT EMAIL */}
            {formData.role === "patient" && (
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-10 h-12"
                  required
                />
              </div>
            )}

            {/* DOCTOR ID */}
            {formData.role === "doctor" && (
              <div className="relative">
                <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Input
                  type="text"
                  name="doctorId"
                  placeholder="Doctor ID"
                  value={formData.doctorId}
                  onChange={handleChange}
                  className="pl-10 h-12"
                  required
                />
              </div>
            )}

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

              <Input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="pl-10 pr-10 h-12"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12"
            >
              {loading
                ? "Logging in..."
                : "Log In"}

              {!loading && (
                <ArrowRight className="h-4 w-4 ml-2" />
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;


