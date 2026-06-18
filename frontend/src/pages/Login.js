import { useState } from "react";
import axios from "axios";
import bg from "../assets/bg.jpg";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login Successful");

      window.location.href = "/stores";

    } catch (err) {

      alert("Invalid Email or Password");

    }
  };

  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      <div
        className="card shadow-lg p-4"
        style={{
          width: "420px",
          backgroundColor: "rgba(255,255,255,0.92)",
          borderRadius: "20px"
        }}
      >

        <h1 className="text-center text-primary mb-4">
          🔐 Login
        </h1>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="btn btn-primary w-100"
          onClick={loginUser}
        >
          Login
        </button>
        <div className="text-center mt-3">
  Don't have an account?{" "}
  <a
    href="/signup"
    style={{
      color: "#2563eb",
      fontWeight: "bold",
      textDecoration: "none"
    }}
  >
    Sign Up
  </a>
</div>

      </div>

    </div>

  );
}

export default Login;