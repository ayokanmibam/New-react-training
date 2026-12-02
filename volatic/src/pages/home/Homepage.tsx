import ("./Home.css")
import hero from "../../assets/hero1.png"
import paystack from "../../assets/paystack.png"

export const Homepage = () =>{
    return(

        <div className="home-container">
           <div className="home-inner">
          
        <div className="home-left">
            <div>
                <p className="p-text">Africa's Digital <br /><span className="span-text">Academic </span><br />Ecosystem</p>
                <br />

                <p className="publish" style={{color: 'white'}}>Publish. Learn. Assess. Grow.</p>
                
                <p className="publish">Discover books, research, lecture notes, past questions, and CBT practice; all while empowering authors and educators to reach more learners and earn from their knowledge.</p>
              
                <input type="text" placeholder="Search for books, authors, or Topics..." className="search-btn" />
                
                <select className="select">
                    <option>All categories</option>
                     <option>Physics</option>
                     <option>Physics</option>
                      <option>Physics</option>
                       <option>Physics</option>
                        <option>Physics</option>
                </select>
                


    <div className="payment">Secure Payments by 
    <img src={paystack} className="paystack"/> </div>
   
            </div>
            </div>
            {/* end of left side hero */}
        <div className="left-hero">
            <div>
 <img src={hero} className="hero-image" />
</div>
        </div>
        
            </div>
           
        </div>
    
    )
}