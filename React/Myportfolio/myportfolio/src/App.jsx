import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./component/About.jsx";
import Header from "./component/Header.jsx";
import Services from "./component/Services.jsx";
import Contact from "./component/Contact.jsx";
import style from "./style/header.module.css";
function App() {
  return (
    <div classNme={style.body}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="service" element={<Services />} />
          <Route path="contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
