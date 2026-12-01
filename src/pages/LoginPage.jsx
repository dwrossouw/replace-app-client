
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import { AuthContext } from "../context/auth.context";
import service from "../services/index.services";
import AuthLayout from "../components/AuthLayout";

// Reusable form styles
const labelClasses =
  "block text-sm font-bold text-forest mb-2";

const inputClasses =
  "w-full rounded-xl border border-sage/40 bg-white py-3 pl-11 pr-4 text-charcoal placeholder:text-charcoal/40 outline-none transition-all duration-200 focus:border-sage focus:ring-2 focus:ring-sage/30 disabled:opacity-60";

const inputIconClasses =
  "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage pointer-events-none";

function LoginPage() {
  const navigate = useNavigate();

  const { authenticateUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setErrorMessage(null);

    const body = {
      email,
      password,
    };

    try {
      setIsSubmitting(true);

      const response = await service.post("/auth/login", body);

      localStorage.setItem("authToken", response.data.authToken);

      const isAuthenticated = await authenticateUser();

      if (isAuthenticated) {
        navigate("/explore", { replace: true });
      } else {
        setErrorMessage(
          "Unable to verify your session. Please try again.",
        );
      }
    } catch (error) {
      if (error.response?.status >= 500) {
        setErrorMessage("Something went wrong. Please try again.");
      } else {
        setErrorMessage(
          error.response?.data?.message ||
            "Unable to complete your request.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-6">

        <header className="text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
            Welcome back!
          </h1>

          <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Your community is waiting. Log in to continue
            sharing and discovering treasures.
          </p>
        </header>

        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-5"
        >

          <div>
            <label htmlFor="email" className={labelClasses}>
              Email address
            </label>

            <div className="relative">
              <Mail
                className={inputIconClasses}
                aria-hidden="true"
              />

              <input
                id="email"
                type="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClasses}
                disabled={isSubmitting}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className={labelClasses}>
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                className={inputIconClasses}
                aria-hidden="true"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={handlePasswordChange}
                autoComplete="current-password"
                placeholder="Enter your password"
                className={`${inputClasses} pr-12`}
                disabled={isSubmitting}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-sage hover:text-forest transition-colors focus-visible:outline-2 focus-visible:outline-forest cursor-pointer"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                aria-controls="password"
              >
                {showPassword ? (
                  <EyeOff
                    className="w-5 h-5"
                    aria-hidden="true"
                  />
                ) : (
                  <Eye
                    className="w-5 h-5"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <CircleAlert
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              />

              <p>{errorMessage}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-3 rounded-xl bg-forest text-cream font-bold px-6 py-3.5 hover:bg-forest/90 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="w-5 h-5 animate-spin"
                  aria-hidden="true"
                />

                Logging in...
              </>
            ) : (
              <>
                Log in

                <ArrowRight
                  className="w-5 h-5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>

        </form>

        <p className="text-center text-sm text-charcoal/70">
          New to RePlace?{" "}
          <Link
            to="/signup"
            className="font-bold text-forest hover:text-terracotta underline underline-offset-4 transition-colors"
          >
            Join your community
          </Link>
        </p>

      </div>
    </AuthLayout>
  );
}

export default LoginPage;
