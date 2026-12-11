import { useState } from "react";
import { Building2, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser, changePassword } from "../api/api";
import hostel_logo from "../assets/images/hostelmateicon.png";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(formData.email, formData.password);
      if (data.user.mustChangePassword) {
        login(data.token, data.user);
        setMustChangePassword(true);
        return;
      }
      login(data.token, data.user);
      navigate(data.user.role === "admin" ? "/admin" : "/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await changePassword(formData.password, newPassword);
      navigate("/home");
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <div id="icon-wrapper">
          <img src={hostel_logo} alt="Hostel Logo" />
        </div>
        <h2>HostelMate</h2>
        <p className="subtitle">Your smart hostel companion</p>
      </div>

      <div className="auth-card">
        <h1 id="login-title">Log in to HostelMate</h1>

        {error && <div className="error-message">{error}</div>}

        {mustChangePassword ? (
          <form className="auth-form" onSubmit={handlePasswordChange}>
            <p>
              Your administrator issued a temporary password. Choose a new
              password to continue.
            </p>
            <div className="input-group">
              <label>New Password</label>
              <input
                type="password"
                minLength={8}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Saving..." : "Change Password"}
            </button>
          </form>
        ) : (
          <>
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" size={18} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <Lock className="input-icon" size={18} />
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Processing..." : "Login"}
              </button>
            </form>
          </>
        )}
      </div>

      <p className="footer-text">
        "Students: use the login credentials provided by hostel administration."
      </p>
    </div>
  );
};

export default LoginPage;
