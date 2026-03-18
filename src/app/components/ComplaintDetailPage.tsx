import Complaint2 from "../../imports/Complaint2";

// Complaint Detail Page
// This component shows the full complaint details when a View button is clicked from the feedback form data table
export default function ComplaintDetailPage({
  onBackToHome,
  onSurveyBuilderClick,
  onMyProfileClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onDashboardClick,
  onLanguageSettingsClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onBackToList,
  onNavigateToFeedback,
}: {
  onBackToHome?: () => void;
  onSurveyBuilderClick?: () => void;
  onMyProfileClick?: () => void;
  onReportsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onDashboardClick?: () => void;
  onLanguageSettingsClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onBackToList?: () => void;
  onNavigateToFeedback?: () => void;
}) {
  return (
    <Complaint2
      onBackToHome={onBackToHome}
      onSurveyBuilderClick={onSurveyBuilderClick}
      onMyProfileClick={onMyProfileClick}
      onReportsClick={onReportsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onDashboardClick={onDashboardClick}
      onLanguageSettingsClick={onLanguageSettingsClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
      onBackClick={onBackToList}
      onNavigateToFeedback={onNavigateToFeedback}
    />
  );
}
