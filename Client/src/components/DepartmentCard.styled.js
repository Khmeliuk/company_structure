import styled, { keyframes } from "styled-components";

export const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const scaleUp = keyframes`
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
`;

export const pulseBorder = keyframes`
  0% { border-color: rgba(0, 84, 166, 0.4); }
  50% { border-color: rgba(0, 84, 166, 0.8); }
  100% { border-color: rgba(0, 84, 166, 0.4); }
`;

// --- Styled Components ---

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const EmptyStateContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2.5rem 0;
`;

export const EmptyCard = styled.div`
  width: 360px;
  background: #ffffff;
  border: 2px dashed #0054a6;
  border-color: rgba(0, 84, 166, 0.4);
  border-radius: 2rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${pulseBorder} 3s infinite ease-in-out;

  &:hover {
    border-color: #0054a6;
    border-style: solid;
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 84, 166, 0.1);
  }
`;

export const ShieldIconWrapper = styled.div`
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  background-color: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0054a6;
`;

export const CardTitle = styled.h3`
  font-weight: 900;
  color: #1e293b;
  text-transform: uppercase;
  font-style: italic;
  font-size: 1rem;
  margin: 0;
`;

export const CardText = styled.p`
  color: #94a3b8;
  font-size: 0.75rem;
  margin-top: 0.25rem;
  font-weight: 500;
  line-height: 1.4;
`;

export const PrimaryButton = styled.button`
  width: 100%;
  padding: 0.875rem 1rem;
  background-color: #0054a6;
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: 0.75rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 84, 166, 0.2);

  &:hover {
    background-color: #004080;
    box-shadow: 0 6px 12px -2px rgba(0, 84, 166, 0.3);
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const Card = styled.div`
  width: 360px;
  background: #ffffff;
  border-top: 0.3rem solid #0054a6;
  border-left: 0.3rem solid #0054a6;
  border-right: 0.3rem solid #0054a6;
  border-radius: 1rem;
  box-shadow:
    0 10px 25px -5px rgba(0, 0, 0, 0.08),
    0 8px 10px -6px rgba(0, 0, 0, 0.01);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 10;
  text-align: left;
  overflow: hidden;

  &:hover {
    box-shadow: 0 20px 30px -10px rgba(0, 84, 166, 0.15);
    transform: translateY(-3px);
  }
`;

export const CardHeader = styled.div`
  padding: 1.25rem 1.5rem;
  background-color: #f8fafc;
  border-bottom: 1px solid #f1f5f9;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const HeaderTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  flex: 1;
`;

export const TitleInput = styled.input`
  background: transparent;
  font-weight: 900;
  color: #1e293b;
  font-size: 0.875rem;
  text-transform: uppercase;
  font-style: italic;
  outline: none;
  border: none;
  border-bottom: 2px solid transparent;
  width: 100%;
  transition: border-color 0.2s ease;

  &:focus {
    border-bottom-color: #ffed00;
  }
`;

export const IconButton = styled.button`
  padding: 0.5rem;
  color: #cbd5e1;
  background-color: #ffffff;
  border: none;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #ef4444;
    background-color: #fef2f2;
    transform: scale(1.05);
  }
`;

export const Section = styled.div`
  padding: 1.25rem 1.5rem;
  border-bottom: ${(props) => (props.$noBorder ? "none" : "1px solid #f8fafc")};
  background-color: ${(props) => props.$bg || "#ffffff"};
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

export const SectionLabel = styled.span`
  font-size: 0.625rem;
  font-weight: 900;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const SmallPillButton = styled.button`
  background-color: #eff6ff;
  color: #0054a6;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.5625rem;
  font-weight: 900;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #ffed00;
    color: #1e293b;
    transform: translateY(-1px);
  }
`;

export const ManagerCard = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &:hover {
    background-color: #f8fafc;
    border-color: #e2e8f0;
  }
`;

export const ManagerAvatar = styled.img`
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 1rem;
  border: 2px solid #ffed00;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  object-fit: cover;
`;

export const ManagerName = styled.p`
  font-weight: 900;
  color: #0f172a;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: -0.025em;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ManagerPosition = styled.p`
  font-size: 0.625rem;
  color: #0054a6;
  font-weight: 700;
  text-transform: uppercase;
  margin-top: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const AssignButton = styled.button`
  width: 100%;
  padding: 1.5rem 0;
  border: 2px dashed #e2e8f0;
  border-radius: 1rem;
  color: #94a3b8;
  font-size: 0.625rem;
  font-weight: 900;
  text-transform: uppercase;
  background-color: #f8fafc;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ffed00;
    color: #1e293b;
    background-color: #ffffff;
  }
`;

export const AddStaffButton = styled.button`
  background-color: #1e293b;
  padding: 0.375rem;
  border-radius: 0.5rem;
  color: #ffed00;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    transform: scale(1.1);
    background-color: #0f172a;
  }
`;

export const StaffList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 180px;
  overflow-y: auto;
  padding-right: 0.5rem;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: #f1f5f9;
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
`;

export const StaffDeleteButton = styled.button`
  padding: 0.5rem;
  color: #cbd5e1;
  background: transparent;
  border: none;
  cursor: pointer;
  opacity: 0;
  transition:
    opacity 0.2s ease,
    color 0.2s ease;

  &:hover {
    color: #ef4444;
  }
`;

export const StaffItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  border-radius: 1rem;
  background-color: #f8fafc;
  border: 1px solid #f1f5f9;
  transition: all 0.2s ease;

  &:hover {
    border-color: #0054a6;
    background-color: #ffffff;

    ${StaffDeleteButton} {
      opacity: 1;
    }
  }
`;

export const StaffAvatar = styled.img`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  border: 1px solid #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  object-fit: cover;
`;

export const StaffInfo = styled.div`
  min-width: 0;
  flex: 1;
  cursor: pointer;
  margin-left: 0.75rem;
`;

export const StaffName = styled.p`
  font-weight: 900;
  color: #1e293b;
  font-size: 0.6875rem;
  text-transform: uppercase;
  margin: 0 0 0.375rem 0;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const StaffPosition = styled.p`
  font-size: 0.5625rem;
  color: #94a3b8;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.025em;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const EmptyStaff = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem 0;
  color: #cbd5e1;
  opacity: 0.6;

  p {
    font-size: 0.5625rem;
    font-weight: 900;
    text-transform: uppercase;
    margin-top: 0.5rem;
  }
`;

export const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-top: 1px solid #f1f5f9;
`;

export const ActionButton = styled.button`
  padding: 1rem 0;
  font-size: 0.625rem;
  font-weight: 900;
  text-transform: uppercase;
  color: ${(props) => props.$textColor || "#64748b"};
  background: transparent;
  border: none;
  border-right: ${(props) => (props.$hasBorder ? "1px solid #f1f5f9" : "none")};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${(props) => props.$hoverBg || "#f8fafc"};
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(8px);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  animation: ${fadeIn} 0.2s ease-out;
`;

export const ModalContent = styled.div`
  width: 100%;
  max-width: 32rem;
  animation: ${scaleUp} 0.25s cubic-bezier(0.16, 1, 0.3, 1);
`;

export const SubDepartmentsWrapper = styled.div`
  position: relative;
  padding-top: 6rem;
  display: flex;
  gap: 5rem;
`;

export const VerticalLineTop = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  width: 2px;
  height: 3rem;
  background-color: rgba(0, 84, 166, 0.25);
  transform: translateX(-50%);
`;

export const HorizontalConnector = styled.div`
  position: absolute;
  top: -3rem;
  height: 2px;
  background-color: rgba(0, 84, 166, 0.25);
  left: ${(props) => (props.$isFirst ? "50%" : "0")};
  right: ${(props) => (props.$isLast ? "50%" : "0")};
`;

export const VerticalLineBranch = styled.div`
  position: absolute;
  top: -3rem;
  left: 50%;
  width: 2px;
  height: 3rem;
  background-color: rgba(0, 84, 166, 0.25);
  transform: translateX(-50%);
`;

export const SubDeptContainer = styled.div`
  position: relative;
`;
