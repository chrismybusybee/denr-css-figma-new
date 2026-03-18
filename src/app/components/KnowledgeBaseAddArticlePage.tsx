import KnowledgeBase22152827 from "../../imports/KnowledgeBase2-215-2827";

interface KnowledgeBaseAddArticlePageProps {
  onBackToHomeClick?: () => void;
  onMyProfileClick?: () => void;
  onDashboardClick?: () => void;
  onDataClick?: () => void;
  onReportsClick?: () => void;
  onKnowledgeBaseClick?: () => void;
  onAuditTrailClick?: () => void;
  onUserManagementClick?: () => void;
  onSettingsClick?: () => void;
  onBackToFAQClick?: () => void;
}

export default function KnowledgeBaseAddArticlePage({
  onBackToHomeClick,
  onMyProfileClick,
  onDashboardClick,
  onDataClick,
  onReportsClick,
  onKnowledgeBaseClick,
  onAuditTrailClick,
  onUserManagementClick,
  onSettingsClick,
  onBackToFAQClick,
}: KnowledgeBaseAddArticlePageProps) {
  return (
    <KnowledgeBase22152827
      onBackClick={onBackToFAQClick}
      onMyProfileClick={onMyProfileClick}
      onDashboardClick={onDashboardClick}
      onDataClick={onDataClick}
      onReportsClick={onReportsClick}
      onKnowledgeBaseClick={onKnowledgeBaseClick}
      onAuditTrailClick={onAuditTrailClick}
      onUserManagementClick={onUserManagementClick}
      onSettingsClick={onSettingsClick}
    />
  );
}