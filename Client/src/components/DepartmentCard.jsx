import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Shield,
  Trash2,
  Users,
} from "lucide-react";
import { ObjectId } from "bson";
import EmployeeForm from "./EmployeeForm";
import {
  AssignButton,
  Card,
  CardHeader,
  Container,
  HeaderTitleGroup,
  IconButton,
  ManagerAvatar,
  ManagerCard,
  ManagerName,
  ManagerPosition,
  Section,
  SectionLabel,
  SmallPillButton,
  TitleInput,
  StaffAvatar,
  StaffDeleteButton,
  StaffInfo,
  StaffItem,
  StaffList,
  StaffName,
  StaffPosition,
  ActionsGrid,
  ActionButton,
  AddStaffButton,
  ModalOverlay,
  ModalContent,
  SubDepartmentsWrapper,
  SubDeptContainer,
  VerticalLineTop,
  VerticalLineBranch,
  HorizontalConnector,
  EmptyStateContainer,
  EmptyCard,
  ShieldIconWrapper,
  CardTitle,
  CardText,
  PrimaryButton,
  EmptyStaff,
  SectionHeader,
} from "./DepartmentCard.styled";

const DepartmentCard = ({ dept, onUpdateDept, onDeleteDept, onAddSubDept }) => {
  const [modalType, setModalType] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isExpanded, setIsExpanded] = useState(true);

  // 1. ЗАХИСТ ТА СТВОРЕННЯ ПЕРШОГО ВІДДІЛУ
  if (!dept) {
    return (
      <EmptyStateContainer>
        <EmptyCard>
          <ShieldIconWrapper>
            <Shield size={32} />
          </ShieldIconWrapper>
          <div>
            <CardTitle>Структуру не створено</CardTitle>
            <CardText>
              Додайте головний відділ компанії (Генеральну дирекцію), щоб
              розпочати
            </CardText>
          </div>
          <PrimaryButton onClick={() => onAddSubDept(null)}>
            <Plus size={16} color="#ffed00" />
            Створити головний відділ
          </PrimaryButton>
        </EmptyCard>
      </EmptyStateContainer>
    );
  }

  // 2. ЛОГІКА ОБРОБКИ
  const openEdit = (emp, type) => {
    setEditingEmployee(emp);
    setModalType(type);
  };

  const openAddManager = () => {
    setEditingEmployee(null);
    setModalType("manager");
  };

  const handleSaveEmployee = (data) => {
    if (modalType === "manager") {
      onUpdateDept(dept._id, { manager: data });
    } else if (modalType === "staff_add") {
      onUpdateDept(dept._id, {
        staff: [
          ...(dept.staff || []),
          { ...data, _id: new ObjectId().toString() },
        ],
      });
    } else if (modalType === "staff_edit") {
      onUpdateDept(dept._id, {
        staff: (dept.staff || []).map((s) => (s._id === data._id ? data : s)),
      });
    }
    setModalType(null);
    setEditingEmployee(null);
  };

  const removeStaff = (id) => {
    onUpdateDept(dept._id, {
      staff: (dept.staff || []).filter((s) => s._id !== id),
    });
  };

  return (
    <Container>
      <Card>
        {/* Шапка відділу */}
        <CardHeader>
          <HeaderTitleGroup>
            <Shield size={18} color="#0054a6" style={{ flexShrink: 0 }} />
            <TitleInput
              type="text"
              value={dept.name || ""}
              onChange={(e) => onUpdateDept(dept._id, { name: e.target.value })}
            />
          </HeaderTitleGroup>
          <IconButton onClick={() => onDeleteDept(dept._id)}>
            <Trash2 size={16} />
          </IconButton>
        </CardHeader>

        {/* Секція Керівника */}
        <Section>
          <SectionHeader>
            <SectionLabel>Top Management</SectionLabel>
            <SmallPillButton onClick={() => openEdit(dept.manager, "manager")}>
              {dept.manager ? "Змінити" : "Додати"}
            </SmallPillButton>
          </SectionHeader>

          {dept.manager ? (
            <ManagerCard onClick={() => openEdit(dept.manager, "manager")}>
              <ManagerAvatar
                src={
                  dept.manager.photo ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    dept.manager.name || "Manager",
                  )}&background=0054a6&color=fff`
                }
                alt="Manager"
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <ManagerName>{dept.manager.name}</ManagerName>
                <ManagerPosition>{dept.manager.position}</ManagerPosition>
              </div>
            </ManagerCard>
          ) : (
            <AssignButton onClick={openAddManager}>
              Призначити голову
            </AssignButton>
          )}
        </Section>

        {/* Секція Працівників */}
        <Section $noBorder>
          <SectionHeader>
            <SectionLabel>
              <Users size={12} /> Команда ({dept.staff?.length || 0})
            </SectionLabel>
            <AddStaffButton onClick={() => openEdit(null, "staff_add")}>
              <Plus size={16} />
            </AddStaffButton>
          </SectionHeader>

          <StaffList>
            {dept.staff && dept.staff.length > 0 ? (
              dept.staff.map((emp) => (
                <StaffItem key={emp._id}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      flex: 1,
                      minWidth: 0,
                    }}
                    onClick={() => openEdit(emp, "staff_edit")}
                  >
                    <StaffAvatar
                      src={
                        emp.photo ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          emp.name || "User",
                        )}&background=64748b&color=fff`
                      }
                      alt="Staff"
                    />
                    <StaffInfo>
                      <StaffName>{emp.name}</StaffName>
                      <StaffPosition>{emp.position}</StaffPosition>
                    </StaffInfo>
                  </div>
                  <StaffDeleteButton onClick={() => removeStaff(emp._id)}>
                    <Trash2 size={14} />
                  </StaffDeleteButton>
                </StaffItem>
              ))
            ) : (
              <EmptyStaff>
                <Users size={24} />
                <p>Персонал відсутній</p>
              </EmptyStaff>
            )}
          </StaffList>
        </Section>

        {/* Кнопки Дій */}
        <ActionsGrid>
          <ActionButton
            $textColor="#0054a6"
            $hoverBg="#eff6ff"
            $hasBorder
            onClick={() => onAddSubDept(dept._id)}
          >
            <Plus size={14} color="#ffed00" fill="currentColor" /> Підрозділ
          </ActionButton>
          <ActionButton onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}{" "}
            Схема
          </ActionButton>
        </ActionsGrid>
      </Card>

      {/* Модальне вікно */}
      {modalType && (
        <ModalOverlay>
          <ModalContent>
            <EmployeeForm
              onSave={handleSaveEmployee}
              initialData={editingEmployee}
              onCancel={() => {
                setModalType(null);
                setEditingEmployee(null);
              }}
            />
          </ModalContent>
        </ModalOverlay>
      )}

      {/* Вкладені підрозділи */}
      {isExpanded && dept.subDepartments && dept.subDepartments.length > 0 && (
        <SubDepartmentsWrapper>
          <VerticalLineTop />
          {dept.subDepartments.map((subDept, index) => {
            const isFirst = index === 0;
            const isLast = index === dept.subDepartments.length - 1;
            const hasMultiple = dept.subDepartments.length > 1;

            return (
              <SubDeptContainer key={subDept._id}>
                {hasMultiple && (
                  <HorizontalConnector $isFirst={isFirst} $isLast={isLast} />
                )}
                <VerticalLineBranch />
                <DepartmentCard
                  dept={subDept}
                  onUpdateDept={onUpdateDept}
                  onDeleteDept={onDeleteDept}
                  onAddSubDept={onAddSubDept}
                />
              </SubDeptContainer>
            );
          })}
        </SubDepartmentsWrapper>
      )}
    </Container>
  );
};

export default DepartmentCard;
