import Reports2234 from "../../imports/Reports2-234-3355";
import { NavSide } from "../../imports/Reports1-115-5212";

interface ReportGeneration5WrapperProps {
  onBackClick: () => void;
  onKnowledgeBaseClick: () => void;
  onAuditTrailClick: () => void;
  onUserManagementClick: () => void;
  onMyProfileClick: () => void;
  onDashboardClick: () => void;
  onSettingsClick: () => void;
  onDataClick: () => void;
  onSummaryOfResultsClick?: () => void;
}

export default function ReportGeneration5Wrapper({
  onBackClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onMyProfileClick,
  onDashboardClick,
  onSettingsClick,
  onDataClick,
  onSummaryOfResultsClick,
}: ReportGeneration5WrapperProps) {
  return (
    <div className="bg-[#f9fafb] relative size-full">
      <Reports2234 onBackClick={onBackClick} />
      <div className="absolute bottom-0 h-[1120.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide
          onMyProfileClick={onMyProfileClick}
          onKnowledgeBaseClick={onKnowledgeBaseClick}
          onAuditTrailClick={onAuditTrailClick}
          onUserManagementClick={onUserManagementClick}
          onDashboardClick={onDashboardClick}
          onSettingsClick={onSettingsClick}
          onDataClick={onDataClick}
          onSummaryOfResultsClick={onSummaryOfResultsClick}
        />
      </div>
    </div>
  );
}
