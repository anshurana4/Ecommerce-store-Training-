
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Shop<span className="text-blue-400">Ease</span>
            </h2>

            <p className="text-gray-400 leading-7 max-w-sm">
              Discover quality products at great prices.
              Shop your favorite products with ease and
              enjoy a simple shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">

              <Link
                to="/"
                className="hover:text-blue-400 transition"
              >
                Home
              </Link>

              <Link
                to="/cart"
                className="hover:text-blue-400 transition"
              >
                Shopping Cart
              </Link>

            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>Email: support@shopease.com</p>
              <p>Customer Support: Online</p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} ShopEase.
            All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
