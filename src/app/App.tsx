import { useState } from "react";
import LandingPage from "../imports/LandingPage";
import LoginPage from "../imports/LoginPage";
import ClientProfile from "../imports/ClientProfile1";
import ForgotPasswordScreen from "../imports/ForgotPassword";
import EmailTemplate from "../imports/EmailTemplate";
import CreateNewPasswordScreen from "../imports/ForgotPassword-2-1017";
import MyProfileViewProfilePage from "../imports/ProfileViewProfile";
import MyProfileEditProfilePage from "../imports/ProfileViewProfile-2-2961";
import DashboardCSMSPage from "../imports/Dashboard1";
import DashboardFeedbackFormPage from "../imports/DashboardFeedbackFormPage";
import ScoreBreakdownPage from "../imports/Dashboard2";
import ReportsCSMSFormPage from "../imports/Reports1";
import ReportsGenerateReportPage from "../imports/Reports2-3-10960";
import ReportsSummaryResultsPage from "../imports/Reports1-101-2525";
import ReportsScheduledAnnualPage from "../imports/Reports1-101-3237";
import ReportsFeedbackReportPageImport from "../imports/Reports1-115-4019";
import ReportsFeedbackReportPage from "./components/ReportsFeedbackReportPage";
import ReportsScheduledCSMSReportPage from "../imports/Reports1-115-5212";
import ReportsScheduledFeedbackReportPage from "../imports/Reports1-115-5812";
import ComplaintManagementPage from "../imports/Complaint1-3-13833";
import ComplaintViewPage from "../imports/Complaint1-5-29646";
import KnowledgeBaseViewPage from "../imports/KnowledgeBase1";
import AuditTrailLoginHistoryPage from "../imports/AuditTrailLoginHistory";
import AuditTrailActivityLogsPage from "../imports/KnowledgeBase1-4-18523";
import UserManagementUserAccountsPage from "../imports/UserManagement";
import UserManagementAddNewUserPage from "../imports/UserManagementAddNewUser";
import UserManagementEditUserPage from "../imports/UserManagementEditUser";
import UserManagementRolesPermissionsPage from "../imports/UserManagement-4-21977";
import UserManagementViewRolePage from "../imports/UserManagement-4-22934";
import UserManagementEditRoleWrapper from "./components/UserManagementEditRoleWithCheckboxes";
import EditRoleConfirmationModal from "../imports/Modal-165-3461";
import SettingsSMTPSettingsPage from "../imports/Settings1";
import SettingsOrgManagementPage from "../imports/Settings1-5-25748";
import SettingsAddSMTPConfigPage from "../imports/Settings2";
import SettingsEditSMTPConfigPage from "../imports/Settings2-5-26923";
import SettingsAddOrganizationPage from "../imports/Settings2-5-27526";
import SettingsEditOrganizationPage from "../imports/Settings2-5-28102";
import CSMSReferenceNumberPage from "../imports/ReferenceNumberPage-5-31415";
import ForgotClientIdPage from "../imports/ForgotClientId";
import FeedbackSurveyPage from "../imports/SurveyCsmSurvey1";
import CSMSurveyPage from "../imports/SurveyCsmSurvey1-5-31686";
import CSMS1Page from "../imports/SurveyCsmSurvey1-5-30975";
import Modal from "../imports/Modal-5-31182";
import UpdateInformationModal from "../imports/Modal-139-540";
import CheckEmailModal from "../imports/Modal-139-636";
import SaveChangesModal from "../imports/Modal-139-992";
import SuccessModal from "../imports/Modal-139-1123";
import UnsavedChangesModal from "../imports/Modal-139-1252";
import FeedbackFormReferenceNumberPage from "../imports/ReferenceNumberPage-5-31310";
import ComplaintTicketNumberPage from "../imports/ComplaintTicketNumberPage";
import ComplaintStatusPage from "../imports/Frame1000003754-150-607";
import GenerateClientIdPage from "../imports/GenerateId";
import UpdateInformationClientPage from "../imports/ClientProfile1-11-3852";
import UpdateInformationEditPage from "../imports/ClientProfile1-139-902";
import GenerateClientIdPage2 from "../imports/GenerateId-11-4072";
import GenerateClientIdPage3 from "../imports/GenerateId-12-4778";
import DataSurveyBuilderCSMSFormPage from "../imports/DataSurveyBuilder";
import DataSurveyBuilderFeedbackFormPage from "../imports/DataSurveyBuilder-115-3252";
import DataLanguageSettingCSMSFormPage from "../imports/DataSurveyBuilder-94-3033";
import DataLanguageSettingFeedbackFormPage from "./components/DataLanguageSettingFeedbackFormPage";
import DataSurveyBuilderAddPage from "../imports/DataSurveyBuilderAdd";
import DataSurveyResponseCSMSFormPage from "../imports/DataSurveyResponse-115-2277";
import TotalRespondentsBreakdownPage from "../imports/Dashboard2-112-2287";
import ServiceQualityDimensionsBreakdownPage from "../imports/Dashboard2-112-3183";
import ClientSexBreakdownPage from "./components/ClientSexBreakdownPage";
import PurposeOfVisitBreakdownPage from "./components/PurposeOfVisitBreakdownPage";
import ClientTypeBreakdownPage from "../imports/Dashboard2-114-1607";
import OfficeBreakdownPage from "../imports/Dashboard2-114-2259";
import AgeBreakdownPage from "../imports/Dashboard2-114-2850";
import StatusOfComplaintBreakdownPage from "./components/StatusOfComplaintBreakdownPage";
import NatureOfComplaintBreakdownPage from "./components/NatureOfComplaintBreakdownPage";
import SuggestionsCommentsBreakdownPage from "./components/SuggestionsCommentsBreakdownPage";
import ReportsScheduledAnnualReportPage from "./components/ReportsScheduledAnnualReportPage";
import ReportsScheduledCSMSFormPage from "./components/ReportsScheduledCSMSFormPage";
import KnowledgeBaseContentManagementSystemPage from "./components/KnowledgeBaseContentManagementSystemPage";
import KnowledgeBaseFAQManagementModulePage from "./components/KnowledgeBaseFAQManagementModulePage";
import KnowledgeBaseAddKnowledgeBasePage from "./components/KnowledgeBaseAddKnowledgeBasePage";
import KnowledgeBaseAddFormPage from "./components/KnowledgeBaseAddFormPage";
import KnowledgeBaseAddArticlePage from "./components/KnowledgeBaseAddArticlePage";
import RespondentsBreakdownPage from "../imports/Dashboard2-153-2390";
import ReportsReportGenerationPage from "./components/ReportsReportGenerationPage";
import DataSurveyResponseDataPage from "./components/DataSurveyResponseDataPage";
import DataSurveyResponseFeedbackFormPage from "./components/DataSurveyResponseFeedbackFormPage";
import ComplaintDetailPage from "./components/ComplaintDetailPage";
import DataSurveyResponseDetailPage from "./components/DataSurveyResponseDetailPage";
import DataLanguageSettingAddPage from "./components/DataLanguageSettingAddPage";
import { ReportGenerationWrapper } from "./components/ReportGenerationWrapper";
import { ReportGeneration2Wrapper } from "./components/ReportGeneration2Wrapper";
import { ReportGeneration3Wrapper } from "./components/ReportGeneration3Wrapper";
import ReportGeneration4Wrapper from "./components/ReportGeneration4Wrapper";
import ReportGeneration5Wrapper from "./components/ReportGeneration5Wrapper";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"landing" | "login" | "signup" | "forgotPassword" | "emailTemplate" | "createNewPassword" | "myProfile" | "myProfileEdit" | "dashboard" | "dashboardFeedback" | "scoreBreakdown" | "totalRespondentsBreakdown" | "respondentsBreakdown" | "serviceQualityBreakdown" | "clientSexBreakdown" | "purposeOfVisitBreakdown" | "clientTypeBreakdown" | "officeBreakdown" | "ageBreakdown" | "statusOfComplaintBreakdown" | "natureOfComplaintBreakdown" | "suggestionsCommentsBreakdown" | "reports" | "reportsGenerate" | "reportsSummaryResults" | "reportsScheduledAnnual" | "reportsFeedbackReport" | "reportsScheduledCSMSReport" | "reportsScheduledFeedbackReport" | "reportsScheduledAnnualReport" | "reportsScheduledCSMSForm" | "reportsReportGeneration" | "reportsReportGeneration2" | "reportsReportGeneration3" | "reportsReportGeneration4" | "reportsReportGeneration5" | "reportsReportGeneration6" | "complaintManagement" | "complaintView" | "knowledgeBase" | "knowledgeBaseCMS" | "knowledgeBaseFAQ" | "knowledgeBaseAddKB" | "knowledgeBaseAddForm" | "knowledgeBaseAddArticle" | "auditTrail" | "auditTrailActivityLogs" | "userManagement" | "userManagementAddNewUser" | "userManagementEditUser" | "userManagementRolesPermissions" | "userManagementViewRole" | "userManagementEditRole" | "settingsSMTP" | "settingsOrgManagement" | "settingsAddSMTPConfig" | "settingsEditSMTPConfig" | "settingsAddOrganization" | "settingsEditOrganization" | "csmsReferenceNumber" | "forgotClientId" | "feedbackSurvey" | "csmsSurvey" | "csms1" | "feedbackFormReferenceNumber" | "complaintTicketNumber" | "complaintStatus" | "generateClientId" | "updateInformationClient" | "updateInformationEdit" | "generateClientId2" | "generateClientId3" | "dataSurveyBuilderCSMS" | "dataSurveyBuilderAdd" | "dataLanguageSettingCSMS" | "dataLanguageSettingAdd" | "dataLanguageSettingFeedback" | "dataSurveyResponseCSMS" | "dataSurveyResponseData" | "dataSurveyResponseFeedback" | "dataSurveyResponseDetail" | "complaintDetail">("landing");
  const [showModal, setShowModal] = useState(false);
  const [showUpdateInformationModal, setShowUpdateInformationModal] = useState(false);
  const [showCheckEmailModal, setShowCheckEmailModal] = useState(false);
  const [showSaveChangesModal, setShowSaveChangesModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showUnsavedChangesModal, setShowUnsavedChangesModal] = useState(false);
  const [showEditRoleModal, setShowEditRoleModal] = useState(false);
  const [roleCheckboxes, setRoleCheckboxes] = useState<Record<string, boolean>>({});

  if (currentPage === "login") {
    return <LoginPage onBackToHome={() => setCurrentPage("landing")} onSignUpClick={() => setCurrentPage("signup")} onForgotPasswordClick={() => setCurrentPage("forgotPassword")} onLoginClick={() => setCurrentPage("myProfile")} />;
  }

  if (currentPage === "signup") {
    return <ClientProfile onBackClick={() => setCurrentPage("landing")} onProceedToSurveyClick={() => setCurrentPage("csmsSurvey")} onGenerateClientIdClick={() => setCurrentPage("generateClientId3")} onUpdateInformationClick={() => setCurrentPage("updateInformationClient")} />;
  }

  if (currentPage === "forgotPassword") {
    return <ForgotPasswordScreen onBackToHome={() => setCurrentPage("landing")} onSendResetPassword={() => setCurrentPage("emailTemplate")} />;
  }

  if (currentPage === "emailTemplate") {
    return <EmailTemplate onResetPasswordClick={() => setCurrentPage("createNewPassword")} />;
  }

  if (currentPage === "createNewPassword") {
    return <CreateNewPasswordScreen onBackToHome={() => setCurrentPage("landing")} onSavePassword={() => setCurrentPage("login")} />;
  }

  if (currentPage === "myProfile") {
    return <MyProfileViewProfilePage onBackToHome={() => setCurrentPage("landing")} onEditProfileClick={() => setCurrentPage("myProfileEdit")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onComplaintManagementClick={() => setCurrentPage("complaintView")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "myProfileEdit") {
    return <MyProfileEditProfilePage onBackToHome={() => setCurrentPage("landing")} onViewProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reports")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dashboard") {
    return <DashboardCSMSPage onBackToHome={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onFeedbackFormClick={() => setCurrentPage("dashboardFeedback")} onSeePurposeOfVisitBreakdownClick={() => setCurrentPage("purposeOfVisitBreakdown")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onLogout={() => setCurrentPage("login")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} />;
  }

  if (currentPage === "dashboardFeedback") {
    return <DashboardFeedbackFormPage onBackToHome={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onCSMSFormClick={() => setCurrentPage("dashboard")} onSeeBreakdownClick={() => setCurrentPage("scoreBreakdown")} onSeeAgeBreakdownClick={() => setCurrentPage("ageBreakdown")} onClientSexBreakdownClick={() => setCurrentPage("clientSexBreakdown")} onPurposeOfVisitBreakdownClick={() => setCurrentPage("purposeOfVisitBreakdown")} onStatusOfComplaintBreakdownClick={() => setCurrentPage("statusOfComplaintBreakdown")} onNatureOfComplaintBreakdownClick={() => setCurrentPage("natureOfComplaintBreakdown")} onSuggestionsCommentsBreakdownClick={() => setCurrentPage("suggestionsCommentsBreakdown")} onReportsClick={() => setCurrentPage("reports")} onLogout={() => setCurrentPage("login")} onRespondentsBreakdownClick={() => setCurrentPage("respondentsBreakdown")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onUserManagementClick={() => setCurrentPage("userManagement")} />;
  }

  if (currentPage === "scoreBreakdown") {
    return <ScoreBreakdownPage onBackClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reports")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "totalRespondentsBreakdown") {
    return <TotalRespondentsBreakdownPage onBackClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "serviceQualityBreakdown") {
    return <ServiceQualityDimensionsBreakdownPage onBackClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "clientSexBreakdown") {
    return <ClientSexBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "purposeOfVisitBreakdown") {
    return <PurposeOfVisitBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "clientTypeBreakdown") {
    return <ClientTypeBreakdownPage onBackClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "officeBreakdown") {
    return <OfficeBreakdownPage onBackClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "ageBreakdown") {
    return <AgeBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "statusOfComplaintBreakdown") {
    return <StatusOfComplaintBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "natureOfComplaintBreakdown") {
    return <NatureOfComplaintBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "suggestionsCommentsBreakdown") {
    return <SuggestionsCommentsBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "respondentsBreakdown") {
    return <RespondentsBreakdownPage onBackClick={() => setCurrentPage("dashboardFeedback")} onLogout={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "reports") {
    return <ReportsCSMSFormPage onBackToHome={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onGenerateReportClick={() => setCurrentPage("reportsGenerate")} onDashboardClick={() => setCurrentPage("dashboard")} />;
  }

  if (currentPage === "reportsGenerate") {
    return <ReportsGenerateReportPage onBackClick={() => setCurrentPage("reports")} onComplaintManagementClick={() => setCurrentPage("complaintManagement")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} />;
  }

  if (currentPage === "reportsSummaryResults") {
    return <ReportsSummaryResultsPage onBackClick={() => setCurrentPage("reports")} onComplaintManagementClick={() => setCurrentPage("complaintManagement")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onScheduledReportsClick={() => setCurrentPage("reportsScheduledAnnual")} onMyProfileClick={() => setCurrentPage("myProfile")} onKnowledgeBaseNavigationClick={() => setCurrentPage("knowledgeBase")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onAuditTrailNavigationClick={() => setCurrentPage("auditTrail")} onUserManagementNavigationClick={() => setCurrentPage("userManagement")} onDashboardNavigationClick={() => setCurrentPage("dashboard")} onDataNavigationClick={() => setCurrentPage("dataSurveyResponseCSMS")} onFeedbackReportClick={() => setCurrentPage("reportsFeedbackReport")} onBackToHomeClick={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "reportsScheduledAnnual") {
    return <ReportsScheduledAnnualPage onBackClick={() => setCurrentPage("reports")} onComplaintManagementClick={() => setCurrentPage("complaintManagement")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseNavigationClick={() => setCurrentPage("knowledgeBase")} onDataNavigationClick={() => setCurrentPage("dataSurveyBuilderCSMSForm")} onDashboardNavigationClick={() => setCurrentPage("dashboardCSMSForm")} onAuditTrailNavigationClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementNavigationClick={() => setCurrentPage("userManagement")} onSettingsNavigationClick={() => setCurrentPage("settingsSMTP")} onCSMSReportClick={() => setCurrentPage("reportsScheduledCSMSReport")} onFeedbackReportClick={() => setCurrentPage("reportsScheduledFeedbackReport")} onReportGenerationClick={() => setCurrentPage("reportsReportGeneration2")} onGenerateReport2Click={() => setCurrentPage("reportsReportGeneration3")} onGenerateReport3Click={() => setCurrentPage("reportsReportGeneration4")} />;
  }

  if (currentPage === "reportsFeedbackReport") {
    return <ReportsFeedbackReportPage onBackClick={() => setCurrentPage("reports")} onComplaintManagementClick={() => setCurrentPage("complaintManagement")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseNavigationClick={() => setCurrentPage("knowledgeBase")} onDataNavigationClick={() => setCurrentPage("dataSurveyResponseCSMS")} onDashboardNavigationClick={() => setCurrentPage("dashboardCSMSForm")} onAuditTrailNavigationClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementNavigationClick={() => setCurrentPage("userManagement")} onSettingsNavigationClick={() => setCurrentPage("settingsSMTP")} onCSMSReportClick={() => setCurrentPage("reportsSummaryResults")} onBackToHomeClick={() => setCurrentPage("landing")} onReportGenerationClick={() => setCurrentPage("reportsReportGeneration")} onScheduledReportsClick={() => setCurrentPage("reportsScheduledAnnualReport")} />;
  }

  if (currentPage === "reportsScheduledCSMSReport") {
    return <ReportsScheduledCSMSReportPage onAnnualReportClick={() => setCurrentPage("reportsScheduledAnnualReport")} onFeedbackReportClick={() => setCurrentPage("reportsScheduledFeedbackReport")} onBackClick={() => setCurrentPage("reports")} onComplaintManagementClick={() => setCurrentPage("complaintManagement")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onDashboardClick={() => setCurrentPage("dashboardCSMSForm")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onCSMSReportClick={() => setCurrentPage("reportsSummaryResults")} onBackToHomeClick={() => setCurrentPage("landing")} onGenerateReport2Click={() => setCurrentPage("reportsReportGeneration3")} onGenerateReport3Click={() => setCurrentPage("reportsReportGeneration4")} onGenerateReport4Click={() => setCurrentPage("reportsReportGeneration5")} onGenerateReport5Click={() => setCurrentPage("reportsReportGeneration6")} />;
  }

  if (currentPage === "reportsScheduledFeedbackReport") {
    return <ReportsScheduledFeedbackReportPage onCSMSFormClick={() => setCurrentPage("reportsScheduledCSMSReport")} onAnnualReportClick={() => setCurrentPage("reportsScheduledAnnualReport")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToHomeClick={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "reportsScheduledAnnualReport") {
    return <ReportsScheduledAnnualReportPage onAnnualReportClick={() => setCurrentPage("reportsScheduledAnnualReport")} onCSMSReportClick={() => setCurrentPage("reportsScheduledCSMSReport")} onFeedbackReportClick={() => setCurrentPage("reportsScheduledFeedbackReport")} onCSMSFormClick={() => setCurrentPage("reportsScheduledCSMSForm")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToHomeClick={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "reportsScheduledCSMSForm") {
    return <ReportsScheduledCSMSFormPage onAnnualReportClick={() => setCurrentPage("reportsScheduledAnnualReport")} onCSMSFormClick={() => setCurrentPage("reportsScheduledCSMSForm")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToHomeClick={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "reportsReportGeneration") {
    return <ReportsReportGenerationPage onBackClick={() => setCurrentPage("reportsFeedbackReport")} onComplaintManagementClick={() => setCurrentPage("complaintManagement")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseNavigationClick={() => setCurrentPage("knowledgeBase")} onDataNavigationClick={() => setCurrentPage("dataSurveyBuilderCSMSForm")} onDashboardNavigationClick={() => setCurrentPage("dashboardCSMSForm")} onAuditTrailNavigationClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementNavigationClick={() => setCurrentPage("userManagement")} onSettingsNavigationClick={() => setCurrentPage("settingsSMTP")} onCSMSReportClick={() => setCurrentPage("reportsSummaryResults")} onBackToHomeClick={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "reportsReportGeneration2") {
    return <ReportGenerationWrapper onBackClick={() => setCurrentPage("reportsScheduledAnnual")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onDashboardClick={() => setCurrentPage("dashboard")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "reportsReportGeneration3") {
    return <ReportGeneration2Wrapper onBackClick={() => setCurrentPage("reportsScheduledAnnual")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onDashboardClick={() => setCurrentPage("dashboard")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "reportsReportGeneration4") {
    return <ReportGeneration3Wrapper onBackClick={() => setCurrentPage("reportsScheduledAnnual")} onMyProfileClick={() => setCurrentPage("myProfile")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onDashboardClick={() => setCurrentPage("dashboard")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "reportsReportGeneration5") {
    return <ReportGeneration4Wrapper onBackClick={() => setCurrentPage("reportsScheduledCSMSReport")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboardCSMSForm")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} />;
  }

  if (currentPage === "reportsReportGeneration6") {
    return <ReportGeneration5Wrapper onBackClick={() => setCurrentPage("reportsScheduledCSMSReport")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboardCSMSForm")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onSummaryOfResultsClick={() => setCurrentPage("reportsSummaryResults")} />;
  }

  if (currentPage === "complaintManagement") {
    return <ComplaintManagementPage onBackToHome={() => setCurrentPage("landing")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} />;
  }

  if (currentPage === "complaintView") {
    return <ComplaintViewPage onBackToHome={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "knowledgeBase") {
    return <KnowledgeBaseViewPage onBackToHome={() => setCurrentPage("landing")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onCMSClick={() => setCurrentPage("knowledgeBaseCMS")} onFAQClick={() => setCurrentPage("knowledgeBaseFAQ")} onAddKBClick={() => setCurrentPage("knowledgeBaseAddKB")} />;
  }

  if (currentPage === "knowledgeBaseCMS") {
    return <KnowledgeBaseContentManagementSystemPage onBackToHomeClick={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onViewKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onFAQManagementClick={() => setCurrentPage("knowledgeBaseFAQ")} />;
  }

  if (currentPage === "knowledgeBaseFAQ") {
    return <KnowledgeBaseFAQManagementModulePage onBackToHomeClick={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onViewKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onCMSClick={() => setCurrentPage("knowledgeBaseCMS")} onAddNewClick={() => setCurrentPage("knowledgeBaseAddArticle")} />;
  }

  if (currentPage === "knowledgeBaseAddKB") {
    return <KnowledgeBaseAddKnowledgeBasePage onBackToHomeClick={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBaseFAQ")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "knowledgeBaseAddForm") {
    return <KnowledgeBaseAddFormPage onBackToHomeClick={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBaseFAQ")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "knowledgeBaseAddArticle") {
    return <KnowledgeBaseAddArticlePage onBackToHomeClick={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToFAQClick={() => setCurrentPage("knowledgeBaseFAQ")} />;
  }

  if (currentPage === "auditTrail") {
    return <AuditTrailLoginHistoryPage onBackToHome={() => setCurrentPage("landing")} onActivityLogsClick={() => setCurrentPage("auditTrailActivityLogs")} onUserManagementClick={() => setCurrentPage("userManagement")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "auditTrailActivityLogs") {
    return <AuditTrailActivityLogsPage onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onBackToHome={() => setCurrentPage("landing")} onLoginHistoryClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "userManagement") {
    return <UserManagementUserAccountsPage onBackToHome={() => setCurrentPage("landing")} onAddNewUserClick={() => setCurrentPage("userManagementAddNewUser")} onEditClick={() => setCurrentPage("userManagementEditUser")} onRolesPermissionsClick={() => setCurrentPage("userManagementRolesPermissions")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onLogout={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "userManagementAddNewUser") {
    return <UserManagementAddNewUserPage onBackClick={() => setCurrentPage("userManagement")} onUserAdded={() => setCurrentPage("userManagement")} />;
  }

  if (currentPage === "userManagementEditUser") {
    return <UserManagementEditUserPage onBackClick={() => setCurrentPage("userManagement")} />;
  }

  if (currentPage === "userManagementRolesPermissions") {
    return <UserManagementRolesPermissionsPage onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboardCSMS")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToHome={() => setCurrentPage("landing")} onUserAccountsClick={() => setCurrentPage("userManagement")} onViewClick={() => setCurrentPage("userManagementViewRole")} onEditClick={() => setCurrentPage("userManagementEditRole")} onLogout={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "userManagementViewRole") {
    return <UserManagementViewRolePage onBackClick={() => setCurrentPage("userManagementRolesPermissions")} onUserAccountsClick={() => setCurrentPage("userManagement")} onEditClick={() => setCurrentPage("userManagementEditRole")} />;
  }

  if (currentPage === "userManagementEditRole") {
    return (
      <>
        <UserManagementEditRoleWrapper 
          onBackClick={() => setCurrentPage("userManagementRolesPermissions")} 
          onUserAccountsClick={() => setCurrentPage("userManagement")} 
          onBackToEditClick={() => setCurrentPage("userManagementEditRole")} 
          onSaveClick={() => setShowEditRoleModal(true)}
        />
        {showEditRoleModal && (
          <>
            {/* Dark overlay background with 40% opacity */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-40 z-50"
              onClick={() => setShowEditRoleModal(false)}
            />
            {/* Modal centered on screen */}
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <div className="w-[600px] h-[220px] pointer-events-auto">
                <EditRoleConfirmationModal 
                  onClose={() => setShowEditRoleModal(false)} 
                  onOkClick={() => {
                    setShowEditRoleModal(false);
                    setCurrentPage("userManagement");
                  }}
                />
              </div>
            </div>
          </>
        )}
      </>
    );
  }

  if (currentPage === "settingsSMTP") {
    return <SettingsSMTPSettingsPage onBackToHome={() => setCurrentPage("landing")} onOrgManagementClick={() => setCurrentPage("settingsOrgManagement")} onAddNewConfigClick={() => setCurrentPage("settingsAddSMTPConfig")} onEditClick={() => setCurrentPage("settingsEditSMTPConfig")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "settingsOrgManagement") {
    return <SettingsOrgManagementPage onBackToHome={() => setCurrentPage("landing")} onSMTPSettingsClick={() => setCurrentPage("settingsSMTP")} onAddNewClick={() => setCurrentPage("settingsAddOrganization")} onEditClick={() => setCurrentPage("settingsEditOrganization")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onDataClick={() => setCurrentPage("dataSurveyResponseCSMS")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "settingsAddSMTPConfig") {
    return <SettingsAddSMTPConfigPage onBackClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "settingsEditSMTPConfig") {
    return <SettingsEditSMTPConfigPage onBackClick={() => setCurrentPage("settingsSMTP")} onSaveSuccess={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "settingsAddOrganization") {
    return <SettingsAddOrganizationPage onBackClick={() => setCurrentPage("settingsOrgManagement")} />;
  }

  if (currentPage === "settingsEditOrganization") {
    return <SettingsEditOrganizationPage onBackClick={() => setCurrentPage("settingsOrgManagement")} onSaveClick={() => setCurrentPage("settingsOrgManagement")} />;
  }

  if (currentPage === "csmsReferenceNumber") {
    return <CSMSReferenceNumberPage onBackToHome={() => setCurrentPage("landing")} onForgotClientIdClick={() => setCurrentPage("forgotClientId")} onProceedToSurveyClick={() => setCurrentPage("feedbackSurvey")} onCreateNowClick={() => setCurrentPage("signup")} />;
  }

  if (currentPage === "forgotClientId") {
    return <ForgotClientIdPage onBackToHome={() => setCurrentPage("landing")} onSubmitClick={() => setCurrentPage("emailTemplate")} />;
  }

  if (currentPage === "feedbackSurvey") {
    return <FeedbackSurveyPage onBackToHome={() => setCurrentPage("landing")} onTakeSurveyClick={() => setCurrentPage("csms1")} onCSMSurveyClick={() => setCurrentPage("csmsSurvey")} onUpdateInformationClick={() => setCurrentPage("updateInformationClient")} />;
  }

  if (currentPage === "csmsSurvey") {
    return <CSMSurveyPage onBackToHome={() => setCurrentPage("landing")} onUpdateInformationClick={() => setCurrentPage("feedbackSurvey")} onFeedbackSurveyClick={() => setCurrentPage("feedbackSurvey")} onTakeSurveyClick={() => setCurrentPage("csms1")} onGenerateClientIdClick={() => setCurrentPage("generateClientId2")} />;
  }

  if (currentPage === "csms1") {
    return (
      <>
        <CSMS1Page 
          onBackToHome={() => setCurrentPage("landing")} 
          onBackClick={() => setCurrentPage("feedbackSurvey")} 
          onSubmitClick={() => setShowModal(true)}
          onUpdateInfoClick={() => setCurrentPage("updateInformationClient")}
          onCsmSurveyClick={() => setCurrentPage("csmsSurvey")}
        />
        {showModal && (
          <>
            {/* Dark overlay background with 40% opacity */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-40 z-50"
              onClick={() => setShowModal(false)}
            />
            {/* Modal centered on screen */}
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <div className="w-[370px] h-[440px] pointer-events-auto">
                <Modal 
                  onClose={() => setShowModal(false)} 
                  onOkClick={() => {
                    setShowModal(false);
                    setCurrentPage("feedbackSurvey");
                  }}
                />
              </div>
            </div>
          </>
        )}
      </>
    );
  }

  if (currentPage === "feedbackFormReferenceNumber") {
    return <FeedbackFormReferenceNumberPage onBackToHome={() => setCurrentPage("landing")} onForgotClientIdClick={() => setCurrentPage("forgotClientId")} onProceedToSurveyClick={() => setCurrentPage("feedbackSurvey")} onCreateNowClick={() => setCurrentPage("signup")} />;
  }

  if (currentPage === "complaintTicketNumber") {
    return <ComplaintTicketNumberPage onBackToHome={() => setCurrentPage("landing")} onForgotClientIdClick={() => setCurrentPage("forgotClientId")} onProceedToSurveyClick={() => setCurrentPage("feedbackSurvey")} onCreateNowClick={() => setCurrentPage("signup")} onTrackComplaintClick={() => setCurrentPage("complaintStatus")} onAddComplaintClick={() => setCurrentPage("csmsReferenceNumber")} />;
  }

  if (currentPage === "complaintStatus") {
    return <ComplaintStatusPage onBackToHome={() => setCurrentPage("landing")} onForgotClientIdClick={() => setCurrentPage("forgotClientId")} onProceedToSurveyClick={() => setCurrentPage("feedbackSurvey")} onCreateNowClick={() => setCurrentPage("signup")} />;
  }

  if (currentPage === "generateClientId") {
    return <GenerateClientIdPage onBackToHome={() => setCurrentPage("landing")} />;
  }

  if (currentPage === "updateInformationClient") {
    return (
      <>
        <UpdateInformationClientPage 
          onBackToHome={() => setCurrentPage("landing")} 
          onGenerateClientIdClick={() => setCurrentPage("generateClientId2")} 
          onUpdateInformationClick={() => setShowUpdateInformationModal(true)}
          onProceedToSurveyClick={() => setCurrentPage("csmsSurvey")} 
        />
        {(showUpdateInformationModal || showCheckEmailModal) && (
          <>
            {/* Dark overlay background with 40% opacity */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-40 z-50"
              onClick={() => {
                setShowUpdateInformationModal(false);
                setShowCheckEmailModal(false);
              }}
            />
            {/* Modal centered on screen */}
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              {showUpdateInformationModal && !showCheckEmailModal ? (
                <div className="w-[430px] h-[264px] pointer-events-auto">
                  <UpdateInformationModal 
                    onGenerateOTPClick={() => {
                      setShowUpdateInformationModal(false);
                      setShowCheckEmailModal(true);
                    }}
                    onCancelClick={() => {
                      setShowUpdateInformationModal(false);
                      setShowCheckEmailModal(false);
                    }}
                  />
                </div>
              ) : (
                <div className="w-[550px] h-[580px] pointer-events-auto">
                  <CheckEmailModal 
                    onVerifyClick={() => {
                      setShowUpdateInformationModal(false);
                      setShowCheckEmailModal(false);
                      setCurrentPage("updateInformationEdit");
                    }}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </>
    );
  }

  if (currentPage === "updateInformationEdit") {
    return (
      <>
        <UpdateInformationEditPage 
          onBackToHome={() => setCurrentPage("landing")} 
          onSaveChangesClick={() => setShowSaveChangesModal(true)}
          onCancelClick={() => setShowUnsavedChangesModal(true)}
          onProceedToSurvey={() => setCurrentPage("csmsSurvey")}
        />
        {(showSaveChangesModal || showSuccessModal || showUnsavedChangesModal) && (
          <>
            {/* Dark overlay background with 40% opacity */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-40 z-50"
              onClick={() => {
                setShowSaveChangesModal(false);
                setShowSuccessModal(false);
                setShowUnsavedChangesModal(false);
              }}
            />
            {/* Modal centered on screen */}
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              {showUnsavedChangesModal ? (
                <div className="w-[430px] h-[264px] pointer-events-auto">
                  <UnsavedChangesModal 
                    onCancelClick={() => {
                      setShowUnsavedChangesModal(false);
                    }}
                    onContinueClick={() => {
                      setShowUnsavedChangesModal(false);
                      setCurrentPage("updateInformationClient");
                    }}
                  />
                </div>
              ) : showSaveChangesModal && !showSuccessModal ? (
                <div className="w-[500px] h-[228px] pointer-events-auto">
                  <SaveChangesModal 
                    onContinueClick={() => {
                      setShowSaveChangesModal(false);
                      setShowSuccessModal(true);
                    }}
                  />
                </div>
              ) : (
                <div className="w-[500px] h-[480px] pointer-events-auto">
                  <SuccessModal 
                    onClose={() => {
                      setShowSaveChangesModal(false);
                      setShowSuccessModal(false);
                    }}
                    onOkClick={() => {
                      setShowSaveChangesModal(false);
                      setShowSuccessModal(false);
                      setCurrentPage("updateInformationClient");
                    }}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </>
    );
  }

  if (currentPage === "generateClientId2") {
    return <GenerateClientIdPage2 onBackToHome={() => setCurrentPage("landing")} onClientInformationClick={() => setCurrentPage("updateInformationClient")} onProceedToSurveyClick={() => setCurrentPage("csmsSurvey")} />;
  }

  if (currentPage === "generateClientId3") {
    return <GenerateClientIdPage3 onBackToHome={() => setCurrentPage("landing")} onUpdateInformationClick={() => setCurrentPage("updateInformationClient")} onProceedToSurveyClick={() => setCurrentPage("csmsSurvey")} />;
  }

  if (currentPage === "dataSurveyBuilderCSMS") {
    return <DataSurveyBuilderCSMSFormPage onBackToHome={() => setCurrentPage("landing")} onMyProfileClick={() => setCurrentPage("myProfile")} onDashboardClick={() => setCurrentPage("dashboard")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onSurveyResponsesClick={() => setCurrentPage("dataSurveyResponseFeedback")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrail")} onUserManagementClick={() => setCurrentPage("userManagement")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onFeedbackFormClick={() => setCurrentPage("dataSurveyBuilderFeedbackForm")} onAddQuestionClick={() => setCurrentPage("dataSurveyBuilderAdd")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dataSurveyBuilderAdd") {
    return <DataSurveyBuilderAddPage onBackClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onMyProfileClick={() => setCurrentPage("myProfileViewProfile")} onDashboardClick={() => setCurrentPage("dashboardCSMS")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onSurveyResponsesClick={() => setCurrentPage("dataSurveyBuilderFeedbackForm")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} />;
  }

  if (currentPage === "dataSurveyBuilderFeedbackForm") {
    return <DataSurveyBuilderFeedbackFormPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDashboardClick={() => setCurrentPage("dashboard")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onCSMSFormClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onSurveyResponsesClick={() => setCurrentPage("dataSurveyResponseCSMS")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dataLanguageSettingCSMS") {
    return <DataLanguageSettingCSMSFormPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onSurveyResponsesClick={() => setCurrentPage("dataSurveyBuilderFeedbackForm")} onDashboardClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onAddLanguageClick={() => setCurrentPage("dataLanguageSettingAdd")} onFeedbackFormClick={() => setCurrentPage("dataLanguageSettingFeedback")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dataLanguageSettingAdd") {
    return <DataLanguageSettingAddPage onBackToHome={() => setCurrentPage("landing")} onBackClick={() => setCurrentPage("dataLanguageSettingCSMS")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onSurveyResponsesClick={() => setCurrentPage("dataSurveyBuilderFeedbackForm")} onDashboardClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onSubmitClick={() => setCurrentPage("dataLanguageSettingCSMS")} />;
  }

  if (currentPage === "dataLanguageSettingFeedback") {
    return <DataLanguageSettingFeedbackFormPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onSurveyResponsesClick={() => setCurrentPage("dataSurveyResponseCSMS")} onDashboardClick={() => setCurrentPage("dashboard")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onCSMSFormClick={() => setCurrentPage("dataLanguageSettingCSMS")} onAddLanguageClick={() => setCurrentPage("dataLanguageSettingAdd")} />;
  }

  if (currentPage === "dataSurveyResponseCSMS") {
    return (
      <DataSurveyResponseCSMSFormPage
        onBackToHome={() => setCurrentPage("landing")}
        onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")}
        onMyProfileClick={() => setCurrentPage("myProfile")}
        onReportsClick={() => setCurrentPage("reportsSummaryResults")}
        onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")}
        onDashboardClick={() => setCurrentPage("dashboard")}
        onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")}
        onAuditTrailClick={() => setCurrentPage("auditTrail")}
        onUserManagementClick={() => {
          console.log("User Management clicked in Data Survey Response CSMS page - navigating to userManagement");
          setCurrentPage("userManagement");
        }}
        onSettingsClick={() => setCurrentPage("settingsSMTP")}
        onSurveyResponsesClick={() => setCurrentPage("dataSurveyResponseData")}
      />
    );
  }

  if (currentPage === "dataSurveyResponseData") {
    return <DataSurveyResponseDataPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDashboardClick={() => setCurrentPage("dashboard")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onFeedbackFormClick={() => setCurrentPage("dataSurveyResponseFeedback")} onViewClick={() => setCurrentPage("dataSurveyResponseDetail")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dataSurveyResponseFeedback") {
    return <DataSurveyResponseFeedbackFormPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDashboardClick={() => setCurrentPage("dashboard")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onCSMSFormClick={() => setCurrentPage("dataSurveyResponseData")} onViewComplaintClick={() => setCurrentPage("complaintDetail")} onLogout={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dataSurveyResponseDetail") {
    return <DataSurveyResponseDetailPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDashboardClick={() => setCurrentPage("dashboard")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToList={() => setCurrentPage("dataSurveyResponseData")} />;
  }

  if (currentPage === "complaintDetail") {
    return <ComplaintDetailPage onBackToHome={() => setCurrentPage("landing")} onSurveyBuilderClick={() => setCurrentPage("dataSurveyBuilderCSMS")} onMyProfileClick={() => setCurrentPage("myProfile")} onReportsClick={() => setCurrentPage("reportsSummaryResults")} onKnowledgeBaseClick={() => setCurrentPage("knowledgeBase")} onDashboardClick={() => setCurrentPage("dashboard")} onLanguageSettingsClick={() => setCurrentPage("dataLanguageSettingCSMS")} onAuditTrailClick={() => setCurrentPage("auditTrailLoginHistory")} onUserManagementClick={() => setCurrentPage("userManagementUserAccounts")} onSettingsClick={() => setCurrentPage("settingsSMTP")} onBackToList={() => setCurrentPage("dataSurveyResponseFeedback")} onNavigateToFeedback={() => setCurrentPage("dataSurveyResponseFeedback")} />;
  }

  return <LandingPage onLoginClick={() => setCurrentPage("login")} onSignUpClick={() => setCurrentPage("signup")} onCSMSClick={() => setCurrentPage("csmsReferenceNumber")} onFeedbackFormClick={() => setCurrentPage("feedbackFormReferenceNumber")} onComplaintTrackingClick={() => setCurrentPage("complaintTicketNumber")} onComplaintStatusClick={() => setCurrentPage("complaintStatus")} onGenerateClientIdClick={() => setCurrentPage("generateClientId")} />;
}