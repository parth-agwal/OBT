import React from 'react';
import '../App.css';

import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-box shadow-lg">
        <h1 className="text-center mb-3">Welcome Back!</h1>
        <p className="text-center text-muted mb-4">Login to your OBT account</p>

        <form>
          <div className="mb-3 ">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
          </div>

          <div className="mb-3 ">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
          </div>

          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="remember" />
            <label className="form-check-label" htmlFor="remember">Remember me</label>
          </div>

          <button type="submit" className="btn btn-primary w-100">Login</button>

          {/* <p className="text-center mt-3 mb-0">
            Don't have an account? <a href="/register">Register here</a>
          </p> */}
          <p className="text-center mt-3 mb-0">
  Don't have an account? <Link to="/register">Register here</Link>
</p>
        </form>
      </div>
    </div>
  );
};

export default Login;