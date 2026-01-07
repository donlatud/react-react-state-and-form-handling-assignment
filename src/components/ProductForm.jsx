import { useState } from "react";

const initialFormData = {
  name: "",
  image: "",
  price: "",
  description: "",
  email: "",
};

function ProductForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const handleFormFieldChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });  
  }

  const validateForm = () => {
    const newErrors = {
      name: "",
      image: "",
      price: "",
      description: "",
      email: "",
    };

    // ตรวจสอบ name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    // ตรวจสอบ image
    if (!formData.image.trim()) {
      newErrors.image = "Image is required.";
    }

    // ตรวจสอบ price
    if (!formData.price.toString().trim()) {
      newErrors.price = "Price is required.";
    } else if (parseFloat(formData.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    // ตรวจสอบ description
    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    // ตรวจสอบ email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Invalid email format.";
      }
    }

    setErrors(newErrors);

    // ตรวจสอบว่ามี error หรือไม่
    const hasErrors = Object.values(newErrors).some(error => error !== "");
    return !hasErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // ถ้าข้อมูลถูกต้อง ให้ submit
      alert(JSON.stringify(formData));
      setFormData(initialFormData);
      setErrors({
        name: "",
        image: "",
        price: "",
        description: "",
        email: "",
      });
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      {/* name input */}
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleFormFieldChange}
          />
        </label>
        {errors.name && <div className="error-message">{errors.name}</div>}
      </div>
      {/* image url input */}
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleFormFieldChange}
          />
        </label>
        {errors.image && <div className="error-message">{errors.image}</div>}
      </div>
      {/* price input */}
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleFormFieldChange}
          />
        </label>
        {errors.price && <div className="error-message">{errors.price}</div>}
      </div>
      {/* description input */}
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleFormFieldChange}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && <div className="error-message">{errors.description}</div>}
      </div>
      {/* users email input */}
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleFormFieldChange}
          />
        </label>
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>
      {/* submit button */}
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
