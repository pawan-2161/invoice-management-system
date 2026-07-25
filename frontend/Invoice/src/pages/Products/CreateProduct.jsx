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
    image: "",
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

      Object.entries(formData).forEach(([key, value]) => {
        if (key === "image") {
          if (value instanceof File) {
            data.append("image", value);
          }
        } else if (value !== null && value !== "") {
          data.append(key, value);
        }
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

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create Product</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Product Name"
          className="w-full border rounded-lg p-3"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Selling Price"
          className="w-full border rounded-lg p-3"
          value={formData.selling_price}
          onChange={(e) =>
            setFormData({
              ...formData,
              selling_price: e.target.value,
            })
          }
        />
        <input
          type="file"
          onChange={(e) =>
            setFormData({
              ...formData,
              image: e.target.files[0],
            })
          }
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          {loading ? "Saving..." : "Create Product"}
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
