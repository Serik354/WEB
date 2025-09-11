import React from 'react';
import './App.css';


class App extends React.Component {
  render() {
    return (
      <div>
        <Header />
        <Hero />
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
        </div>
        <img src="./images/Logo.svg" alt="Store logo" className="header__logo"/>
        <div className="header__actions">
          <img src="./images/search.svg" alt="Search" className="header__icon"/>
          <img src="./images/profile.svg" alt="Profile" className="header__icon"/>
          <img src="./images/cart.svg" alt="Cart" className="header__icon"/>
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


export default App;