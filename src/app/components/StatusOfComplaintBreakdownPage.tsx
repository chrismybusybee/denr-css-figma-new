import ImportedStatusOfComplaintBreakdown from "../../imports/Dashboard2-114-5242";

interface StatusOfComplaintBreakdownPageProps {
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

export default function StatusOfComplaintBreakdownPage({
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
}: StatusOfComplaintBreakdownPageProps) {
  return (
    <ImportedStatusOfComplaintBreakdown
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