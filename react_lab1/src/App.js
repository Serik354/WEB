import React from 'react';
import './App.css';


class App extends React.Component {
  render() {
    return (
      <div>
        <Header />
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



export default App;