import React from 'react'

const invoices = [
    {
        id:1,
        customer:"Rahul",
        total:12000,
        status:"Paid",
    },
    {
        id:2,
        customer:"Amit",
        total:2500,
        status:"Pending",
    },
];
        export default function RecentInvoices(){
    return(
            <div className="bg-white rounded-xl shadow-md p-5">
            <h2 className="font-bold mb-5">
            Recent Invoices
        </h2>
              <table className="w-full">
        <thead>
        <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
        </tr>
        </thead>
        <tbody>
        {
             invoices.map((invoice)=>(
        <tr
            key={invoice.id}
            className="border-t"
        >
        <td className="py-3">
              #{invoice.id}
        </td>
        <td>
            {invoice.customer}
        </td>
        <td>
         ₹{invoice.total}
        </td>
        <td>
                {invoice.status}
        </td>
        </tr>
             ))
        }
        </tbody>
        </table>
        </div>
    )
        }