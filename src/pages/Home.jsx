import React from "react";
import { useNavigate } from "react-router-dom";

const Home = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();  // ✅ stops page reload
    console.log(user);
    navigate("/quiz");   // ✅ still works
  };

  return (
    <div>
      <h1 className="mb-5">Welcome to Quiz App...!</h1>

      <form onSubmit={handleSubmit}>
        <section>
          <label htmlFor="name">Name: </label>
          <input
            className="border border-gray-600 p-1 mb-2"
            type="text"
            placeholder="Name"
            name="name"
            required
            value={user} // ✅ controlled input
            onChange={(e) => setUser(e.target.value)}
          /> 
          <br />
        </section>

        <button disabled={user.length === 0} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Home;
