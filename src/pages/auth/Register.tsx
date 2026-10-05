import { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="auth-card">
      <div className="auth-heading">
        <span className="eyebrow">CREATE YOUR PROFILE</span>
        <h1>Get started</h1>
        <p>Create a student profile for career and skills analysis.</p>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="two-inputs">
          <label>First name<input type="text" placeholder="Alex" required /></label>
          <label>Last name<input type="text" placeholder="Student" required /></label>
        </div>
        <label>Email address<input type="email" placeholder="you@example.com" required /></label>
        <label>Programme<input type="text" placeholder="BSc Information Technology" required /></label>
        <label>Password<input type="password" placeholder="Create a password" minLength={8} required /></label>
        <button className="primary-button full" type="submit">Create account</button>
      </form>

      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </section>
  );
}