import React from 'react'

export default function UserAvatar({ user }) {
    const name = user?.username || "U";

    const initials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    return (
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
            {initials}
        </div>
    );
}
