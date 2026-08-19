import { useState, useEffect } from "react";
import DepartmentCard from "../components/DepartmentCard";
import { useStructureMutation } from "../hooks/reactMutation";
import { saveStructure } from "../services/axiosAPI";
import { useGetCurrentUser, useGetStructure } from "../hooks/reactQuery";
import { useQueryClient } from "@tanstack/react-query";
import Button from "@mui/material/Button";

const StructurePage = () => {
  const queryClient = useQueryClient();
  const [isUpdate, setIsUpdate] = useState(false);
  const changeStructure = useStructureMutation(saveStructure);

  const { data: currentUser } = useGetCurrentUser();
  const { data: structureData, isLoading } = useGetStructure();

  const structure = structureData?.data;

  // Локальна чернетка структури
  const [companyStructure, setCompanyStructure] = useState(null);

  // Синхронізуємо локальний стан з даними з сервера лише якщо не було локальних правок
  useEffect(() => {
    console.log("useeefect");

    if (structure && !isUpdate) {
      setCompanyStructure(structure);
    }
  }, [structure, isUpdate]);

  // Рекурсивне оновлення потрібного вузла (використовуємо _id)
  const updateTree = (node, targetId, callback) => {
    if (!node) return null;

    if (node._id === targetId) {
      return callback(node);
    }

    if (node.subDepartments && node.subDepartments.length > 0) {
      return {
        ...node,
        subDepartments: node.subDepartments.map((sub) =>
          updateTree(sub, targetId, callback),
        ),
      };
    }

    return node;
  };

  // Рекурсивне видалення вузла з дерева
  const removeFromTree = (node, targetId) => {
    if (!node) return null;

    if (node.subDepartments && node.subDepartments.length > 0) {
      return {
        ...node,
        subDepartments: node.subDepartments
          .filter((sub) => sub._id !== targetId)
          .map((sub) => removeFromTree(sub, targetId)),
      };
    }

    return node;
  };

  const handleUpdateDept = (deptId, updatedFields) => {
    setCompanyStructure((prev) =>
      updateTree(prev, deptId, (node) => ({ ...node, ...updatedFields })),
    );
    setIsUpdate(true);
  };

  const handleDeleteDept = (deptId) => {
    console.log("====================================");
    console.log(deptId, "Deleting department");
    console.log("====================================");
    // Якщо видаляємо кореневий відділ
    if (companyStructure?._id === deptId) {
      setCompanyStructure(null);
      setIsUpdate(true);
      return;
    }

    setCompanyStructure((prev) => removeFromTree(prev, deptId));
    setIsUpdate(true);
  };

  const handleAddSubDept = (parentId) => {
    const newDept = {
      // _id: `dept-${Date.now()}`,
      name: "Новий підрозділ",
      manager: null,
      staff: [],
      subDepartments: [],
    };

    // Створення кореневого відділу, якщо структура порожня
    if (!parentId || !companyStructure || !companyStructure._id) {
      setCompanyStructure(newDept);
      // handleSaveStructure(); // Зберігаємо одразу після створення кореневого відділу
      setIsUpdate(true);
      return;
    }
    console.log("====================================");
    console.log(parentId, "companyStructure before adding sub-department");
    console.log("====================================");
    setCompanyStructure((prev) =>
      updateTree(prev, parentId, (node) => ({
        ...node,
        subDepartments: [...(node.subDepartments || []), newDept],
      })),
    );
    setIsUpdate(true);
  };

  const handleSaveStructure = () => {
    if (!currentUser?.data) {
      console.error("Current user data is not available.");
      return;
    }

    const updatedBy = {
      userId: currentUser.data.userId,
      name: currentUser.data.name,
      lastName: currentUser.data.lastName,
      userEmail: currentUser.data.email,
    };

    const payload = {
      data: companyStructure || {},
      updatedBy,
      changeReason: "Оновлення структури",
    };

    console.log("====================================");
    console.log(payload, "Payload for saving structure");
    console.log("====================================");

    changeStructure.mutate(payload, {
      onSuccess: (response) => {
        console.log("Structure saved successfully:", response);
        setIsUpdate(false);
        // Оновлюємо кеш React Query, щоб синхронізувати серверні дані
        queryClient.invalidateQueries(["structure"]);
      },
      onError: (error) => {
        console.error("Error saving structure:", error);
      },
    });
  };

  if (isLoading) {
    return <div className="p-10 text-center">Завантаження структури...</div>;
  }

  return (
    <>
      <div className="relative pb-60 flex justify-center py-20 px-10 overflow-auto">
        <DepartmentCard
          dept={companyStructure}
          onUpdateDept={handleUpdateDept}
          onDeleteDept={handleDeleteDept}
          onAddSubDept={handleAddSubDept}
        />
      </div>

      <Button
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 1000,
          borderRadius: "12px",
          boxShadow: 4,
          backgroundColor: "#63e45f",
          "&:hover": {
            backgroundColor: "#4bc647",
          },
        }}
        disabled={!isUpdate || changeStructure.isPending}
        variant="contained"
        onClick={handleSaveStructure}
      >
        {changeStructure.isPending ? "Збереження..." : "Зберегти"}
      </Button>
    </>
  );
};

export default StructurePage;
