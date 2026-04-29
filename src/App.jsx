import React from "react";
import ButtonGradient from "./components/ButtonGradient";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Gsapto2 from "./pages/Gsaptimeline";
import Gsapto1 from "./pages/GsapFromTo";
import "./App.css";
const App = () => {
  return (
    <Router>
      <div className="App bg-gray-950 text-zinc-100 text-3xl font-bold justify-center p-10">
        <h1>WELCOME TO MY WEBSITE</h1>
        <ButtonGradient />
        <Gsapto1 />
        <Gsapto2 />
      </div>
    </Router>
  );
};
export default App;
