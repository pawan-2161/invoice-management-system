import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
    Bell,
    Settings,
    User,
    KeyRound,
    LogOut,
    ChevronDown,
} from "lucide-react";

import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../../redux/authSlice";
import UserAvatar from "../common/UserAvatar";

export default function Navbar() {
    const { user } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <header className="h-16 bg-white border-b px-6 flex justify-between items-center">

            <h1 className="text-xl font-bold">
                Dashboard
            </h1>

            <div className="flex items-center gap-5">

                <Bell className="cursor-pointer text-gray-600" />

                <Menu as="div" className="relative">

                    <MenuButton className="flex items-center gap-3">

                        <UserAvatar user={user} />

                        <div className="text-left">

                            <h2 className="font-semibold">

                                {user?.username}

                            </h2>

                            <p className="text-xs text-gray-500">

                                {user?.role}

                            </p>

                        </div>

                        <ChevronDown size={18} />

                    </MenuButton>

                    <MenuItems className="absolute right-0 mt-3 w-72 bg-white rounded-xl shadow-lg border p-2">

                        <div className="px-3 py-3 border-b">

                            <h3 className="font-semibold">

                                {user?.username}

                            </h3>

                            <p className="text-sm text-gray-500">

                                {user?.email}

                            </p>

                        </div>

                        <MenuItem>
                            <button onClick={() => navigate("/profile")} 
                                className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                            >
                                <User size={18} />
                                My Profile
                            </button>
                        </MenuItem>

                        <MenuItem>
                            <button onClick={() => navigate("/change-password")} 
                                className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                            >
                                <KeyRound size={18} />
                                Change Password
                            </button>
                        </MenuItem>

                        <MenuItem>
                            <button onClick={() => navigate("/settings")} 
                                className="w-full flex items-center gap-3 p-3 hover:bg-gray-100 rounded-lg"
                            >
                                <Settings size={18} />
                                Settings
                            </button>
                        </MenuItem>

                        <hr className="my-2" />

                        <MenuItem>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 p-3 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </MenuItem>

                    </MenuItems>

                </Menu>

            </div>

        </header>
    );
}