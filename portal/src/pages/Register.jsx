import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {

    if(!name || !phone || !email || !password){
      alert("All fields are required");
      return;
    }

    try{

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/register`,
        {
          name,
          phone,
          email,
          password
        }
      );

      if(res.data === "Register Success"){

        alert("Registered Successfully");
        navigate("/");

      }else{

        alert(res.data);
      }

    }catch{

      alert("Registration Failed");
    }
  };

  return (

    <div className="register-page">

      <div className="register-left">

        <div className="register-brand">
          FoundHub
        </div>

        <h1>
          Join The Smartest
          <span> Lost & Found</span>
          Platform
        </h1>

        <p>
          Report lost belongings, search found
          items and connect with your community
          through one modern recovery platform.
        </p>

        <div className="feature-list">

          <div className="feature-item">
            ✓ Fast Item Recovery
          </div>

          <div className="feature-item">
            ✓ Secure User Accounts
          </div>

          <div className="feature-item">
            ✓ Community Driven
          </div>

          <div className="feature-item">
            ✓ Real-Time Tracking
          </div>

        </div>

      </div>

      <div className="register-right">

        <div className="register-card">

          <div className="register-logo">
            FH
          </div>

          <h2>Create Account</h2>

          <p>
            Start recovering items smarter
          </p>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            className="register-btn"
            onClick={handleRegister}
          >
            Create Account
          </button>

          <div className="login-link">

            Already have an account?

            <span
              onClick={() => navigate("/")}
            >
              Login
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
