export function extractAllStaff(department, result = []) {
  if (!department) return result;

  // 1. Додаємо менеджера (якщо об'єкт існує та не порожній)
  if (department.manager && Object.keys(department.manager).length > 0) {
    result.push({
      ...department.manager,
      deptId: department._id,
      deptName: department.name,
      role: "manager",
    });
  }

  // 2. Додаємо працівників зі штату
  if (Array.isArray(department.staff)) {
    department.staff.forEach((emp) => {
      result.push({
        ...emp,
        deptId: department._id,
        deptName: department.name,
        role: "staff",
      });
    });
  }

  // 3. Рекурсивно проходимо по всіх вкладених subDepartments
  if (Array.isArray(department.subDepartments)) {
    department.subDepartments.forEach((subDept) => {
      extractAllStaff(subDept, result);
    });
  }

  return result;
}
