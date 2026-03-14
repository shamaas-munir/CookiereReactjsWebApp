const ContactUs = () => {
  return (
 <>
 
 <main className="contact-container">
      
      <section className="content-and-form">
          <h1 style={{fontSize: "1.5rem", fontWeight: "500"}}>If you have any questions or concerns about our the restaurant, we would love to hear from you. Please fill out the form to get in touch. Our team is dedicated to providing excellent customer service and will get back to you as soon as possible.</h1>
          
          <form id="contactForm">
           
              <fieldset>
                  <div className="form-group-row">
                      <div className="form-group">
                          <label htmlFor="name">Name</label>
                          <input type="text" id="name" name="name" placeholder="Name" required/>
                      </div>
                      <div className="form-group">
                          <label htmlFor="surname">Surname</label>
                          <input type="text" id="surname" name="surname" placeholder="Surname" required/>
                      </div>
                  </div>
              </fieldset>

              <fieldset>
                  <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" name="email" placeholder="Email address" required/>
                  </div>
              </fieldset>

              <fieldset>
                  <div className="form-group">
                      <label htmlFor="topic">What are you looking for?</label>
                      <select id="topic" name="topic" required>
                          <option value="" disabled selected>What are you looking for?</option>   
                          <option value="" disabled selected>What are you looking for?</option>
                          <option value="general">General Inquiry</option>
                          <option value="order">Order/Delivery Question</option>
                          <option value="catering">Catering Inquiry</option>
                          <option value="feedback">Feedback/Complaint</option>
                          <option value="jobs">Job Application / Careers</option>
                      </select>
                  </div>
              </fieldset>

              <fieldset>
                  <div className="form-group">
                      <label htmlFor="message">Enter your topic</label>
                      <textarea id="message" name="message" rows="5" placeholder="Enter your topic" required/>
                  </div>
              </fieldset>
              
            
       
                  <input type="checkbox" id="terms" name="terms" required/>
              

              <button type="submit">Send Message</button>
              
          
          </form>
      </section>
      
      <section className="visual-placeholder">
          <img src="/contactImage.jpg" 
               alt="A large donut with sprinkles on a blue background"
               style={{width: "100%", height: "100%", objectFit: "cover"}}
                 onerror="this.style.display='none'; this.parentNode.innerHTML = '<span></span>';"/>
      </section>
  </main>
 </>
  );
};

export default ContactUs;
