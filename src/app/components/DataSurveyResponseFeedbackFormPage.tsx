import { NavSide } from "../../imports/DataSurveyResponse-115-2277";
import svgPaths from "../../imports/svg-3wwhuuj3wy";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import Card from "../../imports/Card-184-5036";
import { useState } from "react";
import LogoutOverlay from "../../imports/PrimitiveDiv-239-837";

// Data Survey Responses Feedback Form Page
// This component shows the Feedback Form tab as active with the existing navigation sidebar
export default function DataSurveyResponseFeedbackFormPage({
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
  onCSMSFormClick,
  onViewComplaintClick,
  onLogout,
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
  onCSMSFormClick?: () => void;
  onViewComplaintClick?: () => void;
  onLogout?: () => void;
}) {
  const [isLogoutOverlayVisible, setLogoutOverlayVisible] = useState(false);

  const handleLogoutClick = () => {
    setLogoutOverlayVisible(true);
  };

  const handleLogoutOverlayClose = () => {
    setLogoutOverlayVisible(false);
  };

  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Data Survey Responses Feedback Form Page">
      <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.78px] w-[1523px]">
        {/* Top Bar with Back to Home */}
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
          <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" onClick={onBackToHome}>
            <div className="absolute left-0 size-[16px] top-[4px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <g>
                  <path d={svgPaths.p96c9680} stroke="#4A5565" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  <path d="M12.6667 8H3.33333" stroke="#4A5565" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                </g>
              </svg>
            </div>
            <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px] whitespace-nowrap">Back to Home</p>
          </div>
          <div className="content-stretch flex items-center relative rounded-[10px] shrink-0 w-[186px]">
            <div className="h-[40px] relative shrink-0">
              <div 
                className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative cursor-pointer"
                onClick={handleLogoutClick}
              >
                <div className="h-[35.987px] relative shrink-0 w-[134.012px]">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
                    <div className="h-[20px] relative shrink-0 w-[134.012px]">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[67.5px] not-italic text-[#101828] text-[14px] text-center top-[-1.2px] whitespace-nowrap">Juan Reyes Dela Cruz</p>
                      </div>
                    </div>
                    <div className="h-[15.988px] relative shrink-0 w-[36.063px]">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
                        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] text-center whitespace-nowrap">Admin</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#d1d5dc] relative rounded-[26843500px] shrink-0 size-[40px]">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <div className="relative shrink-0 size-[20px]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <g>
                          <path d={svgPaths.p2026e800} stroke="#4A5565" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          <path d={svgPaths.p32ab0300} stroke="#4A5565" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {isLogoutOverlayVisible && (
                <>
                  {/* Click outside to close overlay */}
                  <div 
                    className="fixed inset-0 z-40"
                    onClick={handleLogoutOverlayClose}
                  />
                  
                  {/* Logout overlay */}
                  <div className="absolute right-0 top-[calc(100%+8px)] w-[222.4px] h-[100.99px] z-50">
                    <LogoutOverlay onLogout={() => {
                      handleLogoutOverlayClose();
                      if (onLogout) onLogout();
                    }} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Content Area with Tabs */}
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          {/* Tabs - Feedback Form is now ACTIVE */}
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
            {/* CSMS Form Tab - INACTIVE */}
            <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onCSMSFormClick}>
              <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
                <p className="leading-none">CSMS Form</p>
              </div>
            </div>
            {/* Feedback Form Tab - ACTIVE */}
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
              <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
                <p className="leading-none">Feedback Form</p>
              </div>
            </div>
          </div>

          {/* White Card with Content */}
          <Card onViewClick={onViewComplaintClick} />
        </div>
      </div>

      {/* Navigation Sidebar */}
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