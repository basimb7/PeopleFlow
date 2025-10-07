import { RoleSelector } from "../RoleSelector";

export default function RoleSelectorExample() {
  const handleSelectRole = (role: "employee" | "admin") => {
    console.log("Selected role:", role);
  };

  return <RoleSelector onSelectRole={handleSelectRole} />;
}
