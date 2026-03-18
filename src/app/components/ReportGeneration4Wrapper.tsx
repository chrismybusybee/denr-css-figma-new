import Reports2233 from "../../imports/Reports2-233-1798";
import { NavSide } from "../../imports/Reports1-101-3237";

interface ReportGeneration4WrapperProps {
  onBackClick: () => void;
  onKnowledgeBaseClick: () => void;
  onAuditTrailClick: () => void;
  onUserManagementClick: () => void;
  onMyProfileClick: () => void;
  onDashboardClick: () => void;
  onSettingsClick: () => void;
  onDataClick: () => void;
  onComplaintManagementClick?: () => void;
  onBackToHomeClick?: () => void;
}

export default function ReportGeneration4Wrapper({
  onBackClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onMyProfileClick,
  onDashboardClick,
  onSettingsClick,
  onDataClick,
}: ReportGeneration4WrapperProps) {
  return (
    <div className="bg-[#f9fafb] relative size-full">
      <Reports2233 onBackClick={onBackClick} />
      <div className="absolute bottom-0 h-[1120.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide
          onMyProfileClick={onMyProfileClick}
          onKnowledgeBaseClick={onKnowledgeBaseClick}
          onAuditTrailClick={onAuditTrailClick}
          onUserManagementClick={onUserManagementClick}
          onDashboardClick={onDashboardClick}
          onSettingsClick={onSettingsClick}
          onDataClick={onDataClick}
        />
      </div>
    </div>
  );
}
