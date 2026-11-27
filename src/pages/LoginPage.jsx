import { useContext, useState } from "react";
import { AuthContext } from "../context/auth.context";
import { useNavigate } from "react-router-dom";
import service from "../services/index.services";

function LoginPage() {
  const navigate = useNavigate();

  const { authenticateUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleLogin = async (e) => {
    e.preventDefault();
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
        setErrorMessage("Unable to verify your session. Please try again.");
      }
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
      <h1>Login Page</h1>
      <form onSubmit={handleLogin}>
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

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          name="password"
          value={password}
          onChange={handlePasswordChange}
          autoComplete="current-password"
          required
        />
        <br />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        {errorMessage && <p>{errorMessage}</p>}
      </form>
    </div>
  );
}

export default LoginPage;
