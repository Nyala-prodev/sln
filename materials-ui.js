(() => {
"use strict";
const data=globalThis.SLNMaterialsData;
const ids=new Set(["pengertian","latar-belakang-tujuan","modul-juknis"]);
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
const put=(p,...children)=>{p.append(...children);return p;};
const section=(parent,title,intro)=>{const x=el("section","mat-section");x.append(el("h4","mat-heading",title));if(intro)x.append(el("p","mat-copy",intro));parent.append(x);return x;};
const grid=(parent,items)=>{const g=el("div","mat-grid");items.forEach(([a,b])=>g.append(put(el("article","mat-tile"),el("h5","",a),el("p","",b))));parent.append(g);};
const bullets=(parent,items)=>{const ul=el("ul","mat-list");items.forEach(t=>ul.append(el("li","",t)));parent.append(ul);};
const links=(parent,items)=>{if(!items.length)return;const wrap=el("div","mat-links");items.forEach(([label,url])=>{const a=el("a","mat-link",label+" ↗");a.href=url;a.target="_blank";a.rel="noopener noreferrer";wrap.append(a);});parent.append(wrap);};
const contact=parent=>{const x=section(parent,"Butuh arahan lebih lanjut?","Salwa, Konsultan Program SLN, dapat membantu sekolah memahami fasilitas, akses pelatihan, ketentuan proyek dan mekanisme pelaporan.");links(x,[["Hubungi Salwa via WhatsApp","https://wa.me/6281391499745"]]);};
function render(root,id,menu){
root.replaceChildren();const d=data[id];if(!d||!ids.has(menu))return;
const hero=el("header","mat-hero");hero.append(el("p","mat-kicker","PANDUAN IMPLEMENTASI LITERASI"),el("h4","mat-title",d.title),el("p","mat-lead",menu==="latar-belakang-tujuan"?d.background:menu==="modul-juknis"?"Kenali perjalanan program, peran warga sekolah, dan ketentuan setiap proyek. Seluruh tahapan dapat dibaca langsung.":d.definition));root.append(hero);
if(menu==="pengertian"){
grid(section(root,"Ruang lingkup literasi","Kompetensi yang dikembangkan dalam program SLN."),d.concepts);
const ex=section(root,"Contoh dalam kehidupan sehari-hari");ex.append(el("p","mat-example",d.example));
const impl=section(root,"Dari pemahaman menuju praktik","Pembelajaran dilanjutkan dengan proyek nyata agar pengetahuan diterapkan dalam konteks sekolah.");
grid(impl,d.projects.map(p=>[p.title,p.output]));
}else if(menu==="latar-belakang-tujuan"){
bullets(section(root,"Tujuan pembelajaran"),d.goals);
grid(section(root,"Manfaat bagi warga sekolah"),d.benefits.map((x,i)=>[["Siswa","Guru","Sekolah"][i],x]));
}else{
grid(section(root,"Fasilitas dan pembelajaran","Ketersediaan fasilitas mengikuti paket program sekolah."),d.facilities);
const roles=section(root,"Siapa yang terlibat?");
grid(roles,[["Guru koordinator","Mengatur pelaksanaan, menghubungkan tim sekolah dengan konsultan, serta mengoordinasikan pengumpulan hasil."],["Guru pendamping","Memberikan arahan, membantu pembagian kerja, mengatur batasan kegiatan dan mendampingi siswa."],["Siswa","Mengikuti pembelajaran, berkarya, bekerja sama dan merefleksikan pengalaman sesuai proyek."]]);
const overview=section(root,"Perjalanan implementasi","Setiap proyek memiliki alur tersendiri. Ikuti jalur yang sesuai dengan jenjang dan fasilitas sekolah.");
d.projects.forEach((p,i)=>{
const article=el("article","mat-project");
article.append(el("p","mat-kicker","JALUR "+String(i+1).padStart(2,"0")),el("h5","mat-project-title",p.title));
const flow=el("ol","mat-flow");p.steps.forEach(([name],j)=>{const item=el("li","");item.append(el("span","mat-flow-number",String(j+1)),el("span","",name));flow.append(item);});article.append(flow);
const timeline=el("ol","mat-timeline");p.steps.forEach(([name,desc],j)=>{const item=el("li","mat-step");item.append(el("span","mat-step-number",String(j+1).padStart(2,"0")),put(el("div","mat-step-body"),el("h6","",name),el("p","",desc)));timeline.append(item);});article.append(timeline);
if(p.rules.length){article.append(el("h6","mat-rule-heading","Ketentuan teknis"));const dl=el("dl","mat-rules");p.rules.forEach(([name,desc])=>dl.append(put(el("div",""),el("dt","",name),el("dd","",desc))));article.append(dl);}
article.append(put(el("div","mat-output"),el("span","mat-kicker","HASIL YANG DIHARAPKAN"),el("p","",p.output)));links(article,p.links);overview.append(article);});
links(section(root,"Akses pembelajaran","Informasi akses kelas dan mekanisme pengumpulan proyek disampaikan oleh konsultan program."),[["Nyalanesia / Nyalaakademi","https://nyalanesia.id/"]]);
}
contact(root);
}
globalThis.SLNMaterials=Object.freeze({has:(id,menu)=>Boolean(data[id])&&ids.has(menu),render});
})();