import Reducer from "./component/Reducer";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Dashbord from "./pages/Dashbord.jsx";
import Pagenotfound from "./Pagenotfound.jsx";
import Nav from "./pages/Nav.jsx";
import Profile from "./Profile.jsx";
import Setting from "./Setting.jsx";
import Product from "./pages/Product.jsx";
import Context from "./component/Context.jsx";
import useDisplayMessage from "./hookjs/displaymessage.js"; // Correct import name

function App() {
  const [state] = useState();
  const [message] = useDisplayMessage(); // Correct hook usage

  return (
    <div>
      {/* <Context /> */}
      This is the: {message}
      //{" "}
      <BrowserRouter>
        // <Nav />
        //{" "}
        <Routes>
          // <Route path="/" element={<Home />} />
          // <Route path="/product/:id" element={<Product />} />
          //{" "}
          <Route path="dashbord" element={<Dashbord />}>
            // <Route path="profile" element={<Profile />} />
            // <Route path="setting" element={<Setting />} />
            //{" "}
          </Route>
          // <Route path="*" element={<Pagenotfound />} />
          //{" "}
        </Routes>
        //{" "}
      </BrowserRouter>
    </div>
  );
}

export default App;
