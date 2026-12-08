(() => {
"use strict";
const data=globalThis.SLNMaterialsData;
const guides=globalThis.SLNTeacherGuides;
const editorial=globalThis.SLNEditorial;
const ids=new Set(["pengertian","latar-belakang-tujuan","modul-juknis"]);
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;};
const put=(p,...children)=>{p.append(...children);return p;};
const section=(parent,title,intro)=>{const x=el("section","mat-section");x.append(el("h4","mat-heading",title));if(intro)x.append(el("p","mat-copy",intro));parent.append(x);return x;};
const grid=(parent,items)=>{const g=el("div","mat-grid");items.forEach(([a,b])=>g.append(put(el("article","mat-tile"),el("h5","",a),el("p","",b))));parent.append(g);};
const bullets=(parent,items)=>{const ul=el("ul","mat-list");items.forEach(t=>ul.append(el("li","",t)));parent.append(ul);};
const links=(parent,items)=>{if(!items.length)return;const wrap=el("div","mat-links");items.forEach(([label,url])=>{const a=el("a","mat-link",label+" ↗");a.href=url;a.target="_blank";a.rel="noopener noreferrer";wrap.append(a);});parent.append(wrap);};
const contact=parent=>{const x=section(parent,"Butuh arahan lebih lanjut?","Salwa, Konsultan Program SLN, dapat membantu sekolah memahami fasilitas, akses pelatihan, ketentuan proyek dan mekanisme pelaporan.");links(x,[["Hubungi Salwa via WhatsApp","https://wa.me/6281391499745"]]);};
const narrative=(parent,paragraphs)=>{const block=el("div","mat-narrative");paragraphs.forEach(p=>block.append(el("p","",p)));parent.append(block);};
const drawing=(parent,id,key,caption)=>{const source=globalThis.SLNIllustrations[id]?.[key];if(!source)return;const fig=el("figure","mat-drawing");const image=el("div","mat-svg");image.innerHTML=source;fig.append(image,el("figcaption","",caption));parent.append(fig);};
const visualFlow=(parent,steps)=>{const list=el("ol","mat-visual-flow");steps.forEach(([title,desc],i)=>list.append(put(el("li",""),el("span","mat-flow-number",String(i+1)),put(el("div",""),el("strong","",title),el("p","",desc)))));parent.append(list);};
function render(root,id,menu){
root.replaceChildren();const d=data[id];if(!d||!ids.has(menu))return;
const e=editorial[id];
const hero=el("header","mat-hero");hero.append(el("p","mat-kicker",e.name.toUpperCase()),el("h4","mat-title",menu==="pengertian"?e.headline:menu==="latar-belakang-tujuan"?"Mengapa "+e.name+" penting dikembangkan?":"Panduan pelaksanaan "+e.name));root.append(hero);
if(menu==="pengertian"){
drawing(root,id,"concept","Ilustrasi konsep pembelajaran, bukan dokumentasi peserta.");
narrative(section(root,"Memahami "+e.name),e.intro);
grid(section(root,"Kemampuan yang dikembangkan"),d.concepts);
narrative(section(root,"Contoh kegiatan bersama siswa"),[e.practice]);
visualFlow(section(root,"Dari pembelajaran menuju karya"),e.visual);
}else if(menu==="latar-belakang-tujuan"){
narrative(section(root,"Latar belakang"),e.background);
visualFlow(section(root,"Bagaimana kegiatan membangun kompetensi siswa?"),e.visual);
const goal=section(root,"Tujuan pembelajaran","Melalui program ini, Bapak/Ibu Guru dapat membantu siswa mengembangkan kemampuan berikut.");e.goals.forEach(([title,desc],i)=>goal.append(put(el("article","mat-goal"),el("span","mat-flow-number",String(i+1)),put(el("div",""),el("h5","",title),el("p","",desc)))));
grid(section(root,"Manfaat bagi warga sekolah"),d.benefits.map((x,i)=>[["Siswa","Guru","Sekolah"][i],x]));
}else{
narrative(section(root,"Sebelum Bapak/Ibu memulai"),[e.bridge]);
drawing(root,id,"concept","Gambaran kegiatan dan hasil pembelajaran.");
visualFlow(section(root,"Gambaran perjalanan program"),e.visual);
grid(section(root,"Fasilitas dan pembelajaran","Ketersediaan fasilitas mengikuti paket program sekolah."),d.facilities);
const roles=section(root,"Siapa yang terlibat?");
grid(roles,[["Guru koordinator","Mengatur pelaksanaan, menghubungkan tim sekolah dengan konsultan, serta mengoordinasikan pengumpulan hasil."],["Guru pendamping","Memberikan arahan, membantu pembagian kerja, mengatur batasan kegiatan dan mendampingi siswa."],["Siswa","Mengikuti pembelajaran, berkarya, bekerja sama dan merefleksikan pengalaman sesuai proyek."]]);
const overview=section(root,"Kenali proyek yang dapat dilaksanakan di sekolah Bapak/Ibu","Setiap proyek memiliki peserta dan hasil akhir yang berbeda. Bacalah keterangan berikut untuk mengetahui kegiatan yang sesuai dengan jenjang dan fasilitas sekolah. Proyek yang bersifat opsional tidak wajib dilaksanakan.");
const routes=el("div","mat-route-map");
d.projects.forEach((p,i)=>{const g=guides[id][i];const item=el("article","mat-route-card");item.append(el("p","mat-kicker","JALUR "+(i+1)),el("h5","",p.title),el("p","",g.audience),el("p","mat-route-output",p.output));routes.append(item);});overview.append(routes);
d.projects.forEach((p,i)=>{
const g=guides[id][i];const article=el("article","mat-project");
article.append(el("p","mat-kicker","JALUR "+String(i+1).padStart(2,"0")),el("h5","mat-project-title",p.title),el("p","mat-audience",g.audience));
article.append(put(el("div","mat-output"),el("span","mat-kicker","HASIL AKHIR PROGRAM"),el("p","",p.output)));
const sample=put(el("figure","mat-sample"),el("figcaption","mat-kicker","CONTOH ILUSTRATIF — BUKAN KETENTUAN WAJIB"));
const visual=el("div","mat-sample-visual");g.example.forEach((x,j)=>visual.append(put(el("div","mat-sample-row"),el("span","mat-sample-index",String(j+1).padStart(2,"0")),el("span","",x))));sample.append(visual);article.append(sample);drawing(article,id,"project"+i,"Sketsa contoh hasil kegiatan. Bukan format baku atau dokumentasi resmi.");
article.append(el("h6","mat-rule-heading","Sebelum memulai"));bullets(article,g.prep);
article.append(el("h6","mat-rule-heading","Peta perjalanan"));
const flow=el("ol","mat-flow");p.steps.forEach(([name],j)=>{const item=el("li","");item.append(el("span","mat-flow-number",String(j+1)),el("span","",name));flow.append(item);});article.append(flow);
article.append(el("h6","mat-rule-heading","Panduan langkah demi langkah"));
const timeline=el("ol","mat-timeline");p.steps.forEach(([name,desc],j)=>{const [actor,why,actions,result]=g.detail[j];const body=el("div","mat-step-body");body.append(el("h6","",name),el("p","mat-actor","Pelaksana: "+actor),el("p","mat-why",why));const ol=el("ol","mat-actions");actions.forEach(a=>ol.append(el("li","",a)));body.append(ol,put(el("div","mat-step-result"),el("strong","","Hasil tahap ini"),el("p","",result)));const item=el("li","mat-step");item.append(el("span","mat-step-number",String(j+1).padStart(2,"0")),body);timeline.append(item);});article.append(timeline);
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