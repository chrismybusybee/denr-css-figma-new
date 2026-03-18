import ImportedPurposeOfVisitBreakdown from "../../imports/Dashboard2-114-4787";

interface PurposeOfVisitBreakdownPageProps {
  onBackClick: () => void;
  onMyProfileClick: () => void;
  onDashboardClick: () => void;
  onDataClick: () => void;
  onReportsClick: () => void;
  onKnowledgeBaseClick: () => void;
  onAuditTrailClick: () => void;
  onUserManagementClick: () => void;
  onSettingsClick: () => void;
  onLogout: () => void;
}

export default function PurposeOfVisitBreakdownPage({
  onBackClick,
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onLogout,
}: PurposeOfVisitBreakdownPageProps) {
  return (
    <ImportedPurposeOfVisitBreakdown
      onBackClick={onBackClick}
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onReportsClick={onReportsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
      onLogout={onLogout}
    />
  );
}