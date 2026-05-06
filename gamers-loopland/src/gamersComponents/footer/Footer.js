import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <div>
      <footer class=" text-white text-center text-lg-start mx-4 mt-5 ">
        <div class="container p-4">
          <div class="row">


            <div class="col-lg-6 col-md-12 mb-4 mb-md-0">
              <h5 class="text-uppercase">About Us</h5>
              <p>
                This is a simple footer using Bootstrap. You can add more sections like contact info, links, or social icons.
              </p>
            </div>


            <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
              <h5 class="text-uppercase">Links</h5>
              <ul className="list-unstyled mb-0">
                <li><NavLink to="/" className="text-white text-decoration-none">Home</NavLink></li>
                <li><NavLink to="/booking" className="text-white text-decoration-none">Booking</NavLink></li>
                <li><NavLink to="/games" className="text-white text-decoration-none">Games</NavLink></li>
                <li><NavLink to="/events" className="text-white text-decoration-none">Events</NavLink></li>
              </ul>
            </div>


            <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
              <h5 class="text-uppercase">Contact</h5>
              <ul class="list-unstyled">
                <li><i class="bi bi-envelope"></i> GamersLoopland1652@gmail.com</li>
                <li><i class="bi bi-phone"></i> +223 456 7890</li>
              </ul>
            </div>

          </div>
        </div>

        <div class="text-center p-3 my-4">
          © 2025 Gamers Loopland any — <a class="text-white text-decoration-none" href="#">Privacy Policy</a>
        </div>
      </footer>

    </div>
  )
}
