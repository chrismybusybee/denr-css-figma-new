import Reports1 from "../../imports/Reports1-184-6847";
import { NavSide } from "../../imports/DataSurveyResponse-115-2277";

// Data Survey Response Detail Page
// This component shows the individual survey response detail with the existing navigation sidebar
export default function DataSurveyResponseDetailPage({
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
}) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Data Survey Response Detail Page">
      <Reports1 onBackClick={onBackToList} />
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
