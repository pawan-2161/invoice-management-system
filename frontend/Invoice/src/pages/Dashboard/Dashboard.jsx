import {
    IndianRupee,
    FileText,
    Users,
    Package,
} from "lucide-react";

import DashboardCard from "./components/DashboardCard";
import QuickActions from "./components/QuickActions";
import RecentInvoices from "./components/RecentInvoices";
import LowStockProducts from "./components/LowStockProducts";
import RecentCustomers from "./components/RecentCustomers";

export default function Dashboard() {

    return (

        <div className="space-y-6">

            <h1 className="text-3xl font-bold">

                Welcome Back 👋

            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

                <DashboardCard

                    title="Revenue"

                    value="₹1,20,000"

                    icon={IndianRupee}

                    color="bg-green-600"

                />

                <DashboardCard

                    title="Invoices"

                    value="80"

                    icon={FileText}

                    color="bg-blue-600"

                />

                <DashboardCard

                    title="Customers"

                    value="35"

                    icon={Users}

                    color="bg-orange-500"

                />

                <DashboardCard

                    title="Products"

                    value="120"

                    icon={Package}

                    color="bg-purple-600"

                />

            </div>

            <QuickActions/>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                <RecentInvoices/>

                <LowStockProducts/>

            </div>

            <RecentCustomers/>

        </div>

    );

}