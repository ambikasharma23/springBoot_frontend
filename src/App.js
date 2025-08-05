import React from "react";

function App() {
  const handleGoogleLogin = () => {
    window.location.href = "https://your-backend-domain.com/api/auth/google";
    // for local test: http://localhost:8080/api/auth/google
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Login with Google</h1>
      <button onClick={handleGoogleLogin}>
        Sign in with Google
      </button>
    </div>
  );
}

export default App;
