import { Link } from "react-router-dom";

const Header=()=>{

return(<>
<nav className="navContainer">
      <div id="logo"className="logo">
       Cookiere
      </div>
      <ul id="menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/menu">Cookies</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact-us">Contact</Link></li>
       
      </ul>
      <Link to="/registration"><button type="button"className="cstm-btn">Order Now</button></Link>
    </nav>

</>);


}


export default Header;