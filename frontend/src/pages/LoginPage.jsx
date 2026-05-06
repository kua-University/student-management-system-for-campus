import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/layout/Footer";
import FormField from "../components/ui/FormField";
import AuthRedirect from "../components/routing/AuthRedirect";
import { useAuth } from "../context/AuthContext";
import { campusNotices, campusServices } from "../services/mockData";

const loginInitialForm = {
  email: "",
  password: "",
  role: "Student",
};

const registerInitialForm = {
  name: "",
  email: "",
  password: "",
  role: "Student",
  program: "Software Engineering",
  year: "100",
};

function validateLogin(values) {
  const errors = {};
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.password.trim()) {
    errors.password = "Password is required.";
  }
  return errors;
}

function validateRegister(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Full name is required.";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.password.trim()) {
    errors.password = "Password is required.";
  } else if (values.password.trim().length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }
  return errors;
}

function LoginPage() {
  const [mode, setMode] = useState("login");
  const [loginValues, setLoginValues] = useState(loginInitialForm);
  const [registerValues, setRegisterValues] = useState(registerInitialForm);
  const [loginErrors, setLoginErrors] = useState({});
  const [registerErrors, setRegisterErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname ?? "/dashboard";

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLoginValues((current) => ({ ...current, [name]: value }));
  };

  const handleRegisterChange = (event) => {
    const { name, value } = event.target;
    setRegisterValues((current) => ({ ...current, [name]: value }));
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateLogin(loginValues);
    setLoginErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }
    try {
      setIsSubmitting(true);
      setSubmitError("");
      await login(loginValues);
      navigate(from, { replace: true });
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateRegister(registerValues);
    setRegisterErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }
    try {
      setIsSubmitting(true);
      setSubmitError("");
      await register(registerValues);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthRedirect>
      <div className="auth-page">
        <div className="auth-layout">
          <section className="auth-hero smart-campus-hero">
            <div className="hero-copy-block">
              <p className="eyebrow">Smart Campus Ethiopia</p>
              <h1>School of Computing website for students, instructors, registration, and academic follow-up.</h1>
              <p className="auth-copy">
                Smart Campus is a user-friendly computing campus portal. Students register, check
                grades, follow notices, and review course progress. Instructors manage attendance,
                grades, and module updates in one place.
              </p>
            </div>

            <div className="website-story">
              {campusServices.map((service) => (
                <div key={service.title}>
                  <strong>{service.title}</strong>
                  <span>{service.detail}</span>
                </div>
              ))}
            </div>

            <div className="demo-accounts">
              <p className="eyebrow">Demo access</p>
              <div className="demo-grid">
                <div>
                  <strong>Admin</strong>
                  <span>`admin@smartcampus.edu.et`</span>
                  <span>`admin123`</span>
                </div>
                <div>
                  <strong>Instructor</strong>
                  <span>`instructor@smartcampus.edu.et`</span>
                  <span>`teach123`</span>
                </div>
                <div>
                  <strong>Student</strong>
                  <span>`student@smartcampus.edu.et`</span>
                  <span>`learn123`</span>
                </div>
              </div>
            </div>
          </section>

          <section className="auth-panel">
            <div className="auth-tabs" role="tablist" aria-label="Authentication modes">
              <button
                type="button"
                className={`auth-tab ${mode === "login" ? "active" : ""}`}
                onClick={() => setMode("login")}
              >
                Sign in
              </button>
              <button
                type="button"
                className={`auth-tab ${mode === "register" ? "active" : ""}`}
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </div>

            {mode === "login" ? (
              <form className="auth-form" onSubmit={handleLoginSubmit}>
                <div>
                  <p className="eyebrow">Welcome back</p>
                  <h2>Enter Smart Campus</h2>
                  <p>Use your own email, your own password, and the correct role.</p>
                </div>
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={loginValues.email}
                  onChange={handleLoginChange}
                  placeholder="student@smartcampus.edu.et"
                  error={loginErrors.email}
                />
                <FormField
                  label="Password"
                  name="password"
                  type="password"
                  value={loginValues.password}
                  onChange={handleLoginChange}
                  placeholder="Enter your private password"
                  error={loginErrors.password}
                />
                <FormField
                  label="Role"
                  name="role"
                  as="select"
                  value={loginValues.role}
                  onChange={handleLoginChange}
                  options={[
                    { value: "Admin", label: "Admin" },
                    { value: "Instructor", label: "Instructor" },
                    { value: "Student", label: "Student" },
                  ]}
                />
                {submitError ? <div className="form-alert">{submitError}</div> : null}
                <button className="primary-button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Signing in..." : "Open dashboard"}
                </button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleRegisterSubmit}>
                <div>
                  <p className="eyebrow">New registration</p>
                  <h2>Create your campus account</h2>
                  <p>Students and instructors can create personal computing-campus accounts here.</p>
                </div>
                <FormField
                  label="Full name"
                  name="name"
                  value={registerValues.name}
                  onChange={handleRegisterChange}
                  placeholder="Mulugeta Desta"
                  error={registerErrors.name}
                />
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={registerValues.email}
                  onChange={handleRegisterChange}
                  placeholder="mulugeta@smartcampus.edu.et"
                  error={registerErrors.email}
                />
                <FormField
                  label="Password"
                  name="password"
                  type="password"
                  value={registerValues.password}
                  onChange={handleRegisterChange}
                  placeholder="Create a strong password"
                  error={registerErrors.password}
                />
                <FormField
                  label="Role"
                  name="role"
                  as="select"
                  value={registerValues.role}
                  onChange={handleRegisterChange}
                  options={[
                    { value: "Student", label: "Student" },
                    { value: "Instructor", label: "Instructor" },
                  ]}
                />
                {registerValues.role === "Student" ? (
                  <>
                    <FormField
                      label="Program"
                      name="program"
                      as="select"
                      value={registerValues.program}
                      onChange={handleRegisterChange}
                      options={[
                        { value: "Software Engineering", label: "Software Engineering" },
                        { value: "Computer Science", label: "Computer Science" },
                        { value: "Information Systems", label: "Information Systems" },
                        { value: "Cyber Security", label: "Cyber Security" },
                      ]}
                    />
                    <FormField
                      label="Year level"
                      name="year"
                      as="select"
                      value={registerValues.year}
                      onChange={handleRegisterChange}
                      options={[
                        { value: "100", label: "Year 1" },
                        { value: "200", label: "Year 2" },
                        { value: "300", label: "Year 3" },
                        { value: "400", label: "Year 4" },
                      ]}
                    />
                  </>
                ) : null}
                {submitError ? <div className="form-alert">{submitError}</div> : null}
                <button className="primary-button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Register account"}
                </button>
              </form>
            )}

            <div className="auth-side-note">
              <h3>About this website</h3>
              <p>
                This frontend is designed for a School of Computing campus website with simple
                flows, role-based access, registration, and room for backend growth.
              </p>
              <Link to="/campus" className="text-link">
                View campus services after sign in
              </Link>
            </div>
          </section>
        </div>

        <section className="public-strip">
          <div className="public-strip-inner">
            <article className="info-panel compact-panel">
              <h3>About Smart Campus</h3>
              <p>
                Built for Ethiopian higher-education computing programs with user-friendly flows,
                practical course support, and clean modular UI components.
              </p>
            </article>
            <article className="info-panel compact-panel">
              <h3>Latest campus notices</h3>
              <div className="notice-stack">
                {campusNotices.map((notice) => (
                  <div key={notice.title} className="notice-item">
                    <strong>{notice.title}</strong>
                    <p>{notice.content}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
        <div className="public-footer-wrap">
          <Footer />
        </div>
      </div>
    </AuthRedirect>
  );
}

export default LoginPage;
