import React from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import "../firebaseClient"; // ensure firebase initialized

export default function Navbar({ onNavigate, setUser, user }) {
  React.useEffect(() => {
    const auth = getAuth();
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, [setUser]);

  const logout = async () => {
    const auth = getAuth();
    await signOut(auth);
    setUser(null);
  };

  return (
    <nav className="flex items-center justify-between bg-gray-800 p-4">
      <div className="flex items-center gap-4">
        <button onClick={() => onNavigate("home")} className="font-bold">MovieApp</button>
        <button onClick={() => onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate("profile")}>Profile</button>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <span>{user.email}</span>
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </div>
        ) : (
          <AuthButtons setUser={setUser} />
        )}
      </div>
    </nav>
  );
}

function AuthButtons({ setUser }) {
  const [email, setEmail] = React.useState("");
  const [pass, setPass] = React.useState("");
  const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } = require("firebase/auth");

  const signup = async () => {
    const auth = getAuth();
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      setUser(res.user);
    } catch (e) {
      alert(e.message);
    }
  };

  const login = async () => {
    const auth = getAuth();
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      setUser(res.user);
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input className="p-1 rounded text-black" placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" className="p-1 rounded text-black" placeholder="password" value={pass} onChange={e => setPass(e.target.value)} />
      <button onClick={login} className="bg-blue-600 px-2 py-1 rounded">Login</button>
      <button onClick={signup} className="bg-green-600 px-2 py-1 rounded">Signup</button>
    </div>
  );
}
