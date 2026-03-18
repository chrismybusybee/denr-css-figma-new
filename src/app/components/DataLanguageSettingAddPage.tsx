import DataLanguageSettingAddImport from "../../imports/DataSurveyBuilder-190-2879";

interface DataLanguageSettingAddPageProps {
  onBackToHome?: () => void;
  onBackClick?: () => void;
  onSurveyBuilderClick?: () => void;
  onSurveyResponsesClick?: () => void;
  onDashboardClick?: () => void;
  onMyProfileClick?: () => void;
  onReportsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onSubmitClick?: () => void;
}

export default function DataLanguageSettingAddPage({
  onBackToHome,
  onBackClick,
  onSurveyBuilderClick,
  onSurveyResponsesClick,
  onDashboardClick,
  onMyProfileClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onSubmitClick,
}: DataLanguageSettingAddPageProps) {
  return (
    <DataLanguageSettingAddImport
      onBackToHome={onBackToHome}
      onBackClick={onBackClick}
      onSurveyBuilderClick={onSurveyBuilderClick}
      onSurveyResponsesClick={onSurveyResponsesClick}
      onDashboardClick={onDashboardClick}
      onMyProfileClick={onMyProfileClick}
      onReportsClick={onReportsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
      onSubmitClick={onSubmitClick}
    />
  );
}
