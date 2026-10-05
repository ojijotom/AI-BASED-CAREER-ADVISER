import { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="auth-card">
      <div className="auth-heading">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Sign in</h1>
        <p>Continue your career intelligence journey.</p>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <label>Email address<input type="email" placeholder="you@example.com" required /></label>
        <label>Password<input type="password" placeholder="••••••••" required /></label>
        <div className="form-row"><label className="checkbox"><input type="checkbox" /> Remember me</label><a href="#forgot">Forgot password?</a></div>
        <button className="primary-button full" type="submit">Sign in</button>
      </form>

      <p className="auth-switch">Don't have an account? <Link to="/register">Create one</Link></p>
    </section>
  );
}