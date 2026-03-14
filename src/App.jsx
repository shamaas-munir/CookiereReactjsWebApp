import { BrowserRouter,Routes,Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import Menu from "./components/Menu.jsx";
import About from "./components/About.jsx";
import ContactUs from "./components/ContactUs.jsx";
import Register from "./components/Register.jsx";
import ApiData from "./components/ApiData.jsx";

const App=()=>{

return(<>
<BrowserRouter>
<Routes>
<Route path="/" element={<Layout/>}>
<Route index element={<Home/>} />
<Route path="menu" element={<Menu/>} />
<Route path="about" element={<About/>} />
<Route path="contact-us" element={<ContactUs/>} />
<Route path="registration" element={<Register/>} />
<Route path="Api" element={<ApiData/>} />
</Route>
</Routes>
</BrowserRouter>
</>);

}

export default App;