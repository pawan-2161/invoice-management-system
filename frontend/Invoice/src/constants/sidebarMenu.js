import {
    LayoutDashboard,
    Users,
    Package,
    FileText,
    CreditCard,
    Settings,
} from "lucide-react";

export const sidebarMenu = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Customers",
        path: "/customers",
        icon: Users,
    },
    {
        title: "Products",
        path: "/products",
        icon: Package,
    },
    {
        title: "Invoices",
        path: "/invoices",
        icon: FileText,
    },
    {
        title: "Payments",
        path: "/payments",
        icon: CreditCard,
    },
    {
        title: "Settings",
        path: "/settings",
        icon: Settings,
    },
    {
    title: "Invoices",
    icon: FileText,
    path: "/invoices",
    },
];