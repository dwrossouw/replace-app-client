import { useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";

function SignupPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handleFullNameChange = (e) => setFullName(e.target.value);
  const handleDisplayNameChange = (e) => setDisplayName(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleSignup = async (e) => {
    e.preventDefault();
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
      console.log("user created in the backend");

      navigate("/login", { replace: true });
    } catch (error) {
      if (error.response?.status >= 500) {
        setErrorMessage("Something went wrong. Please try again.");
      } else {
        setErrorMessage(
          error.response?.data?.message || "Unable to complete your request.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Signup Page</h1>
      <form onSubmit={handleSignup}>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          name="email"
          value={email}
          onChange={handleEmailChange}
          autoComplete="email"
          required
        />

        <br />

        <label htmlFor="fullName">Full name:</label>
        <input
          id="fullName"
          type="text"
          name="fullName"
          value={fullName}
          onChange={handleFullNameChange}
          autoComplete="name"
          required
        />

        <br />

        <label htmlFor="displayName">Display name:</label>
        <input
          id="displayName"
          type="text"
          name="displayName"
          value={displayName}
          onChange={handleDisplayNameChange}
          autoComplete="nickname"
          required
        />

        <br />

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          name="password"
          value={password}
          onChange={handlePasswordChange}
          autoComplete="new-password"
          required
        />

        <br />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing up" : "Sign up"}
        </button>

        {errorMessage && <p>{errorMessage}</p>}
      </form>
    </div>
  );
}

export default SignupPage;
