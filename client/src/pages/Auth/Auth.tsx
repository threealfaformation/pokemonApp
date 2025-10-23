import React, { useState } from "react";
import { instanceapiprovide } from "../../services/api";
import { useNavigate } from "react-router-dom";
import { saveUserData } from "../../utils/Authhelper";
const Auth: React.FC = () => {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [signin, setsignin] = useState(true);

  const nav = useNavigate();

  const authsubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const data = { username, password }
      const res = signin
        ? await instanceapiprovide.signin(data)
        : await instanceapiprovide.signup(data);
      saveUserData(res.token, res.user);
      nav("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <h1> {signin ? "signin" : "signup"}</h1>

      <form onSubmit={authsubmit}>
        <input
          type="text"
          placeholder="username"
          onChange={(e) => {
            setusername(e.target.value);
          }}
        />
        <input
          type="password"
          placeholder="password"
          onChange={(e) => {
            setpassword(e.target.value);
          }}
        />

        <button type="submit"> {signin ? "signin" : "signup"}</button>
      </form>

      <button
        onClick={() => {
          setsignin(!signin);
        }}
      >
        {" "}
        {signin ? "siwtch to signup" : "switch to signin"}{" "}
      </button>
    </>
  );
};

export default Auth;
