import KnowledgeBase1157109 from "../../imports/KnowledgeBase1-115-7109";

export default function KnowledgeBaseFAQManagementModulePage({
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onBackToHomeClick,
  onViewKnowledgeBaseClick,
  onCMSClick,
  onAddNewClick,
}: {
  onMyProfileClick?: () => void;
  onDashboardClick?: () => void;
  onDataClick?: () => void;
  onReportsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onBackToHomeClick?: () => void;
  onViewKnowledgeBaseClick?: () => void;
  onCMSClick?: () => void;
  onAddNewClick?: () => void;
}) {
  return (
    <KnowledgeBase1157109
      onViewKnowledgeBaseClick={onViewKnowledgeBaseClick}
      onCMSClick={onCMSClick}
      onAddNewClick={onAddNewClick}
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onReportsClick={onReportsClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
    />
  );
}