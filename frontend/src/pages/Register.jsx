import { registerUser } from "@/store/userAction";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { googleLogin } from "../api/auth.api";
import { BorderBeam } from "@/components/ui/border-beam";
import { RegisterSkeleton } from "@/components/skeletons";
import { useState } from "react";

const Register = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { isLoading, error } = useSelector((state) => state.user);

  const onSubmit = async (data) => {
    const result = await dispatch(
      registerUser({
        fullname: {
          firstname: data.firstname,
          lastname: data.lastname,
        },
        username: data.username,
        email: data.email,
        password: data.password,
      }),
    );

    if (registerUser.fulfilled.match(result)) {
      reset();
      navigate("/dashboard");
    }
  };

  const handleGoogleLogin = () => {
    googleLogin();
  };

  if (isLoading) {
    return <RegisterSkeleton />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-chart-1 px-4">
      <div
        className="relative flex items-center justify-center w-full max-w-md rounded-2xl min-h-[600px]"
        style={{
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.4), 0 0 60px rgba(120,80,255,0.15)",
        }}
      >
        {/* Close button */}
        <button
          onClick={() => navigate("/")}
          className="absolute bg-gray-500 top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-sm cursor-pointer transition"
          style={{
            border: "1px solid rgba(255,255,255,0.2)",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          ✕
        </button>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="relative overflow-hidden bg-white/70 text-gray-500 max-w-97 mt-4 mx-4 md:p-6 p-4 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
            Create Account
          </h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-1">
            <input
              id="firstname"
              className="w-1/2 border my-2 border-gray-500 placeholder:text-muted-foreground outline-none rounded-full py-2.5 px-4 focus:border-ring focus:ring-0 focus:outline-none"
              type="text"
              {...register("firstname", { required: true })}
              placeholder="FirstName"
              required
            />

            <input
              id="lastname"
              className="w-1/2 border my-2 border-gray-500 placeholder:text-muted-foreground outline-none rounded-full py-2.5 px-4 focus:border-ring focus:ring-0 focus:outline-none"
              type="text"
              {...register("lastname", { required: true })}
              placeholder="LastName"
              required
            />
          </div>

          <input
            id="username"
            className="w-full border my-2 border-gray-500 placeholder:text-muted-foreground outline-none rounded-full py-2.5 px-4 focus:border-ring focus:ring-0 focus:outline-none"
            type="text"
            placeholder="Enter your username"
            {...register("username", { required: true })}
            required
          />
          <input
            id="email"
            className="w-full border my-2 border-gray-500 placeholder:text-muted-foreground outline-none rounded-full py-2.5 px-4 focus:border-ring focus:ring-0 focus:outline-none"
            type="email"
            placeholder="Enter your email"
            {...register("email", { required: true })}
            required
          />

          
            <div className="relative">
              <input
                id="password"
                className="w-full my-2 rounded-full border border-gray-500 px-4 py-2.5 pr-11 text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-0 focus:outline-none"
                style={{ boxShadow: "none" }}
                type={showPassword ? "text" : "password"}
                placeholder="Enter 6 digit password"
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition cursor-pointer"
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 ml-2 text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 mb-2.5 cursor-pointer bg-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>

          <div className="flex items-center gap-2 my-5">
            <hr className="flex-1 border border-gray-300" />
            <span className="text-xs text-muted-foreground">OR</span>
            <hr className="flex-1 border border-gray-300" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="mt-2 w-full flex items-center justify-center gap-2 border border-gray-500 text-foreground py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition cursor-pointer"
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="w-4 h-4"
            />
            Continue with Google
          </button>

          <p className="text-center text-sm text-gray-700 mt-2">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-indigo-600 font-medium hover:underline"
            >
              Login
            </Link>
          </p>

          <BorderBeam
            duration={6}
            size={400}
            borderWidth={2}
            className={"from-transparent via-red-700 to-transparent"}
          />
          <BorderBeam
            duration={6}
            delay={3}
            size={400}
            borderWidth={3}
            className={"from-transparent via-blue-500 to-transparent"}
          />
        </form>
      </div>
    </div>
  );
};

export default Register;
