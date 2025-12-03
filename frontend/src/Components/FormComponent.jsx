import { useNavigate } from "react-router-dom";
export default function FormComponent({
  formData,
  postResponse,
  handleOnSubmit,
  handleOnChange,
  currentPage,
  nextPage,
}) {
  const navigate = useNavigate();
  return (
    <div>
      <h1>{currentPage}</h1>
      <form onSubmit={handleOnSubmit}>
        <label htmlFor="username">username: </label>
        <input
          type="text"
          name="username"
          id="username"
          onChange={handleOnChange}
          value={formData.username}
        />
        <label htmlFor="password">password: </label>
        <input
          type="password"
          name="password"
          id="password"
          onChange={handleOnChange}
          value={formData.password}
        />
        <button>Submit</button>
      </form>
      <p>{postResponse}</p>
      <button
        onClick={() => navigate(`/${nextPage === "login" ? "" : "register"}`)}
      >
        {nextPage === "login" ? "Go to login page" : "Go to register page"}
      </button>
    </div>
  );
}
