import ImportedClientSexBreakdown from "../../imports/Dashboard2-114-3835";

interface ClientSexBreakdownPageProps {
  onBackClick: () => void;
  onMyProfileClick: () => void;
  onDashboardClick: () => void;
  onDataClick: () => void;
  onReportsClick: () => void;
  onKnowledgeBaseClick: () => void;
  onAuditTrailClick: () => void;
  onUserManagementClick: () => void;
  onSettingsClick: () => void;
}

export default function ClientSexBreakdownPage({
  onBackClick,
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
}: ClientSexBreakdownPageProps) {
  return (
    <ImportedClientSexBreakdown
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