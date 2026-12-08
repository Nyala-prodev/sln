(() => {
"use strict";
const data=globalThis.SLNMaterialsData;
const guides=globalThis.SLNTeacherGuides;
const editorial=globalThis.SLNEditorial;
const catalog=globalThis.SLNCourseCatalog;
const ids=new Set(["pengertian","latar-belakang-tujuan","modul-juknis","kelas","proyek","fasilitas-ketentuan","pengumpulan-proyek","dokumen-lampiran"]);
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
function renderCourses(root,id){
const c=catalog[id];
narrative(section(root,"Dari kelas menuju proyek"),[c.intro,"Bapak/Ibu dapat mengikuti kelas secara mandiri atau bersama siswa sesuai arahan konsultan. Urutan berikut adalah rekomendasi belajar, bukan syarat teknis yang mengunci kelas berikutnya. Ikuti kelas yang termasuk fasilitas paket sekolah."]);
const list=el("ol","mat-course-roadmap");let number=0;
const card=(course,extra)=>{const item=el("li","mat-course-item");const marker=el("span","mat-course-marker",extra?"＋":String(++number).padStart(2,"0"));const body=el("article","mat-course-card");const thumb=el("a","mat-course-thumb");thumb.href=course.url;thumb.target="_blank";thumb.rel="noopener noreferrer";thumb.setAttribute("aria-label","Buka kelas "+course.title);const fallback=el("div","mat-course-fallback",course.title);fallback.hidden=true;const img=el("img","");img.alt="Sampul kelas "+course.title;img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";img.addEventListener("error",()=>{img.hidden=true;fallback.hidden=false;},{once:true});img.src=course.image;thumb.append(img,fallback);const desc=el("div","mat-course-copy");desc.append(el("p","mat-kicker",extra?course.extra:"URUTAN BELAJAR "+number),el("h5","",course.title),el("p","mat-course-package","Tag paket LMS: "+course.packages),el("p","mat-course-description",course.description));links(desc,[["Buka kelas di Nyalaakademi",course.url]]);body.append(thumb,desc);item.append(marker,body);return item;};
c.courses.filter(x=>!x.extra).forEach(x=>list.append(card(x,false)));section(root,"Urutan belajar yang disarankan").append(list);
const extra=c.courses.filter(x=>x.extra);if(extra.length){const more=el("ol","mat-course-roadmap mat-course-extra");extra.forEach(x=>more.append(card(x,true)));section(root,"Kelas pengayaan","Kelas ini dapat dimanfaatkan pada tahap yang disebutkan di bawah, sesuai fasilitas sekolah.").append(more);}
if(c.note)narrative(section(root,"Catatan ketersediaan kelas"),[c.note]);
const access=section(root,"Cara mengakses kelas","Gunakan akun Nyalaakademi yang sesuai dan kode voucher apabila diperlukan. Jika fasilitas belum muncul, hubungi Salwa agar sekolah memperoleh arahan akses yang tepat.");visualFlow(access,[["Masuk ke Nyalaakademi","Gunakan akun peserta sesuai mekanisme akses yang diinformasikan konsultan."],["Pastikan fasilitas kelas","Jika diperlukan, klaim voucher yang diberikan kepada sekolah."],["Buka kelas sesuai urutan","Gunakan tautan langsung pada sampul atau judul kelas di atas."]]);links(access,[["Masuk Nyalaakademi","https://nyalaakademi.nyalanesia.id/web/login"],["Klaim voucher","https://nyalaakademi.nyalanesia.id/en/elearning/voucher"],["Kelas saya","https://nyalaakademi.nyalanesia.id/en/slides/all?my=1"]]);
}
function projectClasses(parent,id,i){const c=catalog[id];const matching=c.projectClasses[i].map(n=>c.courses.find(x=>x.id===n)).filter(Boolean);const wrap=el("div","mat-project-class");wrap.append(el("h6","mat-rule-heading","Bekal kelas yang relevan"),el("p","mat-copy","Pelajari materi berikut sesuai fasilitas paket sekolah. Daftar ini merupakan rekomendasi untuk membantu persiapan proyek."));links(wrap,matching.map(x=>[x.title,x.url]));parent.append(wrap);}
function facilityTable(parent,rows,label){
const wrap=el("div","mat-facility-scroll");wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label",label);
const table=el("table","mat-facility-table");const head=el("thead","");const header=el("tr","");["Fasilitas","Dasar","Lengkap","Optimal"].forEach(n=>{const th=el("th","",n);th.scope="col";header.append(th);});head.append(header);table.append(head);
const body=el("tbody","");rows.forEach(([name,...values])=>{const row=el("tr","");const th=el("th","",name);th.scope="row";row.append(th);values.forEach((value,i)=>{const cell=el("td",value==="Tidak tersedia"?"mat-facility-unavailable":value==="Konfirmasi"||value==="Tercantum"?"mat-facility-uncertain":"",value);cell.dataset.package=["Dasar","Lengkap","Optimal"][i];row.append(cell);});body.append(row);});table.append(body);wrap.append(table);parent.append(wrap);
}
function renderFacilities(root,id){
const f=globalThis.SLNFacilities;const a=f.areas[id];
narrative(section(root,"Kenali fasilitas sekolah Bapak/Ibu"),[a.intro,"Perbandingan berikut membantu Bapak/Ibu memahami fasilitas program sebelum menyusun rencana kegiatan. Pastikan paket sekolah sesuai dengan informasi pendaftaran atau perjanjian program. Fasilitas penghargaan tidak berarti sekolah otomatis menjadi pemenang."]);
facilityTable(section(root,"Perbandingan fasilitas "+editorial[id].name),a.rows,"Perbandingan fasilitas literasi berdasarkan paket");
narrative(section(root,"Cara membaca tabel"),[f.shared.notes,"Tidak tersedia berarti dokumen secara eksplisit mengecualikan paket tersebut atau program literasi tidak termasuk cakupan paket. Konfirmasi berarti informasi belum cukup jelas untuk menyatakan hak fasilitas."]);
const notes=section(root,"Ketentuan khusus yang perlu diperhatikan");a.notes.forEach((n,i)=>notes.append(put(el("article","mat-goal"),el("span","mat-flow-number",String(i+1)),put(el("div",""),el("p","",n)))));
visualFlow(section(root,"Cara memanfaatkan fasilitas"),a.usage);
facilityTable(section(root,"Gambaran paket SLN secara keseluruhan","Tabel ini menjelaskan fasilitas lintas literasi, bukan kuota tambahan untuk setiap bidang."),f.shared.rows,"Perbandingan umum paket SLN");
const cert=section(root,"Sertifikat, piagam dan penghargaan","Dokumen membedakan fasilitas pembelajaran dari apresiasi hasil implementasi. Ikuti ketentuan akses kelas dan pelaporan proyek yang berlaku.");
grid(cert,[["Sertifikat kelas","Sertifikat berkaitan dengan pemanfaatan kelas di Nyalaakademi. Periksa mekanisme penyelesaian kelas pada LMS."],["Piagam Sekolah Aktif","Apresiasi implementasi literasi sekolah mengikuti ketentuan program dan pelaporan."],["Penghargaan nasional","Sekolah dapat mengikuti penilaian sesuai ketentuan. Penghargaan diberikan berdasarkan hasil penjurian, bukan otomatis karena memilih paket tertentu."]]);
}
function render(root,id,menu){
root.replaceChildren();const d=data[id];if(!d||!ids.has(menu))return;
const e=editorial[id];
const hero=el("header","mat-hero");hero.append(el("p","mat-kicker",e.name.toUpperCase()),el("h4","mat-title",menu==="pengertian"?e.headline:menu==="latar-belakang-tujuan"?"Mengapa "+e.name+" penting dikembangkan?":menu==="dokumen-lampiran"?"Dokumen dan lampiran "+e.name:menu==="pengumpulan-proyek"?"Cara mengunggah proyek "+e.name:menu==="fasilitas-ketentuan"?"Fasilitas dan ketentuan "+e.name:menu==="kelas"?"Urutan belajar "+e.name:menu==="proyek"?"Panduan praktik "+e.name:"Panduan pelaksanaan "+e.name));root.append(hero);
if(menu==="dokumen-lampiran"){
narrative(section(root,"Dokumen pendukung kegiatan"),["Bagian ini membantu Bapak/Ibu mengetahui dokumen yang diperlukan untuk menyiapkan dan melaporkan proyek. Daftar berikut mengacu pada panduan pelaksanaan. Tautan dokumen resmi belum tersedia di halaman ini; hubungi Salwa untuk memperoleh lampiran sesuai kebutuhan sekolah."]);
d.projects.forEach((p,i)=>{const s=section(root,p.title);bullets(s,guides[id][i].report);});
}else if(menu==="pengumpulan-proyek"){
narrative(section(root,"Pengumpulan hasil proyek"),["Setelah kegiatan selesai dan dokumen proyek telah disiapkan sesuai panduan, Bapak/Ibu dapat mengunggah hasil proyek melalui dashboard Nyalanesia. Gunakan akun sekolah yang memiliki akses ke proyek terkait."]);
const upload=section(root,"Lima langkah mengunggah proyek");
visualFlow(upload,[["Masuk ke nyalanesia.id","Buka situs Nyalanesia dan masuk ke akun yang digunakan untuk program sekolah."],["Buka dashboard","Masuk ke halaman Dashboard."],["Pilih literasi","Pilih "+e.name+" pada dashboard."],["Pilih proyek","Pilih proyek yang akan dilaporkan sesuai kegiatan yang telah dilaksanakan."],["Klik Unggah Proyek","Klik Unggah Proyek pada proyek yang dipilih."]]);
links(upload,[["Buka nyalanesia.id","https://nyalanesia.id/"]]);
}else if(menu==="fasilitas-ketentuan"){renderFacilities(root,id);
}else if(menu==="kelas"){renderCourses(root,id);
}else if(menu==="pengertian"){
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
narrative(section(root,"Fasilitas dan pembelajaran"),["Ketersediaan fasilitas mengikuti paket program sekolah. Buka menu Fasilitas dan Ketentuan Program untuk melihat perbandingan Dasar, Lengkap, dan Optimal, termasuk catatan jika dokumen sumber memuat informasi berbeda."]);
const roles=section(root,"Siapa yang terlibat?");
grid(roles,[["Guru koordinator","Mengatur pelaksanaan, menghubungkan tim sekolah dengan konsultan, serta mengoordinasikan pengumpulan hasil."],["Guru pendamping","Memberikan arahan, membantu pembagian kerja, mengatur batasan kegiatan dan mendampingi siswa."],["Siswa","Mengikuti pembelajaran, berkarya, bekerja sama dan merefleksikan pengalaman sesuai proyek."]]);
const overview=section(root,"Kenali proyek yang dapat dilaksanakan di sekolah Bapak/Ibu","Setiap proyek memiliki peserta dan hasil akhir yang berbeda. Bacalah keterangan berikut untuk mengetahui kegiatan yang sesuai dengan jenjang dan fasilitas sekolah. Proyek yang bersifat opsional tidak wajib dilaksanakan.");
const routes=el("div","mat-route-map");
d.projects.forEach((p,i)=>{const g=guides[id][i];const item=el("article","mat-route-card");item.append(el("p","mat-kicker","JALUR "+(i+1)),el("h5","",p.title),el("p","",g.audience),el("p","mat-route-output",p.output));routes.append(item);});overview.append(routes);
if(menu==="modul-juknis"){
narrative(section(root,"Cara menggunakan panduan ini"),["Mulailah dengan membaca gambaran program dan fasilitas sekolah. Menu Kelas menunjukkan urutan pembelajaran yang disarankan. Setelah memperoleh bekal, buka menu Proyek untuk membaca instruksi pelaksanaan secara lengkap, termasuk contoh, pembagian tugas, ketentuan teknis dan persiapan pelaporan."]);
d.projects.forEach((p,i)=>{const article=el("article","mat-project");article.append(el("h5","mat-project-title",p.title));visualFlow(article,p.steps.map(([name,desc])=>[name,desc]));if(p.rules.length){const dl=el("dl","mat-rules");p.rules.forEach(([name,desc])=>dl.append(put(el("div",""),el("dt","",name),el("dd","",desc))));article.append(dl);}overview.append(article);});
}else{
d.projects.forEach((p,i)=>{
const g=guides[id][i];const article=el("article","mat-project");
article.append(el("p","mat-kicker","JALUR "+String(i+1).padStart(2,"0")),el("h5","mat-project-title",p.title),el("p","mat-audience",g.audience));
article.append(put(el("div","mat-output"),el("span","mat-kicker","HASIL AKHIR PROGRAM"),el("p","",p.output)));projectClasses(article,id,i);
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
}
links(section(root,"Akses pembelajaran","Informasi akses kelas dan mekanisme pengumpulan proyek disampaikan oleh konsultan program."),[["Nyalanesia / Nyalaakademi","https://nyalanesia.id/"]]);
}
contact(root);
}
globalThis.SLNMaterials=Object.freeze({has:(id,menu)=>Boolean(data[id])&&ids.has(menu),render});
})();