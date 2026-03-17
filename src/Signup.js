import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="box">
      <h2>Create your PopX account</h2>

      <label>Full Name</label>
      <input type="text" />

      <label>Phone number</label>
      <input type="text" />

      <label>Email address</label>
      <input type="text" />

      <label>Password</label>
      <input type="password" />

      <label>Company name</label>
      <input type="text" />

      <p>Are you an Agency?</p>

      <div className="radio">
        <label><input type="radio" name="agency" /> Yes</label>
        <label><input type="radio" name="agency" /> No</label>
      </div>

      <button className="btn-primary" onClick={() => navigate("/profile")}>
        Create Account
      </button>
    </div>
  );
}

export default Signup;