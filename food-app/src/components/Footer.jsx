import React from "react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10 pt-3 ">
      <div className="ml-[730px] mb-10 font-bold text-2xl">Bite-Sprint</div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="text-white font-bold mb-4">Community</h4>
          <ul className="space-y-2">
            <li>
              <a href="#">About us</a>
            </li>
            <li>
              <a href="#">Documentation</a>
            </li>
            <li>
              <a href="#">Forum</a>
            </li>
          </ul>

          <h4 className="text-white font-bold mt-6 mb-4">Open Source</h4>
          <ul className="space-y-2">
            <li>
              <a href="#">Download</a>
            </li>
            <li>
              <a href="#">Github</a>
            </li>
            <li>
              <a href="#">Runbot</a>
            </li>
            <li>
              <a href="#">Translations</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Services</h4>
          <ul className="space-y-2">
            <li>
              <a href="#">bite-sprint Hosting</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
            <li>
              <a href="#">Upgrade</a>
            </li>
            <li>
              <a href="#">Custom Developments</a>
            </li>
            <li>
              <a href="#">Find an Accountant</a>
            </li>
            <li>
              <a href="#">Find a Partner</a>
            </li>
            <li>
              <a href="#">Become a Partner</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">About us</h4>
          <ul className="space-y-2">
            <li>
              <a href="#">Our company</a>
            </li>
            <li>
              <a href="#">Brand Assets</a>
            </li>
            <li>
              <a href="#">Contact us</a>
            </li>
            <li>
              <a href="#">Jobs</a>
            </li>
            <li>
              <a href="#">Events</a>
            </li>
            <li>
              <a href="#">Podcast</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Customers</a>
            </li>
            <li>
              <a href="#">Legal + Privacy</a>
            </li>
            <li>
              <a href="#">Security</a>
            </li>
          </ul>
        </div>

        <div>
          <div className="flex justify-center mb-4">
            <img src={logo} alt="logo" className="h-10 bg-white" />
          </div>
          <div className="mb-4">
            <select className="bg-gray-800 border-none rounded px-2 py-1 w-full">
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
          <p className="text-sm mb-4">
            Bite-Sprint is a suite of food delivery services that cover all your
            cravings: street food, fast food, desserts, beverages, combos, and
            more — all delivered hot and fresh to your doorstep.{" "}
          </p>
          <p className="text-sm">
            Bite-Sprint’s unique value is that it’s super easy to use and brings
            all your favorite foods together in one seamless platform.{" "}
          </p>
          <div className="flex space-x-4 mt-4 justify-center">
            <i className="fab fa-facebook text-xl"></i>
            <i className="fab fa-twitter text-xl"></i>
            <i className="fab fa-linkedin text-xl"></i>
            <i className="fab fa-instagram text-xl"></i>
            <i className="fab fa-tiktok text-xl"></i>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-700 py-4 text-center text-gray-400">
        Website made with ❤️ by Bite-Sprint
      </div>
    </footer>
  );
};

export default Footer;
