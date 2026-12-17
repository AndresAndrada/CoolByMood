import { ReactNode } from "react";

export default function AdminPage({ children }: { children: ReactNode }) {
  return (
    <div className="bg-paper p-4 rounded-md shadow-md">
      {children}
    </div>
  );
}