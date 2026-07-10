import { BrowserRouter, Routes, Route } from "react-router-dom";
import HeaderComp from "./component/common/HeaderComp";
import FooterComp from "./component/common/FooterComp";
import HomeComp from "./component/pages/HomeComp";
import AboutComp from "./component/pages/AboutComp";
import ContactComp from "./component/pages/ContactComp";
//
import ContactUsListComp from "./component/pages/ContactUsListComp";

function App() {
  return (
    <BrowserRouter>
      <HeaderComp />

      <Routes>
        <Route path="/" element={<HomeComp />} />
        <Route path="/about" element={<AboutComp />} />
        <Route path="/contact" element={<ContactComp />} />
        <Route path="/contactlist" element={<ContactUsListComp />} />
      </Routes>

      <FooterComp />
    </BrowserRouter>
  );
}

export default App;