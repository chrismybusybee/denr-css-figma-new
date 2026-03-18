import { FeedbackForm } from "../../imports/DataSurveyResponse-183-2642";
import { NavSide } from "../../imports/DataSurveyResponse-115-2277";

// Data Survey Responses CSMS Form Page
// This component shows the Survey Response Data table with the existing navigation sidebar
export default function DataSurveyResponseDataPage({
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
  onFeedbackFormClick,
  onViewClick,
  onLogout,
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
  onFeedbackFormClick?: () => void;
  onViewClick?: () => void;
  onLogout?: () => void;
}) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Data Survey Responses CSMS Form Page">
      <FeedbackForm onBackToHome={onBackToHome} onFeedbackFormClick={onFeedbackFormClick} onViewClick={onViewClick} onLogout={onLogout} />
      <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide
          onSurveyBuilderClick={onSurveyBuilderClick}
          onMyProfileClick={onMyProfileClick}
          onReportsClick={onReportsClick}
          onKnowledgeBaseClick={onKnowledgeBaseClick}
          onDashboardClick={onDashboardClick}
          onLanguageSettingsClick={onLanguageSettingsClick}
          onAuditTrailClick={onAuditTrailClick}
          onUserManagementClick={onUserManagementClick}
          onSettingsClick={onSettingsClick}
        />
      </div>
    </div>
  );
}
