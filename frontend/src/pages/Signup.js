import { useState } from "react";
import axios from "axios";
import bg from "../assets/bg.jpg";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");

  const signupUser = async () => {

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

    if (!passwordRegex.test(password)) {
      alert(
        "Password must contain uppercase letter and special character"
      );
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          address,
          password
        }
      );

      alert("Registration Successful");

      window.location.href = "/";

    } catch (err) {

      alert("Registration Failed");

    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      <div
        className="card shadow-lg p-4"
        style={{
          width: "500px",
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: "20px"
        }}
      >

        <h1 className="text-center fw-bold">
          Create Account
        </h1>

        <p className="text-center text-muted mb-4">
          Sign up to get started
        </p>

        <input
          className="form-control mb-3"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-success w-100"
          onClick={signupUser}
        >
          Register
        </button>

        <div className="text-center mt-3">
          Already have an account?{" "}
          <a
            href="/"
            style={{
              color: "#16a34a",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            Login
          </a>
        </div>

      </div>

    </div>
  );
}

export default Signup;