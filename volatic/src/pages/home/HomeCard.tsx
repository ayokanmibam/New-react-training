import ("./HomeCard.css")
import book from "../../assets/images-removebg-preview (1).png"

export const HomeCard = () => {
    return(
        <div className="homecard-container">
            <div className="home-container-inner">
            <div>
                <h1>Why TheAcademos</h1>
<p>We're building Africa's digital academic ecosystem; connecting authors, educators, <br />schools, and learners through publishing, learning, assessment, and knowledge <br />sharing.</p>
            </div>
        <div className="card-wrap"> 

            {/* card one start here        */}
        <div className="homecard-inner">
                                      
            <div>
                        <img src={book} className="book-logo"/>
        <h1>Learn Better</h1>
            <p className="p-tag">Authors and educators <br />can publish books,  <br />research, lecture notes, <br /> and educational resources <br /> for learners across Africa.</p>            
                    </div>
          
                </div>
{/* card one stop here */}
         <div className="homecard-inner">
                                      
            <div>
                        <img src={book} className="book-logo"/>
        <h1>Grow Together</h1>
            <p className="p-tag">Authors and educators <br />can publish books,  <br />research, lecture notes, <br /> and educational resources <br /> for learners across Africa.</p>            
                    </div>
          
                </div>
                {/* card two stop here */}
                 <div className="homecard-inner">
                                      
            <div>
                        <img src={book} className="book-logo"/>
        <h1>Trusted Platform</h1>
            <p className="p-tag">Authors and educators <br />can publish books,  <br />research, lecture notes, <br /> and educational resources <br /> for learners across Africa.</p>            
                    </div>
          
                </div>
                {/* card three stop here */}
                 <div className="homecard-inner">
                                      
            <div>
                        <img src={book} className="book-logo"/>
        <h1>Create Knowledge</h1>
            <p className="p-tag">Authors and educators <br />can publish books,  <br />research, lecture notes, <br /> and educational resources <br /> for learners across Africa.</p>            
                    </div>
          
                </div>
                {/* cards stop here */}
              </div> 
                
                </div>
        </div>
    )
}