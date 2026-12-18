import React from 'react'
import './About.css'
function About() {
  return (
    <div className="about-page">

           
            <section className="about-banner">
                <h1>About Our Bakery</h1>
            </section>

          
            <section className="about-section">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700"
                        alt="Fresh bakery items"
                    />
                </div>

                <div className="about-text">
                    <h4>WELCOME TO SWEET BAKERY</h4>

                    <h1>We Make Every Bite Special!</h1>

                    <p>
                        Welcome to Sweet Bakery, your happy place
                        for fresh and delicious bakery products.
                        We believe that happiness starts with
                        something sweet.
                    </p>

                    <p>
                        Our bakery offers a variety of delicious
                        cakes, cupcakes, cookies, pastries and
                        fresh bread. We prepare our products
                        with quality ingredients, care and love.
                    </p>

                    <p>
                        Our mission is to make every celebration
                        special and bring smiles to our customers
                        through our delicious bakery products.
                    </p>
                </div>

            </section>

            <section className="mission-section">

                <div className="mission-card">
                    <h2>Our Mission</h2>
                    <p>
                        To provide fresh, tasty and high-quality
                        bakery products that make every moment
                        special for our customers.
                    </p>
                </div>

                <div className="mission-card">
                    <h2>Our Vision</h2>
                    <p>
                        To become a favorite bakery by offering
                        delicious products and creating happy
                        memories for everyone.
                    </p>
                </div>

            </section>

            
            <section className="choose-section">

                <h1>Why Choose Sweet Bakery?</h1>

                <div className="choose-container">

                    <div className="choose-card">
                        <h2>🍞</h2>
                        <h3>Fresh Ingredients</h3>
                        <p>We use quality ingredients in our products.</p>
                    </div>

                    <div className="choose-card">
                        <h2>🎂</h2>
                        <h3>Delicious Taste</h3>
                        <p>Enjoy delicious cakes and sweet treats.</p>
                    </div>

                    <div className="choose-card">
                        <h2>❤️</h2>
                        <h3>Made With Love</h3>
                        <p>Every product is prepared with care.</p>
                    </div>

                </div>

            </section>

        </div>
    );
}
export default About
