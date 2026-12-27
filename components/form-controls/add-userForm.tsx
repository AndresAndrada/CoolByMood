import ButtonPrimary from "../ui/buttons/button-primary";

export default function AddUserForm({ onClose }: { onClose: () => void }) {
    return (
        <form className="space-y-4">
            <div className="flex items-center gap-2">
                <label htmlFor="name" className="sr-only">Nombre y Apellido</label>
                <input
                    id="name"
                    type="text"
                    className="w-full border border-ink/20 rounded-md p-2"
                    placeholder="Nombre"
                />
            </div>
            <div className="flex items-center gap-2">
                <label htmlFor="user" className="sr-only">Usuario</label>
                <input
                    id="user"
                    type="text"
                    className="w-full border border-ink/20 rounded-md p-2"
                    placeholder="Usuario"
                />
            </div>
            <div className="flex items-center gap-2">
                <label htmlFor="user" className="sr-only">Email</label>
                <input
                    id="email"
                    type="email"
                    className="w-full border border-ink/20 rounded-md p-2"
                    placeholder="Email"
                />
            </div>
            <div className="flex items-center gap-2">
                <label htmlFor="role" className="sr-only">Rol</label>
                <select
                    id="role"
                    className="w-full border border-ink/20 rounded-md p-2"
                    aria-label="Rol"
                >
                    <option value="admin">Admistrador</option>
                    <option value="user">Cliente</option>
                </select>
            </div>
            <div className="flex items-center gap-2">
                <ButtonPrimary onClick={onClose} className="text-white py-2">Agregar Ususario</ButtonPrimary>
                <ButtonPrimary onClick={onClose} className="text-white py-2 bg-red-600">Cancelar</ButtonPrimary>
            </div>
        </form>
    );
}