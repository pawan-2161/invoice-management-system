import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCustomers, setLoading } from "../../redux/customerSlice";
import { getCustomers } from "../../services/customerService";

export default function CustomerList() {
  const dispatch = useDispatch();

  const customers = useSelector((state) => state.customer.customers);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      dispatch(setLoading(true));
      const [search, setSearch] = useState("");

      const response = await getCustomers();

      dispatch(setCustomers(response.data.results || response.data));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">Customers</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search Customer..."
        className="border rounded-lg p-2 w-80"
      />
      <table>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>

              <td>{customer.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
