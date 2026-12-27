import AddUserForm from "@/components/form-controls/add-userForm";
import ButtonPrimary from "@/components/ui/buttons/button-primary";
import TitleComponent from "@/components/ui/title/title-component";
import type { AdminDashboard } from "@/types/auth";
import { useState } from "react";
import { FaUserPlus } from "react-icons/fa";
import { FaUserEdit } from "react-icons/fa";

export default function UserComponent({ users }: { users: AdminDashboard["users"] }) {
    const [ addUser, setAddUser] = useState(false);

    return <>
        <div className="flex min-h-16 items-center justify-between px-4">
                <TitleComponent className="text-4xl">Usuarios</TitleComponent>
                <div className="flex h-full items-center gap-2">
                    <ButtonPrimary className="text-white hover:bg-amber-500 py-2 bg-amber-700" onClick={() => setAddUser(!addUser)}>
                        <FaUserPlus aria-hidden="true" className="size-5" />
                        <span className="sr-only">Agregar usuario</span>
                    </ButtonPrimary>
                    <ButtonPrimary className="text-white hover:bg-amber-500 py-2 bg-amber-700">
                        <FaUserEdit aria-hidden="true" className="size-5" />
                        <span className="sr-only">Editar usuario</span>
                    </ButtonPrimary>
                </div>
            </div>
            {addUser && (
                <AddUserForm onClose={() => setAddUser(false)} />
            )}
            {!addUser && (
                <ul className="mt-6 divide-y divide-ink/20">
                    {users.map((user) => (
                        <li className="py-3" key={user.id}>
                            {user.name} · {user.role === "admin" ? "Administración" : "Cliente"}
                        </li>
                    ))}
                </ul>
            )}
    </>;
}
