import React from 'react';
import './App.css';


class App extends React.Component {
  render() {
    return (
      <div>
        <Header />
        <Hero />
        <Carousel />
        <Essence />
        <Bestsellers />
        <Favorites />
        <Logos />
        <Visionaries />
        <Footer />
      </div>
    );
  }
}


class Header extends React.Component {
  render() {
    return (
      <header className="header">
      <div className="header__nav"/>
        <div className="div_fex_image_nav">
          <img src="./images/category.svg" alt="Category menu" className="header__icon"/>
          <nav className="header__menu">
            <ul className="header__menu-list">
              <li><a href="#" className="header__menu-item">NEW ARRIVAL</a></li>
              <li><a href="#" className="header__menu-item">MEN</a></li>
              <li><a href="#" className="header__menu-item">WOMEN</a></li>
              <li><a href="#" className="header__menu-item">KIDS</a></li>
            </ul>
          </nav>
          <img src="./images/Logo.svg" alt="Store logo" className="header__logo"/>
            <div className="header__actions">
              <img src="./images/search.svg" alt="Search" className="header__icon"/>
              <img src="./images/profile.svg" alt="Profile" className="header__icon"/>
              <img src="./images/cart.svg" alt="Cart" className="header__icon"/>
          </div>
        </div>        
    </header>
    );
  }
}

class Hero extends React.Component {
  render() {
    return (
      <section className="hero">
        <div className="hero__content">
          <img src="./images/Product Image.svg" alt="Air Jordan 1" className="hero__image"/>
          <div className="hero__text">
            <h1 className="hero__title">
              AIR JORDAN 1<br/>RETRO HIGH OG
            </h1>
            <div className="hero__details">
              <span className="hero__price">$275</span>
              <div className="hero__size">
                <span>Size</span>
                <span className="hero__size-value">41</span>
                <img src="./images/Arrow_up.svg" alt="Size selector"/>
              </div>
              <img src="./images/cart.svg" alt="Add to cart" className="hero__cart"/>
            </div>
            <button className="hero__button">
              More Details
              <img src="./images/45deg_arrow.svg" alt="Arrow"/>
            </button>
          </div>
        </div>
      </section>
    );
  }
}

class Carousel extends React.Component {
  render() {
    return (
      <section className="carousel">
        <div className="flex_controls_carousel">
            <div className="carousel__controls">
            <img src="./images/left_arrow.svg" alt="Previous" className ="carousel__arrow"/>
            <span>Previous</span>
            <span>Next</span>
            <img src="./images/left_arrow.svg" alt="Next" className="carousel__arrow carousel__arrow--right"/>
          </div>
          <div className="carousel__items">
            <div className="carousel__item">
              <img src="./images/orange_boot.svg" alt="Nike Cosmic Unity 2"/>
              <span>NIKE COS UNITY 2</span>
            </div>
            <div className="carousel__item">
              <img src="./images/red-blue_boot.png" alt="Nike SB Dunk High"/>
              <span>NIKE SB DUNK HIGH</span>
            </div>
            <div className="carousel__item">
              <img src="./images/blue-green_boot.svg" alt="Nike Dynamo Go SE"/>
              <span>NIKE DYNO GO SE</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

class Essence extends React.Component {
  render() {
    return (
      <section className="essence">
        <h2 className="essence__title">
          THE ESSENCE<br/>
          HANDCRAFTED<br/>
          OF FOOTWEAR
        </h2>
        <p className="essence__text">
          In terms of footwear, we are the first in Canada to have opened not simple "shops" but real company outlets that offer the same service as the artisan shops of yesteryear: this to make you go without fail every time you want to buy a pair of handmade genuine leather shoes. Without fear of making mistakes and with the certainty that you will be able to wear them comfortably from the beginning. Are you also curious to find out why hundreds of people choose us every day?
        </p>
        <button className="essence__button">
          Find Out More
          <img src="./images/45deg_arrow.svg" alt="Arrow"/>
        </button>
      </section>
    );
  }
}
class Bestsellers extends React.Component {
  render() {
    return (
      <section className="bestsellers">
        <h2 className="bestsellers__title">BEST SELLERS</h2>
        <div className="bestsellers__grid">
          <img src="./images/women.svg" alt="Women's shoes"/>
          <img src="./images/kid.svg" alt="Kids' shoes"/>
          <img src="./images/men.svg" alt="Men's shoes"/>
        </div>
      </section>
    );
  }
}
class Favorites extends React.Component {
  render() {
    return (
      <section className="favorites">
        <h2 className="favorites__title">OUR FAVORITE <span>NIKE</span> STYLES.</h2>
          <div className="flex_fav_items">
              <div className="favorites__item">
                <span>NIKE Mercurial Superfly</span>
                <span className="favorites__price">$271</span>
                <img src="./images/boot8.svg" alt="Nike Mercurial Superfly"/>
              </div>
              <div className="favorites__item">
                <span>NIKE Air Zoom Alphafly</span>
                <span className="favorites__price">$216</span>
                <img src="./images/boot9.svg" alt="Nike Air Zoom Alphafly"/>
              </div>
              <div className="favorites__item">
                <span>NIKE Dunk High</span>
                <span className="favorites__price">$187</span>
                <img src="./images/boot10.svg" alt="Nike Dunk High"/>
              </div>
          </div>
      </section>
    );
  }
}
class Logos extends React.Component {
  render() {
    return (
      <section className="logos">
        <div className="logos_flex">
          <img src="./images/logo1.svg" alt="Logo 1"/>
          <img src="./images/logo2.svg" alt="Logo 2"/>
          <img src="./images/logo3.svg" alt="Logo 3"/>
          <img src="./images/logo4.svg" alt="Logo 4"/>
          <img src="./images/logo5.svg" alt="Logo 5"/>
          <img src="./images/logo6.svg" alt="Logo 6"/>
          <img src="./images/logo7.svg" alt="Logo 7"/>
          <img src="./images/logo8.svg" alt="Logo 8"/>
        </div>
      </section>
    );
  }
}
class Visionaries extends React.Component {
  render() {
    return (
      <section className="visionaries">
        <img src="./images/picture.svg" alt="Shoe design" className="visionaries__image"/>
        <div className="visionaries__text">
          <h2 className="visionaries__title">WE ARE <span>VISIONARIES</span></h2>
          <p>Exploring The boundaries Of Footwear With Expert Design Knowledge And Manufacture In Mind.</p>
          <p>INSIGHTFUL CREATIVE DIRECTION: Uniting Consumer Insights With Progressive Manufacturing Methods, We Create Comprehensive Plans To Outpace Your Competition.</p>
          <p>PURPOSEFUL DESIGN: We Create Products That Captivate Consumers And Elevate Brands. Applying A Refined Sense Of Beauty And Style, Our Designs Are Alluring.</p>
          <p>RELENTLESS INNOVATION: We Live To challenge The Boundaries Of Convention And Take Advantage Of Every Breakthrough Opportunity Big Or Small. Well Help You Define The Cutting-Edge Of Your Business.</p>
          <button className="visionaries__button">
            Customization Available
            <img src="./images/45deg_arrow.svg" alt="Arrow"/>
          </button>
        </div> 
      </section>
    );
  }
}

class Footer extends React.Component {
  render() {
    return (
      <footer className="footer">
      <div className="footer_flex">
         <div className="subscribe__content">
              <h2 className="subscribe__title">Let's Stay In Touch</h2>
              <div className="subscribe__form">
                <input placeholder="Enter Email..." className="subscribe__input"/>
                <button className="subscribe__button">Subscribe</button>
              </div>
              <img src="./images/Logo_дщпщ.svg" alt="Logo" className="subscribe__logo"/>
            </div>
          <div className="footer__content">
            <div className="footer__columns">
              <div className="footer__column">
                <h3>SHOP</h3>
                <ul>
                  <li><a href="#">Mens</a></li>
                  <li><a href="#">Womens</a></li>
                  <li><a href="#">New Arrival</a></li>
                </ul>
                <h3>CONTACT US</h3>
                <ul>
                  <li><a href="#">Find a Store</a></li>
                  <li><a href="#">Contact Us</a></li>
                  <li><a href="#">Terms & Conditions</a></li>
                </ul>
              </div>
              <div className="footer__column">
                <h3>OUR SERVICES</h3>
                <ul>
                  <li><a href="#">Customize Your Products</a></li>
                  <li><a href="#">Gift Card</a></li>
                  <li><a href="#">Maintain & Repair</a></li>
                </ul>
                <h3>OUR ENTERPRISE</h3>
                <ul>
                  <li><a href="#">Who Are We?</a></li>
                  <li><a href="#">Press And News</a></li>
                  <li><a href="#">Our alliances</a></li>
                </ul>
              </div>
              <div className="footer__column">
                <h3>NEED HELP?</h3>
                <ul>
                  <li><a href="#">My Account</a></li>
                  <li><a href="#">Shipping</a></li>
                  <li><a href="#">Return & Exchanges</a></li>
                  <li><a href="#">FAQs</a></li>
                  <li><a href="#">Rewards</a></li>
                  <li><a href="#">Loyalty program</a></li>
                  <li><a href="#">How to choose your product?</a></li>
                  <li><a href="#">Sport Trends</a></li>
                </ul>
              </div>
            </div>
          </div>
      </div>
      
      
      <div className="footer__bottom">
          <span>2022 Nike, Inc. All Rights Reserved</span>
          <div className="footer__social">
            <img src="./images/youtube.svg" alt="YouTube"/>
            <img src="./images/face_book.svg" alt="Facebook"/>
            <img src="./images/twitter_1.svg" alt="Twitter"/>
            <img src="./images/instagram.svg" alt="Instagram"/>
          </div>
        </div>
    </footer>
    );
  }
}



export default App;