import ButtonPrimary from "@/components/ui/buttons/button-primary";
import type { AdminDashboard } from "@/types/auth";
import { PiPlusCircleDuotone } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";

export default function UserComponent({ users }: { users: AdminDashboard["users"] }) {
    return <>
        <div className="flex min-h-16 items-center justify-between px-4">
                <h1 className="font-display text-4xl">Usuarios</h1>
                <div className="flex h-full items-center gap-2">
                    <ButtonPrimary className="text-white hover:bg-blue-500 py-2">
                        <FaUserPlus className="size-5" />
                    </ButtonPrimary>
                    <ButtonPrimary className="text-white hover:bg-blue-500 py-2">
                        <FaUserEdit className="size-5" />
                    </ButtonPrimary>
                </div>
            </div>
            <ul className="mt-6 divide-y divide-ink/20">
                {users.map((user) => (
                    <li className="py-3" key={user.id}>
                        {user.name} · {user.role === "admin" ? "Administración" : "Cliente"}
                    </li>
                ))}
            </ul>
    </>;
}
