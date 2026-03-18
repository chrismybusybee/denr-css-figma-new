import KnowledgeBase1156505 from "../../imports/KnowledgeBase1-115-6505";

export default function KnowledgeBaseContentManagementSystemPage({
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
  onFAQManagementClick,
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
  onFAQManagementClick?: () => void;
}) {
  return (
    <KnowledgeBase1156505
      onBackToHomeClick={onBackToHomeClick}
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onReportsClick={onReportsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
      onViewKnowledgeBaseClick={onViewKnowledgeBaseClick}
      onFAQManagementClick={onFAQManagementClick}
    />
  );
}