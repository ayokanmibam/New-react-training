import ("./Header.css")
import { NavLink } from "react-router-dom"
import logo from "../../assets/logo.png"
import { FaHome } from "react-icons/fa"


export const Header =() =>{
    return(
    <div className="Header-container">
        <div className="Container-inner">    
            <div><img src={logo} alt="Logo" className="logo" /></div>

            {/* nav bar start here */}
              <div >
                <ul className="navs">
                    <NavLink to="/" style={{textDecoration:'none', color:'white'}}><li className="navs"><span><FaHome />Home</span></li></NavLink>
                    <li className="navs">About Us</li>
                     <NavLink to="/Contact" style={{textDecoration:'none', color:'white'}}><li className="navs">Contact</li></NavLink>
                     <li className="navs">FAQs</li>
                      <li className="navs"  ><a href="#blog" style={{textDecoration:'none', color:'white'}}>Blog</a></li>
                </ul>
              </div>
              {/* navs bars end here */}
            <div className="header-btn">
                <NavLink to="/Signin" style={{textDecoration:'none', color:'white'}}> <button className="btn">Log In</button></NavLink>
                <button className="btn2">Sign Up</button>
            </div>
        </div>
    </div>
    )
}