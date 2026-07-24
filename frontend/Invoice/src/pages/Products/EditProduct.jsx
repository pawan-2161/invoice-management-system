import React from "react";

const EditProduct = () => {
  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    const response = await updateProduct(id, formData);

    setFormData(response.data);
  };

  return <div></div>;
};

export default EditProduct;
