import React from "react";

const CustomerForm = () => {
  return (
    <div>
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label>Name</label>

          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label>Phone</label>

          <input
            type="text"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            className="w-full border rounded-lg p-3"
          />
        </div>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Save Customer
        </button>
      </form>
    </div>
  );
};

export default CustomerForm;
