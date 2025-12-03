import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import FormComponent from "./FormComponent";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [postResponse, setPostResponse] = useState("");

  const navigate = useNavigate();

  // handlers
  const handleOnChange = (e) => {
    setFormData((prevData) => {
      return { ...prevData, [e.target.name]: e.target.value };
    });
  };

  const handleOnLogin = async () => {
    try {
      const response = await axios.post("http://localhost:3000/login", {
        ...formData,
      });

      setPostResponse(response.data.message);

      if (response.status === 200) {
        Cookies.set("jwt-authorization", response.data.token);
        navigate("/contacts");
      }
    } catch (error) {
      setPostResponse(
        error.response.data.message || "Error have occour on login"
      );
    }
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    handleOnLogin();
    setFormData({ username: "", password: "" });
  };

  return (
    <div>
      <FormComponent
        handleOnChange={handleOnChange}
        handleOnSubmit={handleOnSubmit}
        formData={formData}
        postResponse={postResponse}
        currentPage={"login"}
        nextPage={"register"}
      />
    </div>
  );
}
