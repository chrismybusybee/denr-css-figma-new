import Reports1115812 from "../../imports/Reports1-115-5812";

export default function ReportsScheduledCSMSFormPage({
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onSummaryOfResultsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onBackToHomeClick,
  onAnnualReportClick,
  onCSMSFormClick,
}: {
  onMyProfileClick?: () => void;
  onDashboardClick?: () => void;
  onDataClick?: () => void;
  onSummaryOfResultsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onBackToHomeClick?: () => void;
  onAnnualReportClick?: () => void;
  onCSMSFormClick?: () => void;
}) {
  return (
    <Reports1115812
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onSummaryOfResultsClick={onSummaryOfResultsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
      onBackToHomeClick={onBackToHomeClick}
      onAnnualReportClick={onAnnualReportClick}
      onCSMSFormClick={onCSMSFormClick}
    />
  );
}