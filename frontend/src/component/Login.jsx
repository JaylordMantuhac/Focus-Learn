import { useState } from "react";

function Login({ users, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const user = users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase());

    if (!user || password !== "focuslearn") {
      setError("Your email or password is incorrect.");
      return;
    }

    setError("");
    onLogin(user);
  };

  return (
    <main className="flex min-h-screen items-start justify-center bg-[#e8f2d8] px-4 py-20 font-[Fredoka] text-[#243324]">
      <section className="w-full max-w-md rounded-2xl border border-[#b7cb9f] bg-[#fffdf5] p-7 shadow-sm" aria-labelledby="login-heading">
        <p className="text-sm font-semibold text-[#26562e]">FocusLearn<span className="text-[#387237]">.</span></p>
        <h1 id="login-heading" className="mt-3 text-3xl font-bold">Log in to FocusLearn</h1>
        <p className="mt-2 text-[#243324]/70">Continue learning where you left off.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-3">
          <label htmlFor="login-email" className="font-medium">Email</label>
          <input id="login-email" name="email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-11 rounded-lg border border-[#667b62] bg-white px-3 py-2 text-base" />
          <label htmlFor="login-password" className="mt-2 font-medium">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="min-h-11 rounded-lg border border-[#667b62] bg-white px-3 py-2 text-base" />
          <button type="submit" className="mt-2 w-fit rounded-lg bg-[#26562e] px-5 py-2.5 font-semibold text-white hover:bg-[#173b20]">Log in</button>
        </form>

        {error && <p role="alert" className="mt-3 text-sm text-[#9a3b2e]">{error}</p>}
        <p className="mt-5 text-sm">New to FocusLearn? <button type="button" className="font-semibold text-[#26562e] underline" onClick={() => setError("Account creation will be available soon.")}>Create an account</button></p>
        <p className="mt-4 text-xs text-[#243324]/55">Demo login: alex.morgan@example.com / focuslearn</p>
      </section>
    </main>
  );
}

export default Login;
