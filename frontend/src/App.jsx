import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import MobileBottomNav from "./components/MobileBottomNav";

const App = () => (
  <>
    <Navbar />
    <main className="main-shell">
      <Outlet />
    </main>
    <MobileBottomNav />
  </>
);

export default App;
