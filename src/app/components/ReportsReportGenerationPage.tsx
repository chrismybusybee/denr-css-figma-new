import Reports2Page from "../../imports/Reports2-179-1246";

export default function ReportsReportGenerationPage({ 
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
  onBackToHomeClick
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
}) {
  return <Reports2Page onBackClick={onBackClick} />;
}
