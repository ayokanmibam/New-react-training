import ("./Footer.css")
import logo from "../../assets/logo.png"

export const Footer = () =>{
    return(
        <div className="footer-wrap">
            <div className="footer-inner">
                  <div>
                    <img src={logo} alt="Logo" className="logo" />
                    <br />
                    <p>Revolutionizing books distribution<br /> by connecting knowledge Seekers<br /> with knowledge Creators..</p>
                  </div>
                    <div>
                        <h3>Quick Links</h3>
                           <hr className="footer-hr" />
                           <p>Home</p>
                           <p>About</p>
                           <p>Contact</p>
                           <p>FAQS</p>
                           
                    </div>
                      <div>
                        <h3>Contact Us</h3>
                          <hr className="footer-hr" />
                          <p>+234 913 054 7409</p>
                <p>support@theacademos.com</p>
                      </div>
            </div>
              
                <hr className="hr-btm"/>
                <br />
                <p className="last-p">© 2026 Academos. All rights reserved.</p>
        </div>
    )
}