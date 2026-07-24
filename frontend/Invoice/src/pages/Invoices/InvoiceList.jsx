import { useNavigate } from "react-router-dom";

export default function InvoiceList() {

    const navigate = useNavigate();

    return (
        <div className="space-y-6">

            <div className="flex justify-between items-center">

                <h1 className="text-3xl font-bold">
                    Invoice Management
                </h1>

                <button
                    onClick={() => navigate("/invoices/create")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition">
                    + Create Invoice
                </button>

            </div>

            <div className="bg-white rounded-xl shadow p-6">

                <p>No invoices available.</p>

            </div>

        </div>
    );
}