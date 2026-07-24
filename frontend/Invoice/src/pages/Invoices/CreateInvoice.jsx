import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

import { getCustomers } from "../../services/customerService";
import { getProducts } from "../../services/productService";
import { createInvoice } from "../../services/invoiceService";

export default function CreateInvoice() {
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [invoice, setInvoice] = useState({
        customer: "",
        invoice_date: new Date().toISOString().split("T")[0],
        due_date: "",
        discount: 0,
        notes: "",
        items: [
                {
                    product: "",
                    quantity: 1,
                    price: 0,
                    tax: 0,
                    total: 0,
                },
            ],
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const customerRes = await getCustomers();
            const productRes = await getProducts();

            setCustomers(customerRes.data);
            setProducts(productRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const addRow = () => {
        setInvoice({
            ...invoice,
            items: [
                ...invoice.items,
                {
                    product: "",
                    quantity: 1,
                    price: 0,
                    tax: 0,
                    total: 0,
                },
            ],
        });
    };

    const removeRow = (index) => {
        if (invoice.items.length === 1) return;

        const rows = [...invoice.items];
        rows.splice(index, 1);

        setInvoice({
            ...invoice,
            items: rows,
        });
    };

    const GST_PERCENT = 18;
        const handleItemChange = (index, field, value) => {
            const rows = [...invoice.items];
            rows[index][field] = value;
            if (field === "product") {
                const selectedProduct = products.find(
                    (p) => p.id === Number(value)
                );
                if (selectedProduct) {
                    const price = Number(selectedProduct.selling_price);
                    const quantity = Number(rows[index].quantity);
                    const subtotal = price * quantity;
                    const tax = subtotal * GST_PERCENT / 100;
                    rows[index].price = price;
                    rows[index].tax = tax;
                    rows[index].total = subtotal + tax;
                }
            }
            if (field === "quantity") {
                const selectedProduct = products.find(
                    (p) => p.id === Number(rows[index].product)
                );
                if (selectedProduct) {
                    const price = Number(selectedProduct.selling_price);
                    const quantity = Number(value);
                    const subtotal = price * quantity;
                    const tax = subtotal * GST_PERCENT / 100;
                    rows[index].price = price;
                    rows[index].tax = tax;
                    rows[index].total = subtotal + tax;
                }
            }
            setInvoice({
                ...invoice,
                items: rows,
            });
        };

        const calculateSummary = () => {
            let subtotal = 0;
            let tax = 0;
            invoice.items.forEach((item) => {
                subtotal += Number(item.price) * Number(item.quantity);
                tax += Number(item.tax);
            });
            const discount = Number(invoice.discount || 0);
            const grandTotal = subtotal + tax - discount;
            return {
                subtotal,
                tax,
                grandTotal,
            };
        };

        
    const handleSubmit = async () => {
            try {
                setLoading(true);
                const payload = {
                    customer: Number(invoice.customer),
                    invoice_date: invoice.invoice_date,
                    due_date: invoice.due_date,
                    discount: Number(invoice.discount || 0),
                    notes: invoice.notes,

                    items: invoice.items.map((item) => ({
                        product: Number(item.product),
                        quantity: Number(item.quantity),
                    })),
                };
                await createInvoice(payload);
                alert("Invoice Created Successfully!");
            } catch (error) {
                console.error(error);
                alert("Something went wrong!");
            } finally {
                setLoading(false);
            }
        };
    const summary = calculateSummary();
    
    return (
        <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-6">
                Create Invoice
            </h2>

            <div className="grid grid-cols-3 gap-5">

                <div>
                    <label className="block mb-2">
                        Customer
                    </label>

                    <select
                        value={invoice.customer}
                        onChange={(e) =>
                            setInvoice({
                                ...invoice,
                                customer: e.target.value,
                            })
                        }
                        className="w-full border rounded-lg p-2"
                    >
                        <option value="">
                            Select Customer
                        </option>

                        {customers.map((customer) => (
                            <option
                                key={customer.id}
                                value={customer.id}
                            >
                                {customer.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block mb-2">
                        Invoice Date
                    </label>

                    <input
                        type="date"
                        value={invoice.invoice_date}
                        onChange={(e) =>
                            setInvoice({
                                ...invoice,
                                invoice_date: e.target.value,
                            })
                        }
                        className="w-full border rounded-lg p-2"
                    />
                </div>

                <div>
                    <label className="block mb-2">
                        Due Date
                    </label>

                    <input
                        type="date"
                        value={invoice.due_date}
                        onChange={(e) =>
                            setInvoice({
                                ...invoice,
                                due_date: e.target.value,
                            })
                        }
                        className="w-full border rounded-lg p-2"
                    />
                </div>

            </div>

            <div className="mt-8">

                <table className="w-full border">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-2 text-left">Product</th>
                            <th className="p-2">Qty</th>
                            <th className="p-2">Price</th>
                            <th className="p-2">GST</th>
                            <th className="p-2">Total</th>
                            <th className="p-2"></th>
                        </tr>
                    </thead>

                    <tbody>

                        {invoice.items.map((item, index) => (

                            <tr key={index}>

                                <td className="p-2">

                                    <select
                                        value={item.product}
                                        onChange={(e) =>
                                            handleItemChange(
                                                index,
                                                "product",
                                                e.target.value
                                            )
                                        }
                                        className="border rounded p-2 w-full"
                                    >
                                        <option value="">
                                            Select Product
                                        </option>

                                        {products.map((product) => (

                                            <option
                                                key={product.id}
                                                value={product.id}
                                            >
                                                {product.name}
                                            </option>

                                        ))}
                                    </select>

                                </td>

                                <td className="p-2">
                                    <td>
                                        ₹ {item.price.toFixed(2)}
                                    </td>
                                    <td>
                                        ₹ {item.tax.toFixed(2)}
                                    </td>
                                    <td className="font-semibold">
                                        ₹ {item.total.toFixed(2)}
                                    </td>
                                </td>

                                <td className="p-2 text-center">

                                    <button
                                        type="button"
                                        onClick={() => removeRow(index)}
                                    >
                                        <Trash2 className="text-red-500" />
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            <div className="mt-5">

                <button
                    type="button"
                    onClick={addRow}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add Product
                </button>

            </div>

            <div className="grid grid-cols-2 gap-5 mt-8">

                <div>

                    <label className="block mb-2">
                        Discount
                    </label>

                    <input
                        type="number"
                        value={invoice.discount}
                        onChange={(e) =>
                            setInvoice({
                                ...invoice,
                                discount: e.target.value,
                            })
                        }
                        className="w-full border rounded-lg p-2"
                    />

                </div>

                <div>

                    <label className="block mb-2">
                        Notes
                    </label>

                    <textarea
                        rows="4"
                        value={invoice.notes}
                        onChange={(e) =>
                            setInvoice({
                                ...invoice,
                                notes: e.target.value,
                            })
                        }
                        className="w-full border rounded-lg p-2"
                    />

                </div>

            </div>

            <div className="mt-8 text-right">
            
                <div className="mt-8 bg-gray-50 rounded-xl p-6">
                    <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>₹ {summary.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                        <span>GST</span>
                        <span>₹ {summary.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                        <span>Discount</span>
                        <span>₹ {Number(invoice.discount).toFixed(2)}</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between text-xl font-bold text-green-600">
                        <span>Grand Total</span>
                        <span>₹ {summary.grandTotal.toFixed(2)}</span>
                    </div>
                </div>

                <button
                    type="button" onClick={handleSubmit} disabled={loading} 
                    className="bg-green-600 text-white px-6 py-3 rounded-lg disabled:opacity-50">
                    {loading ? "Saving..." : "Save Invoice"}
                </button>
            </div>
        </div>  
    );
}