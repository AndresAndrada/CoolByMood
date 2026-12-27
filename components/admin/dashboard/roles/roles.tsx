export default function RolesComponent({ admins, customers }: { admins: number; customers: number }) {
  return (
    <>
     <h1 className="font-display text-4xl">Roles</h1>
      <ul className="mt-6 divide-y divide-ink/20">
        <li className="py-3">
          <h2 className="font-bold">Administración: {admins}</h2>
          <p>Puede acceder al panel de estadísticas y a Usuarios, Productos, Órdenes y Roles.</p>
        </li>
        <li className="py-3">
          <h2 className="font-bold">Cliente: {customers}</h2>
          <p>Puede ver y editar su propio perfil. No tiene acceso al panel de administración.</p>
        </li>
      </ul>
    </>
  );
}