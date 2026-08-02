import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import "./Login.css";
import alogo from "../assets/images/alogo.png";
import glogo from "../assets/images/glogo.webp";
import flogo from "../assets/images/flogo.webp";

function Login(){
    return(
        <div className="container-fluid text-center login-page">

            <div className="login-box w-25 mx-auto p-5">

                <img className="logo" src={logo} alt="logo" />

                <h1>Welcome back</h1>

                <div className="input-box">
                    <label>Email</label>
                    <input type="email" />
                </div>

                <button className="btn btn-success rounded-pill fw-bold btn-1">
                    Continue
                </button>

                <p>or</p>

                <div className="social-btn d-flex flex-column gap-3">

                    <button className="btn text-light fw-bold rounded-pill border btn-2">
                        <img src={glogo} alt="google" />
                        Continue with Google
                    </button>

                    <button className="btn text-light fw-bold rounded-pill border border-secondary btn-2">
                        <img src={flogo} alt="facebook" />
                        Continue with Facebook
                    </button>

                    <button className="btn text-light fw-bold rounded-pill border border-secondary btn-2">
                        <img src={alogo} alt="apple" />
                        Continue with Apple
                    </button>

                </div>

                <div className="signup-link">
                    <p>Don't have an account?</p>
                    <Link to="/signup" className="signup-btn">
                        Sign up
                    </Link>
                </div>

            </div>

        </div>
    )
}

export default Login;