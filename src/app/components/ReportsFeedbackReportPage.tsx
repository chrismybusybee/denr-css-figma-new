import ReportsFeedbackReportPageImport from "../../imports/Reports1-115-4019";

export default function ReportsFeedbackReportPage({
  onBackClick,
  onComplaintManagementClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onMyProfileClick,
  onSummaryOfResultsClick,
  onKnowledgeBaseNavigationClick,
  onDataNavigationClick,
  onDashboardNavigationClick,
  onAuditTrailNavigationClick,
  onUserManagementNavigationClick,
  onSettingsNavigationClick,
  onCSMSReportClick,
  onBackToHomeClick,
  onReportGenerationClick,
  onScheduledReportsClick,
}: {
  onBackClick?: () => void;
  onComplaintManagementClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onMyProfileClick?: () => void;
  onSummaryOfResultsClick?: () => void;
  onKnowledgeBaseNavigationClick?: () => void;
  onDataNavigationClick?: () => void;
  onDashboardNavigationClick?: () => void;
  onAuditTrailNavigationClick?: () => void;
  onUserManagementNavigationClick?: () => void;
  onSettingsNavigationClick?: () => void;
  onCSMSReportClick?: () => void;
  onBackToHomeClick?: () => void;
  onReportGenerationClick?: () => void;
  onScheduledReportsClick?: () => void;
}) {
  return (
    <ReportsFeedbackReportPageImport
      onBackClick={onBackClick}
      onComplaintManagementClick={onComplaintManagementClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onMyProfileClick={onMyProfileClick}
      onSummaryOfResultsClick={onSummaryOfResultsClick}
      onKnowledgeBaseNavigationClick={onKnowledgeBaseNavigationClick}
      onDataNavigationClick={onDataNavigationClick}
      onDashboardNavigationClick={onDashboardNavigationClick}
      onAuditTrailNavigationClick={onAuditTrailNavigationClick}
      onUserManagementNavigationClick={onUserManagementNavigationClick}
      onSettingsNavigationClick={onSettingsNavigationClick}
      onCSMSReportClick={onCSMSReportClick}
      onBackToHomeClick={onBackToHomeClick}
      onReportGenerationClick={onReportGenerationClick}
      onScheduledReportsClick={onScheduledReportsClick}
    />
  );
}