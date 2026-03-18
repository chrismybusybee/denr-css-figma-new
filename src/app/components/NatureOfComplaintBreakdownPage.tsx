import ImportedNatureOfComplaintBreakdown from "../../imports/Dashboard2-114-5792";

interface NatureOfComplaintBreakdownPageProps {
  onBackClick: () => void;
  onMyProfileClick: () => void;
  onDashboardClick: () => void;
  onReportsClick: () => void;
  onDataClick: () => void;
  onKnowledgeBaseClick: () => void;
  onAuditTrailClick: () => void;
  onUserManagementClick: () => void;
  onSettingsClick: () => void;
}

export default function NatureOfComplaintBreakdownPage({
  onBackClick,
  onMyProfileClick,
  onDashboardClick,
  onReportsClick,
  onDataClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
}: NatureOfComplaintBreakdownPageProps) {
  return (
    <ImportedNatureOfComplaintBreakdown
      onBackClick={onBackClick}
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onReportsClick={onReportsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
    />
  );
}
