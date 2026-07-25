import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setProducts, setLoading, setError } from "../../redux/productSlice";

import { getProducts } from "../../services/productService";

export default function ProductList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const { products, loading } = useSelector((state) => state.product);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const loadProducts = async () => {
    try {
      dispatch(setLoading(true));

      const response = await getProducts({
        search,
      });

      dispatch(setProducts(response.data.results || response.data));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Product Management</h1>
      <div className="flex justify-between items-center mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Product..."
          className="border rounded-lg p-2 w-80"
        />

        <button
          onClick={() => navigate("/products/create")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          + Add Product
        </button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>

              <th>Price</th>

              <th>Stock</th>

              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="p-3">{product.name}</td>

                <td>₹ {product.selling_price}</td>

                <td>{product.stock}</td>

                <td>
                  {product.stock > 0 ? (
                    <span className="text-green-600 font-semibold">
                      In Stock
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">
                      Out of Stock
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
