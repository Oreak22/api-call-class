import axios from "axios";
import React, { useState } from "react";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    const url = "http://localhost:3000/submit";
    const data = {
      firstName,
      lastName,
      email,
      password,
    };

    try {
      const res = await axios.post(url, data);
      console.log(res);
    } catch (err) {
      console.log(err);
    }
    console.log(data);
  };

  return (
    <>
      <div className="container vh-100 d-flex justify-content-center align-items-center">
        <div
          className="card shadow border-0"
          style={{ width: "100%", maxWidth: "500px" }}
        >
          <div className="card-body p-4">
            <h2 className="text-center mb-4">Create Account</h2>

            {/* <form> */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="firstName" className="form-label">
                  First Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  required
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label htmlFor="lastName" className="form-label">
                  Last Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  required
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              onClick={handleSubmit}
              type="submit"
              className="btn btn-primary w-100"
            >
              Sign Up
            </button>
            {/* </form> */}

            <p className="text-center mt-3 mb-0">
              Already have an account?{" "}
              <a href="/login" className="text-decoration-none">
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
