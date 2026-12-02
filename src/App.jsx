import { useEffect, useState } from "react";
import AOS from "aos";
import { motion } from "motion/react";
import { useSpring, animated } from "@react-spring/web";
import Login from "./Login";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const springAnimation = useSpring({
    from: { opacity: 0, transform: "translateY(40px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { duration: 1200 },
  });

  const products = [
    {
      name: "Classic Sneakers",
      price: "$59.00",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
    {
      name: "Premium Handbag",
      price: "$79.00",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    },
    {
      name: "Classic Watch",
      price: "$99.00",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    },
    {
      name: "Casual T-Shirt",
      price: "$35.00",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    },
  ];

  if (showLogin) {
    return <Login onBack={() => setShowLogin(false)} />;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="flex flex-wrap justify-between items-center gap-4 px-8 py-5 shadow">
        <h1 className="text-2xl font-bold">FASHION.</h1>

        <div className="flex flex-wrap gap-6">
          <a href="#">Home</a>
          <a href="#shop">Shop</a>
          <a href="#collections">Collections</a>
          <a href="#about">About</a>
        </div>

        <div className="flex items-center gap-4">
          <span>Search | Cart (0)</span>
          <button
            onClick={() => setShowLogin(true)}
            className="bg-purple-700 text-white px-5 py-2 rounded"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="grid md:grid-cols-2 items-center gap-8 px-8 py-16 bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-purple-600 font-bold mb-4">NEW COLLECTION 2026</p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Discover Your Perfect Style
          </h2>

          <p className="text-gray-600 mb-6">
            Explore our latest fashion collection. Find your style and express
            yourself.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("shop")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-black text-white px-8 py-3 rounded animate__animated animate__pulse"
          >
            SHOP NOW
          </button>
        </motion.div>

        <motion.img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
          alt="Fashion collection"
          className="w-full h-96 object-cover rounded-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        />
      </section>

      {/* Benefits */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-8 py-12 text-center">
        {[
          "Free Shipping",
          "Easy Returns",
          "Secure Payment",
          "24/7 Support",
        ].map((item, index) => (
          <div
            key={item}
            data-aos="fade-up"
            data-aos-delay={index * 150}
            className="p-5 bg-gray-50 rounded-lg"
          >
            <h3 className="font-bold">{item}</h3>

            <p className="text-sm text-gray-500 mt-2">
              {
                [
                  "On orders over $100",
                  "30 days return policy",
                  "100% secure checkout",
                  "We are here to help",
                ][index]
              }
            </p>
          </div>
        ))}
      </section>

      {/* Products */}
      <section id="shop" className="px-8 py-12">
        <div className="text-center mb-10">
          <p className="text-purple-600 font-bold">OUR COLLECTION</p>
          <h2 className="text-4xl font-bold">New Arrivals</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.name}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="rounded-xl overflow-hidden shadow hover:-translate-y-2 transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="my-3">{product.price}</p>

                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-black text-white w-full py-3 rounded hover:bg-purple-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* React Spring Banner */}
      <animated.section
        id="collections"
        style={springAnimation}
        className="bg-gray-900 text-white text-center px-8 py-20"
      >
        <p className="text-purple-300 mb-3">EXPLORE MORE</p>

        <h2 className="text-4xl font-bold mb-6">Style That Defines You</h2>

        <button
          onClick={() => setShowLogin(true)}
          className="bg-white text-black px-8 py-3 rounded animate__animated animate__pulse animate__infinite"
        >
          DISCOVER NOW
        </button>
      </animated.section>

      {/* Footer */}
      <footer id="about" className="px-8 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold">FASHION.</h2>
          <p className="mt-3 text-gray-500">Your style, your identity.</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>
          <p>Home</p>
          <p>Shop</p>
          <p>About Us</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Contact</h3>
          <p>Email: info@fashion.com</p>
          <p>Phone: +94 77 123 4567</p>
        </div>
      </footer>

      <div className="bg-gray-100 text-center p-5 text-sm">
        © 2026 Fashion Store. All Rights Reserved.
      </div>
    </div>
  );
}

export default App;
