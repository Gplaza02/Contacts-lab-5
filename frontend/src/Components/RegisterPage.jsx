import axios from "axios";
import { useState } from "react";
import FormComponent from "./FormComponent";
import { useNavigate } from "react-router-dom";

export default function RegsiterPage() {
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

  const handleOnRegister = async () => {
    try {
      const response = await axios.post("http://localhost:3000/register", {
        ...formData,
      });
      setPostResponse(response.data.message);
      navigate("/");
    } catch (error) {
      setPostResponse(error.response.data.message || "Cannot add username");
    }
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    handleOnRegister();
    setFormData({ username: "", password: "" });
  };

  return (
    <div>
      <FormComponent
        formData={formData}
        postResponse={postResponse}
        handleOnChange={handleOnChange}
        handleOnSubmit={handleOnSubmit}
        currentPage="Register"
        nextPage="login"
      />
    </div>
  );
}
