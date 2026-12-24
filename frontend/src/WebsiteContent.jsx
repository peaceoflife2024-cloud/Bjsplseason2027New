import { useEffect, useMemo, useState } from "react";
import { seasonTeams, sponsors } from "./config";

function ownerNamesText(names) {
  return Array.isArray(names) ? names.join(", ") : "";
}

function parseOwnerNames(text) {
  return String(text || "").split(/[,\n;]/).map(name => name.trim()).filter(Boolean);
}

function validateLogo(file) {
  if (file && (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 3 * 1024 * 1024)) {
    throw new Error("Use a JPG, PNG or WebP logo no larger than 3 MB.");
  }
}

export default function WebsiteContent({
  token,
  apiPost,
  refresh,
  imagePayload,
  openAsset,
  setMessage,
  managedTeams,
  managedSponsors
}) {
  const [teamNumber, setTeamNumber] = useState("01");
  const [teamDraft, setTeamDraft] = useState({ firmName: "", ownerNames: "" });
  const [teamLogo, setTeamLogo] = useState(null);
  const [teamFileInputKey, setTeamFileInputKey] = useState(0);
  const [sponsorId, setSponsorId] = useState("");
  const [sponsorDraft, setSponsorDraft] = useState({ name: "", firmName: "", active: true });
  const [sponsorLogo, setSponsorLogo] = useState(null);
  const [sponsorFileInputKey, setSponsorFileInputKey] = useState(0);

  const teamRecords = useMemo(() => seasonTeams.map(fallback => {
    const managed = managedTeams.find(item => String(item.teamNumber).padStart(2, "0") === fallback.number);
    return {
      ...fallback,
      firmName: managed ? managed.firmName : fallback.name,
      ownerNames: managed ? managed.ownerNames : fallback.owners,
      teamLogoFileId: managed ? managed.teamLogoFileId : "",
      hasManagedRecord: !!managed
    };
  }), [managedTeams]);

  const sponsorRecords = useMemo(() => {
    const managedById = new Map(managedSponsors.map(item => [String(item.id), item]));
    const staticRecords = sponsors.map(fallback => {
      const id = `STATIC-${fallback.mark}`;
      const managed = managedById.get(id);
      return {
        id,
        label: fallback.opportunity ? `Open slot ${fallback.mark}` : fallback.name,
        name: managed ? managed.name : (fallback.opportunity ? "" : fallback.name),
        firmName: managed ? managed.firmName : (fallback.opportunity ? "" : fallback.business),
        active: managed ? managed.active !== false : true,
        logoFileId: managed ? managed.sponsorLogoFileId : "",
        fallbackLogo: fallback.logo || "",
        saved: !!managed
      };
    });
    const staticIds = new Set(staticRecords.map(item => item.id));
    const addedRecords = managedSponsors.filter(item => !staticIds.has(String(item.id))).map(item => ({
      id: String(item.id),
      label: item.name || "Partner",
      name: item.name,
      firmName: item.firmName,
      active: item.active !== false,
      logoFileId: item.sponsorLogoFileId || "",
      fallbackLogo: "",
      saved: true
    }));
    return [...staticRecords, ...addedRecords];
  }, [managedSponsors]);

  const selectedTeam = teamRecords.find(item => item.number === teamNumber) || teamRecords[0];
  const selectedSponsor = sponsorRecords.find(item => item.id === sponsorId);

  useEffect(() => {
    if (!selectedTeam) return;
    setTeamDraft({
      firmName: selectedTeam.firmName || "",
      ownerNames: ownerNamesText(selectedTeam.ownerNames)
    });
  }, [teamNumber, teamRecords]);

  useEffect(() => {
    if (!sponsorId) {
      setSponsorDraft({ name: "", firmName: "", active: true });
      return;
    }
    if (!selectedSponsor) return;
    setSponsorDraft({
      name: selectedSponsor.name || "",
      firmName: selectedSponsor.firmName || "",
      active: selectedSponsor.active
    });
  }, [sponsorId, sponsorRecords]);

  async function saveTeam(event) {
    event.preventDefault();
    try {
      const request = {
        action: "adminSaveWebsiteTeam",
        token,
        team: {
          teamNumber: Number(teamNumber),
          firmName: teamDraft.firmName.trim(),
          ownerNames: parseOwnerNames(teamDraft.ownerNames)
        }
      };
      validateLogo(teamLogo);
      if (teamLogo) request.teamLogo = await imagePayload(teamLogo);
      await apiPost(request);
      setTeamLogo(null);
      setTeamFileInputKey(value => value + 1);
      await refresh();
      setMessage(`Team ${teamNumber} website details saved.`);
    } catch (error) {
      setMessage(error.message || "Unable to save team website details.");
    }
  }

  async function saveSponsor(event) {
    event.preventDefault();
    try {
      const request = {
        action: "adminSaveSponsor",
        token,
        sponsor: {
          id: sponsorId || undefined,
          name: sponsorDraft.name.trim(),
          firmName: sponsorDraft.firmName.trim(),
          active: sponsorDraft.active
        }
      };
      validateLogo(sponsorLogo);
      if (sponsorLogo) request.sponsorLogo = await imagePayload(sponsorLogo);
      const result = await apiPost(request);
      setSponsorLogo(null);
      setSponsorFileInputKey(value => value + 1);
      await refresh();
      setSponsorId(result.sponsor.id);
      setMessage("Partner website details saved.");
    } catch (error) {
      setMessage(error.message || "Unable to save partner website details.");
    }
  }

  return <section className="website-content">
    <div className="website-content-intro"><h2>Website display details</h2><p>These entries only change the public team and partner cards. They do not edit player or owner registration records.</p></div>
    <div className="website-content-columns">
      <form className="website-content-card" onSubmit={saveTeam}>
        <div className="admin-section-heading"><div><p className="section-kicker">TEAM OWNER CARDS</p><h2>Team details</h2></div></div>
        <label>Team slot<select value={teamNumber} onChange={event => { setTeamLogo(null); setTeamFileInputKey(value => value + 1); setTeamNumber(event.target.value); }}>{
          teamRecords.map(team => <option key={team.number} value={team.number}>Team {team.number}</option>)
        }</select></label>
        <label>Owner name(s)<input maxLength="405" value={teamDraft.ownerNames} onChange={event => setTeamDraft(current => ({ ...current, ownerNames: event.target.value }))} placeholder="Separate names with commas" /></label>
        <label>Firm / team name<input maxLength="100" value={teamDraft.firmName} onChange={event => setTeamDraft(current => ({ ...current, firmName: event.target.value }))} placeholder="Business or team name" /></label>
        <label>Team logo<input key={teamFileInputKey} type="file" accept="image/jpeg,image/png,image/webp" onChange={event => setTeamLogo(event.target.files?.[0] || null)} /></label>
        <div className="website-content-logo">
          {selectedTeam?.teamLogoFileId && <button className="admin-image-button" type="button" onClick={() => openAsset(selectedTeam.teamLogoFileId, `Team ${teamNumber} logo`)}>View saved logo</button>}
          {!selectedTeam?.teamLogoFileId && selectedTeam?.logo && <img src={selectedTeam.logo} alt={`Team ${teamNumber} logo`} />}
          {teamLogo && <span>Selected: {teamLogo.name}</span>}
        </div>
        <button className="sheet-button" type="submit">Save team details</button>
      </form>

      <form className="website-content-card" onSubmit={saveSponsor}>
        <div className="admin-section-heading"><div><p className="section-kicker">PARTNER CARDS</p><h2>Partner details</h2></div></div>
        <label>Partner record<select value={sponsorId} onChange={event => { setSponsorLogo(null); setSponsorFileInputKey(value => value + 1); setSponsorId(event.target.value); }}>
          <option value="">Add a new partner</option>
          {sponsorRecords.map(item => <option key={item.id} value={item.id}>{item.label}{item.active ? "" : " (hidden)"}</option>)}
        </select></label>
        <label>Partner name<input required maxLength="100" value={sponsorDraft.name} onChange={event => setSponsorDraft(current => ({ ...current, name: event.target.value }))} placeholder="Person or partner name" /></label>
        <label>Firm name<input required maxLength="120" value={sponsorDraft.firmName} onChange={event => setSponsorDraft(current => ({ ...current, firmName: event.target.value }))} placeholder="Business name" /></label>
        <label>Partner logo<input key={sponsorFileInputKey} type="file" accept="image/jpeg,image/png,image/webp" onChange={event => setSponsorLogo(event.target.files?.[0] || null)} /></label>
        {selectedSponsor?.logoFileId && <button className="admin-image-button" type="button" onClick={() => openAsset(selectedSponsor.logoFileId, `${selectedSponsor.name} logo`)}>View saved logo</button>}
        {!selectedSponsor?.logoFileId && selectedSponsor?.fallbackLogo && <img className="website-content-static-logo" src={selectedSponsor.fallbackLogo} alt={`${selectedSponsor.label} logo`} />}
        {sponsorLogo && <p className="website-content-selected-file">Selected: {sponsorLogo.name}</p>}
        <label className="website-content-active"><input type="checkbox" checked={sponsorDraft.active} onChange={event => setSponsorDraft(current => ({ ...current, active: event.target.checked }))} /> Show this partner on the website</label>
        <button className="sheet-button" type="submit">Save partner details</button>
      </form>
    </div>
    <div className="website-content-note">Logo uploads must be JPG, PNG or WebP and no larger than 3 MB. Hiding a partner keeps its saved details and logo for later.</div>
  </section>;
}
