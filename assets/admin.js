document.addEventListener('DOMContentLoaded',()=>{
let state=loadState();
const $=id=>document.getElementById(id);
function refreshCats(){$('p-category').innerHTML=state.categories.map(c=>`<option value="${c.slug}">${c.name}</option>`).join('')}
function render(){
 $('prod-rows').innerHTML=state.products.map((p,i)=>`<tr><td>${p.name}</td><td>${catName(p.category)}</td><td>${fmt(p.price)}</td><td>${p.stock}</td><td><button class="btn btn-outline" onclick="editP(${i})">Edit</button> <button class="btn btn-outline" onclick="delP(${i})">Delete</button></td></tr>`).join('');
 $('cat-rows').innerHTML=state.categories.map((c,i)=>`<tr><td>${c.name}</td><td>${c.slug}</td><td>${c.description}</td><td><button class="btn btn-outline" onclick="editC(${i})">Edit</button> <button class="btn btn-outline" onclick="delC(${i})">Delete</button></td></tr>`).join('');
 refreshCats();
 const enqs=JSON.parse(localStorage.getItem(ENQ_KEY)||'[]');$('enq-list').innerHTML=enqs.length?enqs.map(e=>`<div class="notice"><strong>${e.name}</strong> — ${e.phone} — ${e.city||''}<br>${new Date(e.date).toLocaleString()}<br>Total: ${fmt(e.total||0)}<br>Items: ${(e.items||[]).map(i=>i.id+' ('+i.size+' × '+i.qty+')').join(', ')}<br>Notes: ${e.notes||''}</div>`).join(''):'<p>No enquiries yet. Enquiries submitted at checkout appear here on this device.</p>';
 const msgs=JSON.parse(localStorage.getItem(MSG_KEY)||'[]');$('msg-list').innerHTML=msgs.length?msgs.map(m=>`<div class="notice"><strong>${m.name}</strong> — ${m.phone}<br>${m.message}</div>`).join(''):'<p>No contact messages yet.</p>';
}
window.editP=i=>{const p=state.products[i];$('p-idx').value=i;$('p-name').value=p.name;$('p-category').value=p.category;$('p-price').value=p.price;$('p-stock').value=p.stock;$('p-color').value=p.color;$('p-sizes').value=p.sizes.join(',');$('p-desc').value=p.description;window.scrollTo(0,$('product-form').offsetTop-80)};
window.delP=i=>{if(confirm('Delete this product?')){state.products.splice(i,1);saveState(state);STATE=state;render()}};
window.editC=i=>{const c=state.categories[i];$('c-idx').value=i;$('c-name').value=c.name;$('c-slug').value=c.slug;$('c-desc').value=c.description};
window.delC=i=>{if(confirm('Delete this category? Products in it will keep the old category slug.')){state.categories.splice(i,1);saveState(state);STATE=state;render()}};
$('product-form').addEventListener('submit',e=>{e.preventDefault();const idx=$('p-idx').value;const p={id:idx!==''?state.products[idx].id:'p-'+Date.now(),name:$('p-name').value.trim(),category:$('p-category').value,price:Number($('p-price').value)||0,stock:$('p-stock').value,color:$('p-color').value.trim(),sizes:$('p-sizes').value.split(',').map(s=>s.trim()).filter(Boolean),description:$('p-desc').value.trim()};if(idx!=='')state.products[idx]=p;else state.products.push(p);saveState(state);STATE=state;e.target.reset();$('p-idx').value='';render();alert('Product saved. It now shows on the storefront.')});
$('category-form').addEventListener('submit',e=>{e.preventDefault();const idx=$('c-idx').value;const c={id:$('c-slug').value.trim(),name:$('c-name').value.trim(),slug:$('c-slug').value.trim(),description:$('c-desc').value.trim()};if(idx!=='')state.categories[idx]=c;else state.categories.push(c);saveState(state);STATE=state;e.target.reset();$('c-idx').value='';render();alert('Category saved.')});
const s=state.settings;$('s-whatsapp').value=s.whatsapp;$('s-heroTitle').value=s.heroTitle;$('s-heroText').value=s.heroText;$('s-aboutText').value=s.aboutText;$('s-contactText').value=s.contactText;
$('settings-form').addEventListener('submit',e=>{e.preventDefault();state.settings={...state.settings,whatsapp:$('s-whatsapp').value.trim(),heroTitle:$('s-heroTitle').value.trim(),heroText:$('s-heroText').value.trim(),aboutText:$('s-aboutText').value.trim(),contactText:$('s-contactText').value.trim()};saveState(state);STATE=state;applySettings();alert('Settings saved. The WhatsApp number on every page now uses this one setting.')});
$('reset-btn').onclick=()=>{if(confirm('Reset products, categories and settings to the starting catalogue?')){localStorage.removeItem(STORE_KEY);location.reload()}};
render();
});
