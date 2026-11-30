(()=>{
const C=window.SJ_CONFIG||{},A=document.getElementById('app');
if(!C.url||!C.key||!window.supabase){A.innerHTML='<div class="ad"><h1>Admin not connected</h1><p>Open config.js and paste your Supabase URL and public key, then upload the file again.</p></div>';return}
const sb=supabase.createClient(C.url,C.key),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{const m=document.createElement('div');m.className='msg';m.textContent=t;document.body.appendChild(m);setTimeout(()=>m.remove(),2500)};
const SET=SJ_CONTENT.map(f=>[f[0],f[1],f[3],f[2],f[4]]),SW=[['Mustard','#FFC000'],['Orange','#FF8A00'],['Electric Blue','#3B9BFF'],['Emerald','#1FD08A'],['Crimson','#FF4D5E'],['Violet','#A78BFA'],['Cyan','#22D3EE']];
const F={categories:[['name','Name'],['slug','URL name (small letters, no spaces)'],['description','Short description'],['sort','Order number','n'],['visible','Show on website','b'],['image_url','Photo','i']],
products:[['name','Product name'],['category_id','Category','c'],['description','Description','t'],['specs','Specifications','t'],['sort','Order number','n'],['visible','Show on website','b'],['image_url','Photo','i']]};
let tab='settings',cats=[];
async function up(file){const p=Date.now()+'-'+file.name.replace(/[^\w.]/g,'_'),r=await sb.storage.from('media').upload(p,file,{upsert:true});if(r.error){toast('Upload failed: '+r.error.message);return null}return sb.storage.from('media').getPublicUrl(p).data.publicUrl}
function field(f,v){const[k,l,t,df]=f,ph=esc(df||'');if(t=='y')return`<label>${l}<select data-k="${k}"><option value="yes" ${(v||df)!='no'?'selected':''}>Show</option><option value="no" ${(v||df)=='no'?'selected':''}>Hide</option></select></label>`;
if(t=='k')return`<label>${l}<input data-k="${k}" type="color" value="${esc(v||df)}" style="height:48px"></label><div class="tb">${SW.map(s=>`<button type="button" class="b" data-sw="${s[1]}"><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${s[1]};margin-right:6px;vertical-align:-2px"></span>${s[0]}</button>`).join('')}</div>`;
if(t=='t'||t=='l')return`<label>${l}<textarea data-k="${k}" rows="${t=='l'?5:3}" placeholder="${ph}">${esc(v)}</textarea></label>`;
if(t=='n')return`<label>${l}<input data-k="${k}" type="number" value="${esc(v??0)}"></label>`;
if(t=='b')return`<label>${l}<select data-k="${k}" data-b="1"><option value="true" ${v!==false?'selected':''}>Yes</option><option value="false" ${v===false?'selected':''}>No</option></select></label>`;
if(t=='c')return`<label>${l}<select data-k="${k}" data-n="1"><option value="">None</option>${cats.map(c=>`<option value="${c.id}" ${c.id==v?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>`;
if(t=='i')return`<label>${l}${v?`<img src="${esc(v)}" alt="">`:''}<input data-k="${k}" data-img="1" type="file" accept="image/*"><input data-k="${k}" data-url="1" type="hidden" value="${esc(v)}"></label>`;
return`<label>${l}<input data-k="${k}" value="${esc(v)}" placeholder="${ph}"></label>`}
async function collect(row){const o={};for(const e of row.querySelectorAll('[data-k]')){const k=e.dataset.k;
if(e.dataset.img){if(e.files[0]){const u=await up(e.files[0]);if(u)o[k]=u}}else if(e.dataset.url){if(!(k in o))o[k]=e.value||null}
else o[k]=e.dataset.b?e.value=='true':e.dataset.n?(e.value?+e.value:null):e.type=='number'?+e.value:e.value}return o}
async function crud(tb){const{data,error}=await sb.from(tb).select('*').order('sort');if(error){A.innerHTML+=`<p>Error: ${esc(error.message)}</p>`;return}
const rows=[{id:'new'},...data];return rows.map(r=>`<div class="row" data-id="${r.id}"><b>${r.id=='new'?'Add new':esc(r.name)}</b>${F[tb].map(f=>field(f,r[f[0]])).join('')}<div><button class="b y" data-save="${tb}">${r.id=='new'?'Add':'Save changes'}</button> ${r.id=='new'?'':`<button class="b d" data-del="${tb}">Delete</button>`}</div></div>`).join('')}
async function view(){const body=document.getElementById('bd');body.innerHTML='Loading...';
if(tab=='settings'){const{data}=await sb.from('settings').select('*'),m=Object.fromEntries((data||[]).map(r=>[r.key,r.value]));
const gs=[...new Set(SET.map(s=>s[4]))];body.innerHTML=`<p class="sm">Open a group, change text, then press Save. Empty box = default text. Changes go live immediately.</p><div class="row"><div><button class="b y" data-saveset>Save changes</button></div>${gs.map(g=>`<details ${g==gs[0]?'open':''}><summary style="font-weight:800;cursor:pointer;padding:10px 0">${g}</summary>${SET.filter(s=>s[4]==g).map(s=>field(s.slice(0,4),m[s[0]])).join('')}</details>`).join('')}<div><button class="b y" data-saveset>Save changes</button></div></div>`}
else if(tab=='enquiries'){const{data}=await sb.from('enquiries').select('*').order('created_at',{ascending:false});
body.innerHTML=`<button class="b" data-csv>Download CSV</button>`+((data||[]).map(r=>`<div class="row" data-id="${r.id}"><b>${esc(r.name)} ${r.company?'('+esc(r.company)+')':''}</b><span class="sm">${new Date(r.created_at).toLocaleString()}</span><div>Phone: <a href="tel:${esc(r.phone)}">${esc(r.phone)}</a> | Email: ${esc(r.email)}</div><div>Product: ${esc(r.product)} | Qty: ${esc(r.quantity)}</div><div>${esc(r.message)}</div>${r.file_url?`<a href="${esc(r.file_url)}" target="_blank" rel="noopener">Open attached file</a>`:''}<label>Status<select data-st>${['New','Replied','Done'].map(s=>`<option ${s==r.status?'selected':''}>${s}</option>`).join('')}</select></label><div><a class="b y" style="text-decoration:none;display:inline-block;border-radius:10px;padding:12px 18px;font-weight:700;color:#000" href="https://wa.me/${esc((r.phone||'').replace(/\D/g,''))}" target="_blank" rel="noopener">Reply on WhatsApp</a> <button class="b d" data-del="enquiries">Delete</button></div></div>`).join('')||'<p>No enquiries yet.</p>');window._enq=data||[]}
else{const c=await sb.from('categories').select('*').order('sort');cats=c.data||[];body.innerHTML=await crud(tab)||''}}
function shell(){A.innerHTML=`<div class="ad"><h1>SJ Componentra Admin</h1><div class="tb">${[['settings','Website Text'],['categories','Categories'],['products','Products'],['enquiries','Enquiries']].map(t=>`<button data-tab="${t[0]}" class="${t[0]==tab?'on':''}">${t[1]}</button>`).join('')}<button data-out>Log out</button></div><div id="bd"></div></div>`;view()}
function login(msg){A.innerHTML=`<div class="ad" style="max-width:380px;margin-top:10vh"><h1>Admin Login</h1><form class="row" id="lf"><label>Email<input name="e" type="email" required autocomplete="username"></label><label>Password<input name="p" type="password" required autocomplete="current-password"></label><button class="b y">Log in</button><span class="sm">${msg||''}</span></form></div>`;
document.getElementById('lf').onsubmit=async e=>{e.preventDefault();const f=e.target,r=await sb.auth.signInWithPassword({email:f.e.value,password:f.p.value});r.error?login('Wrong email or password.'):shell()}}
A.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;const row=t.closest('.row');
if(t.dataset.tab){tab=t.dataset.tab;shell()}
else if(t.dataset.out!==undefined){await sb.auth.signOut();login()}
else if(t.dataset.sw){row.querySelector('[data-k=accent]').value=t.dataset.sw}
else if(t.dataset.saveset!==undefined){const o=await collect(row),up=SET.map(s=>({key:s[0],value:(o[s[0]]||'').trim()})).filter(x=>x.value),del=SET.map(s=>s[0]).filter(k=>!(o[k]||'').trim());
const r=await sb.from('settings').upsert(up);if(del.length)await sb.from('settings').delete().in('key',del);toast(r.error?'Error: '+r.error.message:'Saved. Website updated.')}
else if(t.dataset.save){const tb=t.dataset.save,o=await collect(row),id=row.dataset.id;if(!o.name){toast('Name is required');return}if(tb=='categories')o.slug=(o.slug||o.name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const r=id=='new'?await sb.from(tb).insert(o):await sb.from(tb).update(o).eq('id',id);toast(r.error?'Error: '+r.error.message:'Saved. Website updated.');if(!r.error)view()}
else if(t.dataset.del&&confirm('Delete this permanently?')){const r=await sb.from(t.dataset.del).delete().eq('id',row.dataset.id);toast(r.error?'Error: '+r.error.message:'Deleted');view()}
else if(t.dataset.csv!==undefined){const h=['created_at','name','company','phone','email','product','quantity','message','status','file_url'],q=v=>'"'+String(v??'').replace(/"/g,'""')+'"',b=new Blob([[h.join(',')].concat(window._enq.map(r=>h.map(k=>q(r[k])).join(','))).join('\n')],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='enquiries.csv';a.click()}});
A.addEventListener('change',async e=>{if(e.target.dataset.st!==undefined){const r=await sb.from('enquiries').update({status:e.target.value}).eq('id',e.target.closest('.row').dataset.id);toast(r.error?'Error':'Status updated')}});
sb.auth.getSession().then(s=>s.data.session?shell():login());
})();
