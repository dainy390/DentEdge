import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Restore session (patient or doctor) on first load
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }

    setInitializing(false);
  }, []);

  // Patient / API-backed login (keeps existing behaviour)
  const login = (userData, accessToken, refreshToken) => {
    const sessionUser = { ...userData, role: userData?.role || "patient" };

    localStorage.setItem("user", JSON.stringify(sessionUser));
    if (accessToken) localStorage.setItem("accessToken", accessToken);
    if (refreshToken) localStorage.setItem("refreshToken", refreshToken);

    setUser(sessionUser);
  };

  // Doctor login (now backed by the real /doctor/login API)
  const loginDoctor = (doctorData, accessToken, refreshToken) => {
    const sessionUser = { ...doctorData, role: "doctor" };

    localStorage.setItem("user", JSON.stringify(sessionUser));
    if (accessToken) localStorage.setItem("accessToken", accessToken);
    if (refreshToken) localStorage.setItem("refreshToken", refreshToken);

    setUser(sessionUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    setUser(null);
  };

  const isAuthenticated = !!user;
  const isDoctor = user?.role === "doctor";
  const isPatient = user?.role === "patient";

  return (
    <AuthContext.Provider
      value={{
        user,
        initializing,
        isAuthenticated,
        isDoctor,
        isPatient,
        login,
        loginDoctor,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
