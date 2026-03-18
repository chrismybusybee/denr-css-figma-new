import { useState } from 'react';
import UserManagementEditRolePage from '../../imports/UserManagement-164-2093';

export default function UserManagementEditRoleWrapper({
  onBackClick,
  onUserAccountsClick,
  onBackToEditClick,
  onSaveClick
}: {
  onBackClick?: () => void;
  onUserAccountsClick?: () => void;
  onBackToEditClick?: () => void;
  onSaveClick?: () => void;
}) {
  const [checkboxStates, setCheckboxStates] = useState<Record<string, boolean>>({});

  const toggleCheckbox = (id: string) => {
    setCheckboxStates(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <UserManagementEditRolePage
      onBackClick={onBackClick}
      onUserAccountsClick={onUserAccountsClick}
      onBackToEditClick={onBackToEditClick}
      onSaveClick={onSaveClick}
      checkboxStates={checkboxStates}
      onCheckboxToggle={toggleCheckbox}
    />
  );
}
