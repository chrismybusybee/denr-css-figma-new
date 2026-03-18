import Reports1101_3237 from "../../imports/Reports1-101-3237";

export default function ReportsScheduledAnnualReportPage({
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
  onCSMSReportClick,
  onFeedbackReportClick,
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
  onCSMSReportClick?: () => void;
  onFeedbackReportClick?: () => void;
}) {
  return (
    <Reports1101_3237
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onSummaryOfResultsClick={onSummaryOfResultsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
      onDashboardNavigationClick={onDashboardClick}
      onDataNavigationClick={onDataClick}
      onKnowledgeBaseNavigationClick={onKnowledgeBaseClick}
      onAuditTrailNavigationClick={onAuditTrailClick}
      onUserManagementNavigationClick={onUserManagementClick}
      onSettingsNavigationClick={onSettingsClick}
      onCSMSReportClick={onCSMSReportClick || onCSMSFormClick}
      onFeedbackReportClick={onFeedbackReportClick}
    />
  );
}