/* RIZARA SCAN - logika aplikasi (QR Code, logo, PNG, PDF).
   Bergantung pada dua pustaka yang dimuat di index.html:
   qrcode-generator 1.4.4 (fungsi qrcode) dan jsPDF 2.5.1 (window.jspdf). */
var DEFAULT_LOGO="assets/logo-rizara.png";
var logoSrc=DEFAULT_LOGO,color="#12295a";
var PRESET=[["#12295a","Biru tua"],["#1f4fbf","Biru"],["#1f7a5a","Hijau"],["#6a3fc4","Ungu"],["#c4332b","Merah"]];
var $=function(i){return document.getElementById(i)};
$("hlogo").src=DEFAULT_LOGO;$("hlogo").style.borderRadius="22%";
var sws=$("sws");
function setColor(c){color=c.toLowerCase();$("cust").value=color;$("hex").textContent=color.toUpperCase();
 [].forEach.call(sws.children,function(b){b.setAttribute("aria-pressed",b.dataset.c===color)});
 var r=parseInt(color.substr(1,2),16),g=parseInt(color.substr(3,2),16),b=parseInt(color.substr(5,2),16);
 $("warn").style.display=(0.299*r+0.587*g+0.114*b)>150?"block":"none"}
PRESET.forEach(function(p){var b=document.createElement("button");b.type="button";b.className="sw";b.style.background=p[0];b.dataset.c=p[0];b.title=p[1];b.setAttribute("aria-label",p[1]);b.onclick=function(){setColor(p[0])};sws.appendChild(b)});
$("cust").oninput=function(){setColor(this.value)};
setColor(color);
$("paste").onclick=function(){try{navigator.clipboard.readText().then(function(t){$("url").value=t.trim()}).catch(function(){$("err").textContent="Tempel manual: tekan lama kolom link, lalu pilih Tempel."})}catch(e){$("err").textContent="Tempel manual: tekan lama kolom link, lalu pilih Tempel."}};
$("rst").onclick=function(){logoSrc=DEFAULT_LOGO;$("upn").textContent="";this.hidden=true;$("file").value=""};
$("up").onclick=function(){$("file").click()};
$("file").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){logoSrc=r.result;$("upn").textContent="Logo: "+f.name;$("rst").hidden=false;$("uselogo").checked=true};r.readAsDataURL(f)};
function loadImg(s){return new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i)};i.onerror=rej;i.src=s})}
async function build(){
 var u=$("url").value.trim(),err=$("err");err.textContent="";
 if(u&&!/^[a-z][a-z0-9+.-]*:/i.test(u)&&/^[^\s\/:]+\.[^\s\/]{2,}/.test(u))u="https://"+u;
 if(!/^(https?:\/\/|mailto:|tel:)\S+$/i.test(u)){err.textContent="Link belum benar. Tempel link lengkap, misalnya https://contoh.com atau www.contoh.com.";return}
 $("url").value=u;
 var qr=qrcode(0,"H");qr.addData(u);qr.make();
 var n=qr.getModuleCount(),cell=Math.ceil(1000/(n+8)),q=4,S=cell*(n+q*2);
 var ct=$("cap").value.trim(),capH=ct?Math.round(S*0.14):0;
 var cv=document.createElement("canvas");cv.width=S;cv.height=S+capH;var x=cv.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,S,S+capH);x.fillStyle=color;
 for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(qr.isDark(r,c))x.fillRect((c+q)*cell,(r+q)*cell,cell,cell);
 if($("uselogo").checked){try{var im=await loadImg(logoSrc),d=Math.round(S*0.22),pad=Math.round(d*0.1),cx=S/2,pl=d+pad*2,rad=Math.round(pl*0.22);
  x.fillStyle="#fff";x.beginPath();x.roundRect(cx-pl/2,cx-pl/2,pl,pl,rad);x.fill();
  var k=Math.min(d/im.width,d/im.height),iw=im.width*k,ih=im.height*k;x.drawImage(im,cx-iw/2,cx-ih/2,iw,ih)}catch(e){err.textContent="Logo gagal dimuat, QR dibuat tanpa logo."}}
 var q2=document.createElement("canvas");q2.width=S;q2.height=S;q2.getContext("2d").drawImage(cv,0,0,S,S,0,0,S,S);
 window._meta={qr:q2.toDataURL("image/png"),cap:ct,logo:($("uselogo").checked&&logoSrc!==DEFAULT_LOGO)?logoSrc:null};
 if(ct){try{await document.fonts.load('600 40px "Plus Jakarta Sans"')}catch(e){}
 var fs=Math.round(capH*0.4),FF=function(s){return '600 '+s+'px "Plus Jakarta Sans",Arial,sans-serif'};x.font=FF(fs);
 while(x.measureText(ct).width>S*0.88&&fs>14){fs-=2;x.font=FF(fs)}
 x.fillStyle="#12295a";x.textAlign="center";x.textBaseline="middle";x.fillText(ct,S/2,S+capH*0.36)}
 var url=cv.toDataURL("image/png");
 $("out").src=url;$("out").hidden=false;$("empty").hidden=true;$("after").hidden=false;
}
$("go").onclick=function(){build().catch(function(){$("err").textContent="QR gagal dibuat. Coba link yang lebih pendek."})};
$("save").onclick=function(){var a=document.createElement("a");a.href=$("out").src;a.download="qr-rizara-scan.png";document.body.appendChild(a);a.click();a.remove()};
async function makePDF(){
 var m=window._meta,err=$("err");err.textContent="";
 if(!m)return;
 if(!window.jspdf){err.textContent="Fitur PDF belum siap. Periksa koneksi internet, lalu muat ulang halaman.";return}
 try{
 var doc=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),W=210,y=22;
 if(m.logo){try{var im=await loadImg(m.logo),k=Math.min(48/im.width,34/im.height),lw=im.width*k,lh=im.height*k;
  var c=document.createElement("canvas");c.width=im.width;c.height=im.height;c.getContext("2d").drawImage(im,0,0);
  doc.addImage(c.toDataURL("image/png"),"PNG",(W-lw)/2,y,lw,lh);y+=lh+10}catch(e){}}
 if(m.cap){var fs,lines;doc.setFont("helvetica","bold");
  for(fs=30;fs>=14;fs-=2){doc.setFontSize(fs);lines=doc.splitTextToSize(m.cap,170);if(lines.length<=2)break}
  var lh2=fs*0.3528*1.2;doc.setTextColor(18,41,90);
  doc.text(lines,W/2,y+fs*0.3528,{align:"center",lineHeightFactor:1.2});y+=lines.length*lh2+8}
 doc.setDrawColor(213,222,243);doc.setLineWidth(0.4);doc.line(40,y,170,y);y+=14;
 var qs=118,qx=(W-qs)/2;
 doc.roundedRect(qx-7,y-7,qs+14,qs+14,6,6,"S");
 doc.addImage(m.qr,"PNG",qx,y,qs,qs);
 doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(130,142,168);
 doc.text("RIZARA SCAN  |  Smart QR Generator",W/2,287,{align:"center"});
 doc.save("qr-rizara-scan.pdf");
 }catch(e){err.textContent="PDF gagal dibuat. Coba buat QR Code lagi."}
}
$("pdf").onclick=makePDF;
$("again").onclick=function(){$("url").value="";$("out").hidden=true;$("empty").hidden=false;$("after").hidden=true;$("url").focus()};

/* Daftarkan service worker (hanya di https atau localhost) agar bisa dipasang & dipakai offline. */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}
