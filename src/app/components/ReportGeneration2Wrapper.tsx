import Reports22291813 from "../../imports/Reports2-229-1813";
import { NavSide } from "../../imports/Reports1-101-3237";

export function ReportGeneration2Wrapper({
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
      <Reports22291813 onBackClick={onBackClick} />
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
