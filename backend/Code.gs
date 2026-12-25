const PLAYER_HEADERS = [
  "id", "createdAt", "name", "whatsapp", "email", "dob", "role",
  "jersey", "jerseyName", "paymentDone", "photoUrl", "paymentProofUrl", "assignedTeam",
  "paymentStatus", "status", "assignedOwnerEmail", "confirmationEmailSent"
];
const OWNER_HEADERS = [
  "id", "createdAt", "name", "coOwnerName", "whatsapp", "email", "biz", "team", "teamNumber",
  "paymentDone", "notes", "photoUrl", "paymentProofUrl", "teamLogoUrl",
  "paymentStatus", "status", "confirmationEmailSent"
];
const WEBSITE_TEAM_HEADERS = ["id", "teamNumber", "ownerNames", "firmName", "teamLogoUrl", "updatedAt"];
const SPONSOR_HEADERS = ["id", "name", "firmName", "sponsorLogoUrl", "active", "updatedAt"];
const SITE_VISITOR_HEADERS = ["visitorHash", "firstSeenAt"];
const UPLOAD_LIMIT = 3 * 1024 * 1024;
const PLAYER_REGISTRATION_LIMIT = 80;
const PLAYER_REGISTRATION_DEADLINE = "2027-01-03T23:59:59+05:30";
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MIN_REGISTRATION_ID = 1000;
const MAX_REGISTRATION_ID = 9999;

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheetFor(name, headers) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name) ||
    SpreadsheetApp.getActiveSpreadsheet().insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    return sheet;
  }
  const existing = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const additions = headers.filter(header => !existing.includes(header));
  if (additions.length) {
    sheet.getRange(1, existing.length + 1, 1, additions.length).setValues([additions]);
  }
  return sheet;
}

function headersFor(name) {
  if (name === "players") return PLAYER_HEADERS;
  if (name === "owners") return OWNER_HEADERS;
  if (name === "WebsiteTeams") return WEBSITE_TEAM_HEADERS;
  if (name === "Sponsors") return SPONSOR_HEADERS;
  if (name === "SiteVisitors") return SITE_VISITOR_HEADERS;
  throw new Error("Unknown registration type.");
}

function rowsFor(name) {
  const sheet = sheetFor(name, headersFor(name));
  if (sheet.getLastRow() < 2) return [];
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  return values.slice(1).map((row, index) => ({
    rowNumber: index + 2,
    data: Object.fromEntries(headers.map((header, column) => [header, row[column]]))
  }));
}

function existingRowsFor(name) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  return values.slice(1).map((row, index) => ({
    rowNumber: index + 2,
    data: Object.fromEntries(headers.map((header, column) => [header, row[column]]))
  }));
}

function ensureOwnerTeamNumbers() {
  const owners = rowsFor("owners");
  const used = {};
  const unassigned = [];
  owners.forEach(row => {
    if (String(row.data.status || "").toLowerCase() === "rejected") return;
    const number = Number(row.data.teamNumber);
    if (number >= 1 && number <= 10 && Math.floor(number) === number && !used[number]) {
      used[number] = true;
    } else {
      unassigned.push(row);
    }
  });
  unassigned.forEach(row => {
    let number = 1;
    while (number <= 10 && used[number]) number++;
    if (number > 10) return;
    setCell("owners", row.rowNumber, "teamNumber", number);
    used[number] = true;
  });
  return used;
}

function nextOwnerTeamNumber() {
  const used = ensureOwnerTeamNumbers();
  for (let number = 1; number <= 10; number++) {
    if (!used[number]) return number;
  }
  throw new Error("All ten team-owner slots are currently reserved. Contact the committee if you believe a slot should be released.");
}

function publicOwnerForTeam(teamNumber) {
  const number = Number(teamNumber);
  if (number < 1 || number > 10 || Math.floor(number) !== number) return null;
  return rowsFor("owners").find(row =>
    Number(row.data.teamNumber) === number &&
    String(row.data.status || "").toLowerCase() === "approved" &&
    String(row.data.paymentStatus || "").toLowerCase() === "paid"
  ) || null;
}

function parseOwnerNames(value) {
  if (Array.isArray(value)) {
    return value.map(name => String(name || "").trim()).filter(Boolean);
  }
  const text = String(value || "").trim();
  if (!text) return [];
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parseOwnerNames(parsed);
  } catch (error) {
    // Older manually-entered values can be comma- or line-separated.
  }
  return text.split(/[,\n;]/).map(name => name.trim()).filter(Boolean);
}

function managedTeamForNumber(teamNumber) {
  const number = Number(teamNumber);
  return existingRowsFor("WebsiteTeams").find(row => Number(row.data.teamNumber) === number) || null;
}

function upsertManagedRow(sheetName, id, data) {
  const existing = rowsFor(sheetName).find(row => String(row.data.id) === String(id));
  if (existing) {
    updateRow(sheetName, id, data);
    return;
  }
  const sheet = sheetFor(sheetName, headersFor(sheetName));
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(headers.map(header => data[header] === undefined ? "" : data[header]));
}

function saveManagedWebsiteTeam(team, uploadedLogo) {
  if (!team || typeof team !== "object" || Array.isArray(team)) throw new Error("Invalid website team details.");
  const number = Number(team.teamNumber);
  if (!Number.isInteger(number) || number < 1 || number > 10) throw new Error("Select a valid team slot.");
  const firmName = String(team.firmName || "").trim();
  const ownerNames = parseOwnerNames(team.ownerNames);
  if (firmName.length > 100) throw new Error("Firm or team name must be 100 characters or fewer.");
  if (ownerNames.length > 4 || ownerNames.some(name => name.length > 100)) {
    throw new Error("Enter up to four owner names, each 100 characters or fewer.");
  }
  const id = "TEAM-" + String(number).padStart(2, "0");
  const existing = rowsFor("WebsiteTeams").find(row => String(row.data.id) === id);
  const data = {
    id: id,
    teamNumber: number,
    ownerNames: JSON.stringify(ownerNames),
    firmName: firmName,
    teamLogoUrl: uploadedLogo ? uploadedLogo.url : (existing ? existing.data.teamLogoUrl : ""),
    updatedAt: new Date().toISOString()
  };
  upsertManagedRow("WebsiteTeams", id, data);
  return {
    id: id,
    teamNumber: number,
    ownerNames: ownerNames,
    firmName: firmName,
    teamLogoFileId: fileIdFromUpload(data, "teamLogoUrl", "teamLogoFileId"),
    hasLogo: !!fileIdFromUpload(data, "teamLogoUrl", "teamLogoFileId")
  };
}

function saveManagedSponsor(sponsor, uploadedLogo) {
  if (!sponsor || typeof sponsor !== "object" || Array.isArray(sponsor)) throw new Error("Invalid partner details.");
  const id = String(sponsor.id || "").trim() || "PARTNER-" + Utilities.getUuid();
  if (!/^[A-Za-z0-9-]{1,80}$/.test(id)) throw new Error("Invalid partner record.");
  const name = String(sponsor.name || "").trim();
  const firmName = String(sponsor.firmName || "").trim();
  if (!name || name.length > 100) throw new Error("Partner name must be 1 to 100 characters.");
  if (!firmName || firmName.length > 120) throw new Error("Firm name must be 1 to 120 characters.");
  const existing = rowsFor("Sponsors").find(row => String(row.data.id) === id);
  const data = {
    id: id,
    name: name,
    firmName: firmName,
    sponsorLogoUrl: uploadedLogo ? uploadedLogo.url : (existing ? existing.data.sponsorLogoUrl : ""),
    active: sponsor.active === false || String(sponsor.active).toLowerCase() === "false" ? false : true,
    updatedAt: new Date().toISOString()
  };
  upsertManagedRow("Sponsors", id, data);
  return {
    id: id,
    name: name,
    firmName: firmName,
    active: data.active,
    sponsorLogoFileId: fileIdFromUpload(data, "sponsorLogoUrl", "sponsorLogoFileId"),
    hasLogo: !!fileIdFromUpload(data, "sponsorLogoUrl", "sponsorLogoFileId")
  };
}

function nextRegistrationId() {
  let highestId = MIN_REGISTRATION_ID - 1;
  ["players", "owners"].forEach(name => {
    rowsFor(name).forEach(row => {
      const id = String(row.data.id || "");
      if (/^\d{4}$/.test(id)) highestId = Math.max(highestId, Number(id));
    });
  });
  if (highestId >= MAX_REGISTRATION_ID) {
    throw new Error("Four-digit application references are exhausted. Contact the administrator.");
  }
  return String(highestId + 1);
}

function normalizeLegacyRegistrationIds() {
  const used = {};
  ["players", "owners"].forEach(name => {
    rowsFor(name).forEach(row => {
      const id = String(row.data.id || "");
      if (/^\d{4}$/.test(id)) used[id] = true;
    });
  });

  let nextId = MIN_REGISTRATION_ID;
  ["players", "owners"].forEach(name => {
    rowsFor(name).forEach(row => {
      const id = String(row.data.id || "");
      if (/^\d{4}$/.test(id)) return;

      while (used[String(nextId)]) nextId++;
      if (nextId > MAX_REGISTRATION_ID) {
        throw new Error("Four-digit application references are exhausted. Contact the administrator.");
      }

      const normalizedId = String(nextId);
      used[normalizedId] = true;
      setCell(name, row.rowNumber, "id", normalizedId);
      nextId++;
    });
  });

  ["players", "owners"].forEach(name => {
    rowsFor(name).forEach(row => {
      const data = row.data;
      const idKeyByUrl = {
        photoUrl: "photoFileId",
        paymentProofUrl: "paymentProofFileId",
        teamLogoUrl: "teamLogoFileId"
      };
      Object.keys(idKeyByUrl).forEach(urlKey => {
        if (String(data[urlKey] || "").trim()) return;
        const idKey = idKeyByUrl[urlKey];
        const fileId = String(data[idKey] || "").trim();
        if (!fileId) return;
        try {
          setCell(name, row.rowNumber, urlKey, DriveApp.getFileById(fileId).getUrl());
        } catch (error) {
          console.error("Could not create Drive URL for " + name + " row " + row.rowNumber + ": " + error.message);
        }
      });
    });
  });
}

function folderForUploads() {
  const properties = PropertiesService.getScriptProperties();
  let folderId = properties.getProperty("UPLOAD_FOLDER_ID");
  if (folderId) return DriveApp.getFolderById(folderId);
  const folder = DriveApp.createFolder("JTCL Private Registration Uploads");
  properties.setProperty("UPLOAD_FOLDER_ID", folder.getId());
  return folder;
}

function paymentConfigurationIssues() {
  const properties = PropertiesService.getScriptProperties();
  const vpa = "omkarambade07@okhdfcbank";
  if (properties.getProperty("UPI_ID") !== vpa) {
    properties.setProperty("UPI_ID", vpa);
  }
  const payee = properties.getProperty("UPI_PAYEE") || "";
  const issues = [];
  if (properties.getProperty("PAYMENTS_ENABLED") !== "true") {
    issues.push("PAYMENTS_ENABLED must be exactly true.");
  }
  if (!/^[\w.-]{2,256}@[A-Za-z]{2,64}$/.test(vpa)) {
    issues.push("UPI_ID must be a valid UPI ID.");
  }
  if (!payee.trim() || /demo|replace/i.test(payee)) {
    issues.push("UPI_PAYEE must be the registered beneficiary name.");
  }
  return issues;
}

function storeImage(file, label) {
  if (!file || !file.data || !file.mimeType || !file.name) {
    throw new Error(label + " is required.");
  }
  if (IMAGE_TYPES.indexOf(file.mimeType) === -1) {
    throw new Error("Use a JPG, PNG, or WebP image for " + label + ".");
  }
  if (file.data.length > Math.ceil(UPLOAD_LIMIT * 4 / 3) + 8) {
    throw new Error(label + " must be 3 MB or smaller.");
  }
  const decoded = Utilities.base64Decode(file.data);
  if (decoded.length > UPLOAD_LIMIT) {
    throw new Error(label + " must be 3 MB or smaller.");
  }
  const safeName = String(file.name).replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
  const blob = Utilities.newBlob(decoded, file.mimeType, safeName);
  const uploadedFile = folderForUploads().createFile(blob);
  uploadedFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.EDIT);
  return {
    id: uploadedFile.getId(),
    url: uploadedFile.getUrl()
  };
}

function fileIdFromUpload(data, urlKey, idKey) {
  if (data[idKey]) return String(data[idKey]);
  const url = String(data[urlKey] || "");
  const pathMatch = url.match(/\/d\/([^/?]+)/);
  if (pathMatch) return pathMatch[1];
  const queryMatch = url.match(/[?&]id=([^&]+)/);
  return queryMatch ? queryMatch[1] : "";
}

function validateSubmission(sheetName, data) {
  const required = sheetName === "players"
    ? ["name", "whatsapp", "email", "dob", "role", "jersey", "paymentDone"]
    : ["name", "whatsapp", "email", "team", "paymentDone"];
  const missing = required.filter(key => !String(data[key] || "").trim());
  if (missing.length) throw new Error("Missing required fields: " + missing.join(", "));
  if (!/^\d{10}$/.test(String(data.whatsapp))) throw new Error("WhatsApp number must be exactly 10 digits.");
  data.email = String(data.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error("Enter a valid email address.");
  if (String(data.paymentDone).toLowerCase() !== "yes") {
    throw new Error("Payment must be completed before registration.");
  }
  if (sheetName === "players") {
    const roleMap = {
      "फलंदाज": "Batter",
      "गोलंदाज": "Bowler",
      "अष्टपैलू": "All-rounder",
      "यष्टीरक्षक": "Wicketkeeper"
    };
    data.role = roleMap[String(data.role)] || String(data.role);
    const dob = String(data.dob || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) throw new Error("Enter a valid date of birth.");
    const [year, month, day] = dob.split("-").map(Number);
    const birthDate = new Date(0);
    birthDate.setUTCHours(0, 0, 0, 0);
    birthDate.setUTCFullYear(year, month - 1, day);
    if (birthDate.getUTCFullYear() !== year || birthDate.getUTCMonth() !== month - 1 || birthDate.getUTCDate() !== day) {
      throw new Error("Enter a valid date of birth.");
    }
    if (dob > Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd")) {
      throw new Error("Date of birth cannot be in the future.");
    }
    data.dob = dob;
    if (["36", "38", "40", "42", "44", "46"].indexOf(String(data.jersey)) === -1) {
      throw new Error("Select a valid jersey number.");
    }
  }
}

function validateUniquePlayer(data, id) {
  const email = String(data.email || "").trim().toLowerCase();
  const whatsapp = String(data.whatsapp || "");
  const existing = ["players", "owners"].some(name => rowsFor(name).find(row =>
    String(row.data.id) !== String(id) &&
    ((email && String(row.data.email || "").trim().toLowerCase() === email) ||
      String(row.data.whatsapp || "") === whatsapp)
  ));
  if (existing) throw new Error("A registration already exists for this email or WhatsApp number.");
}

function validateUniqueOwner(data, id) {
  const email = String(data.email || "").trim().toLowerCase();
  const whatsapp = String(data.whatsapp || "");
  const existing = ["players", "owners"].some(name => rowsFor(name).find(row =>
    String(row.data.id) !== String(id) &&
    (String(row.data.email || "").trim().toLowerCase() === email ||
      String(row.data.whatsapp || "") === whatsapp)
  ));
  if (existing) throw new Error("A team-owner registration already exists for this email or WhatsApp number.");
}

function findExistingRegistration(sheetName, email, whatsapp) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const normalizedWhatsapp = String(whatsapp || "").replace(/\D/g, "");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
  const validWhatsapp = /^\d{10}$/.test(normalizedWhatsapp);
  if (!validEmail && !validWhatsapp) return null;
  for (const name of ["players", "owners"]) {
    const existing = rowsFor(name).find(row =>
      (validEmail && String(row.data.email || "").trim().toLowerCase() === normalizedEmail) ||
      (validWhatsapp && String(row.data.whatsapp || "").replace(/\D/g, "") === normalizedWhatsapp)
    );
    if (existing) return existing;
  }
  return null;
}

function findPlayerByIdentifier(identifier) {
  const value = String(identifier || "").trim();
  let matches;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    const email = value.toLowerCase();
    matches = rowsFor("players").filter(row =>
      String(row.data.email || "").trim().toLowerCase() === email
    );
  } else {
    const whatsapp = value.replace(/\D/g, "");
    if (!/^\d{10}$/.test(whatsapp)) return null;
    matches = rowsFor("players").filter(row => String(row.data.whatsapp || "") === whatsapp);
  }
  return matches.length === 1 ? matches[0] : null;
}

function sendRegistrationConfirmation(sheetName, rowNumber, data) {
  const isPlayer = sheetName === "players";
  const subject = isPlayer
    ? "BJS Premier League registration received"
    : "BJS Premier League owner registration received";
  const profileInstructions = isPlayer
    ? "\nTo view your registration profile later, sign in with your registered email or WhatsApp number. A one-time code will be sent to this email address."
    : "";
  const body = [
    "Hello " + String(data.name || "").trim() + ",",
    "",
    "We have received your " + (isPlayer ? "player" : "team owner") + " registration.",
    "Application reference: " + String(data.id || ""),
    "Payment status: pending verification.",
    profileInstructions,
    "",
    "BJS Premier League"
  ].join("\n");
  try {
    MailApp.sendEmail({ to: String(data.email || "").trim(), subject: subject, body: body });
    setCell(sheetName, rowNumber, "confirmationEmailSent", true);
    return true;
  } catch (error) {
    console.error("Registration saved, but confirmation email failed: " + error.message);
    return false;
  }
}

function queueConfirmationEmail(sheetName, rowNumber, data) {
  if (!String(data.email || "").trim()) return false;
  try {
    const cache = CacheService.getScriptCache();
    const queueKey = "confirmation_email_queue";
    const queue = JSON.parse(cache.get(queueKey) || "[]");
    queue.push({
      sheetName: sheetName,
      rowNumber: rowNumber,
      data: Object.assign({}, data)
    });
    cache.put(queueKey, JSON.stringify(queue), 21600);

    const alreadyScheduled = ScriptApp.getProjectTriggers().some(trigger =>
      trigger.getHandlerFunction() === "sendQueuedRegistrationConfirmations"
    );
    if (!alreadyScheduled) {
      ScriptApp.newTrigger("sendQueuedRegistrationConfirmations")
        .timeBased()
        .after(1000)
        .create();
    }
    return true;
  } catch (error) {
    console.error("Could not queue confirmation email: " + error.message);
    return false;
  }
}

function sendQueuedRegistrationConfirmations() {
  const cache = CacheService.getScriptCache();
  const queueKey = "confirmation_email_queue";
  const queue = JSON.parse(cache.get(queueKey) || "[]");
  if (!queue.length) {
    cache.remove(queueKey);
  } else {
    queue.forEach(item => {
      try {
        sendRegistrationConfirmation(item.sheetName, item.rowNumber, item.data);
      } catch (error) {
        console.error("Queued confirmation email failed: " + error.message);
      }
    });
    cache.remove(queueKey);
  }

  ScriptApp.getProjectTriggers().forEach(trigger => {
    if (trigger.getHandlerFunction() === "sendQueuedRegistrationConfirmations") {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}

function doPost(event) {
  const createdFiles = [];
  const lock = LockService.getScriptLock();
  let lockAcquired = false;
  try {
    const request = JSON.parse(event.postData.contents);
    if (request.action === "recordUniqueVisitor") {
      const visitorId = String(request.visitorId || "").trim().toLowerCase();
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitorId)) {
        throw new Error("Invalid visitor identifier.");
      }
      lock.waitLock(30000);
      lockAcquired = true;
      const sheet = sheetFor("SiteVisitors", headersFor("SiteVisitors"));
      const visitorHash = hashVisitorId(visitorId);
      const lastRow = sheet.getLastRow();
      const existing = lastRow < 2
        ? null
        : sheet.getRange(2, 1, lastRow - 1, 1)
          .createTextFinder(visitorHash)
          .matchEntireCell(true)
          .findNext();
      if (!existing) sheet.appendRow([visitorHash, new Date().toISOString()]);
      const count = sheet.getLastRow() - 1;
      lock.releaseLock();
      lockAcquired = false;
      return json({ ok: true, count: count });
    }
    if (request.action === "adminUpdatePlayerDetails") {
      adminRequired(request);
      updatePlayerDetails(request.id, request.fields);
      return json({ ok: true });
    }
    if (request.action === "adminSaveWebsiteTeam") {
      adminRequired(request);
      let uploadedLogo = null;
      if (request.teamLogo) {
        uploadedLogo = storeImage(request.teamLogo, "Team logo");
        createdFiles.push(uploadedLogo.id);
      }
      const team = saveManagedWebsiteTeam(request.team, uploadedLogo);
      return json({ ok: true, team: team });
    }
    if (request.action === "adminSaveSponsor") {
      adminRequired(request);
      let uploadedLogo = null;
      if (request.sponsorLogo) {
        uploadedLogo = storeImage(request.sponsorLogo, "Partner logo");
        createdFiles.push(uploadedLogo.id);
      }
      const sponsor = saveManagedSponsor(request.sponsor, uploadedLogo);
      return json({ ok: true, sponsor: sponsor });
    }
    if (request.action === "adminUpdateOwnerDetails") {
      adminRequired(request);
      const owner = rowsFor("owners").find(row => String(row.data.id) === String(request.id));
      if (!owner) throw new Error("Owner application not found.");
      const oldLogoId = fileIdFromUpload(owner.data, "teamLogoUrl", "teamLogoFileId");
      let uploadedLogo = null;
      if (request.teamLogo) {
        uploadedLogo = storeImage(request.teamLogo, "Team logo");
        createdFiles.push(uploadedLogo.id);
      }
      if ((!request.fields || !Object.keys(request.fields).length) && !uploadedLogo) {
        throw new Error("No owner details were provided.");
      }
      updateOwnerDetails(request.id, request.fields || {}, uploadedLogo ? uploadedLogo.url : "");
      if (uploadedLogo && oldLogoId && oldLogoId !== uploadedLogo.id && !isReferencedImage(oldLogoId)) {
        try {
          DriveApp.getFileById(oldLogoId).setTrashed(true);
        } catch (error) {
          console.error("Could not remove the replaced team logo: " + error.message);
        }
      }
      return json({ ok: true });
    }
    const name = request.sheet;
    if (name === "owners") throw new Error("Team owner registration is closed.");
    if (name !== "players" && name !== "owners") throw new Error("Unknown registration type.");
    const paymentIssues = paymentConfigurationIssues();
    if (paymentIssues.length) {
      throw new Error("Apps Script Script Properties need attention: " + paymentIssues.join(" "));
    }
    const data = Object.assign({}, request.data || {});
    delete data.mobile;
    if (name === "players") {
      delete data.religion;
      delete data.emergencyContact;
      delete data.notes;
    }
    delete data.id;
    delete data.teamNumber;
    validateSubmission(name, data);
    const requestId = String(request.requestId || "");
    if (!/^[a-zA-Z0-9-]{8,80}$/.test(requestId)) throw new Error("Invalid registration request.");
    lock.waitLock(30000);
    lockAcquired = true;
    normalizeLegacyRegistrationIds();
    const requestCache = CacheService.getScriptCache();
    const requestCacheKey = "registration:" + name + ":" + requestId;
    const cachedId = requestCache.get(requestCacheKey);
    const existing = cachedId
      ? rowsFor(name).find(row => String(row.data.id) === cachedId)
      : null;
    if (existing) {
      const emailChanged = data.email &&
        String(existing.data.email || "").trim().toLowerCase() !== String(data.email).trim().toLowerCase();
      const whatsappChanged =
        String(existing.data.whatsapp || "") !== String(data.whatsapp || "");
      if (emailChanged || whatsappChanged) {
        throw new Error("Registration request was already used. Refresh the page and submit again.");
      }
      lock.releaseLock();
      lockAcquired = false;
      if (String(existing.data.confirmationEmailSent).toLowerCase() !== "true") {
        const emailQueued = queueConfirmationEmail(name, existing.rowNumber, existing.data);
        return json({ ok: true, id: existing.data.id, emailQueued: emailQueued });
      }
      return json({ ok: true, id: existing.data.id, emailSent: true });
    }
    if (name === "players") {
      const status = playerRegistrationStatus();
      if (!status.open) {
        throw new Error(status.count >= PLAYER_REGISTRATION_LIMIT
          ? "The first 80 player registrations are complete."
          : "Player registration closed on 3 January 2027.");
      }
    }
    data.id = nextRegistrationId();
    if (name === "players") validateUniquePlayer(data, data.id);
    if (name === "owners") {
      validateUniqueOwner(data, data.id);
      data.teamNumber = nextOwnerTeamNumber();
    }
    const photo = storeImage(request.photo, "Profile photo");
    createdFiles.push(photo.id);
    const paymentProof = storeImage(request.paymentProof, "Payment screenshot");
    createdFiles.push(paymentProof.id);
    const teamLogo = name === "owners" && request.teamLogo
      ? storeImage(request.teamLogo, "Team logo")
      : null;
    if (teamLogo) createdFiles.push(teamLogo.id);
    const now = new Date().toISOString();
    const rowData = Object.assign({}, data, {
      createdAt: now,
      photoUrl: photo.url,
      paymentProofUrl: paymentProof.url,
      teamLogoUrl: teamLogo ? teamLogo.url : "",
      paymentStatus: "pending",
      status: "pending",
      assignedOwnerEmail: "",
      confirmationEmailSent: false
    });
    const sheet = sheetFor(name, headersFor(name));
    const rowNumber = sheet.getLastRow() + 1;
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    sheet.appendRow(headers.map(header => rowData[header] === undefined ? "" : rowData[header]));
    requestCache.put(requestCacheKey, String(data.id), 21600);
    lock.releaseLock();
    lockAcquired = false;
    const emailQueued = queueConfirmationEmail(name, rowNumber, rowData);
    return json({ ok: true, id: rowData.id, emailQueued: emailQueued });
  } catch (error) {
    createdFiles.forEach(id => DriveApp.getFileById(id).setTrashed(true));
    return json({ error: error.message || "Registration could not be saved." });
  } finally {
    if (lockAcquired) lock.releaseLock();
  }
}

function hashVisitorId(visitorId) {
  return Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    visitorId,
    Utilities.Charset.UTF_8
  ).map(byte => ("0" + (byte & 255).toString(16)).slice(-2)).join("");
}

function issueToken(email, role) {
  const token = Utilities.getUuid() + Utilities.getUuid();
  CacheService.getScriptCache().put(role + ":" + token, email, 21600);
  return token;
}

function emailForToken(token, role) {
  if (!token) return "";
  return CacheService.getScriptCache().get(role + ":" + token) || "";
}

function ownerByEmail(email) {
  const normalized = String(email || "").trim().toLowerCase();
  return rowsFor("owners").find(row =>
    String(row.data.email || "").trim().toLowerCase() === normalized &&
    String(row.data.status || "").toLowerCase() === "approved" &&
    String(row.data.paymentStatus || "").toLowerCase() === "paid"
  );
}

function adminRequired(parameters) {
  const email = emailForToken(parameters.token, "admin");
  if (!email) throw new Error("Admin session expired. Please sign in again.");
  return email;
}

function playerRegistrationStatus() {
  const count = existingRowsFor("players").filter(row => String(row.data.id || "").trim()).length;
  const deadlinePassed = Date.now() > Date.parse(PLAYER_REGISTRATION_DEADLINE);
  return {
    count: count,
    limit: PLAYER_REGISTRATION_LIMIT,
    deadline: PLAYER_REGISTRATION_DEADLINE,
    open: count < PLAYER_REGISTRATION_LIMIT && !deadlinePassed,
    ownerLoginEnabled: PropertiesService.getScriptProperties().getProperty("OWNER_LOGIN_ENABLED") === "true"
  };
}

function requireOwnerLoginEnabled() {
  if (PropertiesService.getScriptProperties().getProperty("OWNER_LOGIN_ENABLED") !== "true") {
    throw new Error("Team owner login will be available after the auction.");
  }
}

function doGet(event) {
  const params = event.parameter || {};
  try {
    if (params.action === "publicRegistrationStatus") {
      return json(playerRegistrationStatus());
    }

    if (params.action === "publicTeamList") {
      const lock = LockService.getScriptLock();
      lock.waitLock(30000);
      try {
        ensureOwnerTeamNumbers();
        const eligibleOwners = rowsFor("owners").filter(row =>
          String(row.data.status || "").toLowerCase() === "approved" &&
          String(row.data.paymentStatus || "").toLowerCase() === "paid"
        );
        const websiteTeams = existingRowsFor("WebsiteTeams");
        const teams = Array.from({ length: 10 }, (_, index) => {
          const number = index + 1;
          const owner = eligibleOwners.find(row => Number(row.data.teamNumber) === number);
          const managed = websiteTeams.find(row => Number(row.data.teamNumber) === number) || null;
          const registeredOwners = owner
            ? [owner.data.name, owner.data.coOwnerName].map(name => String(name || "").trim()).filter((name, ownerIndex, names) => name && names.indexOf(name) === ownerIndex)
            : [];
          const managedOwners = managed ? parseOwnerNames(managed.data.ownerNames) : [];
          const managedLogo = managed && fileIdFromUpload(managed.data, "teamLogoUrl", "teamLogoFileId");
          const registeredLogo = owner && fileIdFromUpload(owner.data, "teamLogoUrl", "teamLogoFileId");
          return {
            teamNumber: number,
            number: String(number).padStart(2, "0"),
            name: managed && String(managed.data.firmName || "").trim()
              ? String(managed.data.firmName).trim()
              : String(owner && owner.data.team || "").trim(),
            owners: managedOwners.length ? managedOwners : registeredOwners,
            hasLogo: !!(managedLogo || registeredLogo)
          };
        });
        return json({ teams: teams });
      } finally {
        lock.releaseLock();
      }
    }

    if (params.action === "publicTeamAsset") {
      const managed = managedTeamForNumber(params.teamNumber);
      const managedLogo = managed && fileIdFromUpload(managed.data, "teamLogoUrl", "teamLogoFileId");
      if (managedLogo) return imageData(managedLogo);
      const owner = publicOwnerForTeam(params.teamNumber);
      if (!owner) throw new Error("This team is not available for public display.");
      const fileId = fileIdFromUpload(owner.data, "teamLogoUrl", "teamLogoFileId");
      if (!fileId) throw new Error("This team has no logo available.");
      return imageData(fileId);
    }

    if (params.action === "publicSponsorList") {
      const partnerList = existingRowsFor("Sponsors").map(row => {
        const data = row.data;
        return {
          id: String(data.id || ""),
          name: String(data.name || ""),
          firmName: String(data.firmName || ""),
          active: String(data.active).toLowerCase() !== "false",
          hasLogo: !!fileIdFromUpload(data, "sponsorLogoUrl", "sponsorLogoFileId")
        };
      });
      return json({ sponsors: partnerList });
    }

    if (params.action === "publicSponsorAsset") {
      const sponsor = existingRowsFor("Sponsors").find(row =>
        String(row.data.id) === String(params.id) &&
        String(row.data.active).toLowerCase() !== "false"
      );
      if (!sponsor) throw new Error("This partner is not available for public display.");
      const fileId = fileIdFromUpload(sponsor.data, "sponsorLogoUrl", "sponsorLogoFileId");
      if (!fileId) throw new Error("This partner has no logo available.");
      return imageData(fileId);
    }

    if (params.action === "adminLogin") {
      const adminKey = PropertiesService.getScriptProperties().getProperty("ADMIN_KEY");
      if (!adminKey || params.key !== adminKey) {
        throw new Error("Invalid admin credentials or admin key not configured.");
      }
      return json({ token: issueToken("admin", "admin") });
    }

    if (params.action === "adminList") {
      adminRequired(params);
      const withoutFields = (data, fields) => {
        const result = Object.assign({}, data);
        fields.forEach(field => delete result[field]);
        return result;
      };
      return json({
        players: rowsFor("players").map(row => {
          const data = withoutFields(row.data, ["mobile", "religion", "emergencyContact", "notes"]);
          data.photoFileId = fileIdFromUpload(row.data, "photoUrl", "photoFileId");
          data.paymentProofFileId = fileIdFromUpload(row.data, "paymentProofUrl", "paymentProofFileId");
          return data;
        }),
        owners: rowsFor("owners").map(row => {
          const data = withoutFields(row.data, ["mobile"]);
          data.photoFileId = fileIdFromUpload(row.data, "photoUrl", "photoFileId");
          data.paymentProofFileId = fileIdFromUpload(row.data, "paymentProofUrl", "paymentProofFileId");
          data.teamLogoFileId = fileIdFromUpload(row.data, "teamLogoUrl", "teamLogoFileId");
          return data;
        }),
        websiteTeams: rowsFor("WebsiteTeams").map(row => ({
          id: String(row.data.id || ""),
          teamNumber: Number(row.data.teamNumber),
          ownerNames: parseOwnerNames(row.data.ownerNames),
          firmName: String(row.data.firmName || ""),
          teamLogoFileId: fileIdFromUpload(row.data, "teamLogoUrl", "teamLogoFileId"),
          hasLogo: !!fileIdFromUpload(row.data, "teamLogoUrl", "teamLogoFileId")
        })),
        sponsors: rowsFor("Sponsors").map(row => ({
          id: String(row.data.id || ""),
          name: String(row.data.name || ""),
          firmName: String(row.data.firmName || ""),
          active: String(row.data.active).toLowerCase() !== "false",
          sponsorLogoFileId: fileIdFromUpload(row.data, "sponsorLogoUrl", "sponsorLogoFileId"),
          hasLogo: !!fileIdFromUpload(row.data, "sponsorLogoUrl", "sponsorLogoFileId")
        })),
        teams: getLeagueTeams(),
        sheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl()
      });
    }

    if (params.action === "adminAsset") {
      adminRequired(params);
      if (!isReferencedImage(params.fileId)) throw new Error("This image is not available in the admin dashboard.");
      return imageData(params.fileId);
    }

    if (params.action === "adminUpdateOwner") {
      adminRequired(params);
      if (["approved", "rejected", "pending"].indexOf(String(params.status)) === -1) throw new Error("Invalid owner status.");
      if (params.status === "approved") {
        const owner = rowsFor("owners").find(row => String(row.data.id) === String(params.id));
        if (!owner || String(owner.data.paymentStatus).toLowerCase() !== "paid") {
          throw new Error("Verify the owner's payment before approving access.");
        }
      }
      updateRow("owners", params.id, { status: params.status });
      return json({ ok: true });
    }

    if (params.action === "adminUpdatePayment") {
      adminRequired(params);
      const sheetName = params.sheet;
      if (sheetName !== "players" && sheetName !== "owners") throw new Error("Unknown registration type.");
      if (["paid", "rejected", "pending"].indexOf(String(params.status)) === -1) throw new Error("Invalid payment status.");
      const updates = { paymentStatus: params.status };
      if (sheetName === "owners" && params.status !== "paid") updates.status = "pending";
      updateRow(sheetName, params.id, updates);
      return json({ ok: true });
    }

    if (params.action === "registrationStatus") {
      if (params.sheet !== "players" && params.sheet !== "owners") throw new Error("Unknown registration type.");
      const exists = rowsFor(params.sheet).some(row => String(row.data.id) === String(params.id));
      return json({ ok: exists });
    }

    if (params.action === "registrationLookup") {
      if (params.sheet !== "players" && params.sheet !== "owners") throw new Error("Unknown registration type.");
      const existing = findExistingRegistration(params.sheet, params.email, params.whatsapp);
      return json({
        exists: !!existing,
        id: existing ? String(existing.data.id || "") : ""
      });
    }

    if (params.action === "adminAssignPlayer") {
      adminRequired(params);
      const player = rowsFor("players").find(row => String(row.data.id) === String(params.id));
      if (!player) throw new Error("Player application not found.");
      if (String(player.data.paymentStatus).toLowerCase() !== "paid" && params.teamName) {
        throw new Error("Mark the player's payment as paid before assigning them.");
      }
      const teamName = String(params.teamName || "").trim();
      if (teamName && getLeagueTeams().indexOf(teamName) === -1) {
        throw new Error("Select a valid final team.");
      }
      setCell("players", player.rowNumber, "assignedTeam", teamName);
      if (teamName) {
        const owner = rowsFor("owners").find(row =>
          String(row.data.team || "").trim() === teamName &&
          String(row.data.status || "").toLowerCase() === "approved"
        );
        setCell("players", player.rowNumber, "assignedOwnerEmail", owner
          ? String(owner.data.email || "").trim().toLowerCase()
          : "");
      } else {
        setCell("players", player.rowNumber, "assignedOwnerEmail", "");
      }
      return json({ ok: true });
    }

    if (params.action === "adminUpdateTeams") {
      adminRequired(params);
      let teams;
      try { teams = JSON.parse(params.teams || "[]"); } catch (error) { throw new Error("Invalid team list."); }
      if (!Array.isArray(teams) || teams.length !== 10) throw new Error("Enter exactly ten team names.");
      teams = teams.map(team => String(team || "").trim());
      if (teams.some(team => !team)) throw new Error("All ten team names are required.");
      PropertiesService.getScriptProperties().setProperty("LEAGUE_TEAM_NAMES", JSON.stringify(teams));
      return json({ ok: true, teams: teams });
    }

    if (params.action === "adminUpdateTeamName") {
      adminRequired(params);
      const teamName = String(params.teamName || "").trim();
      if (!teamName) throw new Error("Team name is required.");
      updateOwnerDetails(params.id, { team: teamName });
      return json({ ok: true });
    }

    if (params.action === "playerRequestCode") {
      const player = findPlayerByIdentifier(params.identifier);
      if (!player) return json({ ok: true });
      if (!String(player.data.email || "").trim()) {
        throw new Error("No email is saved for this player. Contact the committee for sign-in help.");
      }
      const playerId = String(player.data.id);
      const cache = CacheService.getScriptCache();
      const requestKey = "player_otp_requests:" + playerId;
      const requestCount = Number(cache.get(requestKey) || 0);
      if (requestCount >= 3) throw new Error("Too many sign-in codes requested. Try again in 10 minutes.");
      cache.put(requestKey, String(requestCount + 1), 600);
      cache.remove("player_otp_attempts:" + playerId);
      const code = String(Math.floor(100000 + Math.random() * 900000));
      cache.put("player_otp:" + playerId, code, 600);
      MailApp.sendEmail({
        to: String(player.data.email),
        subject: "Your BJS Premier League player sign-in code",
        body: "Your one-time sign-in code is " + code + ". It expires in 10 minutes."
      });
      return json({ ok: true });
    }

    if (params.action === "playerVerifyCode") {
      const player = findPlayerByIdentifier(params.identifier);
      if (!player) throw new Error("Invalid or expired player sign-in code.");
      const playerId = String(player.data.id);
      const cache = CacheService.getScriptCache();
      const attemptsKey = "player_otp_attempts:" + playerId;
      const attempts = Number(cache.get(attemptsKey) || 0);
      if (attempts >= 5) throw new Error("Too many incorrect codes. Request a new sign-in code.");
      const stored = cache.get("player_otp:" + playerId);
      if (!/^\d{6}$/.test(String(params.code || "")) || !stored || stored !== String(params.code)) {
        cache.put(attemptsKey, String(attempts + 1), 600);
        throw new Error("Invalid or expired player sign-in code.");
      }
      cache.remove("player_otp:" + playerId);
      cache.remove(attemptsKey);
      return json({ token: issueToken(playerId, "player") });
    }

    if (params.action === "playerLogout") {
      if (params.token) CacheService.getScriptCache().remove("player:" + String(params.token));
      return json({ ok: true });
    }

    if (params.action === "playerData") {
      const playerId = emailForToken(params.token, "player");
      if (!playerId) throw new Error("Player session expired. Sign in again.");
      const row = rowsFor("players").find(item => String(item.data.id) === playerId);
      if (!row) throw new Error("Player registration was not found.");
      const data = row.data;
      const photoFileId = fileIdFromUpload(data, "photoUrl", "photoFileId");
      const paymentProofFileId = fileIdFromUpload(data, "paymentProofUrl", "paymentProofFileId");
      return json({
        profile: {
          id: data.id, createdAt: data.createdAt, name: data.name,
          whatsapp: data.whatsapp, email: data.email,
          dob: data.dob,
          role: data.role, jersey: data.jersey, jerseyName: data.jerseyName || "",
          paymentDone: data.paymentDone,
          photoFileId: photoFileId,
          paymentProofFileId: paymentProofFileId,
          paymentStatus: data.paymentStatus, status: data.status
        }
      });
    }

    if (params.action === "playerAsset") {
      const playerId = emailForToken(params.token, "player");
      if (!playerId) throw new Error("Player session expired. Sign in again.");
      const row = rowsFor("players").find(item => String(item.data.id) === playerId);
      if (!row) throw new Error("Player registration was not found.");
      const fileId = String(params.fileId || "");
      const photoFileId = fileIdFromUpload(row.data, "photoUrl", "photoFileId");
      const paymentProofFileId = fileIdFromUpload(row.data, "paymentProofUrl", "paymentProofFileId");
      if (fileId !== photoFileId && fileId !== paymentProofFileId) {
        throw new Error("This image is not available in your player profile.");
      }
      return imageData(fileId);
    }

    if (params.action === "ownerRequestCode") {
      requireOwnerLoginEnabled();
      const owner = ownerByEmail(params.email);
      if (!owner) throw new Error("Owner access is available after admin approval.");
      const code = String(Math.floor(100000 + Math.random() * 900000));
      const email = String(params.email).trim().toLowerCase();
      const cache = CacheService.getScriptCache();
      const requestKey = "otp_requests:" + email;
      const requestCount = Number(cache.get(requestKey) || 0);
      if (requestCount >= 3) throw new Error("Too many sign-in codes requested. Try again in 10 minutes.");
      cache.put(requestKey, String(requestCount + 1), 600);
      cache.put("otp:" + email, code, 600);
      MailApp.sendEmail({
        to: email,
        subject: "Your BJS Premier League sign-in code",
        body: "Your one-time sign-in code is " + code + ". It expires in 10 minutes."
      });
      return json({ ok: true });
    }

    if (params.action === "ownerVerifyCode") {
      requireOwnerLoginEnabled();
      const email = String(params.email || "").trim().toLowerCase();
      const cache = CacheService.getScriptCache();
      const attemptsKey = "otp_attempts:" + email;
      const attempts = Number(cache.get(attemptsKey) || 0);
      if (attempts >= 5) throw new Error("Too many incorrect codes. Request a new sign-in code.");
      const stored = cache.get("otp:" + email);
      if (!stored || stored !== String(params.code || "")) {
        cache.put(attemptsKey, String(attempts + 1), 600);
        throw new Error("Invalid or expired sign-in code.");
      }
      cache.remove("otp:" + email);
      cache.remove(attemptsKey);
      if (!ownerByEmail(email)) throw new Error("Owner access is not approved.");
      return json({ token: issueToken(email, "owner") });
    }

    if (params.action === "ownerData") {
      requireOwnerLoginEnabled();
      const email = emailForToken(params.token, "owner");
      const owner = ownerByEmail(email);
      if (!owner) throw new Error("Owner session expired or no longer approved.");
      const team = owner.data;
      const players = rowsFor("players")
        .filter(row =>
          String(row.data.assignedOwnerEmail || "").toLowerCase() === email ||
          String(row.data.assignedTeam || "").trim() === String(team.team || "").trim()
        )
        .map(row => {
          const data = row.data;
          return {
            id: data.id, name: data.name, whatsapp: data.whatsapp,
            email: data.email,
            role: data.role, jersey: data.jersey, jerseyName: data.jerseyName || "",
            photoFileId: fileIdFromUpload(data, "photoUrl", "photoFileId"),
            status: data.status
          };
        });
      return json({
        team: {
          name: team.team, owner: team.name, email: team.email,
          whatsapp: team.whatsapp, biz: team.biz,
          status: team.status, paymentStatus: team.paymentStatus
        },
        players: players
      });
    }

    if (params.action === "ownerAsset") {
      requireOwnerLoginEnabled();
      const email = emailForToken(params.token, "owner");
      if (!ownerByEmail(email)) throw new Error("Owner session expired.");
      const fileId = String(params.fileId || "");
      const owner = ownerByEmail(email).data;
      const isOwnerPhoto = fileIdFromUpload(owner, "photoUrl", "photoFileId") === fileId;
      const isAssignedPlayerPhoto = rowsFor("players").some(row =>
        (String(row.data.assignedOwnerEmail || "").toLowerCase() === email ||
         String(row.data.assignedTeam || "").trim() === String(owner.team || "").trim()) &&
        fileIdFromUpload(row.data, "photoUrl", "photoFileId") === fileId
      );
      if (!fileId || (!isOwnerPhoto && !isAssignedPlayerPhoto)) throw new Error("This image is not available to this team.");
      return imageData(fileId);
    }

    throw new Error("Unknown action.");
  } catch (error) {
    return json({ error: error.message || "Request could not be completed." });
  }
}

function updateRow(sheetName, id, updates) {
  const row = rowsFor(sheetName).find(item => String(item.data.id) === String(id));
  if (!row) throw new Error("Record not found.");
  const sheet = sheetFor(sheetName, headersFor(sheetName));
  Object.keys(updates).forEach(key => setCell(sheetName, row.rowNumber, key, updates[key]));
}

function updatePlayerDetails(id, fields) {
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) throw new Error("Invalid player details.");
  const allowed = ["name", "jersey", "jerseyName"];
  if (Object.keys(fields).some(key => allowed.indexOf(key) === -1)) throw new Error("Invalid player field.");
  const updates = {};
  if (Object.prototype.hasOwnProperty.call(fields, "name")) {
    updates.name = String(fields.name || "").trim();
    if (!updates.name || updates.name.length > 100) throw new Error("Player name must be 1 to 100 characters.");
  }
  if (Object.prototype.hasOwnProperty.call(fields, "jersey")) {
    updates.jersey = String(fields.jersey || "").trim();
    if (["36", "38", "40", "42", "44", "46"].indexOf(updates.jersey) === -1) {
      throw new Error("Select a valid jersey size.");
    }
  }
  if (Object.prototype.hasOwnProperty.call(fields, "jerseyName")) {
    updates.jerseyName = String(fields.jerseyName || "").trim();
    if (updates.jerseyName.length > 40) throw new Error("Jersey name must be 40 characters or fewer.");
  }
  if (!Object.keys(updates).length) throw new Error("No player details were provided.");
  updateRow("players", id, updates);
}

function updateOwnerDetails(id, fields, teamLogoUrl) {
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) throw new Error("Invalid owner details.");
  const allowed = ["name", "coOwnerName", "team"];
  if (Object.keys(fields).some(key => allowed.indexOf(key) === -1)) throw new Error("Invalid owner field.");
  const owner = rowsFor("owners").find(row => String(row.data.id) === String(id));
  if (!owner) throw new Error("Owner application not found.");
  const updates = {};
  if (Object.prototype.hasOwnProperty.call(fields, "name")) {
    updates.name = String(fields.name || "").trim();
    if (!updates.name || updates.name.length > 100) throw new Error("Owner name must be 1 to 100 characters.");
  }
  if (Object.prototype.hasOwnProperty.call(fields, "coOwnerName")) {
    updates.coOwnerName = String(fields.coOwnerName || "").trim();
    if (updates.coOwnerName.length > 100) throw new Error("Second owner name must be 100 characters or fewer.");
  }
  if (Object.prototype.hasOwnProperty.call(fields, "team")) {
    updates.team = String(fields.team || "").trim();
    if (!updates.team || updates.team.length > 100) throw new Error("Team name must be 1 to 100 characters.");
  }
  if (teamLogoUrl) updates.teamLogoUrl = teamLogoUrl;
  if (!Object.keys(updates).length) throw new Error("No owner details were provided.");

  const oldTeamName = String(owner.data.team || "").trim();
  const ownerEmail = String(owner.data.email || "").trim().toLowerCase();
  const newTeamName = updates.team || oldTeamName;
  if (newTeamName !== oldTeamName) {
    rowsFor("players").forEach(row => {
      if (String(row.data.assignedTeam || "").trim() === oldTeamName ||
          String(row.data.assignedOwnerEmail || "").trim().toLowerCase() === ownerEmail) {
        setCell("players", row.rowNumber, "assignedTeam", newTeamName);
        setCell("players", row.rowNumber, "assignedOwnerEmail", ownerEmail);
      }
    });
  }
  updateRow("owners", id, updates);
}

function isReferencedImage(fileId) {
  if (!fileId) return false;
  const registrationAsset = ["players", "owners"].some(name => rowsFor(name).some(row =>
    fileIdFromUpload(row.data, "photoUrl", "photoFileId") === fileId ||
    fileIdFromUpload(row.data, "paymentProofUrl", "paymentProofFileId") === fileId ||
    (name === "owners" && fileIdFromUpload(row.data, "teamLogoUrl", "teamLogoFileId") === fileId)
  ));
  if (registrationAsset) return true;
  return rowsFor("WebsiteTeams").some(row =>
    fileIdFromUpload(row.data, "teamLogoUrl", "teamLogoFileId") === fileId
  ) || rowsFor("Sponsors").some(row =>
    fileIdFromUpload(row.data, "sponsorLogoUrl", "sponsorLogoFileId") === fileId
  );
}

function getLeagueTeams() {
  const stored = PropertiesService.getScriptProperties().getProperty("LEAGUE_TEAM_NAMES");
  let teams = [];
  if (stored) {
    try { teams = JSON.parse(stored); } catch (error) { teams = []; }
  }
  if (!Array.isArray(teams)) teams = [];
  teams = teams.map(team => String(team || "").trim()).filter(Boolean).slice(0, 10);
  while (teams.length < 10) teams.push("Team " + (teams.length + 1));
  return teams;
}

function setCell(sheetName, rowNumber, key, value) {
  const sheet = sheetFor(sheetName, headersFor(sheetName));
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const column = headers.indexOf(key);
  if (column < 0) throw new Error("Unknown data field.");
  sheet.getRange(rowNumber, column + 1).setValue(value);
}

function imageData(fileId) {
  if (!fileId) throw new Error("Image not found.");
  const file = DriveApp.getFileById(fileId);
  const blob = file.getBlob();
  return json({
    mimeType: blob.getContentType(),
    data: Utilities.base64Encode(blob.getBytes())
  });
}
