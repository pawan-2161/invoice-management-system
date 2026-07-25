import React from "react";

const CreateCustomer = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    company_name: "",
    email: "",
    phone: "",
    gst_number: "",
    customer_type: "Business",
    address: "",
    city: "",
    state: "",
    pincode: "",
    is_active: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createCustomer(formData);

      toast.success("Customer Created Successfully");

      navigate("/customers");
    } catch (error) {
      toast.error("Failed to create customer");
    } finally {
      setLoading(false);
    }
  };

  return <div></div>;
};

export default CreateCustomer;
