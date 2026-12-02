import { useState } from "react";
import { motion } from "motion/react";
import { useSpring, animated } from "@react-spring/web";

function Login({ onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const springStyle = useSpring({
    from: {
      opacity: 0,
      transform: "translateY(40px)",
    },
    to: {
      opacity: 1,
      transform: "translateY(0px)",
    },
    config: { duration: 1000 },
  });

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login demonstration only. Authentication is not connected.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 p-5">
      <animated.div
        style={springStyle}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl"
      >
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">FASHION.</h1>

          <p className="text-gray-500 mt-2">Welcome Back!</p>
        </motion.div>

        <form onSubmit={handleLogin}>
          <div className="mb-5" data-aos="fade-up">
            <label className="block font-semibold mb-2">Email Address</label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-purple-600"
            />
          </div>

          <div className="mb-5" data-aos="fade-up" data-aos-delay="150">
            <label className="block font-semibold mb-2">Password</label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-purple-600"
            />
          </div>

          <div className="flex justify-between text-sm mb-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" className="text-purple-600">
              Forgot Password?
            </a>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="w-full bg-purple-700 text-white py-3 rounded-lg font-bold animate__animated animate__pulse"
          >
            LOGIN
          </motion.button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Don't have an account?
          <a href="#" className="text-purple-600 font-bold ml-1">
            Sign Up
          </a>
        </p>

        <button
          onClick={onBack}
          className="w-full mt-5 border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Back to Home
        </button>
      </animated.div>
    </div>
  );
}

export default Login;
