import Reports2 from "../../imports/Reports2-227-5110";
import { NavSide } from "../../imports/Reports1-101-3237";

export function ReportGenerationWrapper({
  onMyProfileClick,
  onSummaryOfResultsClick,
  onKnowledgeBaseClick,
  onDataClick,
  onDashboardClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onBackClick,
}: {
  onMyProfileClick?: () => void;
  onSummaryOfResultsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onDataClick?: () => void;
  onDashboardClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onBackClick?: () => void;
}) {
  return (
    <div className="bg-[#f9fafb] relative size-full">
      <Reports2 onBackClick={onBackClick} />
      <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide
          onMyProfileClick={onMyProfileClick}
          onSummaryOfResultsClick={onSummaryOfResultsClick}
          onKnowledgeBaseClick={onKnowledgeBaseClick}
          onDataClick={onDataClick}
          onDashboardClick={onDashboardClick}
          onAuditTrailClick={onAuditTrailClick}
          onUserManagementClick={onUserManagementClick}
          onSettingsClick={onSettingsClick}
        />
      </div>
    </div>
  );
}