import DataLanguageSettingFeedbackFormImport from "../../imports/DataSurveyBuilder-190-5682";
import { NavSide } from "../../imports/DataSurveyBuilder-94-3033";

interface DataLanguageSettingFeedbackFormPageProps {
  onBackToHome?: () => void;
  onSurveyBuilderClick?: () => void;
  onSurveyResponsesClick?: () => void;
  onDashboardClick?: () => void;
  onMyProfileClick?: () => void;
  onReportsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onCSMSFormClick?: () => void;
  onAddLanguageClick?: () => void;
}

export default function DataLanguageSettingFeedbackFormPage({
  onBackToHome,
  onSurveyBuilderClick,
  onSurveyResponsesClick,
  onDashboardClick,
  onMyProfileClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onCSMSFormClick,
  onAddLanguageClick,
}: DataLanguageSettingFeedbackFormPageProps) {
  return (
    <div className="bg-[#f9fafb] relative size-full">
      <DataLanguageSettingFeedbackFormImport 
        onBackToHome={onBackToHome}
        onAddLanguageClick={onAddLanguageClick}
        onCSMSFormClick={onCSMSFormClick}
      />
      <div className="absolute bottom-0 h-[1079.75px] left-0 pointer-events-none top-[0.25px]">
        <NavSide 
          onSurveyBuilderClick={onSurveyBuilderClick}
          onSurveyResponsesClick={onSurveyResponsesClick}
          onDashboardClick={onDashboardClick}
          onMyProfileClick={onMyProfileClick}
          onReportsClick={onReportsClick}
          onKnowledgeBaseClick={onKnowledgeBaseClick}
          onAuditTrailClick={onAuditTrailClick}
          onUserManagementClick={onUserManagementClick}
          onSettingsClick={onSettingsClick}
        />
      </div>
    </div>
  );
}