// ===== सर्व बदल फक्त या फाईलमध्ये करा =====
const CFG = {
  eventDate: "2027-01-30T09:00:00",
  venue: "कुरुंदवाड",
  contact: "लवकरच जाहीर",          // उदा. "+91 98XXXXXXXX"
  playerFee: 300,
  ownerFee: 7000,
  upiId: "omkarambade07@okhdfcbank",
  gpayNumber: "8888604215",
  upiPayee: "Abhishek Magdum",
  paymentsEnabled: true,            // लाभार्थ्याचे नाव आणि backend निश्चित झाल्यावरच true करा
  socialLinks: {
    instagram: "https://www.instagram.com/bjs_premierleague_kurundwad?lqvp=a3Bla202em02dmEy",
    whatsappGroup: ""
  },
  // Google Apps Script Web App URL (README.md मधील सुरक्षित सेटअप आवश्यक)
  SHEETS_URL: "https://script.google.com/macros/s/AKfycbwoA8BzO1R1Rl6Y2DEbryOnGX4RINDms73pQ28zlGhSFZX-rSvB8qCVg_dFDUAtk-fpNA/exec"
};

function getSheetsEndpoint() {
  let endpoint;
  try {
    endpoint = new URL(CFG.SHEETS_URL);
  } catch (error) {
    throw new Error("Set SHEETS_URL to the deployed Apps Script Web app URL ending in /exec.");
  }
  if (endpoint.protocol !== "https:" ||
      endpoint.hostname !== "script.google.com" ||
      !/^\/macros\/s\/[^/]+\/exec\/?$/.test(endpoint.pathname)) {
    throw new Error("SHEETS_URL must be the deployed Apps Script Web app URL ending in /exec, not a Google Sheets or library link.");
  }
  return endpoint;
}

async function readBackendJson(response) {
  const contentType = response.headers.get("content-type") || "";
  if (!/application\/json/i.test(contentType)) {
    throw new Error("Apps Script returned a web page instead of JSON. Confirm SHEETS_URL is the Web app URL ending in /exec and the deployment allows access to Anyone.");
  }
  if (!response.ok) throw new Error("The Apps Script request failed with status " + response.status + ".");
  return response.json();
}

// Confirmed past-season winners and award recipients.
const WIN = [
  {
    n: "ARIHANT SOLAR",
    t: "विजेता संघ",
    y: "सीझन १ • २०२६",
    photo: "images/winners/season-1-champions-arihant-solar.jpg",
    alt: "Arihant Solar, BJS Premier League Season 1 champions"
  },
  {
    n: "PRAKASH PAINTS COLOUR KINGS",
    t: "उपविजेता संघ",
    y: "सीझन १ • २०२६",
    photo: "images/winners/season-1-runners-up-prakash-paints.jpg",
    alt: "Prakash Paints Colour Kings, BJS Premier League Season 1 runners-up"
  },
  {
    n: "Akshay Alase",
    t: "मॅन ऑफ द टूर्नामेंट",
    y: "सीझन १ • २०२६",
    photo: "images/winners/season-1-player-of-tournament-akshay-alase.jpg",
    alt: "Akshay Alase receiving the Season 1 Man of the Tournament award"
  },
  {
    n: "Vikrant Patil",
    t: "सर्वोत्तम गोलंदाज",
    y: "सीझन १ • २०२६",
    photo: "images/winners/season-1-best-bowler-vikrant-patil.jpg",
    alt: "Vikrant Patil receiving the Season 1 Best Bowler award"
  }
];

const SEASON_TEAMS = Array.from({ length: 10 }, (_, index) => ({
  number: String(index + 1).padStart(2, "0"),
  name: "",
  owners: [],
  logo: ""
}));

// Open slots invite businesses to sponsor the league.
const SPONSORS = [
  { tier: "auctionPartner", mark: "01", name: "Tara Restaurant & Lawns", business: "रेस्टॉरंट आणि लॉन्स", businessEn: "Restaurant & lawns", logo: "images/sponsors/tara-restaurant-lawns-logo.jpg", logoAlt: "Tara Restaurant & Lawns logo" },
  { tier: "titleSponsor", mark: "02", name: "तुमचा व्यवसाय येथे असू शकतो", business: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", businessEn: "Partner with BJS Premier League and showcase your business.", opportunity: true },
  { tier: "associateSponsor", mark: "03", name: "तुमचा व्यवसाय येथे असू शकतो", business: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", businessEn: "Partner with BJS Premier League and showcase your business.", opportunity: true },
  { tier: "supportPartner", mark: "04", name: "तुमचा व्यवसाय येथे असू शकतो", business: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", businessEn: "Partner with BJS Premier League and showcase your business.", opportunity: true },
  { tier: "supportPartner", mark: "05", name: "तुमचा व्यवसाय येथे असू शकतो", business: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", businessEn: "Partner with BJS Premier League and showcase your business.", opportunity: true },
  { tier: "supportPartner", mark: "06", name: "तुमचा व्यवसाय येथे असू शकतो", business: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", businessEn: "Partner with BJS Premier League and showcase your business.", opportunity: true }
];

// Add confirmed committee details here; do not publish placeholder names.
const COM = [];

// फॉर्म फील्ड्स
const PF=[
  ["name","पूर्ण नाव *","text",true],["whatsapp","WhatsApp नंबर *","tel",true],
  ["email","ईमेल *","email",true],["dob","जन्मतारीख *","date-dmy",true],
  ["role","खेळण्याची भूमिका *",["फलंदाज","गोलंदाज","अष्टपैलू","यष्टीरक्षक"],true],
  ["jersey","जर्सी साइज *",["34","36","38","40","42","44","46","48"],true],
  ["jerseyName","जर्सी/किटवर छापायचे नाव (ऐच्छिक)","text",false],
  ["photo","खेळाडूचा फोटो *","file",true],["paymentProof","पेमेंटचा स्क्रीनशॉट *","file",true],
  ["paymentDone","पेमेंट पूर्ण केले आहे का? *",["yes","no"],true]
];
const OF=[
  ["name","मालकाचे नाव *","text",true],["whatsapp","WhatsApp नंबर *","tel",true],
  ["email","ईमेल *","email",true],["coOwnerName","दुसऱ्या मालकाचे नाव (ऐच्छिक)","text",false],["biz","व्यवसाय / फर्म (ऐच्छिक)","text",false],
  ["team","संघाचे नाव *","text",true],
  ["teamLogo","संघाचा लोगो (ऐच्छिक)","file",false],
  ["photo","मालकाचा फोटो *","file",true],["paymentProof","पेमेंटचा स्क्रीनशॉट *","file",true],
  ["paymentDone","पेमेंट पूर्ण केले आहे का? *",["yes","no"],true],
  ["notes","संदेश","area"]
];
