import { TrendingUp } from "lucide-react";

export default function DashboardCard({
    title,
    value,
    icon: Icon,
    color = "bg-blue-600",
}) {
    return (
        <div className="bg-white rounded-xl shadow-md p-5 flex justify-between items-center hover:shadow-xl transition-all">

            <div>
                <p className="text-gray-500 text-sm">
                    {title}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                    {value}
                </h2>
            </div>

            <div className={`${color} p-4 rounded-xl text-white`}>
                <Icon size={30} />
            </div>

        </div>
    );
}