import { useEffect, useState } from "react";
import { config, jerseySizes } from "./config";
import WebsiteContent from "./WebsiteContent";

function imagePayload(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => resolve({
      name: file.name,
      mimeType: file.type,
      data: String(reader.result).split(",")[1]
    });
    reader.readAsDataURL(file);
  });
}

function dateOfBirthLabel(value) {
  if (!value) return "";
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return `${match[3]}/${match[2]}/${match[1]}`;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-GB", { timeZone: "UTC" });
}

export default function Admin() {
  const [key,setKey]=useState("");
  const [token,setToken]=useState("");
  const [players,setPlayers]=useState([]);
  const [owners,setOwners]=useState([]);
  const [managedTeams,setManagedTeams]=useState([]);
  const [managedSponsors,setManagedSponsors]=useState([]);
  const [teams,setTeams]=useState(Array.from({length:10},(_,index)=>`Team ${index+1}`));
  const [tab,setTab]=useState("overview");
  const [query,setQuery]=useState("");
  const [message,setMessage]=useState("");
  const [teamManager,setTeamManager]=useState(false);
  const [teamDraft,setTeamDraft]=useState(teams);
  const [sheetUrl,setSheetUrl]=useState("");
  const [imageModal,setImageModal]=useState(null);

  async function api(params){
    if(!config.sheetsUrl)throw new Error("Set VITE_SHEETS_URL before using the admin dashboard.");
    const url=new URL(config.sheetsUrl);
    Object.entries(params).forEach(([name,value])=>url.searchParams.set(name,String(value)));
    const response=await fetch(url.toString(),{cache:"no-store"});
    const result=await response.json();
    if(result.error)throw new Error(result.error);
    return result;
  }

  async function apiPost(params){
    if(!config.sheetsUrl)throw new Error("Backend is not configured.");
    const response=await fetch(config.sheetsUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(params)});
    const result=await response.json();
    if(result.error)throw new Error(result.error);
    return result;
  }

  async function refresh(sessionToken=token){
    const result=await api({action:"adminList",token:sessionToken});
    setPlayers(result.players||[]);
    setOwners(result.owners||[]);
    setManagedTeams(result.websiteTeams||[]);
    setManagedSponsors(result.sponsors||[]);
    setSheetUrl(result.sheetUrl||sheetUrl);
    if(Array.isArray(result.teams)&&result.teams.length===10){setTeams(result.teams);setTeamDraft(result.teams);}
  }

  async function login(e){
    e.preventDefault();setMessage("");
    try{const result=await api({action:"adminLogin",key});if(!result.token)throw new Error("Admin sign-in did not return a session.");setToken(result.token);await refresh(result.token);}
    catch(error){setMessage(error.message||"Sign-in failed.");}
  }

  async function update(action,id,value,sheet){
    try{await api(action==="payment"?{action:"adminUpdatePayment",token,id,sheet,status:value}:action==="owner"?{action:"adminUpdateOwner",token,id,status:value}:action==="teamName"?{action:"adminUpdateTeamName",token,id,teamName:value}:{action:"adminAssignPlayer",token,id,teamName:value});await refresh();setMessage("Registration updated.");}
    catch(error){setMessage(error.message||"Unable to update registration.");}
  }

  async function savePlayerDetails(id,fields){
    try{await apiPost({action:"adminUpdatePlayerDetails",token,id,fields});await refresh();setMessage("Player details saved.");}
    catch(error){setMessage(error.message||"Unable to save player details.");}
  }

  async function saveOwnerDetails(id,fields,logoFile){
    try{
      const request={action:"adminUpdateOwnerDetails",token,id,fields};
      if(logoFile){
        if(!["image/jpeg","image/png","image/webp"].includes(logoFile.type)||logoFile.size>3*1024*1024){
          throw new Error("Use a JPG, PNG or WebP team logo smaller than 3 MB.");
        }
        request.teamLogo=await imagePayload(logoFile);
      }
      await apiPost(request);await refresh();setMessage("Owner details saved.");
    }catch(error){setMessage(error.message||"Unable to save owner details.");}
  }

  async function openAsset(fileId,label){
    if(!fileId)return;
    try{
      const image=await api({action:"adminAsset",fileId,token});
      setImageModal({src:`data:${image.mimeType};base64,${image.data}`,label,mimeType:image.mimeType});
    }catch(error){setMessage(error.message||"Unable to load this image.");}
  }

  function downloadAsset(){
    if(!imageModal)return;
    const link=document.createElement("a");
    link.href=imageModal.src;
    link.download=`${imageModal.label.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.${imageModal.mimeType==="image/png"?"png":imageModal.mimeType==="image/webp"?"webp":"jpg"}`;
    link.click();
  }

  function exportCsv(rows,columns,filename){
    const quote=value=>{let text=String(value??"");if(/^[=+\-@]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';};
    const csv="\ufeff"+[columns.map(c=>c[1]),...rows.map(row=>columns.map(c=>row[c[0]]))].map(r=>r.map(quote).join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  const filteredPlayer=players.filter(row=>JSON.stringify(row).toLowerCase().includes(query.toLowerCase()));
  const filteredOwner=owners.filter(row=>JSON.stringify(row).toLowerCase().includes(query.toLowerCase()));
  const paid=players.filter(row=>String(row.paymentStatus||"").toLowerCase()==="paid").length;
  const approved=owners.filter(row=>String(row.status||"").toLowerCase()==="approved").length;
  const pending=players.filter(row=>String(row.paymentStatus||"pending")==="pending").length+owners.filter(row=>String(row.status||"pending")==="pending").length;

  if(!token)return <main className="admin-page"><main className="admin-main"><section className="admin-login c"><div className="login-brand"><img src="/images/brand/bjs-premier-league-logo.png" alt="BJS Premier League" /><span>Admin workspace</span></div><a className="login-back" href="/">← Back to league site</a><h1>Welcome back</h1><p>Sign in to manage registrations and verify payments.</p><form onSubmit={login}><label htmlFor="key">Admin key</label><div className="login-key"><input id="key" type="password" value={key} onChange={e=>setKey(e.target.value)} placeholder="Enter your private key" /></div><button className="btn btn-primary login-submit" type="submit">Open dashboard <span>→</span></button></form><div className="msg err">{message}</div></section></main></main>;

  return <main className="admin-page"><main className="admin-main"><section className="admin-shell"><aside className="admin-sidebar"><div className="admin-brand"><img src="/images/brand/bjs-premier-league-logo.png" alt="" /><span>BJS <b>Premier League</b></span></div>
    <nav className="admin-nav" aria-label="Admin navigation"><button className={tab==="overview"?"active":""} type="button" onClick={()=>setTab("overview")}><span>⌂</span> Overview</button><button className={tab==="players"?"active":""} type="button" onClick={()=>setTab("players")}><span>♟</span> Players</button><button className={tab==="owners"?"active":""} type="button" onClick={()=>setTab("owners")}><span>◆</span> Team owners</button><button className={tab==="content"?"active":""} type="button" onClick={()=>setTab("content")}><span>▣</span> Website content</button></nav>
    <div className="sidebar-bottom"><a href="/">View league site ↗</a><button type="button" onClick={()=>setToken("")}>Sign out</button></div>
  </aside><div className="admin-workspace"><header className="admin-topbar"><div><p className="admin-eyebrow">PRIVATE WORKSPACE</p><h1>{tab==="content"?"Website content":"Registration overview"}</h1></div><div className="topbar-actions"><button className="icon-button" type="button" onClick={()=>refresh()}>↻</button><button className="team-button" type="button" onClick={()=>{setTeamDraft(teams);setTeamManager(true)}}>Manage teams</button>{sheetUrl&&<a className="sheet-button" href={sheetUrl} target="_blank" rel="noreferrer">Open Google Sheet ↗</a>}</div></header>
    <div className="admin-content" data-tab={tab}>
      {tab==="overview"&&<section className="metric-grid"><article className="metric-card"><div className="metric-icon blue">♟</div><div><span>Players</span><strong>{players.length}</strong><small>{paid} payments verified</small></div></article><article className="metric-card"><div className="metric-icon gold">◆</div><div><span>Team owners</span><strong>{owners.length}</strong><small>{approved} approvals</small></div></article><article className="metric-card"><div className="metric-icon coral">!</div><div><span>Needs review</span><strong>{pending}</strong><small>Payments or approvals</small></div></article></section>}
      <section className="admin-tools"><div className="search-field"><span>⌕</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, team, email or phone" /></div><div className="admin-export"><button className="export-button" type="button" onClick={()=>exportCsv(players,[["name","Name"],["whatsapp","WhatsApp"],["email","Email"],["dob","Date of birth"],["age","Legacy age"],["role","Playing role"],["jersey","Jersey size"],["jerseyName","Preferred jersey/kit name"],["paymentStatus","Payment"],["assignedTeam","Team"]],"players.csv")}>↓ Players CSV</button><button className="export-button" type="button" onClick={()=>exportCsv(owners,[["name","Name"],["coOwnerName","Second owner"],["whatsapp","WhatsApp"],["email","Email"],["biz","Business"],["team","Team"],["teamNumber","Team slot"],["paymentStatus","Payment"],["status","Approval"]],"owners.csv")}>↓ Owners CSV</button></div></section>
      {message&&<div className="msg ok">{message}</div>}
      {tab==="content"&&<WebsiteContent token={token} apiPost={apiPost} refresh={refresh} imagePayload={imagePayload} openAsset={openAsset} setMessage={setMessage} managedTeams={managedTeams} managedSponsors={managedSponsors} />}

      {tab!=="owners"&&<section className="admin-table-card"><div className="admin-section-heading"><div><p className="section-kicker">PLAYER REGISTRATIONS</p><h2>Players</h2></div><span className="table-count">{filteredPlayer.length} records</span></div><div className="admin-table-wrap"><table><thead><tr><th>Player</th><th>Contact</th><th>Playing role / jersey</th><th>Payment</th><th>Verification</th><th>Team assignment</th><th>Registered</th></tr></thead><tbody>{filteredPlayer.map(row=><tr key={row.id}><td><div className="person-cell"><span>{String(row.name||"?").trim().charAt(0).toUpperCase()}</span><div><input className="admin-team-name" aria-label={`Player name ${row.id}`} defaultValue={row.name||""} onBlur={e=>{const value=e.target.value.trim();if(value!==String(row.name||"").trim())savePlayerDetails(row.id,{name:value});}} /><small>#{row.id}</small></div></div></td><td>{row.email||"—"}<small>{row.whatsapp}</small></td><td>{row.role}<small>DOB: {row.dob?dateOfBirthLabel(row.dob):row.age?`Legacy age: ${row.age}`:"—"}</small><label className="admin-inline-label">Jersey size<select aria-label={`Jersey size ${row.id}`} defaultValue={String(row.jersey||"")} onChange={e=>savePlayerDetails(row.id,{jersey:e.target.value})}><option value="">Select</option>{String(row.jersey||"")&&!jerseySizes.some(size=>size.number===String(row.jersey))&&<option value={String(row.jersey)}>Legacy ({row.jersey})</option>}{jerseySizes.map(size=><option key={size.number} value={size.number}>{size.size} ({size.number})</option>)}</select></label><input className="admin-team-name" aria-label={`Jersey name ${row.id}`} placeholder="Jersey/kit name" defaultValue={row.jerseyName||""} onBlur={e=>{const value=e.target.value.trim();if(value!==String(row.jerseyName||"").trim())savePlayerDetails(row.id,{jerseyName:value});}} /></td><td><span className={`status-pill ${String(row.paymentStatus||"pending").toLowerCase()}`}>{row.paymentStatus||"Pending"}</span></td><td><select value={row.paymentStatus||"pending"} onChange={e=>update("payment",row.id,e.target.value,"players")}><option value="pending">Pending</option><option value="paid">Verified</option><option value="rejected">Rejected</option></select><div className="admin-image-actions">{row.paymentProofFileId&&<button className="admin-image-button" type="button" onClick={()=>openAsset(row.paymentProofFileId,"Player payment proof")}>View proof</button>}{row.photoFileId&&<button className="admin-image-button" type="button" onClick={()=>openAsset(row.photoFileId,"Player profile photo")}>Photo</button>}</div></td><td><select value={row.assignedTeam||""} onChange={e=>update("assign",row.id,e.target.value,"players")}><option value="">Unassigned</option>{teams.map(team=><option key={team} value={team}>{team}</option>)}</select></td><td>{row.registeredAt||row.createdAt||"—"}</td></tr>)}</tbody></table></div></section>}

      {tab!=="players"&&<section className="admin-table-card"><div className="admin-section-heading"><div><p className="section-kicker">OWNER APPLICATIONS</p><h2>Team owners</h2></div><span className="table-count">{filteredOwner.length} records</span></div><div className="admin-table-wrap"><table><thead><tr><th>Owner</th><th>Contact</th><th>Team / business / logo</th><th>Payment</th><th>Approval</th></tr></thead><tbody>{filteredOwner.map(row=><tr key={row.id}><td><input className="admin-team-name" aria-label={`Owner name ${row.id}`} defaultValue={row.name||""} onBlur={e=>{const value=e.target.value.trim();if(value!==String(row.name||"").trim())saveOwnerDetails(row.id,{name:value});}} /><small>#{row.id}</small><input className="admin-team-name" aria-label={`Second owner name ${row.id}`} placeholder="Second owner (optional)" defaultValue={row.coOwnerName||""} onBlur={e=>{const value=e.target.value.trim();if(value!==String(row.coOwnerName||"").trim())saveOwnerDetails(row.id,{coOwnerName:value});}} /></td><td>{row.email||"—"}<small>{row.whatsapp}</small></td><td><input className="admin-team-name" aria-label={`Team name ${row.id}`} defaultValue={row.team||""} onBlur={e=>{const value=e.target.value.trim();if(value!==String(row.team||"").trim())saveOwnerDetails(row.id,{team:value});}} /><small>{row.biz}</small><div className="admin-owner-logo-actions"><input className="admin-team-logo-input" aria-label={`Replace team logo for ${row.team||row.name}`} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const input=e.currentTarget;const file=input.files&&input.files[0];input.value="";if(file)saveOwnerDetails(row.id,{},file);}} />{row.teamLogoFileId&&<button className="admin-image-button" type="button" onClick={()=>openAsset(row.teamLogoFileId,"Team logo")}>View logo</button>}</div></td><td><select value={row.paymentStatus||"pending"} onChange={e=>update("payment",row.id,e.target.value,"owners")}><option value="pending">Pending</option><option value="paid">Paid</option><option value="rejected">Rejected</option></select><small>{row.paymentProofFileId&&<button className="admin-image-button" type="button" onClick={()=>openAsset(row.paymentProofFileId,"Owner payment proof")}>View proof</button>} {row.photoFileId&&<button className="admin-image-button" type="button" onClick={()=>openAsset(row.photoFileId,"Owner profile photo")}>View photo</button>}</small></td><td><select value={row.status||"pending"} onChange={e=>update("owner",row.id,e.target.value,"owners")}><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></td></tr>)}</tbody></table></div></section>}
    </div></div></section></main>
    {imageModal&&<dialog className="lightbox" open><button className="lightbox-close" type="button" onClick={()=>setImageModal(null)}>×</button><img src={imageModal.src} alt={imageModal.label} /><p>{imageModal.label}</p><button className="admin-image-button" type="button" onClick={downloadAsset}>Download</button></dialog>}
    {teamManager&&<dialog className="team-manager" open><div className="team-manager-head"><div><p>AUCTION SETUP</p><h2>Final team names</h2></div><button type="button" onClick={()=>setTeamManager(false)}>×</button></div><div className="team-name-grid">{teamDraft.map((team,index)=><label key={index}>Team {index+1}<input value={team} onChange={e=>setTeamDraft(v=>v.map((x,i)=>i===index?e.target.value:x))} /></label>)}</div><div className="team-manager-actions"><button type="button" className="export-button" onClick={()=>setTeamManager(false)}>Cancel</button><button type="button" className="sheet-button" onClick={async()=>{try{await api({action:"adminUpdateTeams",token,teams:JSON.stringify(teamDraft)});setTeams(teamDraft);setTeamManager(false);await refresh();setMessage("Final team names saved.");}catch(error){setMessage(error.message||"Unable to save team names.");}}}>Save team names</button></div></dialog>}
  </main>;
}
