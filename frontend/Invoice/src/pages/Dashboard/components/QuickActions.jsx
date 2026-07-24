import { PlusCircle, Package, Users, FileText } from "lucide-react";

export default function QuickActions() {

    const actions = [

        {
            title: "New Product",
            icon: Package,
        },

        {
            title: "New Customer",
            icon: Users,
        },

        {
            title: "Create Invoice",
            icon: FileText,
        },

    ];

    return (

        <div className="bg-white rounded-xl shadow-md p-5">

            <h2 className="font-bold mb-5">

                Quick Actions

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {

                    actions.map((action) => {

                        const Icon = action.icon;

                        return (

                            <button

                                key={action.title}

                                className="border rounded-xl p-5 hover:bg-blue-600 hover:text-white transition"

                            >

                                <Icon className="mx-auto mb-2"/>

                                {action.title}

                            </button>

                        );

                    })

                }

            </div>

        </div>

    );

}