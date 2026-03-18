import { useState, useEffect } from 'react';
import UserManagementEditRolePage from '../../imports/UserManagement-164-2093';

export default function UserManagementEditRoleWithCheckboxes({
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
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const toggleCheckbox = (id: string) => {
    setCheckboxStates(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Intercept clicks on all checkbox elements
  useEffect(() => {
    const handleCheckboxClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const button = target.closest('button[data-name="Check > Box"]');
      
      if (button) {
        const checkDiv = button.closest('[data-name="Checkbox"]');
        if (checkDiv) {
          const optionDiv = checkDiv.closest('[data-name="Check > Options"]');
          if (optionDiv) {
            const text = optionDiv.textContent || '';
            let id = '';
            
            // Map text to checkbox IDs
            if (text.includes('View "My Profile"')) id = 'myprofile-view';
            else if (text.includes('Edit "My Profile"')) id = 'myprofile-edit';
            else if (text.includes('View "Dashboard CSMS"')) id = 'dashboard-csms-view';
            else if (text.includes('Export "Dashboard CSMS"')) id = 'dashboard-csms-export';
            else if (text.includes('View "Dashboard Feedback Form"')) id = 'dashboard-feedback-view';
            else if (text.includes('Export "Dashboard Feedback Form"')) id = 'dashboard-feedback-export';
            else if (text.includes('View "User Management User Accounts"')) id = 'user-mgmt-accounts-view';
            else if (text.includes('View "User Management RBAC"')) id = 'user-mgmt-rbac-view';
            else if (text.includes('View "SMTP Settings"')) id = 'settings-smtp-view';
            else if (text.includes('View "Language Settings"')) id = 'settings-lang-view';
            else if (text.includes('View "Data Survey Responses CSMS"')) id = 'data-survey-resp-csms-view';
            else if (text.includes('Add data from "Data Survey Responses CSMS"')) id = 'data-survey-resp-csms-add';
            else if (text.includes('Edit "Data Survey Responses CSMS"')) id = 'data-survey-resp-csms-edit';
            else if (text.includes('Export "Data Survey Responses CSMS"')) id = 'data-survey-resp-csms-export';
            else if (text.includes('View "Data Survey Builder CSMS"')) id = 'data-survey-build-csms-view';
            else if (text.includes('Add data from "Data Survey Builder CSMS"')) id = 'data-survey-build-csms-add';
            else if (text.includes('Edit "Data Survey Builder CSMS"')) id = 'data-survey-build-csms-edit';
            else if (text.includes('Export "Data Survey Builder CSMS"')) id = 'data-survey-build-csms-export';
            else if (text.includes('View "Knowledgebase View"')) id = 'kb-view';
            else if (text.includes('Add "Knowledgebase View"')) id = 'kb-add';
            else if (text.includes('Edit "Knowledgebase View"')) id = 'kb-edit';
            else if (text.includes('Export "Knowledgebase View"')) id = 'kb-export';
            else if (text.includes('Delete from "Knowledgebase View"')) id = 'kb-delete';
            else if (text.includes('View "Knowledgebase Content Management"')) id = 'kb-cms-view';
            else if (text.includes('View "Knowledgebase FAQ Management"')) id = 'kb-faq-view';
            else if (text.includes('View "Reports CSMS"')) id = 'reports-csms-view';
            else if (text.includes('Add data from "Reports CSMS"')) id = 'reports-csms-add';
            else if (text.includes('Edit "Reports CSMS"')) id = 'reports-csms-edit';
            else if (text.includes('Export "Reports CSMS"')) id = 'reports-csms-export';
            else if (text.includes('Delete data from "Reports CSMS"')) id = 'reports-csms-delete';
            else if (text.includes('View "Reports Feedback Form"')) id = 'reports-feedback-view';
            else if (text.includes('Add data from "Reports Feedback Form"')) id = 'reports-feedback-add';
            else if (text.includes('Edit "Reports Feedback Form"')) id = 'reports-feedback-edit';
            else if (text.includes('Export "Reports Feedback Form"')) id = 'reports-feedback-export';
            else if (text.includes('Delete from "Reports Feedback Form"')) id = 'reports-feedback-delete';
            else if (text.includes('View "Audit Trail Login History"')) id = 'audit-login-view';
            else if (text.includes('View "Audit Trail Activity Logs"')) id = 'audit-activity-view';
            else if (text.includes('Export "Audit Trail Activity Logs"')) id = 'audit-activity-export';
            
            if (id) {
              toggleCheckbox(id);
            }
          }
        }
      }
    };

    document.addEventListener('click', handleCheckboxClick);
    return () => document.removeEventListener('click', handleCheckboxClick);
  }, []);

  // Update visual state of checkboxes
  useEffect(() => {
    Object.entries(checkboxStates).forEach(([id, checked]) => {
      // Find all checkbox buttons and update their visual state
      const allCheckOptions = document.querySelectorAll('[data-name="Check > Options"]');
      allCheckOptions.forEach(optionDiv => {
        const text = optionDiv.textContent || '';
        let matchesId = false;
        
        if (id === 'myprofile-view' && text.includes('View "My Profile"')) matchesId = true;
        else if (id === 'myprofile-edit' && text.includes('Edit "My Profile"')) matchesId = true;
        else if (id === 'dashboard-csms-view' && text.includes('View "Dashboard CSMS"')) matchesId = true;
        else if (id === 'dashboard-csms-export' && text.includes('Export "Dashboard CSMS"')) matchesId = true;
        else if (id === 'dashboard-feedback-view' && text.includes('View "Dashboard Feedback Form"')) matchesId = true;
        else if (id === 'dashboard-feedback-export' && text.includes('Export "Dashboard Feedback Form"')) matchesId = true;
        else if (id === 'user-mgmt-accounts-view' && text.includes('View "User Management User Accounts"')) matchesId = true;
        else if (id === 'user-mgmt-rbac-view' && text.includes('View "User Management RBAC"')) matchesId = true;
        else if (id === 'settings-smtp-view' && text.includes('View "SMTP Settings"')) matchesId = true;
        else if (id === 'settings-lang-view' && text.includes('View "Language Settings"')) matchesId = true;
        else if (id === 'data-survey-resp-csms-view' && text.includes('View "Data Survey Responses CSMS"')) matchesId = true;
        else if (id === 'data-survey-resp-csms-add' && text.includes('Add data from "Data Survey Responses CSMS"')) matchesId = true;
        else if (id === 'data-survey-resp-csms-edit' && text.includes('Edit "Data Survey Responses CSMS"')) matchesId = true;
        else if (id === 'data-survey-resp-csms-export' && text.includes('Export "Data Survey Responses CSMS"')) matchesId = true;
        else if (id === 'data-survey-build-csms-view' && text.includes('View "Data Survey Builder CSMS"')) matchesId = true;
        else if (id === 'data-survey-build-csms-add' && text.includes('Add data from "Data Survey Builder CSMS"')) matchesId = true;
        else if (id === 'data-survey-build-csms-edit' && text.includes('Edit "Data Survey Builder CSMS"')) matchesId = true;
        else if (id === 'data-survey-build-csms-export' && text.includes('Export "Data Survey Builder CSMS"')) matchesId = true;
        else if (id === 'kb-view' && text.includes('View "Knowledgebase View"')) matchesId = true;
        else if (id === 'kb-add' && text.includes('Add "Knowledgebase View"')) matchesId = true;
        else if (id === 'kb-edit' && text.includes('Edit "Knowledgebase View"')) matchesId = true;
        else if (id === 'kb-export' && text.includes('Export "Knowledgebase View"')) matchesId = true;
        else if (id === 'kb-delete' && text.includes('Delete from "Knowledgebase View"')) matchesId = true;
        else if (id === 'kb-cms-view' && text.includes('View "Knowledgebase Content Management"')) matchesId = true;
        else if (id === 'kb-faq-view' && text.includes('View "Knowledgebase FAQ Management"')) matchesId = true;
        else if (id === 'reports-csms-view' && text.includes('View "Reports CSMS"')) matchesId = true;
        else if (id === 'reports-csms-add' && text.includes('Add data from "Reports CSMS"')) matchesId = true;
        else if (id === 'reports-csms-edit' && text.includes('Edit "Reports CSMS"')) matchesId = true;
        else if (id === 'reports-csms-export' && text.includes('Export "Reports CSMS"')) matchesId = true;
        else if (id === 'reports-csms-delete' && text.includes('Delete data from "Reports CSMS"')) matchesId = true;
        else if (id === 'reports-feedback-view' && text.includes('View "Reports Feedback Form"')) matchesId = true;
        else if (id === 'reports-feedback-add' && text.includes('Add data from "Reports Feedback Form"')) matchesId = true;
        else if (id === 'reports-feedback-edit' && text.includes('Edit "Reports Feedback Form"')) matchesId = true;
        else if (id === 'reports-feedback-export' && text.includes('Export "Reports Feedback Form"')) matchesId = true;
        else if (id === 'reports-feedback-delete' && text.includes('Delete from "Reports Feedback Form"')) matchesId = true;
        else if (id === 'audit-login-view' && text.includes('View "Audit Trail Login History"')) matchesId = true;
        else if (id === 'audit-activity-view' && text.includes('View "Audit Trail Activity Logs"')) matchesId = true;
        else if (id === 'audit-activity-export' && text.includes('Export "Audit Trail Activity Logs"')) matchesId = true;
        
        if (matchesId) {
          const button = optionDiv.querySelector('button[data-name="Check > Box"]');
          if (button) {
            // Remove existing checkmark
            const existingSvg = button.querySelector('svg');
            if (existingSvg) {
              existingSvg.remove();
            }
            
            // Add checkmark if checked
            if (checked) {
              const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
              svg.setAttribute('class', 'absolute inset-0 pointer-events-none');
              svg.setAttribute('viewBox', '0 0 16 16');
              svg.setAttribute('fill', 'none');
              
              const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
              path.setAttribute('d', 'M13 4L6 11L3 8');
              path.setAttribute('stroke', '#149d20');
              path.setAttribute('stroke-width', '2');
              path.setAttribute('stroke-linecap', 'round');
              path.setAttribute('stroke-linejoin', 'round');
              
              svg.appendChild(path);
              button.appendChild(svg);
            }
          }
        }
      });
    });
  }, [checkboxStates]);

  return (
    <UserManagementEditRolePage
      onBackClick={onBackClick}
      onUserAccountsClick={onUserAccountsClick}
      onBackToEditClick={onBackToEditClick}
      onSaveClick={onSaveClick}
      checkboxStates={checkboxStates}
      onCheckboxToggle={toggleCheckbox}
      username={username}
      onUsernameChange={setUsername}
      email={email}
      onEmailChange={setEmail}
      address={address}
      onAddressChange={setAddress}
    />
  );
}
