import React from 'react'

const ProductForm = () => {

    <ProductForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        loading={loading}
        categories={categories}
    />
  return (
    <form onSubmit={onSubmit} className="space-y-5">

    <div>
        <label>Product Name</label>

        <input
            type="text"
            className="w-full border rounded-lg p-3"
        />
    </div>

    <div>
        <label>Selling Price</label>

        <input
            type="number"
            className="w-full border rounded-lg p-3"
        />
    </div>

    <button
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
    >
        Save Product
    </button>

</form>
  )
}

export default ProductForm
