// Auth.jsx
import { useState } from "react";

export default function Auth({ setLoggedIn }) {
  const [authForm, setAuthForm] = useState("register");
  const [showPassword, setShowPassword] = useState(false);

  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPasswordConfirm, setRegPasswordConfirm] = useState("");
  const [regError, setRegError] = useState("");

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    const trimmedRegUsername = regUsername.trim();
    if (trimmedRegUsername.length === 0) {
      setRegError("Username cannot be empty");
      return;
    }
    if (trimmedRegUsername.length > 50) {
      setRegError("Username cannot contain more than 50 characters");
      return;
    }
    if (regPassword.length < 8) {
      setRegError("Password must be at least 8 characters");
      return;
    }
    if (regPassword !== regPasswordConfirm) {
      setRegError("Passwords don't match");
      return;
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username: trimmedRegUsername,
        password: regPassword,
      }),
    });

    if (!response.ok) {
      console.error(response.error);
      setRegError(response.error);
      return;
    }

    setRegUsername("");
    setRegPassword("");
    setRegPasswordConfirm("");
    setRegError("");
  }

  async function handleLogin(e) {
    e.preventDefault();
    const trimmedLoginUsername = loginUsername.trim();
    if (trimmedLoginUsername.length === 0) {
      setLoginError("Username cannot be empty");
      return;
    }
    if (trimmedLoginUsername.length > 50) {
      setLoginError("Username cannot contain more than 50 characters");
      return;
    }
    if (loginPassword.length < 8) {
      setLoginError("Password must be at least 8 characters");
      return;
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        username: trimmedLoginUsername,
        password: loginPassword,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      setLoginError(data.error);
      return;
    }

    setLoginUsername("");
    setLoginPassword("");
    setLoginError("");
    setLoggedIn(true);
  }

  return (
    <div className={`h-dvh w-dvw flex justify-center items-center ${authForm === "register" ? "bg-green-50" : "bg-sky-50"}`}>
      <div className={`h-fit w-150 bg-white rounded-xl flex flex-col justify-start items-center p-6 shadow-[0px_0px_12px_lightgray] text-center`}>
        <div className="flex gap-1 border border-gray-300 rounded-full p-1 mb-3">
          <span
            onClick={() => setAuthForm("register")}
            className={`${authForm === "register" && "bg-green-500 text-white"} ${authForm === "login" && "hover:bg-gray-100"} rounded-full px-3 py-1 cursor-pointer transition`}
          >
            Register
          </span>
          <span
            onClick={() => setAuthForm("login")}
            className={`${authForm === "login" && "bg-sky-500 text-white"} ${authForm === "register" && "hover:bg-gray-100"} rounded-full px-3 py-1 cursor-pointer transition`}
          >
            Login
          </span>
        </div>
        {authForm === "register" ? (
          <div>
            <h1 className="text-2xl mb-6">Get registered as a new user</h1>
            <form
              onSubmit={handleRegister}
              className="flex flex-col gap-3"
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="regUsername">Username</label>
                <input
                  id="regUsername"
                  value={regUsername}
                  onChange={(e) => {
                    setRegUsername(e.target.value);
                    setRegError("");
                  }}
                  type="text"
                  className="outline-none border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-full px-5 py-2.5"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="regPassword">Password</label>
                <input
                  id="regPassword"
                  value={regPassword}
                  onChange={(e) => {
                    setRegPassword(e.target.value);
                    setRegError("");
                  }}
                  type={showPassword ? "text" : "password"}
                  className="outline-none border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-full px-5 py-2.5"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="regPasswordConfirm">Confirm Password</label>
                <input
                  id="regPasswordConfirm"
                  value={regPasswordConfirm}
                  onChange={(e) => {
                    setRegPasswordConfirm(e.target.value);
                    setRegError("");
                  }}
                  type={showPassword ? "text" : "password"}
                  className="outline-none border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-full px-5 py-2.5"
                />
              </div>
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="underline cursor-pointer text-green-500"
              >
                show password
              </span>
              <span className="text-sm text-red-500">{regError}</span>
              <button
                type="submit"
                className="px-5 py-2 bg-green-500 text-white cursor-pointer rounded-full hover:-translate-y-1 hover:shadow-[0px_4px_4px_gray] transition"
              >
                Register
              </button>
            </form>
          </div>
        ) : (
          <div>
            <h1 className="text-2xl mb-6">Login to your user account</h1>
            <form
              onSubmit={handleLogin}
              className="flex flex-col gap-3"
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="loginUsername">Username</label>
                <input
                  id="loginUsername"
                  value={loginUsername}
                  onChange={(e) => {
                    setLoginUsername(e.target.value);
                    setLoginError("");
                  }}
                  type="text"
                  className="outline-none border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-full px-5 py-2.5"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="loginPassword">Password</label>
                <input
                  id="loginPassword"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setLoginError("");
                  }}
                  type={showPassword ? "text" : "password"}
                  className="outline-none border border-gray-300 shadow-[0px_0px_4px_lightgray] rounded-full px-5 py-2.5"
                />
              </div>
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="underline cursor-pointer text-sky-500"
              >
                show password
              </span>
              <span className="text-sm text-red-500">{loginError}</span>
              <button
                type="submit"
                className="px-5 py-2 bg-sky-500 text-white cursor-pointer rounded-full hover:-translate-y-1 hover:shadow-[0px_4px_4px_gray] transition"
              >
                Login
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
