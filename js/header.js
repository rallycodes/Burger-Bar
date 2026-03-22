class SpecialHeader extends HTMLElement {
  connectedCallback() {
    const isHome =
      window.location.pathname.endsWith("/index.html") ||
      window.location.pathname === "/";
    this.innerHTML = `      <!-- Mobile Menu Button -->
      <div class="mobile-menu-btn">
        <span></span>
        <span></span>
        <span></span>
      </div>
      
      <!-- Mobile Navigation -->
      <div class="mobile-nav">
        <div class="mobile-nav-header">
          <a class="logo" href="/index.html">
            <img src="/images/large__2_-transformed-removebg-preview.png" alt="Ilkburger Logo" />
          </a>
          <div class="close-btn">&times;</div>
        </div>
        <nav class="mobile-nav-links">
          ${
            !isHome
              ? '<a class="nav-link" href="/index.html">HOME</a>'
              : ""
          }
          <a class="nav-link" href="/html/about.html">ABOUT US</a>
          <a class="nav-link" href="">MENU</a>
          <a class="nav-link" href="/html/locations.html">LOCATIONS</a>
          <a class="nav-link" href="/html/contact.html">CONTACT</a>
          <div class="mobile-nav-buttons">
            <a href="/html/signup.html"><button class="mobile-button1">Sign Up</button></a>
            <button class="mobile-button2">Delivery</button>
          </div>
        </nav>
        <a class="mobile-cart" href="/html/view-card.html">
          <button>
            <img src="shopping-bag1.png" alt="Cart" />
            <span>VIEW CART</span>
            <div class="addnum">0</div>
          </button>
        </a>
      </div>
      
      <header>
        <a href="/index.html" class="logo">
          <img src="/images/large-3WH5xy5dE-transformed-Photoroom.png" alt="Ilkburger Logo" />
        </a>
        
        <div class="links">
          ${
            !isHome
              ? '<a class="nav-link" href="/index.html">HOME</a>'
              : ""
          }
          <a class="nav-link" href="/html/about.html">ABOUT US</a>
          <a class="nav-link" href="/index.html#burger-menu">MENU</a>
          <a class="nav-link" href="/html/locations.html">LOCATIONS</a>
          <a class="nav-link" href="/html/contact.html">CONTACT</a>
        </div>

        <div class="buttons">
          <a href="/html/signup.html"><button class="button1">Sign Up</button></a>
          <button class="button2">Delivery</button>
        </div>
        <a class="card" href="/html/view-card.html">
          <button>
            <svg
              width="24px"
              height="24px"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <path d="M5 9C5 7.89543 5.89543 7 7 7H17C18.1046 7 19 7.89543 19 9V18C19 19.6569 17.6569 21 16 21H8C6.34315 21 5 19.6569 5 18V9Z" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M15 10V6C15 4.34315 13.6569 3 12 3V3C10.3431 3 9 4.34315 9 6V10" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
              </g>
            </svg>
            Shopping Cart
            <div class="addnum">0</div>
          </button>
        </a>
      </header>`;
  }
}
customElements.define("special-header", SpecialHeader);

class Specialfooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<footer class="modern-footer">
      <div class="footer-container">
        <div class="footer-section about-section">
          <div class="footer-logo">
            <img
              src="/images/large__2_-transformed-removebg-preview.png"
              alt="Ilkburger Logo"
            />
          </div>
          <p>
            Serving the juiciest and most delicious burgers since 2015. Our commitment to quality ingredients and great taste makes us the best burger spot in town.
          </p>
        </div>

        <div class="footer-section quick-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about.html">About Us</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="/locations.html">Locations</a></li>
            <li><a href="#">Promotions</a></li>
            <li><a href="/contact.html">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-section contact-info">
          <h3>Contact Us</h3>
          <ul>
            <li><i class="location-icon"></i>123 Burger Street, Food City</li>
            <li><i class="phone-icon"></i>(055) 123-45-67</li>
            <li><i class="email-icon"></i>info@theburgerbar.com</li>
            <li><i class="hours-icon"></i>Open: Every day 11:00 - 22:00</li>
          </ul>
        </div>

        <div class="footer-section newsletter">
          <h3>Join Our Mailing List</h3>
          <p>
            Get exclusive offers and updates — the tastiest burger news delivered straight to your inbox!
          </p>
          <div class="subscription-form">
            <input type="email" placeholder="Enter your email" />
            <input type="text" placeholder="ZIP code" id="zipcode" />
            <button class="subscribe-btn">Subscribe</button>
          </div>
        </div>
      </div>

      <div class="social-media-bar">
        <div class="social-icons">
          <a href="#" aria-label="Facebook">
            <svg width="64px" height="64px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke-width="0"></g>
              <g stroke-linecap="round" stroke-linejoin="round"></g>
              <g>
                <path d="M20 12.05C19.9813 10.5255 19.5273 9.03809 18.6915 7.76295C17.8557 6.48781 16.673 5.47804 15.2826 4.85257C13.8921 4.2271 12.3519 4.01198 10.8433 4.23253C9.33473 4.45309 7.92057 5.10013 6.7674 6.09748C5.61422 7.09482 4.77005 8.40092 4.3343 9.86195C3.89856 11.323 3.88938 12.8781 4.30786 14.3442C4.72634 15.8103 5.55504 17.1262 6.69637 18.1371C7.83769 19.148 9.24412 19.8117 10.75 20.05V14.38H8.75001V12.05H10.75V10.28C10.7037 9.86846 10.7483 9.45175 10.8807 9.05931C11.0131 8.66687 11.23 8.30827 11.5161 8.00882C11.8022 7.70936 12.1505 7.47635 12.5365 7.32624C12.9225 7.17612 13.3368 7.11255 13.75 7.14003C14.3498 7.14824 14.9482 7.20173 15.54 7.30003V9.30003H14.54C14.3676 9.27828 14.1924 9.29556 14.0276 9.35059C13.8627 9.40562 13.7123 9.49699 13.5875 9.61795C13.4627 9.73891 13.3667 9.88637 13.3066 10.0494C13.2464 10.2125 13.2237 10.387 13.24 10.56V12.07H15.46L15.1 14.4H13.25V20C15.1399 19.7011 16.8601 18.7347 18.0985 17.2761C19.3369 15.8175 20.0115 13.9634 20 12.05Z" fill="#ffffff"></path>
              </g>
            </svg>
          </a>
          <a href="#" aria-label="Twitter">
            <svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 462.799" width="20px">
              <path fill="#fff" fill-rule="nonzero" d="M403.229 0h78.506L310.219 196.04 512 462.799H354.002L230.261 301.007 88.669 462.799h-78.56l183.455-209.683L0 0h161.999l111.856 147.88L403.229 0zm-27.556 415.805h43.505L138.363 44.527h-46.68l283.99 371.278z"/>
            </svg>
          </a>
          <a href="#" aria-label="TikTok">
            <svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 449.45 515.38" style="width: 20px" fill="#ffffff">
              <path fill-rule="nonzero" d="M382.31 103.3c-27.76-18.1-47.79-47.07-54.04-80.82-1.35-7.29-2.1-14.8-2.1-22.48h-88.6l-.15 355.09c-1.48 39.77-34.21 71.68-74.33 71.68-12.47 0-24.21-3.11-34.55-8.56-23.71-12.47-39.94-37.32-39.94-65.91 0-41.07 33.42-74.49 74.48-74.49 7.67 0 15.02 1.27 21.97 3.44V190.8c-7.2-.99-14.51-1.59-21.97-1.59C73.16 189.21 0 262.36 0 352.3c0 55.17 27.56 104 69.63 133.52 26.48 18.61 58.71 29.56 93.46 29.56 89.93 0 163.08-73.16 163.08-163.08V172.23c34.75 24.94 77.33 39.64 123.28 39.64v-88.61c-24.75 0-47.8-7.35-67.14-19.96z"/>
            </svg>
          </a>
        </div>
      </div>

      <div class="copyright-bar">
        <p>&copy; 2024 The Burger Bar. All Rights Reserved.</p>
        <div class="legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>
    </footer>`;
  }
}
customElements.define("special-footer", Specialfooter);
