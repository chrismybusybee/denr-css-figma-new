import Reports22331064 from "../../imports/Reports2-233-1064";
import { NavSide } from "../../imports/Reports1-101-3237";

export function ReportGeneration3Wrapper({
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
      <Reports22331064 onBackClick={onBackClick} />
      <div className="absolute bottom-0 h-[1120.5px] left-0 pointer-events-none top-[0.5px]">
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
