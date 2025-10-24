
import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

function Login() {
  const login = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("Logged in:", result.user);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <div
      style={{
        background: "#000",
        color: "#fff",
        height: "100vh",
        width: "100vw", 
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start", 
        alignItems: "center",
        paddingTop: "15vh",
      }}
    >
      <h1 style={{ marginBottom: "40px", fontSize: "2rem" }}>📝 Notes App</h1>
      <button
        onClick={login}
        style={{
          display: "flex",
          alignItems: "center",
          background: "#fff",
          color: "#000",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "500",
          boxShadow: "0px 2px 4px rgba(0,0,0,0.3)",
        }}
      >
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google logo"
          style={{ width: "20px", height: "20px", marginRight: "10px" }}
        />
        Login with Google
      </button>
    </div>
  );
}

export default Login;
