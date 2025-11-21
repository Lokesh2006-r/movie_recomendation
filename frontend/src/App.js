// import "./firebase";
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Profile from "./components/Profile";


// import Signup from "./components/Signup";
// import Login from "./components/Login";



function App() {
  // Simple client-side routing
  const [route, setRoute] = React.useState("home");
  const [user, setUser] = React.useState(null);

  return (
    <div>
      <Navbar onNavigate={setRoute} setUser={setUser} user={user} />
      <main className="p-6">
        {route === "home" && <Home user={user} />}
        {route === "profile" && <Profile user={user} />}
      </main>
    </div>
  );
}

export default App;





// import "./firebase";
// import React from "react";
// import Navbar from "./components/Navbar";
// import Home from "./components/Home";
// import Profile from "./components/Profile";
// import Signup from "./components/Signup";
// import Login from "./components/Login";

// function App() {
//   const [route, setRoute] = React.useState("login"); // start here
//   const [user, setUser] = React.useState(null);

//   console.log("Current route:", route); // 🕵️ see route in console

//   return (
//     <div className="bg-gray-900 min-h-screen text-white">
//       {route !== "login" && route !== "signup" && (
//         <Navbar onNavigate={setRoute} setUser={setUser} user={user} />
//       )}

//       <main className="p-6">
//         {route === "home" && <Home user={user} />}
//         {route === "profile" && <Profile user={user} />}
//         {route === "signup" && <Signup onNavigate={setRoute} />}
//         {route === "login" && <Login onNavigate={setRoute} setUser={setUser} />}
//       </main>
//     </div>
//   );
// }

// export default App;
