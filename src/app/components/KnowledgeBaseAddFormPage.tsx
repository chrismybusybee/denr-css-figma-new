import KnowledgeBase2151742 from "../../imports/KnowledgeBase2-215-1742";

interface KnowledgeBaseAddFormPageProps {
  onBackToHomeClick?: () => void;
  onMyProfileClick?: () => void;
  onDashboardClick?: () => void;
  onDataClick?: () => void;
  onReportsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
}

export default function KnowledgeBaseAddFormPage({
  onBackToHomeClick,
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
}: KnowledgeBaseAddFormPageProps) {
  console.log("KnowledgeBaseAddFormPage rendered");
  return (
    <div className="size-full">
      <KnowledgeBase2151742
        onBackClick={onKnowledgeBaseClick}
      />
    </div>
  );
}