(() => {
"use strict";
const data=globalThis.SLNMaterialsData;
const guides=globalThis.SLNTeacherGuides;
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
const practice=section(root,"Contoh penerapan di sekolah","Contoh berikut bersifat ilustratif dan dapat disesuaikan dengan kondisi sekolah.");guides[id].forEach((g,i)=>{const x=el("article","mat-tile");x.append(el("h5","",d.projects[i].title));bullets(x,g.example);practice.append(x);});
}else if(menu==="latar-belakang-tujuan"){
bullets(section(root,"Tujuan pembelajaran"),d.goals);
grid(section(root,"Manfaat bagi warga sekolah"),d.benefits.map((x,i)=>[["Siswa","Guru","Sekolah"][i],x]));
const outcome=section(root,"Bagaimana tujuan menjadi kegiatan nyata?","Guru menghubungkan kompetensi dengan proyek sesuai jalur sekolah.");grid(outcome,d.projects.map(p=>[p.title,p.output]));
}else{
grid(section(root,"Fasilitas dan pembelajaran","Ketersediaan fasilitas mengikuti paket program sekolah."),d.facilities);
const roles=section(root,"Siapa yang terlibat?");
grid(roles,[["Guru koordinator","Mengatur pelaksanaan, menghubungkan tim sekolah dengan konsultan, serta mengoordinasikan pengumpulan hasil."],["Guru pendamping","Memberikan arahan, membantu pembagian kerja, mengatur batasan kegiatan dan mendampingi siswa."],["Siswa","Mengikuti pembelajaran, berkarya, bekerja sama dan merefleksikan pengalaman sesuai proyek."]]);
const overview=section(root,"Pilih jalur yang sesuai dengan sekolah","Baca keterangan peserta dan hasil akhir sebelum mulai. Jalur opsional tidak wajib dijalankan.");
const routes=el("div","mat-route-map");
d.projects.forEach((p,i)=>{const g=guides[id][i];const item=el("article","mat-route-card");item.append(el("p","mat-kicker","JALUR "+(i+1)),el("h5","",p.title),el("p","",g.audience),el("p","mat-route-output",p.output));routes.append(item);});overview.append(routes);
d.projects.forEach((p,i)=>{
const g=guides[id][i];const article=el("article","mat-project");
article.append(el("p","mat-kicker","JALUR "+String(i+1).padStart(2,"0")),el("h5","mat-project-title",p.title),el("p","mat-audience",g.audience));
article.append(put(el("div","mat-output"),el("span","mat-kicker","HASIL AKHIR PROGRAM"),el("p","",p.output)));
const sample=put(el("figure","mat-sample"),el("figcaption","mat-kicker","CONTOH ILUSTRATIF — BUKAN KETENTUAN WAJIB"));
const visual=el("div","mat-sample-visual");g.example.forEach((x,j)=>visual.append(put(el("div","mat-sample-row"),el("span","mat-sample-index",String(j+1).padStart(2,"0")),el("span","",x))));sample.append(visual);article.append(sample);
article.append(el("h6","mat-rule-heading","Sebelum memulai"));bullets(article,g.prep);
article.append(el("h6","mat-rule-heading","Peta perjalanan"));
const flow=el("ol","mat-flow");p.steps.forEach(([name],j)=>{const item=el("li","");item.append(el("span","mat-flow-number",String(j+1)),el("span","",name));flow.append(item);});article.append(flow);
article.append(el("h6","mat-rule-heading","Panduan langkah demi langkah"));
const timeline=el("ol","mat-timeline");p.steps.forEach(([name,desc],j)=>{const [actor,why,actions,result]=g.detail[j];const body=el("div","mat-step-body");body.append(el("h6","",name),el("p","mat-actor","Pelaksana: "+actor),el("p","mat-why",why),el("p","mat-context",desc));const ol=el("ol","mat-actions");actions.forEach(a=>ol.append(el("li","",a)));body.append(ol,put(el("div","mat-step-result"),el("strong","","Hasil tahap ini"),el("p","",result)));const item=el("li","mat-step");item.append(el("span","mat-step-number",String(j+1).padStart(2,"0")),body);timeline.append(item);});article.append(timeline);
if(p.rules.length){article.append(el("h6","mat-rule-heading","Ketentuan teknis program"));const dl=el("dl","mat-rules");p.rules.forEach(([name,desc])=>dl.append(put(el("div",""),el("dt","",name),el("dd","",desc))));article.append(dl);}
article.append(el("h6","mat-rule-heading","Informasi dan hasil yang perlu disiapkan untuk pelaporan"));bullets(article,g.report);
article.append(el("p","mat-report-note","Ikuti mekanisme pelaporan yang diinformasikan konsultan program. Jangan mengirim data pribadi peserta melalui kanal publik."));
article.append(el("h6","mat-rule-heading","Pertanyaan yang sering diajukan"));const faq=el("dl","mat-faq");g.faq.forEach(([q,a])=>faq.append(put(el("div",""),el("dt","",q),el("dd","",a))));article.append(faq);
links(article,p.links);overview.append(article);});
links(section(root,"Akses pembelajaran","Informasi akses kelas dan mekanisme pengumpulan proyek disampaikan oleh konsultan program."),[["Nyalanesia / Nyalaakademi","https://nyalanesia.id/"]]);
}
contact(root);
}
globalThis.SLNMaterials=Object.freeze({has:(id,menu)=>Boolean(data[id])&&ids.has(menu),render});
})();