import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    if(!email || !password){
      alert("Enter Email & Password");
      return;
    }

    try{

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/login`,
        {
          email,
          password
        }
      );

      if(res.data === "Login Success"){

        localStorage.setItem(
          "userEmail",
          email
        );

        navigate("/home");

      }else{

        alert("Invalid Credentials");
      }

    }catch{

      alert("Login Failed");
    }
  };

  return (

    <div className="login-page">

      <div className="login-left">

        <div className="brand">
          FoundHub
        </div>

        <h1>
          Recover Lost
          <span> Belongings</span>
        </h1>

        <p>
          The smartest platform for reporting,
          searching and recovering lost items
          through a trusted community network.
        </p>

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
          alt=""
        />

      </div>

      <div className="login-right">

        <div className="login-card">

          <div className="login-logo">
            FH
          </div>

          <h2>
            Welcome Back
          </h2>

          <p>
            Sign in to continue
          </p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>
              setPassword(e.target.value)
            }
          />

          <button
            className="login-btn"
            onClick={handleLogin}
          >
            Login
          </button>

          <div className="register-link">

            Don't have an account?

            <span
              onClick={() =>
                navigate("/register")
              }
            >
              Create Account
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
