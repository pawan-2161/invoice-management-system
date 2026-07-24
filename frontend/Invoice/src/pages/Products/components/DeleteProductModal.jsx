import React from "react";

const DeleteProductModal = () => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white rounded-xl p-6 w-96">
        <h2 className="text-xl font-bold">Delete Product</h2>

        <p className="mt-3">Are you sure?</p>

        <div className="flex justify-end gap-3 mt-6">
          <button>Cancel</button>

          <button className="bg-red-600 text-white px-4 py-2 rounded">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteProductModal;
