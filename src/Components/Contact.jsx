import React from 'react'
import './Contact.css'
function Contact() {
  return (
     <div className="contact-page">

            
            <section className="contact-banner">
                <h1>Contact Us</h1>
            </section>

            
            <section className="contact-heading">
                <h4>GET IN TOUCH</h4>
                <h1>We Would Love To Hear From You!</h1>
                <p>
                    Have questions or want to order delicious
                    bakery products? Feel free to contact us.
                    We are always happy to help you!
                </p>
            </section>

            
            <section className="contact-container">

                
                <div className="contact-info">

                    <h2>Contact Information</h2>

                    <div className="contact-item">
                        <h3>📍 Our Location</h3>
                        <p>Hyderabad, Telangana, India</p>
                    </div>

                    <div className="contact-item">
                        <h3>📞 Phone Number</h3>
                        <p>+91 9876543210</p>
                    </div>

                    <div className="contact-item">
                        <h3>✉️ Email Address</h3>
                        <p>sweetbakery@gmail.com</p>
                    </div>

                    <div className="contact-item">
                        <h3>🕒 Opening Hours</h3>
                        <p>Monday - Sunday</p>
                        <p>9:00 AM - 9:00 PM</p>
                    </div>

                </div>

                
                <div className="contact-form">

                    <h2>Send Us a Message</h2>

                    <form>
                        <input
                            type="text"
                            placeholder="Enter Your Name"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Enter Subject"
                            required
                        />

                        <textarea
                            rows="5"
                            placeholder="Write Your Message"
                            required
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>
                    </form>

                </div>

            </section>

            
            <section className="contact-bottom">
                <h1>Thank You For Choosing Sweet Bakery!</h1>
                <p>We look forward to serving you something sweet.</p>
            </section>

        </div>
    );
}
export default Contact
