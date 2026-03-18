import KnowledgeBase21763084 from "../../imports/KnowledgeBase2-176-3084";

interface KnowledgeBaseAddKnowledgeBasePageProps {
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

export default function KnowledgeBaseAddKnowledgeBasePage({
  onBackToHomeClick,
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
}: KnowledgeBaseAddKnowledgeBasePageProps) {
  console.log("KnowledgeBaseAddKnowledgeBasePage rendered");
  return (
    <div className="size-full">
      <KnowledgeBase21763084
        onBackClick={onKnowledgeBaseClick}
      />
    </div>
  );
}
