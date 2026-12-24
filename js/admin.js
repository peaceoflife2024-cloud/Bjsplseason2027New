const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const state={players:[],owners:[],teams:Array.from({length:10},(_,index)=>"Team "+(index+1)),token:""};
const roleLabels={"फलंदाज":"Batter","गोलंदाज":"Bowler","अष्टपैलू":"All-rounder","यष्टीरक्षक":"Wicketkeeper"};
const normalizeRole=value=>roleLabels[String(value||"")]||String(value||"");

async function api(parameters){
  if(!CFG.SHEETS_URL)throw new Error("Set SHEETS_URL in js/config.js before using the admin dashboard.");
  const url=getSheetsEndpoint();
  Object.keys(parameters).forEach(key=>url.searchParams.set(key,parameters[key]));
  const response=await fetch(url.toString(),{cache:"no-store"});
  const result=await readBackendJson(response);
  if(result.error)throw new Error(result.error);
  return result;
}

function showMessage(text,isError){
  const element=$("admin-message");
  element.textContent=text;
  element.className="msg "+(isError?"err":"ok");
}

function statusSelect(sheet,id,value,kind){
  const options=kind==="owner"?["pending","approved","rejected"]:["pending","paid","rejected"];
  return `<select aria-label="${kind==="owner"?"Owner approval status":"Payment status"}" data-sheet="${sheet}" data-id="${esc(id)}" data-action="${kind}">${options.map(option=>`<option value="${option}" ${String(value||"pending")===option?"selected":""}>${option[0].toUpperCase()+option.slice(1)}</option>`).join("")}</select>`;
}

function imageActions(id,label){
  return id?`<span class="admin-image-actions"><button class="admin-image-button" type="button" data-image="${esc(id)}" data-label="${esc(label)}">View</button><button class="admin-image-button" type="button" data-download="${esc(id)}" data-label="${esc(label)}">Download</button></span>`:"—";
}

function playerTable(rows){
  const filtered=filterRows(rows);
  $("player-count").textContent=`${filtered.length} ${filtered.length===1?"record":"records"}`;
  $("tp").innerHTML=`<thead><tr><th>Player</th><th>Contact</th><th>Playing role</th><th>Payment</th><th>Verification</th><th>Team assignment</th><th>Registered</th></tr></thead><tbody>${filtered.map(row=>{
    const assigned=String(row.assignedTeam||"");
    const verification=String(row.paymentStatus||"pending").toLowerCase();
    const proof=imageActions(row.paymentProofFileId,"Player payment proof");
    const profile=imageActions(row.photoFileId,"Player profile photo");
    const avatar=row.photoFileId?`<span class="person-avatar" data-admin-avatar="${esc(row.photoFileId)}"></span>`:`<span class="person-avatar">${esc(row.name).slice(0,1)||"?"}</span>`;
    return `<tr><td><div class="person-cell">${avatar}<div><strong>${esc(row.name)}</strong><small>#${esc(row.id)}</small>${row.jerseyName?`<small>Kit name: ${esc(row.jerseyName)}</small>`:""}</div></div></td><td>${esc(row.email)}<small>${esc(row.whatsapp)}</small></td><td>${esc(normalizeRole(row.role))}<small>Jersey size ${esc(row.jersey)}</small></td><td><span class="status-pill ${verification}">${verification}</span><small>${proof} ${profile}</small></td><td>${statusSelect("players",row.id,row.paymentStatus,"payment")}</td><td><select aria-label="Assign player to final team" data-sheet="players" data-id="${esc(row.id)}" data-action="assign"><option value="">Unassigned</option>${state.teams.map(team=>`<option value="${esc(team)}" ${team===assigned?"selected":""}>${esc(team)}</option>`).join("")}</select></td><td>${esc(row.createdAt)}</td></tr>`;
  }).join("")||`<tr><td colspan="7">No player applications found.</td></tr>`}</tbody>`;
}

function ownerTable(rows){
  const filtered=filterRows(rows);
  $("owner-count").textContent=`${filtered.length} ${filtered.length===1?"record":"records"}`;
  $("to").innerHTML=`<thead><tr><th>Owner</th><th>Contact</th><th>Team / business</th><th>Payment</th><th>Verification</th><th>Approval</th><th>Registered</th></tr></thead><tbody>${filtered.map(row=>{
    const payment=String(row.paymentStatus||"pending").toLowerCase();
    const proof=imageActions(row.paymentProofFileId,"Owner payment proof");
    const profile=imageActions(row.photoFileId,"Owner profile photo");
    const teamLogo=imageActions(row.teamLogoFileId,"Team logo");
    return `<tr><td><div class="person-cell"><span>${esc(row.name).slice(0,1)||"?"}</span><div><strong>${esc(row.name)}</strong><small>#${esc(row.id)}</small>${row.coOwnerName?`<small>Co-owner: ${esc(row.coOwnerName)}</small>`:""}${row.teamNumber?`<small>Team slot #${esc(row.teamNumber)}</small>`:""}</div></div></td><td>${esc(row.email)}<small>${esc(row.whatsapp)}</small></td><td><input class="admin-team-name" type="text" maxlength="40" value="${esc(row.team)}" data-sheet="owners" data-id="${esc(row.id)}" data-action="teamName" aria-label="Final team name"><small>${esc(row.biz)}</small></td><td><span class="status-pill ${payment}">${payment}</span><small>${proof} ${profile} ${teamLogo}</small></td><td>${statusSelect("owners",row.id,row.paymentStatus,"payment")}</td><td>${statusSelect("owners",row.id,row.status,"owner")}</td><td>${esc(row.createdAt)}</td></tr>`;
  }).join("")||`<tr><td colspan="7">No owner applications found.</td></tr>`}</tbody>`;
}

function filterRows(rows){
  const query=$("q").value.trim().toLowerCase();
  return query?rows.filter(row=>JSON.stringify(row).toLowerCase().includes(query)):rows;
}

function render(){
  $("cp").textContent=state.players.length;
  $("co").textContent=state.owners.length;
  const paidPlayers=state.players.filter(row=>String(row.paymentStatus||"").toLowerCase()==="paid").length;
  const approvedOwners=state.owners.filter(row=>String(row.status||"").toLowerCase()==="approved").length;
  const pendingPlayers=state.players.filter(row=>String(row.paymentStatus||"pending").toLowerCase()==="pending").length;
  const pendingOwners=state.owners.filter(row=>String(row.paymentStatus||"pending").toLowerCase()==="pending"||String(row.status||"pending").toLowerCase()==="pending").length;
  $("cp-paid").textContent=`${paidPlayers} payments verified`;
  $("co-approved").textContent=`${approvedOwners} approvals`;
  $("pending-count").textContent=pendingPlayers+pendingOwners;
  playerTable(state.players);
  ownerTable(state.owners);
}

async function refresh(){
  const result=await api({action:"adminList",token:state.token});
  state.players=result.players;
  state.owners=result.owners;
  if(Array.isArray(result.teams)&&result.teams.length===10)state.teams=result.teams;
  if(result.sheetUrl)$("sheets-link").href=result.sheetUrl;
  render();
  loadAvatars();
}

async function loadAvatars(){
  await Promise.all(Array.from(document.querySelectorAll("[data-admin-avatar]")).map(async element=>{
    try{
      const image=await api({action:"adminAsset",fileId:element.dataset.adminAvatar,token:state.token});
      const img=document.createElement("img");
      img.src=`data:${image.mimeType};base64,${image.data}`;
      img.alt="";
      element.replaceChildren(img);
    }catch(error){
      element.textContent="";
    }
  }));
}

async function exportCsv(rows,columns,filename){
  const quote=value=>{
    let text=String(value??"");
    if(/^\s*[=+\-@\t\r]/.test(text))text="'"+text;
    return '"'+text.replace(/"/g,'""')+'"';
  };
  const csv="\ufeff"+[columns.map(column=>column[1]),...rows.map(row=>columns.map(column=>row[column[0]]))].map(record=>record.map(quote).join(",")).join("\r\n");
  const objectUrl=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const link=document.createElement("a");
  link.href=objectUrl;
  link.download=filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(objectUrl),1000);
}

async function openImage(button){
  try{
    const image=await api({action:"adminAsset",fileId:button.dataset.image,token:state.token});
    $("admin-image").src=`data:${image.mimeType};base64,${image.data}`;
    $("admin-image").alt=button.dataset.label;
    $("admin-image-caption").textContent=button.dataset.label;
    $("admin-lightbox").showModal();
  }catch(error){showMessage(error.message||"Unable to load this image.",true)}
}

async function downloadImage(button){
  try{
    const image=await api({action:"adminAsset",fileId:button.dataset.download,token:state.token});
    const link=document.createElement("a");
    link.href=`data:${image.mimeType};base64,${image.data}`;
    const extension=image.mimeType==="image/png"?"png":image.mimeType==="image/webp"?"webp":"jpg";
    link.download=`${button.dataset.label.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.${extension}`;
    link.click();
  }catch(error){showMessage(error.message||"Unable to download this image.",true)}
}

$("go").addEventListener("click",async()=>{
  const button=$("go");
  button.disabled=true;
  $("lm").textContent="";
  try{
    const result=await api({action:"adminLogin",key:$("key").value});
    state.token=result.token;
    if(!state.token)throw new Error("Admin sign-in did not return a session.");
    await refresh();
    $("lock").classList.add("hide");
    $("panel").classList.remove("hide");
    showMessage("",false);
  }catch(error){$("lm").textContent=error.message||"Sign-in failed. Check the Apps Script URL and admin key."}
  finally{button.disabled=false}
});
$("key").addEventListener("keydown",event=>{if(event.key==="Enter")$("go").click()});
$("q").addEventListener("input",render);
$("toggle-key").addEventListener("click",()=>{
  const key=$("key");
  const show=key.type==="password";
  key.type=show?"text":"password";
  $("toggle-key").textContent=show?"Hide":"Show";
});
$("refresh").addEventListener("click",async()=>{
  try{await refresh();showMessage("Dashboard refreshed.",false)}catch(error){showMessage(error.message||"Unable to refresh.",true)}
});
document.querySelectorAll("[data-tab]").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll("[data-tab]").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
    const tab=button.dataset.tab;
    document.querySelectorAll("[data-section]").forEach(section=>section.classList.remove("tab-hidden"));
    if(tab==="players")document.querySelector('[data-section="owners"]').classList.add("tab-hidden");
    if(tab==="owners")document.querySelector('[data-section="players"]').classList.add("tab-hidden");
  });
});
$("xp").addEventListener("click",()=>exportCsv(state.players.map(row=>({...row,role:normalizeRole(row.role)})),[["name","Name"],["whatsapp","WhatsApp"],["email","Email"],["dob","Date of birth"],["role","Playing role"],["jersey","Jersey size"],["jerseyName","Preferred jersey/kit name"],["paymentDone","Payment done"],["paymentStatus","Payment verification"],["status","Application status"],["assignedTeam","Final team"],["createdAt","Registered at"]],"player-registrations.csv"));
$("xo").addEventListener("click",()=>exportCsv(state.owners,[["name","Name"],["coOwnerName","Second owner"],["whatsapp","WhatsApp"],["email","Email"],["biz","Business / firm"],["team","Team"],["teamNumber","Team slot"],["paymentDone","Payment done"],["notes","Notes"],["paymentStatus","Payment verification"],["status","Approval status"],["createdAt","Registered at"]],"team-owner-registrations.csv"));
$("tp").addEventListener("change",handleUpdate);
$("to").addEventListener("change",handleUpdate);
async function handleUpdate(event){
  const control=event.target;
  if(!control.matches("[data-action]"))return;
  const action=control.dataset.action;
  const parameters={token:state.token,id:control.dataset.id};
  if(action==="payment"){
    parameters.action="adminUpdatePayment";
    parameters.sheet=control.dataset.sheet;
    parameters.status=control.value;
  }else if(action==="owner"){
    parameters.action="adminUpdateOwner";
    parameters.status=control.value;
  }else if(action==="assign"){
    parameters.action="adminAssignPlayer";
    parameters.teamName=control.value;
  }else if(action==="teamName"){
    parameters.action="adminUpdateTeamName";
    parameters.teamName=control.value.trim();
  }
  control.disabled=true;
  try{await api(parameters);await refresh();showMessage("Registration updated.",false)}
  catch(error){
    showMessage(error.message||"Unable to update registration.",true);
    try{await refresh()}catch(refreshError){showMessage((error.message||"Unable to update registration.")+" "+(refreshError.message||"Unable to refresh data."),true)}
  }
  finally{control.disabled=false}
}
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-image]");
  if(button){openImage(button);return}
  const download=event.target.closest("[data-download]");
  if(download)downloadImage(download);
});
$("admin-image-close").addEventListener("click",()=>$("admin-lightbox").close());
$("admin-lightbox").addEventListener("click",event=>{if(event.target===$("admin-lightbox"))$("admin-lightbox").close()});
function openTeamManager(){
  $("team-name-grid").innerHTML=state.teams.map((team,index)=>`<label>Team ${index+1}<input type="text" maxlength="40" value="${esc(team)}" data-team-name="${index}"></label>`).join("");
  $("team-manager").showModal();
}
$("manage-teams").addEventListener("click",openTeamManager);
$("team-manager-close").addEventListener("click",()=>$("team-manager").close());
$("team-manager-cancel").addEventListener("click",()=>$("team-manager").close());
$("team-manager").addEventListener("click",event=>{if(event.target===$("team-manager"))$("team-manager").close()});
$("team-manager-save").addEventListener("click",async()=>{
  const teams=Array.from(document.querySelectorAll("[data-team-name]")).map(input=>input.value.trim());
  if(teams.length!==10||teams.some(team=>!team)){showMessage("Enter a name for all ten teams.",true);return}
  try{
    await api({action:"adminUpdateTeams",token:state.token,teams:JSON.stringify(teams)});
    state.teams=teams;
    $("team-manager").close();
    await refresh();
    showMessage("Final team names saved.",false);
  }catch(error){showMessage(error.message||"Unable to save team names.",true)}
});
$("logout").addEventListener("click",()=>{state.token="";state.players=[];state.owners=[];$("panel").classList.add("hide");$("lock").classList.remove("hide");$("key").value="";$("lm").textContent=""});
