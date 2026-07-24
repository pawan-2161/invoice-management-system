import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import { createProduct } from "../../services/productService";

const CreateProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    selling_price: "",
    cost_price: "",
    stock: "",
    description: "",
    image: null,
    is_active: true,
  });
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Product Name Required");
      return;
    }

    if (!formData.selling_price) {
      toast.error("Price Required");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      await createProduct(data);

      toast.success("Product Created Successfully");

      navigate("/products");
    } catch (error) {
      console.error(error);

      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return;
  <div>
    return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Create Product</h1>

      <form onSubmit={handleSubmit}>
        {/* Product form fields go here */}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          {loading ? "Saving..." : "Create Product"}
        </button>
      </form>
    </div>
    );
  </div>;
};

export default CreateProduct;
