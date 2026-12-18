import React from 'react'
import './Home.css';
function Home() {
  return (
    <div className="home-page">

            
            <section className="hero">
                <div className="hero-content">
                    <h1>Welcome to Sweet Bakery</h1>

                    <h2>Freshly Baked With Love!</h2>

                    <p>
                        Enjoy delicious cakes, cookies, pastries
                        and fresh bread made with love and care.
                        Every bite brings a smile to your face.
                    </p>

                    {/* <button>Explore Our Bakery</button> */}
                </div>
            </section>

            
            <section className="introduction">

                <h1>Our Bakery</h1>

                <p>
                    Sweet Bakery is a place where taste meets
                    happiness. We prepare fresh and delicious
                    bakery products using quality ingredients.

                    From beautiful birthday cakes to tasty
                    cookies and pastries, we make every
                    moment special with our sweet creations.
                </p>

            </section>

            
            <section className="special">

                <h1>Why Choose Our Bakery?</h1>

                <div className="special-container">

                    <div className="special-card">
                        <h2>🍰</h2>
                        <h3>Freshly Baked</h3>
                        <p>Fresh bakery products every day.</p>
                    </div>

                    <div className="special-card">
                        <h2>❤️</h2>
                        <h3>Made With Love</h3>
                        <p>Every product prepared with care.</p>
                    </div>

                    <div className="special-card">
                        <h2>⭐</h2>
                        <h3>Best Quality</h3>
                        <p>Quality ingredients and delicious taste.</p>
                    </div>

                </div>

            </section>

            
            <section className="welcome">
                <h1>Make Every Moment Sweet!</h1>

                <p>
                    Visit Sweet Bakery and enjoy the happiness
                    of freshly baked delicious treats.
                </p>
            </section>

        </div>
    );
}
export default Home
