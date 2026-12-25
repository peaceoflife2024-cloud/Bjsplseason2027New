import { Fragment, useEffect, useState } from "react";
import { config, jerseySizes, seasonTeams, sponsors, winners } from "./config";
import Admin from "./Admin";

const COPY = {
  mr: {
    navAbout:"आमच्याबद्दल",navJourney:"प्रवास",navChampions:"चॅम्पियन्स",navGallery:"गॅलरी",navCommittee:"समिती",navPartners:"भागीदार",navRules:"नियम",navFaq:"प्रश्न",navRegister:"नोंदणी करा",
    heroTitle:<>एकत्र खेळूया.<br /><span>एकत्र जल्लोष करूया.</span></>,
    heroCopy:"जैन समाजातील खेळाडू, एक खेळपट्टी आणि अविस्मरणीय क्षण. तुमची जागा आजच निश्चित करा.",
    playerRegister:"खेळाडू म्हणून नोंदणी",exploreLeague:"लीग एक्सप्लोर करा",communityNote:"खेळा. नाती जोडा. जल्लोष करा.",
    registerKicker:"नोंदणी",registerTitle:<>तुमचा <span>सीझन सुरू करा.</span></>,registerSub:"खेळाडू नोंदणी सुरू आहे. संघमालकांची नोंदणी पूर्ण झाली आहे; विद्यमान मालक लॉगिन लिलावानंतर सुरू होईल.",
    playerTab:"🏏 खेळाडू",ownerTab:"♟ मालक लॉगिन",playerFormTitle:"खेळाडू नोंदणी",ownerFormTitle:"माझा संघ डॅशबोर्ड",
    ownerRegistrationClosed:"संघमालकांची नोंदणी पूर्ण झाली आहे. नवीन संघमालक नोंदणी सध्या स्वीकारली जात नाही.",
    requiredHint:"तारांकित (*) माहिती आवश्यक आहे.",submitPlayer:"नोंदणी सादर करा",submitOwner:"सादर करा",
    aboutKicker:"लीगची ओळख",aboutTitle:<>खेळापलीकडचं <span>नातं.</span></>,aboutSub:"क्रिकेट. संस्कृती. समाज.",
    aboutCopy:"जैन संघटनेतर्फे आयोजित ही स्पर्धा तरुणांमध्ये क्रीडा संस्कृती वाढवते आणि प्रतिभावान खेळाडूंना व्यासपीठ देते.",
    journeyKicker:"कसा असेल प्रवास?",journeyTitle:<>पहिल्या नोंदणीपासून<br /><span>चषकापर्यंत.</span></>,journeySub:"सीझनमधील प्रत्येक टप्पा, स्पष्ट आणि रोमांचक.",
    stepOne:"नोंदणी",stepOneCopy:"खेळाडू नोंदणी करतात आणि १० संघमालक निश्चित केले जातात.",stepTwo:"संघमालक निश्चिती",stepTwoCopy:"समिती संघमालकांची माहिती पडताळते.",
    stepThree:"खेळाडू ऑक्शन",stepThreeCopy:"ऑक्शनमध्ये संघासाठी खेळाडूंची निवड होते.",stepFour:"लीग सामने",stepFourCopy:"टर्फवर ओव्हर-मर्यादित सामन्यांचा थरार.",
    stepFive:"फायनल आणि गौरव",stepFiveCopy:"उपांत्य, अंतिम सामना आणि पुरस्कार सोहळा.",
    partnersKicker:"आमचे भागीदार",partnersTitle:<>चांगल्या खेळाला <span>चांगली साथ.</span></>,partnersSub:"आमच्या यशात सहभागी होणाऱ्या भागीदारांचे स्वागत.",auctionPartner:"लिलाव भागीदार",dayOneDinnerPartner:"पहिल्या दिवसाचे डिनर भागीदार",sponsorshipAvailable:"प्रायोजकत्वाची संधी",sponsorEnquiry:"प्रायोजकत्वासाठी संपर्क साधा",sponsorInvitation:"BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.",yourBusinessHere:"तुमचा व्यवसाय येथे असू शकतो",yourBrandHere:"तुमचा ब्रँड येथे",
    galleryKicker:"आठवणींचा अल्बम",galleryTitle:<>क्षण जे <span>कायम राहतात.</span></>,gallerySub:"मागील स्पर्धेतील जल्लोष, जिद्द आणि आनंद.",
    rulesKicker:"खेळाची भावना",rulesTitle:<>नियम जे <span>खेळ सुंदर ठेवतात.</span></>,rulesSub:"सर्वांसाठी निष्पक्ष, सुरक्षित आणि आनंदी खेळ.",
    faqKicker:"माहिती हवी आहे?",faqTitle:<>तुमचे प्रश्न, <span>आमची उत्तरे.</span></>,
    footerLine:"खेळ आपला, अभिमान समाजाचा.",footerLeague:"BJS प्रीमियर लीग",contactLabel:"संपर्क",
    scrollLabel:"खाली स्क्रोल करा",venueLabel:"स्थळ",dateLabel:"तारीख",
    championsKicker:"सीझन १ • संस्मरणीय क्षण",championsTitle:<>सीझन १ <span>अविस्मरणीय क्षण.</span></>,championsSub:"सीझन १ मधील विजेते, उपविजेते आणि उल्लेखनीय कामगिरीचा गौरव.",
    season:"सीझन",weekend:"सामना सप्ताहांत",location:"स्थळ",weekendDates:"३०–३१ जानेवारी",
    actionCaption:"फ्लडलाइटमध्ये फलंदाजीचा थरार",stadiumCaption:"स्टेडियममधील जल्लोष",campaignCaption:"कुरुंदवाड प्रीमियर लीग • सीझन २",
    actionAlt:"फ्लडलाइटमध्ये फलंदाजी करणारा क्रिकेटपटू",stadiumAlt:"क्रिकेटपटू आणि जल्लोष करणारे प्रेक्षक",posterAlt:"कुरुंदवाड प्रीमियर लीग सीझन २ चे पोस्टर"
  },
  en: {
    navAbout:"About",navJourney:"The journey",navChampions:"Champions",navGallery:"Gallery",navCommittee:"Committee",navPartners:"Partners",navRules:"Rules",navFaq:"FAQs",navRegister:"Register",
    heroTitle:<>Play Together.<br /><span>Celebrate Together.</span></>,
    heroCopy:"Jain community. One pitch. Unforgettable moments. Make your place in the league today.",
    playerRegister:"Register as a player",exploreLeague:"Explore the league",communityNote:"Play. Connect. Celebrate.",
    registerKicker:"REGISTRATION",registerTitle:<>Make this <span>your season.</span></>,registerSub:"Player registration is open. Team owner registration is complete; existing owner login will be available after the auction.",
    playerTab:"🏏 Player",ownerTab:"♟ Owner login",playerFormTitle:"Player registration",ownerFormTitle:"My team dashboard",
    ownerRegistrationClosed:"Team owner registration is complete. New team owner applications are no longer being accepted.",
    requiredHint:"Fields marked with (*) are required.",submitPlayer:"Submit registration",submitOwner:"Submit",
    aboutKicker:"THE LEAGUE",aboutTitle:<>A cricket weekend in Kurundwad.<br /><span>Our community, on the pitch.</span></>,aboutSub:"Cricket. Culture. Community.",
    aboutCopy:"BJS Premier League brings players and team owners together in Kurundwad for Season 2. Register, meet your team, and take your place in the local cricket weekend.",
    journeyKicker:"YOUR SEASON, STEP BY STEP",journeyTitle:<>From first registration<br /><span>to the trophy.</span></>,journeySub:"Every stage of the season, made clear and exciting.",
    stepOne:"Registration",stepOneCopy:"Players register, and the 10 team owners are finalized.",stepTwo:"Owner selection",stepTwoCopy:"The committee reviews and confirms team owner details.",
    stepThree:"Player auction",stepThreeCopy:"Players are selected for their teams through the auction.",stepFour:"League matches",stepFourCopy:"Limited-over cricket, played on turf.",
    stepFive:"Finals & celebration",stepFiveCopy:"Semi-finals, the grand final and the awards ceremony.",
    partnersKicker:"OUR PARTNERS",partnersTitle:<>Great cricket deserves <span>great partners.</span></>,partnersSub:"We welcome partners who want to be part of the league.",auctionPartner:"Auction Partner",dayOneDinnerPartner:"Day 1 Dinner Partner",sponsorshipAvailable:"Sponsorship opportunity",sponsorEnquiry:"Enquire about sponsoring",sponsorInvitation:"Partner with BJS Premier League and showcase your business.",yourBusinessHere:"Your business could be here",yourBrandHere:"YOUR BRAND HERE",
    galleryKicker:"SEASON 2 • THE HIGHLIGHTS",galleryTitle:<>Bring the <span>game closer.</span></>,gallerySub:"Tap any photo to see the cricket action up close.",
    rulesKicker:"PLAY THE RIGHT WAY",rulesTitle:<>The rules that <span>keep it a great game.</span></>,rulesSub:"Fair, safe and enjoyable cricket for everyone.",
    faqKicker:"NEED A HAND?",faqTitle:<>Your questions, <span>answered.</span></>,
    footerLine:"The game is ours, the pride is our community's.",footerLeague:"BJS Premier League",contactLabel:"Contact",
    scrollLabel:"Scroll to explore",venueLabel:"Venue",dateLabel:"Date",
    championsKicker:"SEASON 1 • MOMENTS TO REMEMBER",championsTitle:<>Season 1 <span>moments to remember.</span></>,championsSub:"Celebrating the Season 1 champions, runners-up and standout performers.",
    season:"Season",weekend:"Match weekend",location:"Location",weekendDates:"30–31 January",
    actionCaption:"Batting under the floodlights",stadiumCaption:"Matchday energy in the stands",campaignCaption:"Kurundwad Premier League • Season 2",
    actionAlt:"Cricketer batting under bright stadium floodlights",stadiumAlt:"Cricketer and cheering crowd at the stadium",posterAlt:"Kurundwad Premier League Season 2 announcement poster"
  }
};
COPY.mr.navChampions = "सीझन १";
COPY.en.navChampions = "Season 1";

const TEAM_COPY = {
  mr: {
    navTeams:"संघ",
    kicker:"सीझन २ • २०२७",
    title:<>दहा संघ. <span>एकच लीग.</span></>,
    subtitle:"संघांचे स्लॉट नोंदणीच्या क्रमाने दिले जातील. अॅडमिनने जोडलेली नावे व लोगो आणि उपलब्ध मालकांची माहिती येथे दिसेल.",
    numberPrefix:"संघ",
    logoSoon:"लोगो लवकरच",
    nameSoon:"संघाचे नाव लवकरच जाहीर होईल",
    ownerLabel:"मालक",
    ownersLabel:"मालक",
    ownersSoon:"मालकांची नावे लवकरच जाहीर होतील",
    detailsError:"संघांची माहिती लोड करता आली नाही. कृपया नंतर पुन्हा प्रयत्न करा.",
    logoError:"काही संघांचे लोगो लोड करता आले नाहीत."
  },
  en: {
    navTeams:"Teams",
    kicker:"SEASON 2 • 2027",
    title:<>Ten teams. <span>One league.</span></>,
    subtitle:"Team slots are assigned in submission order. Admin-managed names and logos appear here alongside available owner details.",
    numberPrefix:"TEAM",
    logoSoon:"Logo coming soon",
    nameSoon:"Team name to be announced",
    ownerLabel:"Owner",
    ownersLabel:"Owners",
    ownersSoon:"Owner name(s) to be announced",
    detailsError:"Team details could not be loaded. Please try again later.",
    logoError:"Some team logos could not be loaded."
  }
};

const PLAYER_REGISTRATION_LIMIT = 80;
const PLAYER_REGISTRATION_DEADLINE = new Date("2027-01-03T23:59:59+05:30");

const PLAYER_FIELDS_EN = [
  ["name","Full name","text",true],["whatsapp","WhatsApp number","tel",true],["email","Email address","email",true],
  ["dob","Date of birth","date",true],["role","Playing role",["Batter","Bowler","All-rounder","Wicketkeeper"],true],
  ["jersey","Jersey size",jerseySizes,true],["jerseyName","Preferred name on jersey/kit (optional)","text",false],
  ["photo","Player photo","file",true],["paymentProof","Payment screenshot","file",true],["paymentDone","Payment completed?",["Yes","No"],true]
];
function localDateValue(date=new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function isValidDateOfBirth(value) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const [year,month,day]=value.split("-").map(Number);
  const date=new Date(0);
  date.setUTCHours(0,0,0,0);
  date.setUTCFullYear(year,month-1,day);
  return date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day&&value<=localDateValue();
}
function filePayload(file) {
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=reject;
    reader.onload=()=>resolve({name:file.name,mimeType:file.type,data:String(reader.result).split(",")[1]});
    reader.readAsDataURL(file);
  });
}

async function fetchWithTimeout(url, options={}, timeoutMs=25000) {
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),timeoutMs);
  try{
    return await fetch(url,{...options,signal:controller.signal});
  }finally{
    clearTimeout(timeout);
  }
}

function createBrowserVisitorId() {
  const cryptoApi=window.crypto;
  if(cryptoApi.randomUUID)return cryptoApi.randomUUID();
  if(!cryptoApi.getRandomValues)throw new Error("Secure random IDs are not supported in this browser.");
  const bytes=new Uint8Array(16);
  cryptoApi.getRandomValues(bytes);
  bytes[6]=(bytes[6]&15)|64;
  bytes[8]=(bytes[8]&63)|128;
  const hex=Array.from(bytes,byte=>byte.toString(16).padStart(2,"0")).join("");
  return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}

function getBrowserVisitorId() {
  const storageKey="bjs-visitor-id-v1";
  const id=window.localStorage.getItem(storageKey);
  if(id&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))return id;
  const newId=createBrowserVisitorId();
  window.localStorage.setItem(storageKey,newId);
  return newId;
}

function VisitorCounter({language}) {
  const [count,setCount]=useState(null);
  const [failed,setFailed]=useState(false);
  const [localPreview,setLocalPreview]=useState(false);
  useEffect(()=>{
    let cancelled=false;
    (async()=>{
      try{
        if(["localhost","127.0.0.1","::1"].includes(window.location.hostname)){
          if(!cancelled)setLocalPreview(true);
          return;
        }
        if(!config.sheetsUrl)throw new Error("Backend is not configured.");
        const visitorId=getBrowserVisitorId();
        const response=await fetchWithTimeout(config.sheetsUrl,{
          method:"POST",
          headers:{"Content-Type":"text/plain;charset=utf-8"},
          body:JSON.stringify({action:"recordUniqueVisitor",visitorId})
        });
        const result=await response.json();
        if(result.error)throw new Error(result.error);
        if(!result.ok||!Number.isSafeInteger(result.count)||result.count<1)throw new Error("Visitor count response was invalid.");
        if(!cancelled)setCount(result.count);
      }catch(error){
        console.error("Could not record or load the visitor count.",error);
        if(!cancelled)setFailed(true);
      }
    })();
    return()=>{cancelled=true;};
  },[]);
  const label=language==="mr"?"एकूण अभ्यागत":"Visitors";
  const detail=language==="mr"
    ?"या काउंटरमध्ये प्रत्येक ब्राउझर एकदाच मोजला जातो."
    :"Approximate unique browsers since tracking began; repeat visits on the same browser are not counted again.";
  const value=localPreview
    ? (language==="mr"?"फक्त थेट साइटवर":"live site only")
    : count===null?(failed?(language==="mr"?"उपलब्ध नाही":"unavailable"):"…"):count.toLocaleString(language==="mr"?"mr-IN":"en-IN");
  return <p className="site-visitor-counter" title={detail} aria-live="polite">{label}: {value}</p>;
}

async function compressImage(file) {
  if (!file || !window.createImageBitmap) return filePayload(file);
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d", { alpha: false });
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob) return filePayload(file);
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onerror=reject;
      reader.onload=()=>resolve({name:file.name.replace(/\.[^.]+$/,"")+".jpg",mimeType:"image/jpeg",data:String(reader.result).split(",")[1]});
      reader.readAsDataURL(blob);
    });
  } catch {
    return filePayload(file);
  }
}

function Countdown({language="en"}) {
  const [parts,setParts]=useState([]);
  useEffect(()=>{
    const update=()=>{
      const total=Math.max(0,new Date(config.eventDate).getTime()-Date.now());
      const units=[[86400000,language==="mr"?"दिवस":"Days"],[3600000,language==="mr"?"तास":"Hours"],[60000,language==="mr"?"मिनिटे":"Mins"],[1000,language==="mr"?"सेकंद":"Secs"]];
      let left=total;
      setParts(units.map(([size,label])=>{const value=Math.floor(left/size);left-=value*size;return {value,label};}));
    };
    update();const timer=setInterval(update,1000);return()=>clearInterval(timer);
  },[language]);
  return <div className="cd">{parts.map(part=><div key={part.label}><b>{part.value}</b><small>{part.label}</small></div>)}</div>;
}

function PlayerRegistrationCountdown({language,status,now}) {
  const remaining=Math.max(0,PLAYER_REGISTRATION_DEADLINE.getTime()-now);
  const closedByDeadline=remaining===0;
  const closedByLimit=!!status&&status.count>=PLAYER_REGISTRATION_LIMIT;
  const isClosed=closedByDeadline||closedByLimit||status?.open===false;
  const parts=[
    [Math.floor(remaining/86400000),language==="mr"?"दिवस":"Days"],
    [Math.floor((remaining%86400000)/3600000),language==="mr"?"तास":"Hours"],
    [Math.floor((remaining%3600000)/60000),language==="mr"?"मिनिटे":"Mins"],
    [Math.floor((remaining%60000)/1000),language==="mr"?"सेकंद":"Secs"]
  ];
  const summary=language==="mr"
    ? "३ जानेवारी २०२७ पर्यंत किंवा पहिल्या ८० खेळाडूंपर्यंत नोंदणी सुरू — जे आधी होईल."
    : "Register by 3 Jan 2027 or until the first 80 players register — whichever comes first.";
  const closedMessage=closedByLimit
    ? (language==="mr"?"पहिल्या ८० खेळाडूंची नोंदणी पूर्ण झाली आहे.":"The first 80 player registrations are complete.")
    : (language==="mr"?"खेळाडू नोंदणीची अंतिम तारीख संपली आहे.":"The player registration deadline has passed.");
  return <aside className={`player-registration-countdown${isClosed?" is-closed":""}`} aria-live="polite">
    <div className="player-registration-countdown-copy">
      <strong>{isClosed?closedMessage:(language==="mr"?"खेळाडू नोंदणीची अंतिम मुदत":"Player registration closes soon")}</strong>
      <span>{summary}</span>
      {status&&<span>{language==="mr"
        ? `नोंदणी: ${Math.min(status.count,PLAYER_REGISTRATION_LIMIT)} / ${PLAYER_REGISTRATION_LIMIT} • उपलब्ध जागा: ${Math.max(0,PLAYER_REGISTRATION_LIMIT-status.count)}`
        : `Registered: ${Math.min(status.count,PLAYER_REGISTRATION_LIMIT)} / ${PLAYER_REGISTRATION_LIMIT} • Spots left: ${Math.max(0,PLAYER_REGISTRATION_LIMIT-status.count)}`}</span>}
    </div>
    {!isClosed&&<div className="player-registration-countdown-clock" aria-label="Time remaining to register">{parts.map(([value,label])=><div key={label}><b>{String(value).padStart(2,"0")}</b><small>{label}</small></div>)}</div>}
  </aside>;
}

function Brand({footer=false}) {
  return <a className={footer?"footer-brand":"brand"} href="#home">
    <img className="brand-logo" src="/images/brand/bjs-premier-league-logo.png" alt="BJS Premier League, Kurundwad Season 2, 2027" />
    {!footer&&<span className="header-ball-animation" aria-hidden="true"><dotlottie-player src="/images/animations/cricket-ball-header.lottie" background="transparent" speed="1" loop autoplay /></span>}
  </a>;
}

function RegistrationForm({kind,language,playerRegistrationOpen=true,ownerLoginEnabled=false}) {
  const fields=kind==="player"&&playerRegistrationOpen
    ? (language==="mr"
      ? [["name","पूर्ण नाव","text",true],["whatsapp","WhatsApp नंबर","tel",true],["email","ईमेल","email",true],["dob","जन्मतारीख","date",true],["role","खेळण्याची भूमिका",["फलंदाज","गोलंदाज","अष्टपैलू","यष्टीरक्षक"],true],["jersey","जर्सी साइज",jerseySizes,true],["jerseyName","जर्सी/किटवर छापायचे नाव (ऐच्छिक)","text",false],["photo","खेळाडूचा फोटो","file",true],["paymentProof","पेमेंटचा स्क्रीनशॉट","file",true],["paymentDone","पेमेंट पूर्ण केले आहे का?",["होय","नाही"],true]]
      : PLAYER_FIELDS_EN)
    : [];
  const [values,setValues]=useState({});
  const [message,setMessage]=useState("");
  const [loading,setLoading]=useState(false);
  const [existing,setExisting]=useState("");
  const [upiOpen,setUpiOpen]=useState(false);
  const [success,setSuccess]=useState("");
  const [ownerEmail,setOwnerEmail]=useState("");
  const [ownerCode,setOwnerCode]=useState("");
  const [ownerOtpSent,setOwnerOtpSent]=useState(false);
  const [ownerToken,setOwnerToken]=useState("");
  const [ownerData,setOwnerData]=useState(null);
  const storageKey=`bjs-registration-${kind}`;

  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey)||"null");
      if(saved?.id){setExisting(saved.id);}
    }catch{}
  },[storageKey]);

  const setValue=(name,value)=>setValues(v=>({...v,[name]:value}));

  async function ownerApi(params){
    const url=new URL(config.sheetsUrl);
    Object.entries(params).forEach(([name,value])=>url.searchParams.set(name,String(value)));
    const response=await fetch(url.toString(),{cache:"no-store"});
    const result=await response.json();
    if(result.error)throw new Error(result.error);
    return result;
  }

  async function requestOwnerCode(){
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail)){setMessage("Enter a valid email address.");return;}
    try{await ownerApi({action:"ownerRequestCode",email:ownerEmail});setOwnerOtpSent(true);setMessage(language==="mr"?"लॉगिन कोड ईमेलवर पाठवला आहे.":"A sign-in code has been emailed to you.");}
    catch(error){setMessage(error.message||"Could not send a code.");}
  }

  async function verifyOwnerCode(){
    if(!/^\d{6}$/.test(ownerCode)){setMessage("Enter the 6-digit code.");return;}
    try{
      const result=await ownerApi({action:"ownerVerifyCode",email:ownerEmail,code:ownerCode});
      const data=await ownerApi({action:"ownerData",token:result.token});
      const players=await Promise.all((data.players||[]).map(async player=>{
        if(!player.photoFileId)return player;
        try{
          const asset=await ownerApi({action:"ownerAsset",token:result.token,fileId:player.photoFileId});
          return {...player,photoSrc:`data:${asset.mimeType};base64,${asset.data}`};
        }catch{return player;}
      }));
      setOwnerToken(result.token);setOwnerData({...data,players});
    }catch(error){setMessage(error.message||"Sign-in failed.");}
  }

  async function submit(e){
    e.preventDefault();setMessage("");
    if(kind==="player"&&!playerRegistrationOpen){
      setMessage(language==="mr"?"खेळाडू नोंदणी बंद झाली आहे.":"Player registration is closed.");
      return;
    }
    if(kind==="owner"){
      setMessage(language==="mr"?COPY.mr.ownerRegistrationClosed:COPY.en.ownerRegistrationClosed);
      return;
    }
    if(existing){
      setMessage(language==="mr"?`तुमची नोंदणी आधीच सादर झाली आहे. अर्ज क्रमांक: ${existing}`:`Your registration is already submitted. Application reference: ${existing}`);
      return;
    }
    for(const [name,label,type,required] of fields){
      if(required&&(type==="file"?!values[name]?.[0]:!values[name])){
        setMessage(language==="mr"?"कृपया सर्व आवश्यक माहिती भरा.":"Please complete all required fields.");return;
      }
    }
    if(!/^\d{10}$/.test(values.whatsapp||"")){setMessage(language==="mr"?"वैध १० अंकी WhatsApp क्रमांक टाका.":"Enter a valid 10-digit WhatsApp number.");return;}
    if(values.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)){setMessage("Enter a valid email address.");return;}
    if(!isValidDateOfBirth(String(values.dob||""))){
      setMessage(language==="mr"?"वैध जन्मतारीख टाका.":"Enter a valid date of birth that is not in the future.");return;
    }
    if(values.photo?.[0]&&(!["image/jpeg","image/png","image/webp"].includes(values.photo[0].type)||values.photo[0].size>3*1024*1024)){
      setMessage(language==="mr"?"फोटो JPG, PNG किंवा WebP स्वरूपात आणि 3 MB पेक्षा कमी असावा.":"Use a JPG, PNG or WebP image smaller than 3 MB.");return;
    }
    if(values.paymentProof?.[0]&&(!["image/jpeg","image/png","image/webp"].includes(values.paymentProof[0].type)||values.paymentProof[0].size>3*1024*1024)){
      setMessage(language==="mr"?"पेमेंट स्क्रीनशॉट JPG, PNG किंवा WebP स्वरूपात आणि 3 MB पेक्षा कमी असावा.":"Use a JPG, PNG or WebP payment image smaller than 3 MB.");return;
    }
    if(values.teamLogo?.[0]&&(!["image/jpeg","image/png","image/webp"].includes(values.teamLogo[0].type)||values.teamLogo[0].size>3*1024*1024)){
      setMessage(language==="mr"?"संघाचा लोगो JPG, PNG किंवा WebP स्वरूपात आणि 3 MB पेक्षा कमी असावा.":"Use a JPG, PNG or WebP team logo smaller than 3 MB.");return;
    }
    if(!["yes","होय"].includes(String(values.paymentDone||"").toLowerCase())){
      setMessage(language==="mr"?"नोंदणीपूर्वी पेमेंट पूर्ण केले पाहिजे.":"Payment must be completed before registration.");return;
    }
    if(!config.sheetsUrl){setMessage("Backend is not configured.");return;}
    setLoading(true);
    try{
      const lookupUrl=new URL(config.sheetsUrl);
      lookupUrl.searchParams.set("action","registrationLookup");
      lookupUrl.searchParams.set("sheet",kind==="player"?"players":"owners");
      lookupUrl.searchParams.set("email",String(values.email||"").trim());
      lookupUrl.searchParams.set("whatsapp",String(values.whatsapp||"").trim());
      const lookupResponse=await fetchWithTimeout(lookupUrl.toString(),{cache:"no-store"});
      const lookup=await lookupResponse.json();
      if(lookup.error)throw new Error(lookup.error);
      if(lookup.exists){
        const existingId=lookup.id||lookup.registrationId||"";
        if(existingId)localStorage.setItem(storageKey,JSON.stringify({id:existingId,email:String(values.email||"").trim(),whatsapp:String(values.whatsapp||"").trim()}));
        setExisting(existingId);
        const duplicateText=values.email
          ? (language==="mr"?"या ईमेल किंवा WhatsApp क्रमांकावर आधीच नोंदणी आहे":"This email or WhatsApp number is already registered")
          : (language==="mr"?"या WhatsApp क्रमांकावर आधीच नोंदणी आहे":"This WhatsApp number is already registered");
        setMessage(`${duplicateText}${existingId?`. ${language==="mr"?"अर्ज क्रमांक":"Application reference"}: ${existingId}`:"."}`);
        setLoading(false);
        return;
      }
      const data={...values};delete data.photo;delete data.paymentProof;delete data.teamLogo;
      data.paymentDone=["yes","होय"].includes(String(data.paymentDone||"").toLowerCase())?"yes":"no";
      if(language==="mr"&&data.role){
        data.role={"फलंदाज":"Batter","गोलंदाज":"Bowler","अष्टपैलू":"All-rounder","यष्टीरक्षक":"Wicketkeeper"}[data.role]||data.role;
      }
      const payload={sheet:kind==="player"?"players":"owners",requestId:crypto.randomUUID?.()||String(Date.now()),data};
      if(values.photo?.[0])payload.photo=await compressImage(values.photo[0]);
      if(values.paymentProof?.[0])payload.paymentProof=await compressImage(values.paymentProof[0]);
      if(values.teamLogo?.[0])payload.teamLogo=await compressImage(values.teamLogo[0]);
      let response;
      try{
        response=await fetchWithTimeout(config.sheetsUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
      }catch(error){
        if(error.name==="AbortError")throw new Error(language==="mr"?"बॅकएंड प्रतिसाद देत नाही. इंटर्नेट तपासा आणि पुन्हा प्रयत्न करा.":"The server took too long to respond. Check your internet connection and try again.");
        throw error;
      }
      const result=await response.json();
      if(result.error)throw new Error(result.error);
      if(!result.ok)throw new Error("Registration could not be completed.");
      localStorage.setItem(storageKey,JSON.stringify({id:result.id,email:String(values.email||"").trim(),whatsapp:String(values.whatsapp||"").trim()}));
      setExisting(result.id);setSuccess(result.id);setValues({});e.target.reset();
    }catch(error){setMessage(error.message||"Unable to submit registration.");}
    finally{setLoading(false);}
  }

  return <form onSubmit={submit} className="fg">
    {existing&&<div className="existing-registration" role="status">{language==="mr"?`नोंदणी आधीच सादर झाली आहे. अर्ज क्रमांक: ${existing}`:`Registration already submitted. Application reference: ${existing}`}</div>}
    {kind==="player"&&!playerRegistrationOpen&&<p className="field-note registration-notice">{language==="mr"?"खेळाडू नोंदणी बंद झाली आहे.":"Player registration is closed."}</p>}
    {fields.map(([name,label,type,required])=>{
      let control;
      if(Array.isArray(type))control=<select id={kind+"_"+name} required={required} value={values[name]||""} onChange={e=>setValue(name,e.target.value)}><option value="">{language==="mr"?"निवडा":"Select"}</option>{type.map(option=>typeof option==="string"?<option key={option} value={option}>{option}</option>:<option key={option.number} value={option.number}>{option.size} ({option.number})</option>)}</select>;
      else if(type==="area")control=<textarea id={kind+"_"+name} value={values[name]||""} onChange={e=>setValue(name,e.target.value)} />;
      else if(type==="file")control=<input id={kind+"_"+name} required={required} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>setValue(name,e.target.files)} />;
      else if(name==="whatsapp")control=<input id={kind+"_"+name} required={required} type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" value={values[name]||""} onChange={e=>setValue(name,e.target.value.replace(/\D/g,"").slice(0,10))} />;
      else if(name==="dob")control=<input id={kind+"_"+name} required={required} type="date" max={localDateValue()} value={values[name]||""} onChange={e=>setValue(name,e.target.value)} />;
      else control=<input id={kind+"_"+name} required={required} type={type} value={values[name]||""} onChange={e=>setValue(name,e.target.value)} />;
      const paymentPanel=name==="photo"?<div className="payment-panel">
        <div><span className="payment-kicker">{kind==="player"?(language==="mr"?"खेळाडू नोंदणी शुल्क":"Player registration fee"):(language==="mr"?"संघमालक नोंदणी शुल्क":"Team owner registration fee")}</span><strong>{kind==="player"?`₹${config.playerFee}`:`₹${config.ownerFee}`}</strong></div>
        <div className="upi-details"><span>UPI ID</span><code>{config.upiId}</code><span>Google Pay number</span><code>{config.gpayNumber}</code></div>
        <button className="btn btn-primary upi-pay" type="button" onClick={()=>setUpiOpen(true)}>{language==="mr"?"UPI अॅप":"UPI app"}</button>
      </div>:null;
      return <Fragment key={name}><div><label htmlFor={kind+"_"+name}>{label}{required?" *":""}</label>{control}{name==="paymentDone"&&<small className="field-note">{language==="mr"?"UPI पेमेंट पूर्ण झाल्यावरच होय निवडा. अॅडमिन तुमचा व्यवहार पडताळेल.":"Choose Yes only after completing your UPI payment. An admin will verify your receipt."}</small>}</div>{paymentPanel}</Fragment>;
    })}
    {kind==="player"&&playerRegistrationOpen&&<button className="btn btn-primary registration-submit" type="submit" disabled={loading||!!existing}><span>{existing?(language==="mr"?"नोंदणी सादर झाली":"Already submitted"):loading?(language==="mr"?"सादर करत आहे…":"Submitting…"):language==="mr"?"नोंदणी सादर करा":"Submit registration"}</span><span aria-hidden="true">↗</span></button>}
    {message&&<div className="msg ok" role="status">{message}</div>}

    {kind==="owner"&&<div className="owner-access">
      <div className="form-intro"><h3>{language==="mr"?"माझा संघ डॅशबोर्ड":"My team dashboard"}</h3><p className={ownerLoginEnabled?"":"owner-login-after-auction"}>{ownerLoginEnabled?(language==="mr"?"अॅडमिनकडून मंजुरी मिळाल्यानंतर ईमेलवर लॉगिन कोड मागवा.":"After admin approval, request a sign-in code sent to your email."):(language==="mr"?"लिलावानंतर संघमालक लॉगिन सुरू केले जाईल.":"Team owner login will be activated after the auction.")}</p></div>
      {ownerLoginEnabled&&!ownerToken?<><label htmlFor="owner-login-email">Email</label><input id="owner-login-email" type="email" value={ownerEmail} onChange={e=>setOwnerEmail(e.target.value)} />
      <button className="btn btn-outline" type="button" onClick={requestOwnerCode}>Email me a sign-in code</button>
      {ownerOtpSent&&<><label htmlFor="owner-code">6-digit code</label><input id="owner-code" inputMode="numeric" maxLength="6" value={ownerCode} onChange={e=>setOwnerCode(e.target.value)} /><button className="btn btn-primary" type="button" onClick={verifyOwnerCode}>Verify code</button></>}
      </>:ownerLoginEnabled&&ownerData&&<div className="owner-dashboard"><h3>{ownerData.team?.name||"Your team"}</h3><p>{ownerData.team?.owner} · {ownerData.team?.email}</p><p>Status: {ownerData.team?.status||"pending"} · Payment: {ownerData.team?.paymentStatus||"pending"}</p><h4>Players ({ownerData.players?.length||0})</h4>{ownerData.players?.length?ownerData.players.map(player=><article className="c owner-player" key={player.id}><div className="av">{player.photoSrc?<img src={player.photoSrc} alt="" />:"👤"}</div><h4>{player.name}</h4><p>{player.role} · #{player.jersey}</p></article>):<p>No players have been assigned yet.</p>}<button className="btn btn-outline" type="button" onClick={()=>{setOwnerToken("");setOwnerData(null);}}>Sign out</button></div>}
    </div>}

    {upiOpen&&<div className="upi-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setUpiOpen(false)}}><dialog className="upi-dialog" open><div className="upi-dialog-head"><div><h2>Choose a UPI app</h2><p>Choose an app installed on your phone.</p></div><button className="upi-dialog-close" type="button" onClick={()=>setUpiOpen(false)}>×</button></div><p className="upi-amount"><span>Payment amount</span><strong>{kind==="player"?`₹${config.playerFee}`:`₹${config.ownerFee}`}</strong></p><div className="upi-app-options">
      {["Google Pay","PhonePe","Paytm","Other UPI app"].map((name,index)=><a className="upi-app-option" key={name} href={`upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.upiPayee)}&am=${kind==="player"?config.playerFee:config.ownerFee}&cu=INR`}><strong>{name}</strong><span>↗</span></a>)}
    </div><div className="upi-manual"><p>If the app does not open, copy the UPI ID.</p><code>{config.upiId}</code><button className="upi-copy-button" type="button" onClick={()=>navigator.clipboard?.writeText(config.upiId)}>Copy UPI ID</button></div></dialog></div>}

    {success&&<div className="upi-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSuccess("")}}><dialog className="registration-confirmation" open><div className="success-confetti" aria-hidden="true">{Array.from({length:16}).map((_,i)=><i key={i}/>)}</div><span className="registration-success-mark">✓</span><h2>Registration successful!</h2><p>Your registration has been received.</p><div className="application-reference"><span>Application reference</span><code>{success}</code></div><button className="btn btn-primary" type="button" onClick={()=>setSuccess("")}>Close</button></dialog></div>}
    {loading&&<div className="registration-loader-overlay" role="status" aria-live="polite"><div className="registration-real-ball-loader" aria-hidden="true"><div className="registration-real-ball"><div className="registration-real-ball-inner"><div className="registration-real-ball-line"/><div className="registration-real-ball-line registration-real-ball-line-two"/><div className="registration-real-ball-oval"/><div className="registration-real-ball-oval registration-real-ball-oval-two"/></div></div><div className="registration-real-ball-shadow"/></div><span>{language==="mr"?"नोंदणी सुरक्षित करत आहे…":"Saving your registration…"}</span></div>}
  </form>;
}

function Navbar({language,setLanguage}) {
  const [open,setOpen]=useState(false);
  const t=COPY[language];
  const links=[
    ["#sponsors",t.navPartners],["#team-owners",TEAM_COPY[language].navTeams],["#winners",t.navChampions],
    ["#about",t.navAbout],["#schedule",t.navJourney],["#committee",t.navCommittee],["#rules",t.navRules],["#faq",t.navFaq]
  ];
  useEffect(()=>{document.documentElement.lang=language==="mr"?"mr":"en";},[language]);
  return <nav className={"nav"+(open?" nav-open":"")} aria-label="Main navigation">
    <Brand />
    <div className="nav-title" aria-label="BJS Premier League, Season 2, Kurundwad"><strong>BJS Premier League</strong><small>Season 2 · Kurundwad</small></div>
    <div className="nav-links" id="primary-links">
      {links.map(([href,label])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
      <a className="mobile-section-link" href="#register" onClick={()=>setOpen(false)}>{t.navRegister} <span>↗</span></a>
    </div>
    <div className="nav-actions">
      <button className="lang-toggle" type="button" onClick={()=>setLanguage(language==="mr"?"en":"mr")}>{language==="mr"?"EN":"मराठी"}</button>
      <a className="nav-cta" href="#register">{t.navRegister} <span>↗</span></a>
      <button className="nav-toggle" type="button" aria-label="Open menu" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span /></button>
    </div>
  </nav>;
}

function App() {
  const [language,setLanguage]=useState("en");
  const [tab,setTab]=useState("player");
  const [now,setNow]=useState(Date.now());
  const [playerRegistrationStatus,setPlayerRegistrationStatus]=useState(null);
  const [launchVisible,setLaunchVisible]=useState(true);
  const [teamCards,setTeamCards]=useState(seasonTeams);
  const [teamLoadIssue,setTeamLoadIssue]=useState("");
  const [sponsorCards,setSponsorCards]=useState(sponsors);
  const t=COPY[language];
  const ownerLoginEnabled=playerRegistrationStatus?.ownerLoginEnabled===true;

  useEffect(()=>{
    const timer=setInterval(()=>setNow(Date.now()),1000);
    return()=>clearInterval(timer);
  },[]);

  useEffect(()=>{
    if(!config.sheetsUrl)return;
    let cancelled=false;
    let timer=null;
    const loadStatus=async()=>{
      try{
        const statusUrl=new URL(config.sheetsUrl);
        statusUrl.searchParams.set("action","publicRegistrationStatus");
        const response=await fetch(statusUrl.toString(),{cache:"no-store"});
        const result=await response.json();
        if(result.error)throw new Error(result.error);
        if(!cancelled){
          setPlayerRegistrationStatus(result);
          if(!timer)timer=setInterval(loadStatus,30000);
        }
      }catch(error){
        console.error("Could not load player registration availability.",error);
      }
    };
    loadStatus();
    window.addEventListener("focus",loadStatus);
    return()=>{cancelled=true;clearInterval(timer);window.removeEventListener("focus",loadStatus);};
  },[]);

  useEffect(()=>{
    const timer=setTimeout(()=>setLaunchVisible(false),350);
    return()=>clearTimeout(timer);
  },[]);

  useEffect(()=>{
    const revealItems=document.querySelectorAll(".rv");
    if(!("IntersectionObserver" in window)){
      revealItems.forEach(item=>item.classList.add("in2"));
      return;
    }
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("in2");
          observer.unobserve(entry.target);
        }
      });
    });
    revealItems.forEach(item=>observer.observe(item));
    return()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    if(!config.sheetsUrl)return;
    let cancelled=false;
    (async()=>{
      try{
        const listUrl=new URL(config.sheetsUrl);
        listUrl.searchParams.set("action","publicTeamList");
        const response=await fetch(listUrl.toString(),{cache:"no-store"});
        const result=await response.json();
        if(result.error)throw new Error(result.error);
        if(!Array.isArray(result.teams)||result.teams.length!==10)throw new Error("The public team list is incomplete.");
        let logoFailed=false;
        const loadedTeams=await Promise.all(result.teams.map(async team=>{
          const number=String(team.number||team.teamNumber||"").padStart(2,"0");
          const fallback=seasonTeams.find(item=>item.number===number);
          const owners=Array.isArray(team.owners)?team.owners:[];
          let logo=fallback?fallback.logo:"";
          if(team.hasLogo){
            try{
              const assetUrl=new URL(config.sheetsUrl);
              assetUrl.searchParams.set("action","publicTeamAsset");
              assetUrl.searchParams.set("teamNumber",String(team.teamNumber));
              const assetResponse=await fetch(assetUrl.toString(),{cache:"no-store"});
              const asset=await assetResponse.json();
              if(asset.error)throw new Error(asset.error);
              logo=`data:${asset.mimeType};base64,${asset.data}`;
            }catch(error){
              console.error(`Could not load approved logo for team ${team.teamNumber}.`,error);
              logoFailed=true;
            }
          }
          return {
            number,
            name:String(team.name||(fallback?fallback.name:"")),
            owners:owners.length?owners:(fallback?fallback.owners:[]),
            logo
          };
        }));
        if(!cancelled){
          setTeamCards(loadedTeams);
          setTeamLoadIssue(logoFailed?"logos":"");
        }
      }catch(error){
        console.error("Could not load the public team list.",error);
        if(!cancelled)setTeamLoadIssue("details");
      }
    })();
    return()=>{cancelled=true};
  },[]);

  useEffect(()=>{
    if(!config.sheetsUrl)return;
    let cancelled=false;
    (async()=>{
      try{
        const listUrl=new URL(config.sheetsUrl);
        listUrl.searchParams.set("action","publicSponsorList");
        const response=await fetch(listUrl.toString(),{cache:"no-store"});
        const result=await response.json();
        if(result.error)throw new Error(result.error);
        if(!Array.isArray(result.sponsors))throw new Error("The public partner list is invalid.");
        const loaded=await Promise.all(result.sponsors.map(async sponsor=>{
          let logo="";
          if(sponsor.hasLogo&&sponsor.active!==false){
            try{
              const assetUrl=new URL(config.sheetsUrl);
              assetUrl.searchParams.set("action","publicSponsorAsset");
              assetUrl.searchParams.set("id",String(sponsor.id||""));
              const assetResponse=await fetch(assetUrl.toString(),{cache:"no-store"});
              const asset=await assetResponse.json();
              if(asset.error)throw new Error(asset.error);
              logo=`data:${asset.mimeType};base64,${asset.data}`;
            }catch(error){
              console.error(`Could not load approved logo for partner ${sponsor.id}.`,error);
            }
          }
          return {...sponsor,logo};
        }));
        const managedById=new Map(loaded.map(sponsor=>[String(sponsor.id),sponsor]));
        const staticIds=new Set(sponsors.map(sponsor=>`STATIC-${sponsor.mark}`));
        const merged=sponsors.map(sponsor=>{
          const id=`STATIC-${sponsor.mark}`;
          const managed=managedById.get(id);
          if(!managed)return {...sponsor,id,active:true};
          return {
            ...sponsor,
            id,
            name:managed.name||sponsor.name,
            nameMr:managed.name||sponsor.nameMr,
            business:managed.firmName||sponsor.business,
            businessMr:managed.firmName||sponsor.businessMr,
            logo:managed.logo||sponsor.logo||"",
            logoAlt:managed.name?`${managed.name} logo`:sponsor.logoAlt,
            opportunity:false,
            active:managed.active!==false
          };
        }).filter(sponsor=>sponsor.active);
        const added=loaded.filter(sponsor=>!staticIds.has(String(sponsor.id))&&sponsor.active!==false)
          .map((sponsor,index)=>({
            id:sponsor.id,
            mark:String(index+1).padStart(2,"0"),
            tier:"supportPartner",
            name:sponsor.name,
            nameMr:sponsor.name,
            business:sponsor.firmName,
            businessMr:sponsor.firmName,
            logo:sponsor.logo||"",
            logoAlt:`${sponsor.name} logo`
          }));
        if(!cancelled)setSponsorCards([...merged,...added]);
      }catch(error){
        console.error("Could not load the public partner list.",error);
      }
    })();
    return()=>{cancelled=true};
  },[]);

  const playerRegistrationOpen=now<PLAYER_REGISTRATION_DEADLINE.getTime()&&playerRegistrationStatus?.open!==false;

  if(window.location.pathname=== "/admin"||window.location.hash==="admin")return <Admin />;

  const rules=language==="mr"?[
    "नोंदणी करताना खरी माहिती द्या; समिती तपशील पडताळू शकते.","सामने ठरलेल्या षटकांनुसार खेळवले जातील; अंतिम नियम समिती जाहीर करेल.",
    "नोंदणी केल्याने संघात निवड निश्चित होत नाही; निवड प्रक्रियेचा निर्णय अंतिम असेल.","पंच आणि समितीचा निर्णय अंतिम. कोणताही आक्षेप कर्णधारामार्फत नोंदवा.",
    "खिलाडूवृत्ती जपा. गैरवर्तन किंवा नशा केल्यास स्पर्धेतून निलंबन होऊ शकते.","जर्सी साइज आणि लागू नोंदणी शुल्काबद्दलची माहिती समिती कळवेल."
  ]:[
    "Provide accurate information when registering; the committee may verify your details.","Matches follow the agreed over limit; the committee will announce the final rules.",
    "Registration does not guarantee team selection; selection decisions are final.","Umpire and committee decisions are final.",
    "Show good sportsmanship. Misconduct or intoxication may lead to removal.","The committee will share jersey size and registration fee details."
  ];

  return <>
    {launchVisible&&<div className="bjs-launch-reveal" role="status" aria-label="Loading BJS Premier League"><div className="bjs-launch-mark"><span className="bjs-launch-ring"/><img src="/images/brand/bjs-premier-league-logo.png" alt="BJS Premier League" /></div></div>}
    <Navbar language={language} setLanguage={setLanguage} />
    <main>
      <header className="hero" id="home">
        <div className="hero-visuals" aria-hidden="true"><img className="hero-image" src="/images/hero/cricket-hero-full-hd.png" alt="" /></div>
        <div className="hero-animation" aria-hidden="true"><dotlottie-player src="/images/animations/cricket-fever.lottie" background="transparent" speed="1" loop autoplay /></div>
        <div className="hero-content">
          <h1>{t.heroTitle}</h1><p>{t.heroCopy}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#register"><span>{t.playerRegister}</span><span aria-hidden="true">↗</span></a>
            <a className="btn btn-outline" href="#schedule"><span>{t.exploreLeague}</span><span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-bottom"><div className="hero-note"><span className="note-icon">✦</span><span>{t.communityNote}</span></div><Countdown language={language} /></div>
        </div>
        <a className="scroll-cue" href="#about"><span /><small>{t.scrollLabel}</small></a>
      </header>

      <section id="register" className="section register-section">
        <div className="in">
          <div className="registration-animation" aria-hidden="true"><dotlottie-player src="/images/animations/registration-cricket-bounce.lottie" background="transparent" speed="1" loop autoplay /></div>
          <div className="section-heading rv"><span className="section-kicker">{t.registerKicker}</span><h2>{t.registerTitle}</h2><p>{ownerLoginEnabled?(language==="mr"?"खेळाडू नोंदणी सुरू आहे. विद्यमान संघमालक डॅशबोर्डमध्ये साइन इन करू शकतात.":"Player registration is open. Existing team owners can sign in to their dashboard."):t.registerSub}</p></div>
          <PlayerRegistrationCountdown language={language} status={playerRegistrationStatus} now={now} />
          <div className="tabs rv">
            <button className={tab==="player"?"on":""} type="button" onClick={()=>setTab("player")}>{t.playerTab}</button>
            <button className={tab==="owner"?"on":""} type="button" onClick={()=>setTab("owner")}>{t.ownerTab}</button>
            <a className="mode-admin" href="/admin">Admin</a>
          </div>
          <div className="form-card rv">
            {tab==="player"&&<div className="form-intro"><h3>{t.playerFormTitle}</h3><p>{t.requiredHint}</p></div>}
            <RegistrationForm kind={tab} language={language} playerRegistrationOpen={playerRegistrationOpen} ownerLoginEnabled={ownerLoginEnabled} />
          </div>
        </div>
      </section>

      <section id="sponsors" className="section section-tint"><div className="in"><div className="section-heading rv"><span className="section-kicker">{t.partnersKicker}</span><h2>{t.partnersTitle}</h2><p>{t.partnersSub}</p></div>
        <div className="g sponsor-grid">{sponsorCards.map(s=><article className={"c sponsor-card"+(s.partnerLabel?" sponsor-featured":s.opportunity?" sponsor-opportunity":"")} key={s.id||s.mark}><div className={"sponsor-logo"+(!s.logo?" sponsor-placeholder":"")}>{s.logo?<img src={s.logo} alt={s.logoAlt||""} loading="eager" />:<span>{t.yourBrandHere}</span>}</div><div className="sponsor-copy">{s.partnerLabel&&<span className="sponsor-partner-label">{t[s.partnerLabel]||s.partnerLabel}</span>}{s.opportunity&&<span className="sponsor-open-label">{t.sponsorshipAvailable}</span>}{(s.opportunity||!s.partnerLabel)&&<span className="sponsor-tier">{t[s.tier]||s.tier}</span>}<h3>{s.opportunity?t.yourBusinessHere:(language==="mr"?s.nameMr:s.name)}</h3><p>{s.opportunity?t.sponsorInvitation:(language==="mr"?s.businessMr:s.business)}</p>{s.opportunity&&<a className="sponsor-contact" href="https://www.instagram.com/bjs_premierleague_kurundwad" target="_blank" rel="noopener noreferrer">{t.sponsorEnquiry} ↗</a>}</div></article>)}</div>
      </div></section>

      <section id="team-owners" className="section section-tint"><div className="in"><div className="section-heading rv"><span className="section-kicker">{TEAM_COPY[language].kicker}</span><h2>{TEAM_COPY[language].title}</h2><p>{TEAM_COPY[language].subtitle}</p></div>
        {teamLoadIssue&&<p className="team-owner-status" role="status">{TEAM_COPY[language][teamLoadIssue==="logos"?"logoError":"detailsError"]}</p>}
        <div className="g team-owner-grid">{teamCards.map(team=><article className="c team-owner-card rv" key={team.number}>
          <div className="team-owner-logo">{team.logo?<img src={team.logo} alt={team.name?`${team.name} logo`:""} loading="lazy" />:<div className="team-logo-placeholder"><strong>BJS</strong><small>{TEAM_COPY[language].logoSoon}</small></div>}</div>
          <span className="team-owner-number">{TEAM_COPY[language].numberPrefix} {team.number}</span>
          <h3>{team.name || TEAM_COPY[language].nameSoon}</h3>
          <div className="team-owner-names">{team.owners.length ? team.owners.join(" & ") : TEAM_COPY[language].ownersSoon}</div>
        </article>)}</div>
      </div></section>

      <section id="winners" className="section"><div className="in"><div className="section-heading rv"><span className="section-kicker">{t.championsKicker}</span><h2>{t.championsTitle}</h2>{t.championsSub&&<p>{t.championsSub}</p>}</div>
        <div className="g">{winners.map(w=><div className="c win rv" key={w.n}><div className="ph"><img src={w.photo} alt={w.alt} /></div><div className="yr">{language==="mr"?w.yMr:w.y}</div><h3>{language==="mr"?w.tMr:w.t}</h3><div>{language==="mr"?w.nMr:w.n}</div></div>)}</div>
      </div></section>

      <section id="about" className="section section-about">
        <div className="in about-story">
          <button className="about-photo rv" type="button" aria-label="Open cricket photo" onClick={()=>window.open("/images/gallery/season-2-action.jpg","_blank","noopener,noreferrer")}><img src="/images/gallery/season-2-action.jpg" alt="Cricketer batting under bright stadium floodlights" loading="lazy" /><span className="about-photo-caption">Season 2 · Kurundwad</span></button>
          <div className="about-copy-block"><div className="section-heading rv"><span className="section-kicker">{t.aboutKicker}</span><h2>{t.aboutTitle}</h2><p>{t.aboutSub}</p></div>
            <div className="league-facts rv"><article><span>{t.season}</span><strong>02 <small>/ 2027</small></strong></article><article><span>{t.weekend}</span><strong>{t.weekendDates}</strong></article><article><span>{t.location}</span><strong>{language==="mr"?"कुरुंदवाड":"Kurundwad"}</strong></article></div>
            <p className="about-copy rv">{t.aboutCopy}</p>
          </div>
        </div>
      </section>

      <section id="schedule" className="section section-dark">
        <div className="in"><div className="section-heading rv"><span className="section-kicker">{t.journeyKicker}</span><h2>{t.journeyTitle}</h2><p>{t.journeySub}</p></div>
          <div className="timeline">
            {[["01",t.stepOne,t.stepOneCopy],["02",t.stepTwo,t.stepTwoCopy],["03",t.stepThree,t.stepThreeCopy],["04",t.stepFour,t.stepFourCopy],["05",t.stepFive,t.stepFiveCopy]].map(([number,title,copy])=><article className="timeline-item rv" key={number}><span className="step-number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
          </div>
          <div className="event-meta rv"><span><b>Venue - Kurundwad</b></span><span>◷ {t.dateLabel}: <b>30–31 January 2027</b></span></div>
        </div>
      </section>

      <section id="committee" className="section" hidden />

      <section id="rules" className="section"><div className="in rules-layout"><div className="section-heading rv"><span className="section-kicker">{t.rulesKicker}</span><h2>{t.rulesTitle}</h2><p>{t.rulesSub}</p></div>
        <ul className="rules-list rv">{rules.map(rule=><li key={rule}>{rule}</li>)}</ul>
      </div></section>

      <section id="faq" className="section section-tint"><div className="in"><div className="section-heading rv"><span className="section-kicker">{t.faqKicker}</span><h2>{t.faqTitle}</h2></div>
        <details className="rv"><summary>{language==="mr"?"नोंदणी कोणासाठी खुली आहे?":"Who can register?"}</summary><p>{language==="mr"?"खेळाडूंसाठी नोंदणी ३ जानेवारी २०२७ पर्यंत किंवा पहिल्या ८० खेळाडूंपर्यंत खुली आहे. संघमालकांचे १० स्लॉट भरले आहेत.":"Player registration is open until 3 January 2027 or the first 80 players, whichever comes first. All 10 team owner slots are filled."}</p></details>
        <details className="rv"><summary>{language==="mr"?"नोंदणी शुल्क किती आहे?":"How much is the registration fee?"}</summary><p>{language==="mr"?`खेळाडू नोंदणी शुल्क: ₹${config.playerFee}`:`Player registration fee: ₹${config.playerFee}`}</p></details>
        <details className="rv"><summary>{language==="mr"?"संघमालकांची निवड कशी होते?":"How are team owners selected?"}</summary><p>{language==="mr"?"१० संघमालक निश्चित झाले आहेत. विद्यमान मालकांसाठी लॉगिन लिलावानंतर सुरू होईल.":"All 10 team owners have been finalized. Login for existing owners will be available after the auction."}</p></details>
        <details className="rv"><summary>{language==="mr"?"नोंदणीनंतर पुढे काय?":"What happens after I register?"}</summary><p>{language==="mr"?"समिती WhatsApp वर तुमच्याशी संपर्क साधेल.":"The committee will contact you on WhatsApp."}</p></details>
      </div></section>
    </main>
    <footer className="site-footer"><div className="footer-layout"><Brand footer /><nav className="footer-nav" aria-label="Footer navigation"><a href="#sponsors">{t.navPartners}</a><a href="#team-owners">{TEAM_COPY[language].navTeams}</a><a href="#winners">{t.navChampions}</a><a href="#about">{t.navAbout}</a><a href="#schedule">{t.navJourney}</a><a href="#rules">{t.navRules}</a><a href="#faq">{t.navFaq}</a><a href="#register">{t.navRegister} ↗</a><a href="/admin">Admin</a></nav><aside className="social-dock footer-socials" aria-label="Connect with BJS"><a className="social-link social-instagram" href="https://www.instagram.com/bjs_premierleague_kurundwad" target="_blank" rel="noopener noreferrer" aria-label="BJS on Instagram"><span aria-hidden="true">◎</span></a></aside><p className="footer-motto">{t.footerLine}</p><p className="footer-credit">Website designed &amp; developed by <a href="https://abhishekmagdum.netlify.app" target="_blank" rel="noopener noreferrer">Abhishek Magdum</a></p><VisitorCounter language={language} /></div></footer>
  </>;
}

export default App;
