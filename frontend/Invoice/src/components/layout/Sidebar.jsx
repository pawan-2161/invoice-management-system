import { NavLink } from "react-router-dom";
import { sidebarMenu } from "../../constants/sidebarMenu";


export default function Sidebar() {

    return (
        <div className="w-64 h-screen bg-slate-900 text-white">
            <div className="text-2xl font-bold p-5">
                Invoice System
            </div>
            <nav>
                {
                    sidebarMenu.map((item) => {
                        const Icon = item.icon;

                        
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className="flex items-center gap-3 p-4 hover:bg-slate-700"
                            >
                                <Icon size={20}/>
                                {item.title}
                            </NavLink>
                        );
                    })
                }
            </nav>
        </div>
    );
}