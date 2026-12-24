const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img=(src,fb,alt="",loading="lazy")=>src?`<img src="${esc(src)}" alt="${esc(alt)}" loading="${loading}" onerror="this.replaceWith(document.createTextNode('${fb}'))">`:fb;

const COPY={
  mr:{
    navAbout:"आमच्याबद्दल",navJourney:"प्रवास",navChampions:"चॅम्पियन्स",navGallery:"गॅलरी",navCommittee:"समिती",navPartners:"भागीदार",navRules:"नियम",navFaq:"प्रश्न",navRegister:"नोंदणी करा <span aria-hidden=\"true\">↗</span>",
    seasonLabel:"सीझन २ <i>•</i> २०२७",heroTitle:"एकत्र खेळूया.<br><span>एकत्र जल्लोष करूया.</span>",heroCopy:"जैन समाजातील खेळाडू, एक खेळपट्टी आणि अविस्मरणीय क्षण. तुमची जागा आजच निश्चित करा.",playerRegister:"खेळाडू म्हणून नोंदणी",exploreLeague:"लीग एक्सप्लोर करा",communityNote:"खेळा. नाती जोडा. जल्लोष करा.",artCard:"३०–३१ जानेवारी • सीझन २",scrollLabel:"खाली स्क्रोल करा",
    aboutKicker:"लीगची ओळख",aboutTitle:"खेळापलीकडचं <span>नातं.</span>",aboutSub:"क्रिकेट. संस्कृती. समाज.",teams:"संघ",players:"खेळाडू",matches:"सामने",daysCelebration:"दिवस जल्लोष",aboutCopy:"जैन संघटनेतर्फे आयोजित ही स्पर्धा तरुणांमध्ये क्रीडा संस्कृती वाढवते आणि प्रतिभावान खेळाडूंना व्यासपीठ देते. फ्रँचायझी-आधारित संघ, खेळाडूंचा ऑक्शन आणि टर्फवरील थरार—प्रत्येक क्षण एकत्र अनुभवण्यासाठी.",
    journeyKicker:"कसा असेल प्रवास?",journeyTitle:"पहिल्या नोंदणीपासून<br><span>चषकापर्यंत.</span>",journeySub:"सीझनमधील प्रत्येक टप्पा, स्पष्ट आणि रोमांचक.",stepOne:"नोंदणी",stepOneCopy:"खेळाडू आणि संघमालक आपली नोंदणी करतात.",stepTwo:"संघमालक निश्चिती",stepTwoCopy:"नोंदणीनुसार समिती संघमालकांची माहिती पडताळते.",stepThree:"खेळाडू ऑक्शन",stepThreeCopy:"ऑक्शनमध्ये संघासाठी खेळाडूंची निवड होते.",stepFour:"लीग सामने",stepFourCopy:"टर्फवर ओव्हर-मर्यादित सामन्यांचा थरार.",stepFive:"फायनल आणि गौरव",stepFiveCopy:"उपांत्य, अंतिम सामना आणि पुरस्कार सोहळा.",venueLabel:"स्थळ",dateLabel:"तारीख",
    championsKicker:"अभिमानाचे क्षण",championsTitle:"विजेते <span>आणि गौरव.</span>",championsSub:"मागील हंगामातील अविस्मरणीय कामगिरी.",galleryKicker:"सीझन २ • खास क्षण",galleryTitle:"मैदानावरचा <span>जल्लोष.</span>",gallerySub:"क्रिकेटचा थरार मोठा पाहण्यासाठी कोणत्याही फोटोवर टॅप करा.",campaignCaption:"कुरुंदवाड प्रीमियर लीग • सीझन २",actionCaption:"फ्लडलाइटमध्ये फलंदाजीचा थरार",stadiumCaption:"स्टेडियममधील जल्लोष",viewPhoto:"फोटो मोठा करून पहा",posterAlt:"कुरुंदवाड प्रीमियर लीग सीझन २ चे पोस्टर",actionAlt:"फ्लडलाइटमध्ये फलंदाजी करणारा क्रिकेटपटू",stadiumAlt:"क्रिकेटपटू आणि जल्लोष करणारे प्रेक्षक",closePhoto:"फोटो बंद करा",lightboxLabel:"फोटो व्ह्यूअर",committeeKicker:"पडद्यामागची टीम",committeeTitle:"समर्पित <span>आयोजन समिती.</span>",committeeSub:"लीगला मैदानात आणणारे आपले लोक.",
    partnersKicker:"आमचे भागीदार",partnersTitle:"चांगल्या खेळाला <span>चांगली साथ.</span>",partnersSub:"आमच्या यशात सहभागी होणाऱ्या भागीदारांचे स्वागत.",titleSponsor:"टायटल स्पॉन्सर",associateSponsor:"असोसिएट स्पॉन्सर",supportPartner:"सपोर्टिंग पार्टनर",comingSoon:"लवकरच",
    rulesKicker:"खेळाची भावना",rulesTitle:"नियम जे <span>खेळ सुंदर ठेवतात.</span>",rulesSub:"सर्वांसाठी निष्पक्ष, सुरक्षित आणि आनंदी खेळ.",ruleOne:"नोंदणी करताना खरी माहिती द्या; समिती तपशील पडताळू शकते.",ruleTwo:"सामने ठरलेल्या षटकांनुसार खेळवले जातील; अंतिम नियम समिती जाहीर करेल.",ruleThree:"नोंदणी केल्याने संघात निवड निश्चित होत नाही; निवड प्रक्रियेचा निर्णय अंतिम असेल.",ruleFour:"पंच आणि समितीचा निर्णय अंतिम. कोणताही आक्षेप कर्णधारामार्फत नोंदवा.",ruleFive:"खिलाडूवृत्ती जपा. गैरवर्तन किंवा नशा केल्यास स्पर्धेतून निलंबन होऊ शकते.",ruleSix:"जर्सी आणि लागू नोंदणी शुल्काबद्दलची माहिती समिती कळवेल.",
    faqKicker:"माहिती हवी आहे?",faqTitle:"तुमचे प्रश्न, <span>आमची उत्तरे.</span>",faqOne:"नोंदणी कोणासाठी खुली आहे?",faqOneAnswer:"जैन समाजातील इच्छुक खेळाडू आणि संघमालक नोंदणी करू शकतात.",faqTwo:"नोंदणी शुल्क किती आहे?",faqThree:"संघमालकांची निवड कशी होते?",faqThreeAnswer:"समिती संघमालकांच्या नोंदणीची माहिती पडताळून अंतिम निर्णय कळवते.",faqFour:"नोंदणीनंतर पुढे काय?",faqFourAnswer:"समिती WhatsApp वर तुमच्याशी संपर्क साधेल.",
    registerKicker:"नोंदणी",registerTitle:"तुमचा <span>सीझन सुरू करा.</span>",registerSub:"खेळाडू म्हणून नोंदणी करा किंवा संघमालक म्हणून सहभागी व्हा.",playerTab:"🏏 खेळाडू",ownerTab:"♟ संघमालक",playerFormTitle:"खेळाडू नोंदणी",ownerFormTitle:"संघमालक नोंदणी",requiredHint:"तारांकित (*) माहिती आवश्यक आहे.",submitPlayer:"नोंदणी सादर करा",submitOwner:"सादर करा",footerLine:"खेळ आपला, अभिमान समाजाचा.",footerLeague:"BJS प्रीमियर लीग",contactLabel:"संपर्क",
    adminTab:"🔒 Admin",playerFeeLabel:"खेळाडू नोंदणी शुल्क",ownerFeeLabel:"संघमालक नोंदणी शुल्क",upiLabel:"UPI ID",payWithUpi:"UPI अॅपमधून पेमेंट",upiApps:"GPay, PhonePe, Paytm किंवा Amazon Pay वापरा.",demoPaymentNote:"UPI ID नोंदवला आहे; लाभार्थ्याचे नाव आणि सुरक्षित बॅकएंड निश्चित होईपर्यंत पेमेंट लिंक बंद राहील. पैसे पाठवण्यापूर्वी आयोजकांकडून तपशील खात्री करून घ्या.",livePaymentNote:"पेमेंट केल्यानंतर व्यवहाराचा स्क्रीनशॉट अपलोड करा. पेमेंटची पडताळणी अॅडमिन करेल.",ownerAccessTitle:"माझा संघ डॅशबोर्ड",ownerAccessCopy:"अॅडमिनकडून मंजुरी मिळाल्यानंतर तुमच्या ईमेलवर लॉगिन कोड मागवा.",emailLabel:"ईमेल",sendCode:"लॉगिन कोड पाठवा",otpLabel:"ईमेलवर आलेला ६ अंकी कोड",verifyCode:"कोड तपासा",logout:"लॉगआउट",ownerTeam:"तुमचा संघ",ownerPlayers:"तुमच्या संघातील खेळाडू",noTeamPlayers:"अॅडमिनने अजून खेळाडू नियुक्त केलेले नाहीत.",adminApproval:"मंजुरी",paymentStatus:"पेमेंट स्थिती",teamStatus:"संघ स्थिती",uploadHint:"JPG, PNG किंवा WebP • कमाल 3 MB",backendRequired:"नोंदणी सुरू करण्यासाठी अॅडमिनने सुरक्षित बॅकएंड कॉन्फिगर करणे आवश्यक आहे.",paymentNotReady:"लाभार्थ्याचे नाव आणि सुरक्षित बॅकएंड निश्चित होईपर्यंत नोंदणी/पेमेंट सुरू होणार नाही.",backendSchemaMismatch:"नोंदणी फॉर्म आणि बॅकएंड जुळत नाहीत. अॅडमिनने apps-script/Code.gs ची नवीनतम आवृत्ती नवीन web-app version म्हणून deploy करावी.",backendLegacySchema:"बॅकएंड अजून या फॉर्ममधून काढलेली माहिती मागत आहे. अॅडमिनने apps-script/Code.gs ची नवीनतम आवृत्ती नवीन web-app version म्हणून deploy करावी.",otpSent:"लॉगिन कोड तुमच्या ईमेलवर पाठवला आहे.",ownerPending:"तुमची संघमालक नोंदणी अॅडमिनच्या मंजुरीच्या प्रतीक्षेत आहे.",codeError:"कोड पाठवता आला नाही. ईमेल आणि बॅकएंड तपासा.",loginError:"लॉगिन अयशस्वी. कोड तपासा किंवा पुन्हा मागवा.",mobileError:"मोबाईल आणि WhatsApp क्रमांक प्रत्येकी नेमके १० अंकांचे असावेत.",fileError:"प्रोफाइल फोटो आणि पेमेंट स्क्रीनशॉट दोन्ही अपलोड करा.",fileTypeError:"फक्त JPG, PNG किंवा WebP फोटो अपलोड करा.",fileSizeError:"प्रत्येक फोटो 3 MB किंवा त्यापेक्षा कमी असावा.",emailError:"वैध ईमेल पत्ता टाका.",backendError:"नोंदणी पाठवता आली नाही. बॅकएंड कॉन्फिगरेशन तपासा.",uploadSuccess:"नोंदणी विनंती पाठवली. अॅडमिनकडून पेमेंट आणि माहिती पडताळली जाईल.",assigned:"नियुक्त",unassigned:"नियुक्त नाही",paid:"पडताळले",pending:"प्रलंबित",approved:"मंजूर",rejected:"नामंजूर",unknown:"—",
    countdownDay:"दिवस",countdownHour:"तास",countdownMinute:"मिनिटे",countdownSecond:"सेकंद",dateSoon:"लवकरच जाहीर",dateAnnounced:"तारीख लवकरच",choose:"निवडा",
    upiChooserTitle:"UPI अॅप निवडा",upiChooserHelp:"तुमच्या फोनमध्ये असलेले अॅप निवडा. रक्कम आणि लीगचे तपशील आधीच भरले जातील.",upiAmountLabel:"पेमेंट रक्कम",otherUpiApp:"इतर UPI अॅप",upiFallback:"अॅप उघडले नाही तर UPI ID कॉपी करून UPI अॅपमध्ये पेमेंट करा.",copyUpiId:"UPI ID कॉपी करा",upiCopied:"UPI ID कॉपी झाला.",upiCopyFailed:"कॉपी करता आले नाही. UPI ID निवडून कॉपी करा.",closeUpiChooser:"पेमेंट पर्याय बंद करा",localServerRequired:"नोंदणीसाठी वेबसाइट Live Server किंवा Python सर्व्हरवर उघडा; index.html थेट उघडू नका.",backendPaymentSetup:"Apps Script Script Properties मध्ये UPI_ID, UPI_PAYEE आणि PAYMENTS_ENABLED=true तपासा.",
    selectError:"कृपया आवश्यक माहिती भरा.",mobileError:"वैध १० अंकी मोबाईल नंबर टाका.",saveError:"सेव्ह झाले नाही. पुन्हा प्रयत्न करा.",success:"✅ यशस्वीरीत्या सादर झाले. धन्यवाद!",demo:" (डेमो मोड)"
  },
  en:{
    navAbout:"About",navJourney:"The journey",navChampions:"Champions",navGallery:"Gallery",navCommittee:"Committee",navPartners:"Partners",navRules:"Rules",navFaq:"FAQs",navRegister:"Register <span aria-hidden=\"true\">↗</span>",
    seasonLabel:"SEASON 2 <i>•</i> 2027",heroTitle:"Play Together.<br><span>Celebrate Together.</span>",heroCopy:"Jain community. One pitch. Unforgettable moments. Make your place in the league today.",playerRegister:"Register as a player",exploreLeague:"Explore the league",communityNote:"Play. Connect. Celebrate.",artCard:"JAN 30–31 • SEASON 2",scrollLabel:"Scroll to explore",
    aboutKicker:"THE LEAGUE",aboutTitle:"More than a game.<br><span>A stronger bond.</span>",aboutSub:"Cricket. Culture. Community.",teams:"Teams",players:"Players",matches:"Matches",daysCelebration:"Days of celebration",aboutCopy:"Organised by the Jain community, this tournament champions sporting culture and gives talented players a stage to shine. Franchise teams, player auction and turf-side thrills—every moment is better together.",
    journeyKicker:"YOUR SEASON, STEP BY STEP",journeyTitle:"From first registration<br><span>to the trophy.</span>",journeySub:"Every stage of the season, made clear and exciting.",stepOne:"Registration",stepOneCopy:"Players and team owners sign up for the season.",stepTwo:"Owner selection",stepTwoCopy:"The committee reviews owner registrations and confirms selections.",stepThree:"Player auction",stepThreeCopy:"Players are selected for their teams through the auction.",stepFour:"League matches",stepFourCopy:"Limited-over cricket, played on turf.",stepFive:"Finals & celebration",stepFiveCopy:"Semi-finals, the grand final and the awards ceremony.",venueLabel:"Venue",dateLabel:"Date",
    championsKicker:"MOMENTS TO REMEMBER",championsTitle:"Champions <span>& honours.</span>",championsSub:"Celebrating last season's standout performances.",galleryKicker:"SEASON 2 • THE HIGHLIGHTS",galleryTitle:"Bring the <span>game closer.</span>",gallerySub:"Tap any photo to see the cricket action up close.",campaignCaption:"Kurundwad Premier League • Season 2",actionCaption:"Batting under the floodlights",stadiumCaption:"Matchday energy in the stands",viewPhoto:"Open photo",posterAlt:"Kurundwad Premier League Season 2 announcement poster",actionAlt:"Cricketer batting under bright stadium floodlights",stadiumAlt:"Cricketer and cheering crowd at the stadium",closePhoto:"Close photo",lightboxLabel:"Photo viewer",committeeKicker:"THE TEAM BEHIND IT",committeeTitle:"Meet the <span>organising committee.</span>",committeeSub:"The people who bring the league to life.",
    partnersKicker:"OUR PARTNERS",partnersTitle:"Great cricket deserves <span>great partners.</span>",partnersSub:"We welcome partners who want to be part of the league.",titleSponsor:"Title sponsor",associateSponsor:"Associate sponsor",supportPartner:"Supporting partner",comingSoon:"Coming soon",
    rulesKicker:"PLAY THE RIGHT WAY",rulesTitle:"The rules that <span>keep it a great game.</span>",rulesSub:"Fair, safe and enjoyable cricket for everyone.",ruleOne:"Provide accurate information when registering; the committee may verify your details.",ruleTwo:"Matches follow the agreed over limit; the committee will announce the final rules.",ruleThree:"Registration does not guarantee team selection; selection decisions are final.",ruleFour:"Umpire and committee decisions are final. Raise any concerns through the captain.",ruleFive:"Show good sportsmanship. Misconduct or intoxication may lead to removal from the tournament.",ruleSix:"The committee will share details about jerseys and any registration fees.",
    faqKicker:"NEED A HAND?",faqTitle:"Your questions, <span>answered.</span>",faqOne:"Who can register?",faqOneAnswer:"Interested players and team owners from the Jain community are welcome to register.",faqTwo:"How much is the registration fee?",faqThree:"How are team owners selected?",faqThreeAnswer:"The committee reviews owner registrations and shares its final decision.",faqFour:"What happens after I register?",faqFourAnswer:"The committee will contact you on WhatsApp.",
    registerKicker:"Registration",registerTitle:"Make this <span>your season.</span>",registerSub:"Sign up as a player or join the league as a team owner.",playerTab:"🏏 Player",ownerTab:"♟ Team owner",playerFormTitle:"Player registration",ownerFormTitle:"Team owner registration",requiredHint:"Fields marked with (*) are required.",submitPlayer:"Submit registration",submitOwner:"Submit",footerLine:"The game is ours, the pride is our community's. Champions.",footerLeague:"BJS Premier League",contactLabel:"Contact",
    adminTab:"🔒 Admin",playerFeeLabel:"Player registration fee",ownerFeeLabel:"Team owner registration fee",upiLabel:"UPI ID",payWithUpi:"Pay with a UPI app",upiApps:"Pay using GPay, PhonePe, Paytm, or Amazon Pay.",demoPaymentNote:"The UPI ID is listed, but payment links stay disabled until the beneficiary name and secure backend are confirmed. Confirm details with the organisers before sending money.",livePaymentNote:"Upload a screenshot of your payment. An admin will verify the transaction.",ownerAccessTitle:"My team dashboard",ownerAccessCopy:"After admin approval, request a sign-in code sent to your email.",emailLabel:"Email",sendCode:"Email me a sign-in code",otpLabel:"6-digit code from your email",verifyCode:"Verify code",logout:"Sign out",ownerTeam:"Your team",ownerPlayers:"Players on your team",noTeamPlayers:"No players have been assigned to your team yet.",adminApproval:"Approval",paymentStatus:"Payment status",teamStatus:"Team status",uploadHint:"JPG, PNG, or WebP • 3 MB max",backendRequired:"A secure backend must be configured by the administrator before registrations can be submitted.",paymentNotReady:"Registration and payment stay disabled until the beneficiary name and secure backend are confirmed.",backendSchemaMismatch:"The registration form and backend are out of sync. Ask the administrator to deploy the latest apps-script/Code.gs as a new web-app version.",backendLegacySchema:"The backend still expects fields removed from this form. Ask the administrator to deploy the latest apps-script/Code.gs as a new web-app version.",otpSent:"A sign-in code has been emailed to you.",ownerPending:"Your owner registration is awaiting admin approval.",codeError:"Could not send a code. Check your email and backend setup.",loginError:"Sign-in failed. Check the code or request a new one.",mobileError:"Mobile and WhatsApp numbers must each contain exactly 10 digits.",fileError:"Upload both a profile photo and a payment screenshot.",fileTypeError:"Upload JPG, PNG, or WebP images only.",fileSizeError:"Each image must be 3 MB or smaller.",emailError:"Enter a valid email address.",backendError:"Could not submit the registration. Check the backend configuration.",uploadSuccess:"Registration request sent. An admin will review your details and payment.",assigned:"Assigned",unassigned:"Unassigned",paid:"Verified",pending:"Pending",approved:"Approved",rejected:"Rejected",unknown:"—",
    countdownDay:"Days",countdownHour:"Hours",countdownMinute:"Mins",countdownSecond:"Secs",dateSoon:"Coming soon",dateAnnounced:"Date to be announced",choose:"Select",
    upiChooserTitle:"Choose a UPI app",upiChooserHelp:"Choose an app installed on your phone. The amount and league details are pre-filled.",upiAmountLabel:"Payment amount",otherUpiApp:"Other UPI app",upiFallback:"If the app does not open, copy the UPI ID and pay in your UPI app.",copyUpiId:"Copy UPI ID",upiCopied:"UPI ID copied.",upiCopyFailed:"Could not copy. Select and copy the UPI ID manually.",closeUpiChooser:"Close payment options",localServerRequired:"Run the site through VS Code Live Server or a Python HTTP server; do not open index.html directly.",backendPaymentSetup:"Check Script Properties in the Apps Script project: UPI_ID, UPI_PAYEE, and PAYMENTS_ENABLED=true.",
    selectError:"Please complete all required fields.",mobileError:"Enter a valid 10-digit mobile number.",saveError:"Could not save your details. Please try again.",success:"✅ Submitted successfully. Thank you!",demo:" (Demo mode)"
  }
};
COPY.mr.navChampions="सीझन १";
COPY.en.navChampions="Season 1";
COPY.mr.championsKicker="सीझन १ • संस्मरणीय क्षण";
COPY.en.championsKicker="SEASON 1 • MOMENTS TO REMEMBER";
COPY.mr.championsTitle="सीझन १ <span>अविस्मरणीय क्षण.</span>";
COPY.en.championsTitle="Season 1 <span>moments to remember.</span>";
COPY.mr.championsSub="सीझन १ मधील विजेते, उपविजेते आणि उल्लेखनीय कामगिरीचा गौरव.";
COPY.en.championsSub="Celebrating the Season 1 champions, runners-up and standout performers.";
Object.assign(COPY.mr,{
  heroCopy:"कुरुंदवाड, ३०–३१ जानेवारी २०२७. टर्फ क्रिकेटचा वीकेंड, ओळखीची माणसं आणि BJS समाज.",
  aboutTitle:"कुरुंदवाडचा क्रिकेट वीकेंड.<br><span>आपला समाज, एकाच मैदानावर.</span>",
  aboutCopy:"BJS प्रीमियर लीग सीझन २ मध्ये खेळाडू आणि संघमालकांना कुरुंदवाडमध्ये एकत्र आणते. नोंदणी करा, आपल्या संघाला भेटा आणि या क्रिकेट वीकेंडचा भाग व्हा.",
  aboutPhotoLabel:"सीझन २ · कुरुंदवाड",
  seasonFact:"हंगाम",weekendFact:"सामन्यांचा वीकेंड",weekendDates:"३०–३१ जानेवारी",locationFact:"ठिकाण",locationName:"कुरुंदवाड",
  formProgress:"फॉर्मची प्रगती",paymentDoneNote:"UPI पेमेंट केल्यानंतरच 'होय' निवडा. पावती अॅडमिनकडून तपासली जाईल.",
  paymentMustBeDone:"नोंदणीपूर्वी पेमेंट पूर्ण करा आणि पेमेंटचा स्क्रीनशॉट जोडा.",
  yes:"होय",no:"नाही",submitting:"पाठवत आहे…",playerPaymentClaim:"तुम्ही पेमेंट केले आहे?",
  playerTab:"खेळाडू",ownerTab:"संघमालक",adminTab:"Admin",footerLine:"खेळ आपला, अभिमान समाजाचा.",
  instagramLink:"Instagram",whatsappLink:"WhatsApp ग्रुप",
  menuOpen:"मेन्यू उघडा",menuClose:"मेन्यू बंद करा",
  registrationSuccessTitle:"नोंदणी यशस्वी!",
  registrationSuccessMessage:"तुमची नोंदणी प्राप्त झाली आहे.",
  registrationEmailSent:"पुष्टीचा ईमेल तुमच्या नोंदणीकृत ईमेलवर पाठवला आहे.",
  registrationEmailFailed:"नोंदणी जतन झाली आहे, पण पुष्टी ईमेल पाठवता आला नाही. कृपया समितीशी संपर्क साधा.",
  applicationReference:"अर्ज क्रमांक",closeConfirmation:"बंद करा",
  alreadySubmitted:"तुमची नोंदणी आधीच यशस्वीरित्या भरली आहे.",
  alreadySubmittedDetail:"नवीन नोंदणी करण्याची गरज नाही.",
  existingReference:"नोंदणी क्रमांक",
  duplicateBlocked:"हा ईमेल किंवा WhatsApp क्रमांक आधीच नोंदणीकृत आहे."
});
Object.assign(COPY.en,{
  heroCopy:"Kurundwad, 30–31 January 2027. A weekend of turf cricket, familiar faces and the BJS community.",
  aboutTitle:"A cricket weekend in Kurundwad.<br><span>Our community, on the pitch.</span>",
  aboutCopy:"BJS Premier League brings players and team owners together in Kurundwad for Season 2. Register, meet your team, and take your place in the local cricket weekend.",
  aboutPhotoLabel:"Season 2 · Kurundwad",
  seasonFact:"Season",weekendFact:"Match weekend",weekendDates:"30–31 January",locationFact:"Location",locationName:"Kurundwad",
  formProgress:"Required details",paymentDoneNote:"Choose Yes only after completing your UPI payment. The admin will verify your receipt.",
  paymentMustBeDone:"Complete the payment and attach the payment screenshot before submitting.",
  yes:"Yes",no:"No",submitting:"Sending…",
  playerTab:"Player",ownerTab:"Team owner",adminTab:"Admin",footerLine:"The game is ours. Our community makes it special.",
  instagramLink:"Instagram",whatsappLink:"WhatsApp group",
  menuOpen:"Open menu",menuClose:"Close menu",
  registrationSuccessTitle:"Registration complete!",
  registrationSuccessMessage:"Your registration has been received.",
  registrationEmailSent:"A confirmation email was sent to your registered email.",
  registrationEmailFailed:"Your registration was saved, but we could not send the confirmation email. Please contact the committee.",
  applicationReference:"Application reference",closeConfirmation:"Close",
  alreadySubmitted:"You have already submitted this registration.",
  alreadySubmittedDetail:"You do not need to submit it again.",
  existingReference:"Application reference",
  duplicateBlocked:"This email or WhatsApp number is already registered."
});

COPY.mr.navTeams="संघ";
COPY.en.navTeams="Teams";
const TEAM_COPY={
  mr:{
    kicker:"सीझन २ • २०२७",title:"दहा संघ. <span>एकच लीग.</span>",
    subtitle:"संघांचे स्लॉट नोंदणीच्या क्रमाने दिले जातील. मंजुरी आणि पेमेंट पडताळणीनंतरच संघाचे नाव, मालकांची नावे आणि लोगो येथे दिसतील.",
    numberPrefix:"संघ",logoSoon:"लोगो लवकरच",nameSoon:"संघाचे नाव लवकरच जाहीर होईल",
    ownerLabel:"मालक",ownersLabel:"मालक",ownersSoon:"मालकांची नावे लवकरच जाहीर होतील",
    detailsError:"संघांची माहिती लोड करता आली नाही. कृपया नंतर पुन्हा प्रयत्न करा.",
    logoError:"काही संघांचे लोगो लोड करता आले नाहीत."
  },
  en:{
    kicker:"SEASON 2 • 2027",title:"Ten teams. <span>One league.</span>",
    subtitle:"Team slots are assigned in submission order. A team name, owner name(s), and logo appear here only after approval and payment verification.",
    numberPrefix:"TEAM",logoSoon:"Logo coming soon",nameSoon:"Team name to be announced",
    ownerLabel:"Owner",ownersLabel:"Owners",ownersSoon:"Owner name(s) to be announced",
    detailsError:"Team details could not be loaded. Please try again later.",
    logoError:"Some team logos could not be loaded."
  }
};
const OWNER_PUBLIC_NOTICE={
  mr:"नोंदणी क्रमाने संघ स्लॉट दिला जाईल. मंजुरी आणि पेमेंट पडताळणीनंतर तुमच्या संघाचे नाव, मालकांची नावे आणि लोगो सार्वजनिक टीम यादीत दाखवले जातील.",
  en:"Team slots are assigned in submission order. After approval and payment verification, your team name, owner name(s), and logo will appear on the public team list."
};
let publicTeamCards=SEASON_TEAMS;
let teamListIssue="";
COPY.mr.dobFormatHint="दिनांक DD/MM/YYYY या स्वरूपात लिहा.";
COPY.mr.dobError="जन्मतारीख DD/MM/YYYY या स्वरूपात आणि वैध तारखेसह लिहा. भविष्यातील तारीख निवडू नका.";
COPY.mr.dobCalendarLabel="कॅलेंडरमधून तारीख निवडा";
COPY.en.dobFormatHint="Enter the date as DD/MM/YYYY.";
COPY.en.dobError="Enter a valid date of birth as DD/MM/YYYY. Future dates are not allowed.";
COPY.en.dobCalendarLabel="Choose date from calendar";

const WORDS={
  "पूर्ण नाव *":"Full name *","मोबाईल *":"Mobile *","WhatsApp नंबर":"WhatsApp number","WhatsApp नंबर *":"WhatsApp number *","ईमेल":"Email","ईमेल *":"Email *","जन्मतारीख *":"Date of birth *","जैन पंथ *":"Jain sect *","जैन पंथ":"Jain sect","धर्म *":"Religion *","खेळाडू भूमिका *":"Playing role *","खेळण्याची भूमिका *":"Playing role *","जर्सी साइज *":"Jersey size *","पेमेंट पूर्ण केले आहे का? *":"Have you completed payment? *","खेळाडूचा फोटो *":"Player photo *","मालकाचा फोटो *":"Owner photo *","पेमेंटचा स्क्रीनशॉट *":"Payment screenshot *","आपत्कालीन संपर्क (नाव + नंबर)":"Emergency contact (name + number)","इतर माहिती / मागील स्पर्धा":"Other details / past tournaments","इतर माहिती":"Other information","मालकाचे नाव *":"Owner name *","दुसऱ्या मालकाचे नाव (ऐच्छिक)":"Second owner name (optional)","व्यवसाय / फर्म (ऐच्छिक)":"Business / firm (optional)","संघाचा लोगो (ऐच्छिक)":"Team logo (optional)","संघाचे नाव *":"Team name *","संदेश":"Message",
  "श्वेतांबर":"Shwetambar","दिगंबर":"Digambar","स्थानकवासी":"Sthanakvasi","तेरापंथी":"Terapanthi","जैन":"Jain","इतर":"Other","फलंदाज":"Batter","गोलंदाज":"Bowler","अष्टपैलू":"All-rounder","यष्टीरक्षक":"Wicketkeeper","उजवा":"Right-handed","डावा":"Left-handed","वेगवान":"Fast","मध्यम":"Medium pace","ऑफ स्पिन":"Off spin","लेग स्पिन":"Leg spin","डावखुरा स्पिन":"Left-arm spin","नाही":"None",
  "लवकरच जाहीर":"Coming soon","कुरुंदवाड":"Kurundwad","नोंदणी शुल्क समिती लवकरच जाहीर करेल.":"The committee will announce the registration fee soon.","विजेता संघ":"Champions","उपविजेता संघ":"Runners-up","मॅन ऑफ द सिरीज":"Player of the series","सर्वोत्तम फलंदाज / गोलंदाज":"Best batter / bowler","अध्यक्ष":"President","उपाध्यक्ष":"Vice president","सचिव":"Secretary","खजिनदार":"Treasurer","क्रीडा प्रमुख":"Sports lead","सदस्य":"Committee member","नाव येथे":"Name to be announced","संघाचे नाव":"Team name to be announced","खेळाडूचे नाव":"Player name to be announced"
};
WORDS["मॅन ऑफ द टूर्नामेंट"]="Man of the Tournament";
WORDS["सर्वोत्तम गोलंदाज"]="Best Bowler";
WORDS["सीझन १ • २०२६"]="Season 1 · 2026";
WORDS["जर्सी/किटवर छापायचे नाव (ऐच्छिक)"]="Preferred name on jersey/kit (optional)";
const fieldChoices={
  "श्वेतांबर":"Shwetambar","दिगंबर":"Digambar","स्थानकवासी":"Sthanakvasi","तेरापंथी":"Terapanthi","जैन":"Jain","इतर":"Other","फलंदाज":"Batter","गोलंदाज":"Bowler","अष्टपैलू":"All-rounder","यष्टीरक्षक":"Wicketkeeper","उजवा":"Right-handed","डावा":"Left-handed","वेगवान":"Fast","मध्यम":"Medium pace","ऑफ स्पिन":"Off spin","लेग स्पिन":"Leg spin","डावखुरा स्पिन":"Left-arm spin","नाही":"None","yes":"Yes","no":"No"
};
let language="en";
let menuOpen=false;
const text=(mr,en)=>language==="mr"?mr:en;
const translated=value=>language==="mr"?value:(WORDS[value]||value);

function setMenuOpen(open){
  menuOpen=Boolean(open);
  document.querySelector(".nav").classList.toggle("nav-open",menuOpen);
  $("nav-toggle").setAttribute("aria-expanded",String(menuOpen));
  $("nav-toggle").setAttribute("aria-label",COPY[language][menuOpen?"menuClose":"menuOpen"]);
}

function configureSocialLinks(){
  const configured=CFG.socialLinks||{};
  const links=[
    ["social-instagram",configured.instagram,"instagramLink"],
    ["social-whatsapp",configured.whatsappGroup,"whatsappLink"]
  ];
  links.forEach(([id,value,label])=>{
    const link=$(id);
    if(!value){link.hidden=true;return}
    try{
      const url=new URL(value);
      if(url.protocol!=="https:")throw new Error("Social links must use HTTPS.");
      link.href=url.href;
      link.hidden=false;
      link.setAttribute("aria-label",`${COPY[language][label]} — BJS`);
    }catch(error){
      link.hidden=true;
      console.error(`Invalid configured social link (${id}): ${error.message}`);
    }
  });
  $("social-dock").hidden=links.every(([id])=>$(id).hidden);
}

function configurePayments(){
  const locale=language==="mr"?"mr-IN":"en-IN";
  $("player-fee").textContent=new Intl.NumberFormat(locale,{style:"currency",currency:"INR",maximumFractionDigits:0}).format(CFG.playerFee);
  $("owner-fee").textContent=new Intl.NumberFormat(locale,{style:"currency",currency:"INR",maximumFractionDigits:0}).format(CFG.ownerFee);
  $("player-upi-id").textContent=CFG.upiId;
  $("player-upi-id").classList.toggle("demo-upi",/demo|replace/i.test(CFG.upiId));
  document.querySelector(".owner-upi-id").textContent=CFG.upiId;
  document.querySelectorAll(".gpay-number").forEach(element=>{element.textContent=CFG.gpayNumber});
  const validVpa=/^[\w.-]{2,256}@[A-Za-z]{2,64}$/.test(CFG.upiId);
  const ready=!!CFG.SHEETS_URL&&CFG.paymentsEnabled&&validVpa&&CFG.upiPayee&&!/demo|replace/i.test(CFG.upiPayee);
  [["player-pay",CFG.playerFee,"Player registration"],["owner-pay",CFG.ownerFee,"Team owner registration"]].forEach(([id,amount,note])=>{
    const button=$(id);
    button.disabled=!ready;
    button.classList.toggle("disabled",!ready);
    button.setAttribute("aria-disabled",String(!ready));
    button.dataset.amount=String(amount);
    button.dataset.paymentNote=note;
  });
  $("payment-note").textContent=ready?COPY[language].livePaymentNote:COPY[language].demoPaymentNote;
}

function openUpiChooser(button){
  const params=new URLSearchParams({pa:CFG.upiId,pn:CFG.upiPayee,am:button.dataset.amount,cu:"INR",tn:"JTCL "+button.dataset.paymentNote});
  const query=`?${params.toString()}`;
  $("upi-gpay").href=`tez://upi/pay${query}`;
  $("upi-phonepe").href=`phonepe://pay${query}`;
  $("upi-paytm").href=`paytmmp://pay${query}`;
  $("upi-other").href=`upi://pay${query}`;
  const locale=language==="mr"?"mr-IN":"en-IN";
  $("upi-chooser-amount").textContent=new Intl.NumberFormat(locale,{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(button.dataset.amount));
  $("upi-chooser-id").textContent=CFG.upiId;
  $("upi-copy-status").textContent="";
  $("upi-chooser").showModal();
}
function localize(){
  const copy=COPY[language];
  document.documentElement.lang=language;
  document.querySelector(".nav").setAttribute("aria-label",language==="mr"?"मुख्य नेव्हिगेशन":"Main navigation");
  $("lang-toggle").textContent=language==="mr"?"EN":"मराठी";
  $("lang-toggle").setAttribute("aria-label",language==="mr"?"भाषा इंग्रजीत बदला":"Switch language to Marathi");
  document.querySelectorAll("[data-i18n]").forEach(element=>{
    const value=copy[element.dataset.i18n];
    if(value!==undefined)element.innerHTML=value;
  });
  document.title=language==="mr"?"BJS प्रीमियर लीग | सीझन २":"BJS Premier League | Season 2";
  document.querySelector('meta[name="description"]').content=language==="mr"
    ?"BJS प्रीमियर लीग — सीझन २, कुरुंदवाड, ३०–३१ जानेवारी २०२७."
    :"BJS Premier League — Season 2, Kurundwad, 30–31 January 2027.";
  $("venue").textContent=translated(CFG.venue);
  const currency=new Intl.NumberFormat(language==="mr"?"mr-IN":"en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
  $("fee").textContent=language==="mr"
    ?`खेळाडू: ${currency.format(CFG.playerFee)} • संघमालक: ${currency.format(CFG.ownerFee)}`
    :`Players: ${currency.format(CFG.playerFee)} • Team owners: ${currency.format(CFG.ownerFee)}`;
  $("evd").textContent=CFG.eventDate
    ?new Date(CFG.eventDate).toLocaleDateString(language==="mr"?"mr-IN":"en-IN",{day:"numeric",month:"long",year:"numeric"})
    :copy.dateSoon;
  $("lightbox").setAttribute("aria-label",copy.lightboxLabel);
  $("lightbox-caption").setAttribute("aria-label",copy.lightboxLabel);
  document.querySelector(".lightbox-close").setAttribute("aria-label",copy.closePhoto);
  const aboutPhoto=document.querySelector(".about-photo");
  aboutPhoto.dataset.caption=copy.actionCaption;
  aboutPhoto.setAttribute("aria-label",copy.viewPhoto);
  $("about-image").alt=copy.actionAlt;
  renderCollections();
  build($("pf"),PF,"p_");
  build($("of"),OF,"o_");
  restoreLocalRegistration("players","p_","psub");
  restoreLocalRegistration("owners","o_","osub");
  configurePayments();
  configureSocialLinks();
  setMenuOpen(menuOpen);
  $("owner-payment-note").textContent=$("payment-note").textContent;
  if(CFG.eventDate)tickCountdown();
  if($("registration-confirmation").open)updateRegistrationEmailStatus();
}

function renderCollections(){
  const isPlaceholder=value=>!value||/^(नाव येथे|संघाचे नाव|खेळाडूचे नाव|name to be announced|team name to be announced|player name to be announced)$/i.test(String(value).trim());
  const winners=WIN.filter(winner=>!isPlaceholder(winner.n));
  const committee=COM.filter(member=>!isPlaceholder(member.name));
  const teamCopy=TEAM_COPY[language];
  $("winners").hidden=!winners.length;
  $("committee").hidden=!committee.length;
  document.querySelector('.nav-links a[href="#winners"]').hidden=!winners.length;
  document.querySelector('.nav-links a[href="#committee"]').hidden=!committee.length;
  $("wg").innerHTML=winners.map(w=>`<div class="c win rv"><div class="ph">${img(w.photo,"🏆",w.alt||"")}</div><div class="yr">${esc(language==="mr"?translated(w.y):translated(w.y).replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)))}</div><h3>${esc(translated(w.t))}</h3><div>${esc(translated(w.n))}</div></div>`).join("");
  $("team-owners-kicker").textContent=teamCopy.kicker;
  $("team-owners-title").innerHTML=teamCopy.title;
  $("team-owners-sub").textContent=teamCopy.subtitle;
  const teamStatus=$("team-owners-status");
  teamStatus.hidden=!teamListIssue;
  teamStatus.textContent=teamListIssue==="logos"?teamCopy.logoError:teamListIssue==="details"?teamCopy.detailsError:"";
  $("tg").innerHTML=publicTeamCards.map(team=>`<article class="c team-owner-card rv"><div class="team-owner-logo">${team.logo?img(team.logo,"",team.name?team.name+" logo":""):`<div class="team-logo-placeholder"><strong>BJS</strong><small>${esc(teamCopy.logoSoon)}</small></div>`}</div><span class="team-owner-number">${esc(teamCopy.numberPrefix)} ${esc(team.number)}</span><h3>${esc(team.name||teamCopy.nameSoon)}</h3><div class="team-owner-names">${team.owners.length?`<small>${team.owners.length===1?esc(teamCopy.ownerLabel):esc(teamCopy.ownersLabel)}</small>${team.owners.map(owner=>`<span>${esc(owner)}</span>`).join("")}`:`<span>${esc(teamCopy.ownersSoon)}</span>`}</div></article>`).join("");
  $("sg").innerHTML=SPONSORS.map(s=>`<article class="c sponsor-card${s.tier==="auctionPartner"?" sponsor-featured":s.opportunity?" sponsor-opportunity":""}"><div class="sponsor-logo${s.logo?"":" sponsor-placeholder"}">${s.logo?img(s.logo,s.mark||"SP",s.logoAlt||s.name,"eager"):`<span>${language==="mr"?"तुमचा ब्रँड येथे":"YOUR BRAND HERE"}</span>`}</div><div class="sponsor-copy">${s.opportunity?`<span class="sponsor-open-label">${language==="mr"?"प्रायोजकत्वाची संधी":"Sponsorship opportunity"}</span>`:""}<span class="sponsor-tier">${esc(s.tier==="auctionPartner"?(language==="mr"?"लिलाव भागीदार": "Auction Partner"):COPY[language][s.tier]||s.tier)}</span><h3>${esc(s.opportunity?(language==="mr"?"तुमचा व्यवसाय येथे असू शकतो":"Your business could be here"):translated(s.name))}</h3><p>${esc(s.opportunity?(language==="mr"?"BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.":"Partner with BJS Premier League and showcase your business."):language==="mr"?s.business:s.businessEn||translated(s.business||""))}</p>${s.opportunity?`<a class="sponsor-contact" href="https://www.instagram.com/bjs_premierleague_kurundwad" target="_blank" rel="noopener noreferrer">${language==="mr"?"प्रायोजकत्वासाठी संपर्क साधा":"Enquire about sponsoring"} ↗</a>`:""}</div></article>`).join("");
  $("cg").innerHTML=committee.map(c=>`<div class="c st rv"><div class="av">${img(c.photo,"👤")}</div><h3>${esc(translated(c.name))}</h3><div class="yr">${esc(translated(c.role))}</div>${c.phone?`<small><a href="tel:${esc(c.phone)}">${esc(c.phone)}</a></small>`:""}</div>`).join("");
  observeReveals();
}

function tickCountdown(){if(!CFG.eventDate)return;const total=Math.max(0,new Date(CFG.eventDate).getTime()-Date.now());const units=[[864e5,COPY[language].countdownDay],[36e5,COPY[language].countdownHour],[6e4,COPY[language].countdownMinute],[1e3,COPY[language].countdownSecond]];let left=total;$("cd").innerHTML=units.map(([size,label])=>{const n=Math.floor(left/size);left-=n*size;return `<div><b>${n}</b><small>${label}</small></div>`}).join("")}

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in2");observer.unobserve(entry.target)}}),{threshold:.12});
function observeReveals(){document.querySelectorAll(".rv:not(.in2)").forEach(el=>observer.observe(el))}

function build(el,fields,prefix){
  const paymentTemplate=prefix==="p_"?"player-payment-panel":prefix==="o_"?"owner-payment-panel":"";
  const paymentPanel=paymentTemplate?$(paymentTemplate).innerHTML:"";
  const retained=Array.from(el.querySelectorAll("input,select,textarea")).map(control=>({
    id:control.id,value:control.value,type:control.type,files:control.type==="file"?Array.from(control.files):[]
  }));
  const ownerNotice=prefix==="o_"?`<p class="field-note registration-notice">${esc(OWNER_PUBLIC_NOTICE[language])}</p>`:"";
  el.innerHTML=ownerNotice+fields.map(([key,label,type,required])=>{
    const requiredAttr=required?"required":"";
    let input;
    if(Array.isArray(type))input=`<select id="${prefix}${key}" ${requiredAttr}><option value="">${esc(COPY[language].choose)}</option>${type.map(option=>{
      const canonical=fieldChoices[option]||option;
      const label=option==="yes"?COPY[language].yes:option==="no"?COPY[language].no:canonical;
      return `<option value="${esc(canonical)}">${esc(label)}</option>`;
    }).join("")}</select>`;
    else if(type==="area")input=`<textarea id="${prefix}${key}" ${requiredAttr}></textarea>`;
    else if(type==="file")input=`<input id="${prefix}${key}" type="file" accept="image/jpeg,image/png,image/webp" ${requiredAttr}><small class="file-hint" id="${prefix}${key}-hint">${esc(COPY[language].uploadHint)}</small>`;
    else if(type==="date-dmy"){
      const now=new Date();
      const maxDate=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
      input=`<div class="dob-control"><input class="dob-text-input" id="${prefix}${key}" type="text" inputmode="numeric" autocomplete="bday" maxlength="10" placeholder="DD/MM/YYYY" pattern="\\d{2}/\\d{2}/\\d{4}" title="${esc(COPY[language].dobFormatHint)}" ${requiredAttr}><button class="dob-calendar-button" type="button" data-dob-picker="${prefix}${key}-calendar" aria-label="${esc(COPY[language].dobCalendarLabel)}" title="${esc(COPY[language].dobCalendarLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path></svg></button><input class="dob-native-input" id="${prefix}${key}-calendar" type="date" max="${maxDate}" data-date-target="${prefix}${key}" tabindex="-1" aria-hidden="true"></div>`;
    }
    else{
      const phone=type==="tel";
      const attrs=phone?'inputmode="numeric" minlength="10" maxlength="10" pattern="[0-9]{10}" autocomplete="tel"':"";
      const maxDate=type==="date"?`max="${new Date().toISOString().slice(0,10)}"`:"";
      const min=type==="number"?'min="1" step="1"':"";
      input=`<input id="${prefix}${key}" type="${type}" ${attrs} ${maxDate} ${min} ${requiredAttr}>`;
    }
    const help=key==="paymentDone"?`<small class="field-note">${esc(COPY[language].paymentDoneNote)}</small>`:"";
    return `<div><label for="${prefix}${key}">${esc(translated(label))}</label>${input}${help}</div>${key==="photo"?paymentPanel:""}`;
  }).join("");
  if(paymentTemplate)el.querySelectorAll("[data-i18n]").forEach(element=>{const value=COPY[language][element.dataset.i18n];if(value!==undefined)element.innerHTML=value});
  el.querySelectorAll('input[type="file"]').forEach(input=>input.addEventListener("change",()=>previewFile(input)));
  retained.forEach(previous=>{
    const control=$(previous.id);
    if(!control)return;
    if(previous.type==="file"){
      if(previous.files.length&&typeof DataTransfer!=="undefined"){
        try{
          const transfer=new DataTransfer();
          previous.files.forEach(file=>transfer.items.add(file));
          control.files=transfer.files;
          previewFile(control);
        }catch(error){console.warn(`Could not retain the selected upload (${previous.id}) while changing language.`,error)}
      }
    }else control.value=previous.value;
  });
}

function previewFile(input){
  const file=input.files[0],hint=$(input.id+"-hint");
  if(!file){hint.textContent=COPY[language].uploadHint;return}
  hint.textContent=file.name+" ("+Math.ceil(file.size/1024)+" KB)";
}

function tab(which){["player","owner"].forEach(name=>{$("f-"+name).classList.toggle("hide",name!==which);$("b-"+name).classList.toggle("on",name===which)})}
function setLanguage(next){language=next;localize();observeReveals()}

$("lang-toggle").addEventListener("click",()=>setLanguage(language==="mr"?"en":"mr"));
$("nav-toggle").addEventListener("click",()=>setMenuOpen(!menuOpen));
$("primary-links").addEventListener("click",event=>{if(event.target.closest("a"))setMenuOpen(false)});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&menuOpen)setMenuOpen(false)});
document.addEventListener("click",event=>{if(menuOpen&&!event.target.closest(".nav"))setMenuOpen(false)});
$("b-player").addEventListener("click",()=>tab("player"));$("b-owner").addEventListener("click",()=>tab("owner"));
document.querySelectorAll("[data-go]").forEach(link=>link.addEventListener("click",()=>tab(link.dataset.go)));
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-dob-picker]");
  if(!button)return;
  const datePicker=$(button.dataset.dobPicker);
  if(typeof datePicker.showPicker==="function")datePicker.showPicker();
  else{datePicker.focus();datePicker.click()}
});
document.addEventListener("click",event=>{const trigger=event.target.closest("[data-lightbox]");if(!trigger)return;$("lightbox-image").src=trigger.dataset.lightbox;$("lightbox-image").alt=trigger.querySelector("img")?.alt||trigger.dataset.caption;$("lightbox-caption").textContent=trigger.dataset.caption||"";$("lightbox").showModal()});
$("lightbox").addEventListener("click",event=>{if(event.target===$("lightbox"))$("lightbox").close()});
$("lightbox").querySelector(".lightbox-close").addEventListener("click",()=>$("lightbox").close());

document.addEventListener("click",event=>{
  const button=event.target.closest(".upi-pay");
  if(button&&!button.disabled)openUpiChooser(button);
});
$("upi-chooser-close").addEventListener("click",()=>$("upi-chooser").close());
$("upi-chooser").addEventListener("click",event=>{if(event.target===$("upi-chooser"))$("upi-chooser").close()});
$("copy-upi-id").addEventListener("click",async()=>{
  try{
    await navigator.clipboard.writeText(CFG.upiId);
    $("upi-copy-status").textContent=COPY[language].upiCopied;
  }catch(error){
    $("upi-copy-status").textContent=COPY[language].upiCopyFailed;
  }
});

const msg=(id,value,ok)=>{const el=$(id);el.textContent=value;el.className="msg "+(ok?"ok":"err")};
async function apiGet(parameters){
  if(!CFG.SHEETS_URL)throw new Error(COPY[language].backendRequired);
  const url=getSheetsEndpoint();
  Object.keys(parameters).forEach(key=>url.searchParams.set(key,parameters[key]));
  const response=await fetch(url.toString(),{cache:"no-store"});
  const result=await readBackendJson(response);
  if(result.error)throw new Error(result.error);
  return result;
}

async function loadPublicTeams(){
  if(!CFG.SHEETS_URL)return;
  try{
    const result=await apiGet({action:"publicTeamList"});
    if(!Array.isArray(result.teams)||result.teams.length!==10)throw new Error("The public team list is incomplete.");
    let logoFailed=false;
    publicTeamCards=await Promise.all(result.teams.map(async team=>{
      let logo="";
      if(team.hasLogo){
        try{
          const asset=await apiGet({action:"publicTeamAsset",teamNumber:team.teamNumber});
          logo=`data:${asset.mimeType};base64,${asset.data}`;
        }catch(error){
          console.error(`Could not load approved logo for team ${team.teamNumber}.`,error);
          logoFailed=true;
        }
      }
      return {
        number:String(team.number||"").padStart(2,"0"),
        name:String(team.name||""),
        owners:Array.isArray(team.owners)?team.owners:[],
        logo:logo
      };
    }));
    teamListIssue=logoFailed?"logos":"";
  }catch(error){
    console.error("Could not load the public team list.",error);
    teamListIssue="details";
  }
  renderCollections();
}

function requestId(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)}
const pendingRegistrationRequests={players:"",owners:""};
async function compressImage(file){
  if(!window.createImageBitmap)return fileAsPayload(file);
  try{
    const bitmap=await createImageBitmap(file);
    const maxDimension=1280;
    const scale=Math.min(1,maxDimension/Math.max(bitmap.width,bitmap.height));
    const width=Math.max(1,Math.round(bitmap.width*scale));
    const height=Math.max(1,Math.round(bitmap.height*scale));
    const canvas=document.createElement("canvas");
    canvas.width=width;
    canvas.height=height;
    const context=canvas.getContext("2d",{alpha:false});
    context.fillStyle="#fff";
    context.fillRect(0,0,width,height);
    context.drawImage(bitmap,0,0,width,height);
    bitmap.close();
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.82));
    if(!blob)return fileAsPayload(file);
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onerror=()=>reject(new Error(COPY[language].fileError));
      reader.onload=()=>resolve({
        name:file.name.replace(/\.[^.]+$/,"")+".jpg",
        mimeType:"image/jpeg",
        data:String(reader.result).split(",")[1]
      });
      reader.readAsDataURL(blob);
    });
  }catch(error){
    return fileAsPayload(file);
  }
}
function fileAsPayload(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error(COPY[language].fileError));
    reader.onload=()=>resolve({name:file.name,mimeType:file.type,data:String(reader.result).split(",")[1]});
    reader.readAsDataURL(file);
  });
}

async function save(sheet,data,uploads){
  if(location.protocol==="file:")throw new Error(COPY[language].localServerRequired);
  if(!CFG.SHEETS_URL)throw new Error(COPY[language].backendRequired);
  if(!CFG.paymentsEnabled)throw new Error(COPY[language].paymentNotReady);
  const endpoint=getSheetsEndpoint();
  const registrationRequestId=pendingRegistrationRequests[sheet]||requestId();
  pendingRegistrationRequests[sheet]=registrationRequestId;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),25000);
  let response;
  try{
    response=await fetch(endpoint.toString(),{
      method:"POST",
      headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify({sheet,requestId:registrationRequestId,data,photo:uploads.photo,paymentProof:uploads.paymentProof,teamLogo:uploads.teamLogo}),
      signal:controller.signal
    });
  }catch(error){
    if(error.name==="AbortError")throw new Error(language==="mr"
      ?"बॅकएंड प्रतिसाद देत नाही. कृपया इंटर्नेट तपासा आणि पुन्हा प्रयत्न करा."
      :"The server took too long to respond. Check your internet connection and try again.");
    throw error;
  }finally{
    clearTimeout(timeout);
  }
  const result=await readBackendJson(response);
  if(typeof result.error==="string"&&result.error){
    const issuePrefix="Apps Script Script Properties need attention: ";
    if(result.error.indexOf(issuePrefix)===0){
      const propertyNames=Array.from(new Set(result.error.slice(issuePrefix.length).match(/\b(?:PAYMENTS_ENABLED|UPI_ID|UPI_PAYEE)\b/g)||[]));
      const properties=propertyNames.join(", ");
      throw new Error(language==="mr"
        ?`Apps Script Script Properties तपासा: ${properties}.`
        :`Check Apps Script Script Properties: ${properties}.`);
    }
    if(result.error==="Registrations are disabled until real UPI details are configured.") {
      throw new Error(COPY[language].backendPaymentSetup);
    }
    throw new Error(result.error);
  }
  if(result.ok!==true||!/^\d{4}$/.test(String(result.id||"").trim())){
    throw new Error(COPY[language].backendSchemaMismatch);
  }
  pendingRegistrationRequests[sheet]="";
  return {id:result.id,emailSent:result.emailSent===true,emailQueued:result.emailQueued===true};
}

let registrationEmailSent=false;
function updateRegistrationEmailStatus(){
  const queued=registrationEmailSent==="queued";
  if(queued){
    $("registration-email-status").textContent=language==="mr"
      ?"पुष्टी ईमेल थोड्या वेळात पाठवला जाईल."
      :"A confirmation email will be sent shortly.";
    return;
  }
  $("registration-email-status").textContent=COPY[language][registrationEmailSent===true?"registrationEmailSent":"registrationEmailFailed"];
}
function showRegistrationConfirmation(id,emailSent,emailQueued){
  registrationEmailSent=emailQueued?"queued":emailSent;
  $("registration-reference").textContent=id;
  updateRegistrationEmailStatus();
  $("registration-confirmation").classList.remove("celebrate");
  void $("registration-confirmation").offsetWidth;
  $("registration-confirmation").classList.add("celebrate");
  $("registration-confirmation").showModal();
}

const existingRegistrationState={players:false,owners:false};
let duplicateLookupTimer=0;

function registrationStorageKey(sheet){return `bjs-registration-${sheet}`;}

function showExistingRegistration(sheet,id){
  existingRegistrationState[sheet]=true;
  const prefix=sheet==="players"?"p":"o";
  const banner=$(`${prefix}-existing`);
  banner.innerHTML=`<strong>${esc(COPY[language].alreadySubmitted)}</strong><span>${esc(COPY[language].alreadySubmittedDetail)}</span>${id?`<small>${esc(COPY[language].existingReference)}: ${esc(id)}</small>`:""}`;
  banner.classList.remove("hide");
  const button=$(sheet==="players"?"psub":"osub");
  button.disabled=true;
  button.setAttribute("aria-disabled","true");
  msg(sheet==="players"?"pmsg":"omsg",COPY[language].duplicateBlocked,false);
}

function clearExistingRegistration(sheet){
  existingRegistrationState[sheet]=false;
  const prefix=sheet==="players"?"p":"o";
  $(`${prefix}-existing`).classList.add("hide");
  $(`${prefix}-existing`).textContent="";
  const button=$(sheet==="players"?"psub":"osub");
  button.disabled=false;
  button.removeAttribute("aria-disabled");
  msg(sheet==="players"?"pmsg":"omsg","",true);
}

function rememberRegistration(sheet,id,email,whatsapp){
  try{
    localStorage.setItem(registrationStorageKey(sheet),JSON.stringify({id,email:email.toLowerCase(),whatsapp}));
  }catch(error){
    console.warn("Could not remember this registration in the browser.",error);
  }
}

async function lookupExistingRegistration(sheet,prefix,messageId,buttonId){
  const email=$(prefix+"email").value.trim();
  const whatsapp=$(prefix+"whatsapp").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!/^\d{10}$/.test(whatsapp)){
    clearExistingRegistration(sheet);
    return null;
  }
  try{
    const result=await apiGet({action:"registrationLookup",sheet,email,whatsapp});
    if(result.exists){
      showExistingRegistration(sheet,result.id||"");
      return result;
    }
    clearExistingRegistration(sheet);
    return null;
  }catch(error){
    msg(messageId,error.message||COPY[language].backendError,false);
    return null;
  }
}

function restoreLocalRegistration(sheet,prefix,buttonId){
  try{
    const stored=JSON.parse(localStorage.getItem(registrationStorageKey(sheet))||"null");
    if(!stored||!stored.id)return;
    showExistingRegistration(sheet,stored.id);
  }catch(error){
    console.warn("Could not restore registration state.",error);
  }
}

function focusControl(control){
  control.focus();
  control.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
}

function dateOfBirthToIso(value){
  const match=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if(!match)return null;
  const day=Number(match[1]),month=Number(match[2]),year=Number(match[3]);
  const date=new Date(year,month-1,day);
  if(date.getFullYear()!==year||date.getMonth()!==month-1||date.getDate()!==day||date>new Date())return null;
  return `${String(year).padStart(4,"0")}-${String(month).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
}

function registrationErrorMessage(error){
  const message=error&&error.message||COPY[language].backendError;
  if(message==="Complete all required fields.")return COPY[language].backendLegacySchema;
  if(message.indexOf("Missing required fields:")===0)return COPY[language].backendSchemaMismatch;
  if(/invalid registration reference/i.test(message))return COPY[language].backendSchemaMismatch;
  if(/already registered|already exists|duplicate/i.test(message))return language==="mr"
    ? "आपली नोंदणी आधीच उपलब्ध आहे. नवीन नोंदणी करण्याची गरज नाही."
    : "You have already submitted a registration. You do not need to submit again.";
  return message;
}

function formatDobInput(input){
  const raw=input.value;
  const digitsBeforeCaret=raw.slice(0,input.selectionStart||0).replace(/\D/g,"").length;
  const digits=raw.replace(/\D/g,"").slice(0,8);
  const formatted=digits.length>4
    ?`${digits.slice(0,2)}/${digits.slice(2,4)}/${digits.slice(4)}`
    :digits.length>2?`${digits.slice(0,2)}/${digits.slice(2)}`:digits;
  input.value=formatted;
  if(document.activeElement===input){
    const caret=digitsBeforeCaret+(digitsBeforeCaret>2?1:0)+(digitsBeforeCaret>4?1:0);
    input.setSelectionRange(Math.min(caret,formatted.length),Math.min(caret,formatted.length));
  }
  const datePicker=$(input.id+"-calendar");
  if(datePicker)datePicker.value=dateOfBirthToIso(formatted)||"";
}

async function submit(fields,prefix,sheet,messageId,buttonId){
  const data={},uploads={};
  for(const [key,,type,required] of fields){
    const input=$(prefix+key);
    if(type==="file"){
      const file=input.files[0];
      if(required&&!file){msg(messageId,COPY[language].fileError,false);focusControl(input);return}
      if(file){
        if(!["image/jpeg","image/png","image/webp"].includes(file.type)){msg(messageId,COPY[language].fileTypeError,false);focusControl(input);return}
        if(file.size>3*1024*1024){msg(messageId,COPY[language].fileSizeError,false);focusControl(input);return}
        uploads[key]=file;
      }
    }else{
      data[key]=input.value.trim();
      if(key==="paymentDone"&&data[key].toLowerCase()!=="yes"){
        input.setAttribute("aria-invalid","true");
        msg(messageId,COPY[language].paymentMustBeDone,false);
        focusControl(input);
        return;
      }
      if(required&&!data[key]){msg(messageId,COPY[language].selectError,false);focusControl(input);return}
    }
  }
  if(sheet==="players"){
    const isoDob=dateOfBirthToIso(data.dob);
    if(!isoDob){msg(messageId,COPY[language].dobError,false);focusControl($(prefix+"dob"));return}
    data.dob=isoDob;
  }
  if(!/^\d{10}$/.test(data.whatsapp)){msg(messageId,text("वैध १० अंकी WhatsApp क्रमांक टाका.","Enter a valid 10-digit WhatsApp number."),false);focusControl($(prefix+"whatsapp"));return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){msg(messageId,COPY[language].emailError,false);focusControl($(prefix+"email"));return}
  if(!CFG.SHEETS_URL){msg(messageId,COPY[language].backendRequired,false);return}
  if(!CFG.paymentsEnabled){msg(messageId,COPY[language].paymentNotReady,false);return}
  const existing=await lookupExistingRegistration(sheet,prefix,messageId,buttonId);
  if(existing||existingRegistrationState[sheet]){
    showExistingRegistration(sheet,existing?existing.id:"");
    return;
  }
  const button=$(buttonId),label=button.querySelector("[data-i18n]");
  button.disabled=true;
  button.setAttribute("aria-busy","true");
  button.classList.add("is-loading");
  label.textContent=COPY[language].submitting;
  $("registration-loader-copy").textContent=COPY[language].submitting;
  $("registration-loader").hidden=false;
  try{
    $("registration-loader-copy").textContent=language==="mr"?"फोटो तयार करत आहे…":"Preparing images…";
    [uploads.photo,uploads.paymentProof]=await Promise.all([
      compressImage(uploads.photo),
      compressImage(uploads.paymentProof)
    ]);
    if(uploads.teamLogo)uploads.teamLogo=await compressImage(uploads.teamLogo);
    $("registration-loader-copy").textContent=language==="mr"?"नोंदणी सुरक्षित करत आहे…":"Saving your registration…";
    const result=await save(sheet,data,uploads);
    rememberRegistration(sheet,result.id,data.email,data.whatsapp);
    showExistingRegistration(sheet,result.id);
    fields.forEach(([key])=>$(prefix+key).value="");
    fields.filter(([, ,type])=>type==="file").forEach(([key])=>previewFile($(prefix+key)));
    msg(messageId,COPY[language].uploadSuccess,true);
    showRegistrationConfirmation(result.id,result.emailSent,result.emailQueued);
  }catch(error){msg(messageId,registrationErrorMessage(error),false)}
  finally{
    $("registration-loader").hidden=true;
    button.disabled=existingRegistrationState[sheet];
    button.removeAttribute("aria-busy");
    button.classList.remove("is-loading");
    label.textContent=COPY[language][sheet==="players"?"submitPlayer":"submitOwner"];
  }
}
$("psub").addEventListener("click",()=>submit(PF,"p_","players","pmsg","psub"));
$("osub").addEventListener("click",()=>submit(OF,"o_","owners","omsg","osub"));
 $("registration-confirmation-close").addEventListener("click",()=>$("registration-confirmation").close());
$("registration-confirmation").addEventListener("click",event=>{if(event.target===$("registration-confirmation"))$("registration-confirmation").close()});
document.addEventListener("input",event=>{
  if(event.target.matches(".dob-text-input"))formatDobInput(event.target);
  if(event.target.matches('input[type="tel"]'))event.target.value=event.target.value.replace(/\D/g,"").slice(0,10);
  if(event.target.matches('[id="p_email"],[id="p_whatsapp"],[id="o_email"],[id="o_whatsapp"]')){
    clearTimeout(duplicateLookupTimer);
    duplicateLookupTimer=setTimeout(()=>{
      if(event.target.id.startsWith("p_"))lookupExistingRegistration("players","p_","pmsg","psub");
      else lookupExistingRegistration("owners","o_","omsg","osub");
    },600);
  }
});
document.addEventListener("change",event=>{
  if(event.target.matches(".dob-native-input")&&event.target.value){
    const [year,month,day]=event.target.value.split("-");
    const dateInput=$(event.target.dataset.dateTarget);
    dateInput.value=`${day}/${month}/${year}`;
    dateInput.dispatchEvent(new Event("input",{bubbles:true}));
  }
  if(event.target.matches('[id$="_paymentDone"]'))event.target.removeAttribute("aria-invalid");
});

let ownerToken="";
$("owner-request-code").addEventListener("click",async()=>{
  const email=$("owner-login-email").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg("owner-login-message",COPY[language].emailError,false);return}
  try{await apiGet({action:"ownerRequestCode",email});$("owner-otp").classList.remove("hide");msg("owner-login-message",COPY[language].otpSent,true)}
  catch(error){msg("owner-login-message",error.message||COPY[language].codeError,false)}
});
$("owner-verify-code").addEventListener("click",async()=>{
  const email=$("owner-login-email").value.trim(),code=$("owner-code").value.trim();
  if(!/^\d{6}$/.test(code)){msg("owner-login-message",COPY[language].loginError,false);return}
  try{const response=await apiGet({action:"ownerVerifyCode",email,code});ownerToken=response.token;await loadOwnerDashboard()}
  catch(error){msg("owner-login-message",error.message||COPY[language].loginError,false)}
});

async function loadOwnerDashboard(){
  const data=await apiGet({action:"ownerData",token:ownerToken});
  const team=data.team,players=data.players;
  $("owner-team-data").innerHTML=`<h3>${esc(COPY[language].ownerTeam)}: ${esc(team.name)}</h3><p>${esc(team.owner)} · ${esc(team.email)}</p><p>WhatsApp ${esc(team.whatsapp)}${team.biz?" · "+esc(team.biz):""}</p><p>${esc(COPY[language].teamStatus)}: ${esc(COPY[language][team.status]||team.status)} · ${esc(COPY[language].paymentStatus)}: ${esc(COPY[language][team.paymentStatus]||team.paymentStatus)}</p><h4>${esc(COPY[language].ownerPlayers)} (${players.length})</h4>${players.length?`<div class="g owner-player-grid">${players.map(player=>`<article class="c owner-player"><div class="av">${player.photoFileId?`<img data-owner-file="${esc(player.photoFileId)}" alt="">`:"👤"}</div><h4>${esc(player.name)}</h4><p>${esc(translated(player.role))} · #${esc(player.jersey)}</p><p>${esc(player.email)}<br>WhatsApp ${esc(player.whatsapp)}</p><small>${esc(COPY[language][player.status]||player.status)}</small></article>`).join("")}</div>`:`<p>${esc(COPY[language].noTeamPlayers)}</p>`}`;
  $("owner-dashboard").classList.remove("hide");
  $("owner-otp").classList.add("hide");
  msg("owner-login-message","",true);
  const images=Array.from($("owner-team-data").querySelectorAll("[data-owner-file]"));
  await Promise.all(images.map(async image=>{try{const result=await apiGet({action:"ownerAsset",fileId:image.dataset.ownerFile,token:ownerToken});image.src=`data:${result.mimeType};base64,${result.data}`}catch(error){image.removeAttribute("src");msg("owner-login-message",error.message||COPY[language].backendError,false)}}));
}
$("owner-logout").addEventListener("click",()=>{ownerToken="";$("owner-dashboard").classList.add("hide");$("owner-otp").classList.add("hide");$("owner-code").value="";msg("owner-login-message","",true)});

if(CFG.eventDate){tickCountdown();setInterval(tickCountdown,1000)}else $("cd").innerHTML=`<div><small>${COPY[language].dateAnnounced}</small></div>`;
localize();observeReveals();loadPublicTeams();

const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const decorativePlayers=Array.from(document.querySelectorAll(".header-ball-animation dotlottie-player,.registration-animation dotlottie-player"));
function syncDecorativeMotion(){
  decorativePlayers.forEach(player=>reducedMotion.matches?player.pause():player.play());
}
customElements.whenDefined("dotlottie-player").then(()=>{
  decorativePlayers.forEach(player=>player.addEventListener("ready",syncDecorativeMotion,{once:true}));
  syncDecorativeMotion();
  reducedMotion.addEventListener("change",syncDecorativeMotion);
});

const launchReveal=$("bjs-launch-reveal");
function closeLaunchReveal(){
  if(!launchReveal)return;
  launchReveal.classList.add("is-leaving");
  document.body.classList.remove("bjs-launching");
  setTimeout(()=>launchReveal.remove(),250);
}
if(reducedMotion.matches){
  closeLaunchReveal();
}else{
  const closeWhenReady=()=>setTimeout(closeLaunchReveal,600);
  if(document.readyState==="complete")closeWhenReady();
  else window.addEventListener("load",closeWhenReady,{once:true});
}
