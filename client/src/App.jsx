// App.jsx
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Auth from "./components/Auth";

export default function App() {
  const [taskFilter, setTaskFilter] = useState("all");
  const [loggedIn, setLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/me`, {
          credentials: "include",
        });
        if (!response.ok) return;
        const data = await response.json();
        setLoggedIn(Boolean(data.userId));
      } catch (error) {
        console.error("Session verification failed:", error);
        setLoggedIn(false);
      } finally {
        setAuthLoading(false);
      }
    }
    checkAuth();
  }, []);

  if (authLoading) {
    return <div className="h-dvh w-full bg-gray-100 flex justify-center items-center text-4xl">Checking authentication...</div>;
  }

  return (
    <>
      {loggedIn ? (
        <div
          id="main-container"
          className="h-100dvh w-full flex"
        >
          <Sidebar
            taskFilter={taskFilter}
            setTaskFilter={setTaskFilter}
            setLoggedIn={setLoggedIn}
          />
          <Dashboard
            taskFilter={taskFilter}
            setTaskFilter={setTaskFilter}
          />
        </div>
      ) : (
        <Auth setLoggedIn={setLoggedIn} />
      )}
    </>
  );
}
