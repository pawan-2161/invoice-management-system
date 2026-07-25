import React from "react";

const DeleteCustomerModal = () => {
  return (
    <div>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-6 w-96">
          <h2 className="text-xl font-bold">Delete Customer</h2>

          <p className="mt-3">Are you sure you want to delete this customer?</p>

          <div className="flex justify-end gap-3 mt-6">
            <button className="border px-4 py-2 rounded">Cancel</button>

            <button className="bg-red-600 text-white px-4 py-2 rounded">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteCustomerModal;
