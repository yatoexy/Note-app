
import React, { useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Login from "./components/Login";
import Notes from "./components/Notes";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ height: "100vh", background: "#000", color: "#fff" }}>
      {user ? (
       
        <Notes user={user} onLogout={() => signOut(auth)} />
      ) : (
        <Login />
      )}
    </div>
  );
}

export default App;
