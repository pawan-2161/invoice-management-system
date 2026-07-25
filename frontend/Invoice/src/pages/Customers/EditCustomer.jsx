import React from "react";

const EditCustomer = () => {
  useEffect(() => {
    loadCustomer();
  }, []);

  const loadCustomer = async () => {
    const response = await updateCustomer(id, formData);

    toast.success("Customer Updated Successfully");

    setFormData(response.data);
  };

  return <div></div>;
};

export default EditCustomer;
