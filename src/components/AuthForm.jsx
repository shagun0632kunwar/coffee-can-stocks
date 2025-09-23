import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const AuthForm = ({ type }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter email and passwrod");
      return;
    }
    localStorage.setItem(
      "user",
      JSON.stringify({ emailInput: email, passwordInput: password })
    );
    navigate("/dashboard");
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-80 mb-3"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          {type == "login" ? "Login" : "SignUp"}
        </h2>
        <div>
          <label className="font-bold mb-2">UserName</label>
          <br></br>
          <input
            className="border rounded bg-blue-50 p-1 w-full mb-3 focus:border-1 focus:border-blue-50"
            type="email"
            value={email}
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          ></input>
        </div>
        <div>
          <label className="font-bold mb-2">Password</label>
          <br></br>
          <input
            className="border rounded bg-blue-50 p-1 w-full mb-3 focus:border-1 focus:border-blue-50"
            type="password"
            value={password}
            placeholder="password"
            onChange={(e) => setPassword(e.target.value)}
          ></input>
        </div>
        <div className="flex justify-center">
          <button
            className="bg-blue-800 border rounded p-1 pl-5 pr-5 text-white hover:bg-blue-950"
            type="submit"
          >
            {type == "login" ? "Login" : "SignUp"}
          </button>
        </div>
      </form>
      {type === "login" ? (
        <p className="hover:font-bold">
          Don't have an account - <Link to="/signuppage">Sign Up</Link>
        </p>
      ) : (
        <p className="hover:font-bold">
          Already have an account - <Link to="/login">Sign In</Link>
        </p>
      )}
    </div>
  );
};
export default AuthForm;
