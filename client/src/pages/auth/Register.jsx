import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    // =====================================================
    // FORM STATE
    // =====================================================

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        username: "",
        password: "",
        confirmPassword: "",

        gothram: "",
        nakshatram: "",
        deity: "",

        role: "Devotee"
    });


    // =====================================================
    // LOADING STATE
    // =====================================================

    const [loading, setLoading] = useState(false);


    // =====================================================
    // HANDLE INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));

    };


    // =====================================================
    // HANDLE REGISTER
    // =====================================================

    const handleRegister = async (e) => {

        e.preventDefault();


        // ---------------------------------------------
        // Password validation
        // ---------------------------------------------

        if (form.password !== form.confirmPassword) {

            alert("Passwords do not match.");

            return;
        }


        // ---------------------------------------------
        // Password length
        // ---------------------------------------------

        if (form.password.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;
        }


        // ---------------------------------------------
        // Username validation
        // ---------------------------------------------

        if (form.username.trim().length < 3) {

            alert("Username must contain at least 3 characters.");

            return;
        }


        try {

            setLoading(true);


            // -----------------------------------------
            // Send registration request
            // -----------------------------------------

            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    full_name: form.full_name.trim(),
                    email: form.email.trim(),
                    phone: form.phone.trim(),
                    username: form.username.trim(),
                    password: form.password,

                    gothram: form.gothram.trim(),
                    nakshatram: form.nakshatram,
                    deity: form.deity.trim(),

                    role: "Devotee"
                }
            );


            console.log(
                "Registration response:",
                response.data
            );


            alert(
                response.data?.message ||
                "Registration successful!"
            );


            // -----------------------------------------
            // Redirect to Login
            // -----------------------------------------

            navigate("/");


        } catch (error) {

            console.error(
                "Registration Error:",
                error
            );


            // -----------------------------------------
            // Backend error
            // -----------------------------------------

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Registration failed. Please try again."
                );

            }

            // -----------------------------------------
            // Server not running
            // -----------------------------------------

            else if (error.request) {

                alert(
                    "Cannot connect to the server. " +
                    "Please make sure your backend is running on port 5000."
                );

            }

            // -----------------------------------------
            // Other error
            // -----------------------------------------

            else {

                alert(
                    "An unexpected error occurred."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // JSX
    // =====================================================

    return (

        <div className="register-page">


            {/* =================================================
                NAVBAR
            ================================================= */}

            <nav className="register-navbar">


                {/* Temple Logo */}

                <div className="temple-logo">

                    <div className="temple-logo-icon">
                        🛕
                    </div>

                    <div>

                        <h2>
                            Thirunelvely Muthumarry Amman
                        </h2>

                        <p>
                            Smart Temple Management System
                        </p>

                    </div>

                </div>


                {/* Navigation */}

                <div className="nav-menu">

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/sevas">
                        Sevas
                    </Link>

                    <Link to="/history">
                        History
                    </Link>

                    <Link
                        to="/register"
                        className="active"
                    >
                        Register
                    </Link>

                    <span className="nav-icon">
                        🔔
                    </span>

                    <span className="nav-icon">
                        👤
                    </span>

                </div>

            </nav>


            {/* =================================================
                MAIN
            ================================================= */}

            <main className="register-main">


                <div className="register-card">


                    {/* =================================================
                        HEADING
                    ================================================= */}

                    <div className="register-heading">

                        <div className="heading-icon">
                            🛕
                        </div>

                        <h1>
                            Join the Devotional Community
                        </h1>

                        <p>
                            Connect with the divine and manage your
                            temple offerings seamlessly.
                        </p>

                    </div>


                    {/* =================================================
                        FORM
                    ================================================= */}

                    <form
                        className="register-form"
                        onSubmit={handleRegister}
                    >


                        {/* =================================================
                            PERSONAL DETAILS
                        ================================================= */}

                        <div className="form-section">


                            <div className="section-title">

                                <span>
                                    👤
                                </span>

                                <h3>
                                    Personal Details
                                </h3>

                            </div>


                            {/* Full Name */}

                            <div className="input-group">

                                <label>
                                    Full Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="full_name"
                                    value={form.full_name}
                                    placeholder="Lord Shiva Devotee"
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* Phone + Email */}

                            <div className="two-column">


                                <div className="input-group">

                                    <label>
                                        Phone Number
                                        <span>*</span>
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={form.phone}
                                        placeholder="+94 77 123 4567"
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                <div className="input-group">

                                    <label>
                                        Email Address
                                        <span>*</span>
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        placeholder="devotee@example.com"
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>


                            {/* Username */}

                            <div className="input-group">

                                <label>
                                    Username
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="username"
                                    value={form.username}
                                    placeholder="Create your username"
                                    onChange={handleChange}
                                    required
                                    minLength="3"
                                />

                            </div>


                            {/* Password */}

                            <div className="two-column">


                                <div className="input-group">

                                    <label>
                                        Password
                                        <span>*</span>
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={form.password}
                                        placeholder="Minimum 6 characters"
                                        onChange={handleChange}
                                        required
                                        minLength="6"
                                    />

                                </div>


                                {/* Confirm Password */}

                                <div className="input-group">

                                    <label>
                                        Confirm Password
                                        <span>*</span>
                                    </label>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={form.confirmPassword}
                                        placeholder="Confirm password"
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>


                        </div>


                        {/* =================================================
                            SPIRITUAL INFORMATION
                        ================================================= */}

                        <div className="form-section">


                            <div className="section-title">

                                <span>
                                    ✨
                                </span>

                                <h3>
                                    Spiritual Information
                                </h3>

                            </div>


                            {/* Gothram */}

                            <div className="input-group">

                                <label>
                                    Gothram
                                </label>

                                <input
                                    type="text"
                                    name="gothram"
                                    value={form.gothram}
                                    placeholder="e.g. Bharadwaja"
                                    onChange={handleChange}
                                />

                            </div>


                            {/* Nakshatram */}

                            <div className="input-group">

                                <label>
                                    Nakshatram (Star)
                                </label>

                                <select
                                    name="nakshatram"
                                    value={form.nakshatram}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        Select your Star
                                    </option>

                                    <option value="Ashwini">
                                        Ashwini
                                    </option>

                                    <option value="Bharani">
                                        Bharani
                                    </option>

                                    <option value="Krittika">
                                        Krittika
                                    </option>

                                    <option value="Rohini">
                                        Rohini
                                    </option>

                                    <option value="Mrigashira">
                                        Mrigashira
                                    </option>

                                    <option value="Ardra">
                                        Ardra
                                    </option>

                                    <option value="Punarvasu">
                                        Punarvasu
                                    </option>

                                    <option value="Pushya">
                                        Pushya
                                    </option>

                                    <option value="Ashlesha">
                                        Ashlesha
                                    </option>

                                    <option value="Magha">
                                        Magha
                                    </option>

                                    <option value="Purva Phalguni">
                                        Purva Phalguni
                                    </option>

                                    <option value="Uttara Phalguni">
                                        Uttara Phalguni
                                    </option>

                                    <option value="Hasta">
                                        Hasta
                                    </option>

                                    <option value="Chitra">
                                        Chitra
                                    </option>

                                    <option value="Swati">
                                        Swati
                                    </option>

                                    <option value="Vishakha">
                                        Vishakha
                                    </option>

                                    <option value="Anuradha">
                                        Anuradha
                                    </option>

                                    <option value="Jyeshtha">
                                        Jyeshtha
                                    </option>

                                    <option value="Mula">
                                        Mula
                                    </option>

                                    <option value="Purva Ashadha">
                                        Purva Ashadha
                                    </option>

                                    <option value="Uttara Ashadha">
                                        Uttara Ashadha
                                    </option>

                                    <option value="Shravana">
                                        Shravana
                                    </option>

                                    <option value="Dhanishta">
                                        Dhanishta
                                    </option>

                                    <option value="Shatabhisha">
                                        Shatabhisha
                                    </option>

                                    <option value="Purva Bhadrapada">
                                        Purva Bhadrapada
                                    </option>

                                    <option value="Uttara Bhadrapada">
                                        Uttara Bhadrapada
                                    </option>

                                    <option value="Revathi">
                                        Revathi
                                    </option>

                                </select>

                            </div>


                            {/* Family Deity */}

                            <div className="input-group">

                                <label>
                                    Family Deity (Kula Deivam)
                                </label>

                                <input
                                    type="text"
                                    name="deity"
                                    value={form.deity}
                                    placeholder="Name of your Family Deity"
                                    onChange={handleChange}
                                />

                            </div>


                            {/* Information Box */}

                            <div className="info-box">

                                <div className="info-icon">
                                    ✨
                                </div>

                                <p>
                                    Providing spiritual details helps us
                                    organize personalized Archana and
                                    Sevas on your behalf.
                                </p>

                            </div>


                        </div>


                        {/* =================================================
                            TERMS
                        ================================================= */}

                        <div className="terms">

                            <label>

                                <input
                                    type="checkbox"
                                    required
                                />

                                <span>
                                    I agree to the
                                    <a href="#guidelines">
                                        Temple Seva Guidelines
                                    </a>
                                    and Privacy Policy.
                                </span>

                            </label>

                        </div>


                        {/* =================================================
                            REGISTER BUTTON
                        ================================================= */}

                        <button
                            type="submit"
                            className="register-btn"
                            disabled={loading}
                        >

                            {loading
                                ? "Creating Account..."
                                : "Register as Devotee"
                            }

                        </button>


                        {/* =================================================
                            LOGIN
                        ================================================= */}

                        <div className="login-link">

                            <span>
                                Already a member?
                            </span>

                            <Link to="/">
                                Sign In
                            </Link>

                        </div>


                    </form>

                </div>

            </main>


            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="register-footer">


                <div className="footer-left">

                    <h4>
                        Thirunelvely Muthumarry Amman
                    </h4>

                    <p>
                        © 2026 Thirunelvely Muthumarry Amman Temple.
                        All spiritual rights reserved.
                    </p>

                </div>


                <div className="footer-links">

                    <Link to="/contact">
                        Contact Us
                    </Link>

                    <Link to="/privacy">
                        Privacy Policy
                    </Link>

                    <Link to="/history">
                        Temple History
                    </Link>

                    <Link to="/seva-guidelines">
                        Seva Guidelines
                    </Link>

                </div>


            </footer>

        </div>
    );
}

export default Register;