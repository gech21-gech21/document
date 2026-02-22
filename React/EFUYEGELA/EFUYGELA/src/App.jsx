import React from "react";
import Header from "./Component/Header.jsx";
import Home from "./Component/Home.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Comminity from "./Component/Comminity.jsx";
import Philosophy from "./Component/Philosophy.jsx";
import Project from "./Component/Project.jsx";
import Contactus from "./Component/Contactus.jsx";

import Aggregation from "./Component/Aggregation.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/community" element={<Comminity />} />
        <Route path="/philosophy" element={<Philosophy />} />
        <Route path="/project" element={<Project />} />
        <Route path="/aggregation" element={<Aggregation />} />
        <Route path="/contactus" element={<Contactus />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
