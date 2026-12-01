
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";

import service from "../services/index.services";
import AuthLayout from "../components/AuthLayout";
import PasswordRequirements from "../components/PasswordRequirements";

// Reusable form styles
const labelClasses =
  "block text-sm font-bold text-forest mb-2";

const inputClasses =
  "w-full rounded-xl border border-sage/40 bg-white py-3 pl-11 pr-4 text-charcoal placeholder:text-charcoal/40 outline-none transition-all duration-200 focus:border-sage focus:ring-2 focus:ring-sage/30 disabled:opacity-60";

const inputIconClasses =
  "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sage pointer-events-none";

function SignupPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handleFullNameChange = (e) => setFullName(e.target.value);
  const handleDisplayNameChange = (e) => setDisplayName(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setErrorMessage(null);

    const body = {
      fullName,
      displayName,
      email,
      password,
    };

    try {
      setIsSubmitting(true);

      await service.post("/auth/signup", body);

      navigate("/login", { replace: true });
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
            Join your community
          </h1>

          <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Create your free RePlace account and be part of
            something meaningful.
          </p>
        </header>


        <form
          onSubmit={handleSignup}
          className="flex flex-col gap-5"
        >


          <div>
            <label htmlFor="fullName" className={labelClasses}>
              Full name
            </label>

            <div className="relative">
              <UserRound
                className={inputIconClasses}
                aria-hidden="true"
              />

              <input
                id="fullName"
                type="text"
                name="fullName"
                value={fullName}
                onChange={handleFullNameChange}
                autoComplete="name"
                placeholder="Enter your full name"
                className={inputClasses}
                disabled={isSubmitting}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="displayName" className={labelClasses}>
              Display name
            </label>

            <div className="relative">
              <UserRound
                className={inputIconClasses}
                aria-hidden="true"
              />

              <input
                id="displayName"
                type="text"
                name="displayName"
                value={displayName}
                onChange={handleDisplayNameChange}
                autoComplete="nickname"
                placeholder="Choose a display name"
                className={inputClasses}
                aria-describedby="displayNameHelp"
                disabled={isSubmitting}
                required
              />
            </div>

            <p
              id="displayNameHelp"
              className="mt-2 text-xs text-charcoal/60 leading-relaxed"
            >
              This is how other community members will see you.
            </p>
          </div>

      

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
                autoComplete="new-password"
                placeholder="Create a password"
                className={`${inputClasses} pr-12`}
                disabled={isSubmitting}
                required
                minLength={6}
                maxLength={20}
                aria-describedby="passwordRequirements"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-sage hover:text-forest transition-colors focus-visible:outline-2 focus-visible:outline-forest cursor-pointer"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                aria-controls="password"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Eye className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
            <PasswordRequirements password={password}/>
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
                Creating your account...
              </>
            ) : (
              <>
                Create my account

                <ArrowRight
                  className="w-5 h-5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>

        </form>


        <p className="text-center text-sm text-charcoal/70">
          Already a member?{" "}
          <Link
            to="/login"
            className="font-bold text-forest hover:text-terracotta underline underline-offset-4 transition-colors"
          >
            Log in
          </Link>
        </p>


        <div className="flex items-start gap-3 rounded-xl bg-sage/10 p-4">
          <ShieldCheck
            className="w-6 h-6 text-forest shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <p className="text-xs text-charcoal/70 leading-relaxed">
            Your privacy matters. Your full name and email address
            are not displayed on your public profile.
          </p>
        </div>

      </div>
    </AuthLayout>
  );
}

export default SignupPage;
