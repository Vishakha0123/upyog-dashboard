export default function TenantFilter({
  tenants,
  selectedTenant,
  setSelectedTenant,
}) {
  return (
    <select
      value={selectedTenant}
      onChange={(e) =>
        setSelectedTenant(e.target.value)
      }
      className="
      bg-[#1e293b]
      text-white
      px-5
      py-3
      rounded-2xl
      border
      border-gray-700
      outline-none
      "
    >
      {tenants.map((tenant) => (
        <option key={tenant} value={tenant}>
          {tenant}
        </option>
      ))}
    </select>
  );
}