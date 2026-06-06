import { useState } from "react";
import Login from "./pages/Login";
import ERPDashboard from "./pages/ERPDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn ? (
        <ERPDashboard
          onLogout={() => setIsLoggedIn(false)}
        />
      ) : (
        <Login
          onLogin={() => setIsLoggedIn(true)}
        />
      )}
    </>
  );
}

export default App;