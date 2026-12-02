import React, { useMemo, useState } from "react";
import { Award, Car, Phone, Search, Shield } from "lucide-react";
import { useGetStructure } from "../hooks/reactQuery";

/**
 * Рекурсивно збирає всіх працівників (manager + staff) з дерева підрозділів
 */
function getAllEmployees(departments) {
  if (!departments) return [];

  const list = Array.isArray(departments)
    ? departments
    : Array.isArray(departments?.data)
      ? departments.data
      : [departments];

  const employees = [];
  const seenIds = new Set();

  const normalizePerson = (person, dept, isManager) => {
    if (!person || typeof person !== "object") return null;

    const fullName =
      person.name?.trim() ||
      [person.firstName, person.lastName].filter(Boolean).join(" ").trim();

    const position = person.position?.trim() || "";
    const deptName = dept?.name?.trim() || "";

    if (!fullName && !position && !deptName) return null;

    const id =
      person.id ||
      (person._id ? String(person._id) : null) ||
      `${dept?._id || dept?.name || "dept"}-${isManager ? "mgr" : "stf"}-${fullName}-${employees.length}`;

    if (seenIds.has(id)) return null;
    seenIds.add(id);

    return {
      id,
      name: fullName || "Без імені",
      position: position || "Посаду не вказано",
      deptName: deptName || "Без відділу",
      phone: person.phone || "",
      photo: person.photo || "",
      isManager: Boolean(isManager),
      hasCar: Boolean(person.hasCompanyCar ?? person.hasCar),
    };
  };

  const traverse = (dept) => {
    if (!dept || typeof dept !== "object") return;

    if (dept.manager) {
      const mgr = normalizePerson(dept.manager, dept, true);
      if (mgr) employees.push(mgr);
    }

    if (Array.isArray(dept.staff)) {
      for (const member of dept.staff) {
        const emp = normalizePerson(member, dept, false);
        if (emp) employees.push(emp);
      }
    }

    if (Array.isArray(dept.subDepartments)) {
      for (const subDept of dept.subDepartments) {
        traverse(subDept);
      }
    }
  };

  for (const item of list) {
    traverse(item);
  }

  return employees;
}

const EmployerStructure = () => {
  const [search, setSearch] = useState("");

  const { data: structureData, isLoading, isError, error } = useGetStructure();

  const allEmployees = useMemo(
    () => getAllEmployees(structureData?.data ?? structureData),
    [structureData],
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return allEmployees;

    return allEmployees.filter(
      (e) =>
        e.name.toLowerCase().includes(query) ||
        e.position.toLowerCase().includes(query) ||
        e.deptName.toLowerCase().includes(query),
    );
  }, [allEmployees, search]);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto py-10 px-6 text-center text-slate-400 font-medium">
        Завантаження реєстру персоналу...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-6xl mx-auto py-10 px-6 text-center text-red-500 font-medium">
        Помилка завантаження даних: {error?.message || "невідома помилка"}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div className="text-left">
          <h2 className="text-3xl font-black text-slate-800 uppercase italic">
            Реєстр персоналу
          </h2>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">
            Загальна кількість: {allEmployees.length}
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Пошук за іменем, посадою або відділом..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm outline-none focus:ring-2 focus:ring-[#ffed00]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center text-slate-400 font-medium">
          Працівників за заданим запитом не знайдено.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((emp) => (
            <div
              key={emp.id}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group flex items-start gap-4 text-left"
            >
              {emp.photo ? (
                <img
                  src={emp.photo}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-50 group-hover:border-[#ffed00] transition-colors shrink-0"
                  alt={emp.name}
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 font-black flex items-center justify-center border-2 border-slate-50 group-hover:border-[#ffed00] transition-colors shrink-0 uppercase">
                  {emp.name.slice(0, 2)}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-black text-slate-800 text-sm truncate uppercase tracking-tighter">
                    {emp.name}
                  </p>
                  {emp.isManager && (
                    <Award size={14} className="text-[#0054a6] shrink-0" />
                  )}
                </div>

                <p className="text-[10px] font-bold text-[#0054a6] uppercase mb-2 truncate">
                  {emp.position}
                </p>

                <div className="flex flex-col gap-1 text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                  <span className="flex items-center gap-1.5 truncate">
                    <Shield size={10} className="text-slate-300 shrink-0" />
                    <span className="truncate">{emp.deptName}</span>
                  </span>

                  {emp.phone && (
                    <span className="flex items-center gap-1.5">
                      <Phone size={10} className="text-slate-300 shrink-0" />
                      {emp.phone}
                    </span>
                  )}

                  {emp.hasCar && (
                    <span className="flex items-center gap-1.5 text-green-600">
                      <Car size={10} className="shrink-0" /> Службове авто
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployerStructure;
