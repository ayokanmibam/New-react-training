import "./Contact.css"

export const Contact= () =>{
    return(
<div className="contact-cointainer">
    <div className="contact-inner">
        <div>
            <h1 className="help-text1">We're Here To Help</h1>
            <p className="help-text">Reach out for support, partnership, or general inquiries.<br /> We'll respond within 24 hours.</p>
        </div>


        <div className="contact-input">
        <div className="input-1">
            <h2>Contact Form</h2>
            Your email address will not be published<br />
            <label>Name</label>
            <input type="text" placeholder="Your Name" className="contact-name" />
<br />
              <label>e-mail</label>
            <input placeholder="Your E-mail" className="contact-name" />
<br />
<label>Messsage</label>
<textarea  placeholder="Message" className="contact-text"></textarea>
<br />
<button className="contact-btn">Submit</button>
        </div>


         <div>
            left
            </div>

        </div>
   </div>     
</div>




    )
}