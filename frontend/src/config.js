export const config = {
  eventDate: "2027-01-30T09:00:00",
  venue: "कुरुंदवाड",
  playerFee: Number(import.meta.env.VITE_PLAYER_FEE || 300),
  ownerFee: Number(import.meta.env.VITE_OWNER_FEE || 7000),
  upiId: import.meta.env.VITE_UPI_ID || "omkarambade07@okhdfcbank",
  gpayNumber: import.meta.env.VITE_GPAY_NUMBER || "8888604215",
  upiPayee: import.meta.env.VITE_UPI_PAYEE || "Abhishek Magdum",
  sheetsUrl: import.meta.env.VITE_SHEETS_URL || "https://script.google.com/macros/s/AKfycbwoA8BzO1R1Rl6Y2DEbryOnGX4RINDms73pQ28zlGhSFZX-rSvB8qCVg_dFDUAtk-fpNA/exec"
};

export const jerseySizes = [
  { size: "S", number: "36" },
  { size: "M", number: "38" },
  { size: "L", number: "40" },
  { size: "XL", number: "42" },
  { size: "XXL", number: "44" },
  { size: "XXXL", number: "46" }
];

export const winners = [
  { n: "ARIHANT SOLAR", nMr: "ARIHANT SOLAR", t: "Winning team", tMr: "विजेता संघ", y: "Season 1 • 2026", yMr: "सीझन १ • २०२६", photo: "/images/winners/season-1-champions-arihant-solar.jpg", alt: "Arihant Solar, Season 1 champions" },
  { n: "PRAKASH PAINTS COLOUR KINGS", nMr: "PRAKASH PAINTS COLOUR KINGS", t: "Runner-up team", tMr: "उपविजेता संघ", y: "Season 1 • 2026", yMr: "सीझन १ • २०२६", photo: "/images/winners/season-1-runners-up-prakash-paints.jpg", alt: "Season 1 runners-up" },
  { n: "Akshay Alase", nMr: "Akshay Alase", t: "Man of the Tournament", tMr: "मॅन ऑफ द टूर्नामेंट", y: "Season 1 • 2026", yMr: "सीझन १ • २०२६", photo: "/images/winners/season-1-player-of-tournament-akshay-alase.jpg", alt: "Man of the Tournament" },
  { n: "Vikrant Patil", nMr: "Vikrant Patil", t: "Best Bowler", tMr: "सर्वोत्तम गोलंदाज", y: "Season 1 • 2026", yMr: "सीझन १ • २०२६", photo: "/images/winners/season-1-best-bowler-vikrant-patil.jpg", alt: "Best Bowler" }
];

const teamFallbacks = {
  "01": { name: "Arihant Solar", owners: ["Mr. Niraj Patil"], logo: "/images/teams/team-01-logo.jpg" },
  "02": { name: "Prakash Paint's", owners: ["Mr. Prashant Pattekari"], logo: "/images/teams/team-02-logo.jpeg" },
  "03": { name: "Chinchwade Indian's", owners: ["Mr. Bhimrao Chinchwade"], logo: "/images/teams/team-03-logo.jpg" },
  "04": { name: "Jay Ho Jaguars", owners: ["Adv. Jaykumar Pomaje"], logo: "/images/teams/team-04-logo.webp" },
  "05": { name: "Abhay Icecream", owners: ["Mr. Sammed Nitave"], logo: "/images/teams/team-05-logo.jpg" },
  "06": { name: "", owners: ["Mr. Shreyas Patil"], logo: "" },
  "07": { name: "Jawahar Patil Foundation", owners: ["Mr. Sammed Patil", "Mr. Akshay Patil"], logo: "/images/teams/team-07-logo.png" },
  "08": { name: "Olympus Academy", owners: ["Mr. Abhinandan Chinchwade"], logo: "/images/teams/team-08-logo.png" },
  "09": { name: "Ashtak Distributor's", owners: ["Mr. Ashtak Gudale"], logo: "/images/teams/team-09-logo.png" },
  "10": { name: "Golden Future", owners: ["Mr. Rakesh Patil"], logo: "/images/teams/team-10-logo.webp" }
};

export const seasonTeams = Array.from({ length: 10 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return { number, ...(teamFallbacks[number] || { name: "", owners: [], logo: "" }) };
});

export const sponsors = [
  { tier: "auctionPartner", mark: "01", name: "Tara Restaurant & Lawns", nameMr: "Tara Restaurant & Lawns", business: "With thanks for supporting the player auction", businessMr: "खेळाडूंच्या लिलावाला सहकार्य केल्याबद्दल धन्यवाद.", logo: "/images/sponsors/tara-restaurant-lawns-logo.jpg", logoAlt: "Tara Restaurant & Lawns logo", partnerLabel: "auctionPartner" },
  { tier: "dayOneDinnerPartner", mark: "07", name: "Mr. Satish Yalgude & Family", nameMr: "Mr. Satish Yalgude & Family", business: "With thanks for supporting the Day 1 dinner.", businessMr: "पहिल्या दिवसाच्या डिनरला दिलेल्या सहकार्याबद्दल धन्यवाद.", logo: "/images/sponsors/satish-yalgude-family.webp", logoAlt: "Mr. Satish Yalgude and Family logo", partnerLabel: "dayOneDinnerPartner" },
  { tier: "titleSponsor", mark: "02", name: "Your business could be here", nameMr: "तुमचा व्यवसाय येथे असू शकतो", business: "Partner with BJS Premier League and showcase your business.", businessMr: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", opportunity: true },
  { tier: "associateSponsor", mark: "03", name: "Your business could be here", nameMr: "तुमचा व्यवसाय येथे असू शकतो", business: "Partner with BJS Premier League and showcase your business.", businessMr: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", opportunity: true },
  { tier: "supportPartner", mark: "04", name: "Your business could be here", nameMr: "तुमचा व्यवसाय येथे असू शकतो", business: "Partner with BJS Premier League and showcase your business.", businessMr: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", opportunity: true },
  { tier: "supportPartner", mark: "05", name: "Your business could be here", nameMr: "तुमचा व्यवसाय येथे असू शकतो", business: "Partner with BJS Premier League and showcase your business.", businessMr: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", opportunity: true },
  { tier: "supportPartner", mark: "06", name: "Your business could be here", nameMr: "तुमचा व्यवसाय येथे असू शकतो", business: "Partner with BJS Premier League and showcase your business.", businessMr: "BJS Premier League सोबत सहभागी होऊन आपल्या व्यवसायाची ओळख वाढवा.", opportunity: true }
];
