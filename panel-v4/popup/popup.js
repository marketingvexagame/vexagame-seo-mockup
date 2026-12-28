// Isi contoh. Semua nama campaign, tanggal, hadiah, kode, dan syarat di sini cuma contoh.
window.VXPOP=(()=>{
let B='';// folder gambar, misalnya 'popup/'
const ISI={
 ga:{n:'Giveaway',f:'giveaway',t:'Giveaway awal tahun buat 10 orang',d:'Ada Vexa Credit Rp100.000 buat tiap pemenang. Join saluran dulu, terus isi datamu di sini.',c:'Ikut giveaway',b:'Giveaway 10 pemenang, tutup 10 Januari',
  s:[['Join saluran Telegram Vexagame','Pengumuman pemenang keluar di sini','Join'],['Transaksi minimal Rp10.000','Produk apa aja, 4 sampai 10 Januari'],['Isi username Telegram dan ID game','Satu orang satu kali ikut']],form:1},
 event:{n:'Event',f:'event',t:'Turnamen komunitas Vexa udah buka',d:'Slotnya cuma 32 tim dan daftarnya gratis. Mainnya tanggal 16 dan 17 Januari.',c:'Daftar tim',b:'Turnamen komunitas, sisa slot 32 tim',
  s:[['Join saluran Telegram Vexagame','Jadwal match dibagiin di sini','Join'],['Satu tim lima orang','Boleh tambah satu cadangan'],['Kapten isi data tim','Nama tim dan username Telegram kapten']],form:1},
 voucher:{n:'Voucher',f:'voucher',t:'Voucher 5% buat beli akun',d:'Potongannya up to Rp50.000. Salin kodenya, terus tempel di kolom Kode Voucher waktu checkout.',c:'Salin kode CONTOH5',b:'Voucher akun 5%, up to Rp50.000',
  s:[['Salin kode CONTOH5','Kuota dihitung waktu kode dipakai','Salin'],['Pilih akun yang masih tersedia','Khusus produk akun, diskonnya 5%'],['Tempel di kolom Kode Voucher','Potongan up to Rp50.000 per transaksi']]},
 sale:{n:'Sale akun',f:'sale-akun',t:'Sale akun gajian, potongan 5%',d:'Berlaku 25 sampai 31 Januari dan potongannya up to Rp100.000 per akun.',c:'Lihat akun sale',b:'Sale akun 5%, sampai 31 Januari',
  s:[['Buka daftar akun yang ikut sale','Tandanya ada label SALE di kartu akun'],['Checkout paling lambat 31 Januari','Potongan 5%, up to Rp100.000'],['Data akun dikirim ke email','Setelah pembayaran masuk']]}};
const MODEL={kartu:'Kartu',poster:'Poster',syarat:'Syarat',pojok:'Pojok',bar:'Bar'};
const LAYAR={desk:['Desktop',1440,900],tab:['Tablet',768,1024],hp:['HP',390,844]};
const X='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3L15 15M15 3L3 15" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13L10 19L21 6" stroke="#fff" stroke-width="3" fill="none"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const FILE={lebar:'lebar-1200x675',tegak:'tegak-800x900',poster:'poster-960x1200',kotak:'kotak-480x480'};
// file gambar yang dipakai tiap model per layar
const GBR=(m,d)=>m==='poster'?'poster':m==='bar'?'kotak':m==='pojok'?(d==='hp'?'kotak':'lebar'):d==='desk'?'tegak':'lebar';
function situs(hal){
 const nav=`<div class="nav"><img src="${B}img/logo.webp" alt="Vexagame"><span class="s"></span><a>Home</a><a>Produk</a><a>Cek Pesanan</a><a>Beli Akun</a><a class="lg">Login</a><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M16 16L21 21"/></svg><svg viewBox="0 0 24 24"><path d="M3 6H21M3 12H21M3 18H21"/></svg></div>`;
 if(hal==='detail')return nav+`<div class="pg"><p class="bc"><b>Home</b> &rsaquo; Beli Akun &rsaquo; Contoh akun</p><div class="dt"><div class="ph">Foto akun</div><div><h1>Contoh akun yang lagi dilihat</h1><div class="pr">Rp 449.999</div><div class="sp"><div>Rank tertinggi<b>Honor 40</b></div><div>Winrate<b>52%</b></div><div>Total skin<b>219</b></div></div></div></div></div>`;
 const g=[['Mobile Legends','#2548b8,#5a1a8f'],['Free Fire','#c24a00,#7a0f1e'],['Roblox','#0a7fa8,#123a6b'],['Point Blank','#4d5a2a,#1f2a18'],['eFootball','#0b7a4b,#073b4d'],['PUBG Mobile','#a87400,#4a2b06']];
 return nav+`<div class="pg"><p class="bc"><b>Home</b> &rsaquo; Beli Akun</p><h1>Jelajahi Produk Kami</h1><div class="cat"><span class="on">Akun</span><span>Topup Game</span><span>Joki</span><span>Voucher</span><span>Pulsa</span></div><div class="sb">Cari produk disini</div><div class="gr">${g.map(([n,c])=>`<div class="gc"><i style="background:linear-gradient(150deg,${c})">${n}</i>${n} Akun</div>`).join('')}</div></div>`}
function popHTML(m,d,i){
 const img=(w)=>`<img src="${B}img/${i.f}_${FILE[w]}.webp" alt="${esc(i.t)}">`,g=GBR(m,d),x=`<button class="x" data-a="x" aria-label="Tutup popup">${X}</button>`;
 const t=`<h2 id="pt">${esc(i.t)}</h2>`,go=`<button class="go" data-a="go">${esc(i.c)}</button>`,no='<button class="no" data-a="x">Nanti aja</button>';
 const dlg=(cls,h,sheet)=>`<div class="bd${sheet?' sheet':''}" data-a="bd"><section class="pop ${cls}" role="dialog" aria-modal="true" aria-labelledby="pt" tabindex="-1">${h}</section></div>`;
 if(m==='kartu')return dlg('m-kartu',x+img(g)+`<div class="b">${t}<p>${esc(i.d)}</p><div class="act">${go}${no}</div></div>`,1);
 if(m==='poster')return dlg('m-poster',x+img(g)+`<h2 id="pt" style="position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden">${esc(i.t)}</h2><div class="act">${go}</div>`);
 if(m==='syarat'){const st=`<ul class="st">${i.s.map((s,n)=>`<li data-n="${n}"><b>${n+1}</b><span>${s[0]}<small>${s[1]}</small></span>${s[2]?`<button class="mini" data-a="${s[2]==='Join'?'join':'copy'}">${s[2]}</button>`:''}</li>`).join('')}</ul>`;
  const fm=i.form?`<div class="fm"><label>Username Telegram<input id="fwa" autocapitalize="none" autocomplete="off" placeholder="@username"></label><label>${i.f==='event'?'Nama tim':'ID game'}<input id="fid" autocomplete="off"></label></div><p class="fine">Datanya cuma dipakai buat campaign ini.</p>`:'';
  const b=`<div class="b">${t}<p>${esc(i.d)}</p>${st}${fm}</div>`,ft=`<div class="ft"><button class="go" data-a="go"${i.form?' disabled':''}>${esc(i.c)}</button></div>`;
  return dlg('m-syarat',x+(d==='desk'?img(g):'')+`<div class="col"><div class="in">${d==='desk'?'':img(g)}${b}</div>${ft}</div>`,1)}
 if(m==='pojok')return `<aside class="pop m-pojok" role="region" aria-label="Promo">${x}${img(g)}<div class="b"><h2 id="pt">${esc(d==='hp'?i.b:i.t)}</h2>${d==='hp'?'':`<p>${esc(i.d)}</p>`}<div class="act"><button class="go" data-a="go">${esc(d==='hp'?'Lihat':i.c)}</button></div></div></aside>`;
 return `<aside class="pop m-bar" role="region" aria-label="Promo">${img(g)}<h2 id="pt">${esc(i.b)}</h2><button class="go" data-a="go">${d==='hp'?'Lihat':esc(i.c)}</button>${x}</aside>`}
// Pasang satu layar lengkap (situs + popup) ke elemen el
function pasang(el,o){ // o={d,m,isi,hal,buka,onTutup,fokus}
 const [,w,h]=LAYAR[o.d];el.className='dev '+o.d;el.style.width=w+'px';el.style.height=h+'px';
 const modal=!['pojok','bar'].includes(o.m),det=o.hal==='detail',up=det||(o.buka&&!modal&&(o.d==='hp'||o.m==='bar'));
 el.style.setProperty('--ob',det?(o.d==='hp'?168:o.d==='tab'?128:148)+'px':'0px');
 el.innerHTML=`<div class="scr"${o.buka&&modal?' inert':''}>${situs(o.hal)}</div>`+(det?`<div class="ob"><p><em>Ringkasan Pesanan</em><em>QRIS</em></p><div>Total <b>Rp 453.172</b><span>Order Sekarang</span></div></div>`:'')
  +(o.buka&&modal?'':`<img class="cs${up?' up':''}" src="${B}img/contact.webp" alt="">`)+(o.buka?popHTML(o.m,o.d,o.isi):'');
 const pop=el.querySelector('.pop'),q=s=>el.querySelector(s);
 const toast=t=>{q('.tst')?.remove();const e=document.createElement('div');e.className='tst';e.setAttribute('role','status');e.textContent=t;el.append(e);clearTimeout(el._t);el._t=setTimeout(()=>e.remove(),2600)};
 const cek=()=>{const b=q('.ft .go');if(b&&o.isi.form)b.disabled=!(q('[data-n="0"]').classList.contains('ok')&&/^@?[a-z]\w{4,31}$/i.test(q('#fwa').value.trim())&&q('#fid').value.trim())};
 el.oninput=cek;
 el.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='x'||(a==='bd'&&e.target.dataset.a==='bd'))return o.onTutup?.();
  if(a==='join'||a==='copy'){const li=e.target.closest('li');li.classList.add('ok');li.querySelector('b').innerHTML='&#10003;';e.target.textContent=a==='join'?'Dibuka':'Kesalin';toast(a==='join'?'Di web asli, saluran Telegram kebuka di tab baru':'Kode kesalin');cek()}
  if(a==='go'){if(o.m==='syarat'&&o.isi.form){pop.querySelector('.in').innerHTML=`<div class="done"><b>${CK}</b><h2 id="pt">Datamu udah masuk</h2><p>Pantau saluran Telegram Vexagame buat pengumumannya.</p></div>`;pop.querySelector('.ft').innerHTML='<button class="go" data-a="x">Tutup</button>';pop.querySelector('.ft .go').focus({preventScroll:true})}
   else toast(o.isi.f==='voucher'?'Kode kesalin, popup ketutup':(o.isi.form&&o.m!=='syarat')?'Di web asli, lanjut ke popup Syarat':'Di web asli, pindah ke halaman tujuan')}};
 el.onkeydown=e=>{if(!pop)return;if(e.key==='Escape'){e.stopPropagation();o.onTutup?.()}
  if(e.key==='Tab'&&modal){const f=[...pop.querySelectorAll('button:not([disabled]),input')];const a=f[0],z=f.at(-1),t=el.getRootNode().activeElement;if(e.shiftKey&&(t===a||t===pop)){e.preventDefault();z.focus()}else if(!e.shiftKey&&t===z){e.preventDefault();a.focus()}}};
 if(pop&&modal&&o.fokus)pop.focus({preventScroll:true});
 return pop}
return{ISI,MODEL,LAYAR,FILE,GBR,esc,pasang,base:b=>{B=b}};
})();
