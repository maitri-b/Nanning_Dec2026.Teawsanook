(function(){
"use strict";
var I=function(n){return "img/"+n+".jpg"};
var SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
var ICON={
  home:SV+'<path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  bed:SV+'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
  arr:SV.replace('1.8','2')+'<path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  plane:SV.replace('1.8','1.7')+'<path d="M2 13l8-2-3-7h2l6 6 6-1c1 0 2 .8 2 1.5s-1 1.5-2 1.5l-6-1-6 6H7l3-7-8-2z"/></svg>',
  lock:SV+'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  chk:SV+'<path d="M4 6l2 2 3-3.5M4 13l2 2 3-3.5M4 20l2 2 3-3.5M13 7h7M13 14h7M13 21h7" transform="translate(0 -2)"/></svg>',
  star:SV+'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>'
};
function pics(list,mode){
  if(!list||!list.length)return "";
  var m=mode||(list.length==1?"one":list.length==2?"two":"grid");
  return '<div class="pics '+m+'">'+list.map(function(x){return '<div class="pf"><img src="'+I(x[0])+'" alt="'+x[1]+'" loading="lazy" decoding="async"></div>'}).join("")+'</div>';
}
function chips(a){return a&&a.length?'<div class="chips">'+a.map(function(t){return "<span>"+t+"</span>"}).join("")+"</div>":""}
function item(o){
  var h='<div class="item">';
  if(o.time)h+='<span class="time">'+o.time+'</span><br>';
  h+='<h3>'+(o.tag?'<span class="tag '+(o.tagc||"")+'">'+o.tag+'</span>':"")+o.name+'</h3>';
  (o.p||[]).forEach(function(t){h+='<p>'+t+'</p>'});
  h+=chips(o.chips);
  if(o.note)h+='<div class="note">'+o.note+'</div>';
  if(o.link)h+='<a class="btn ghost small" href="'+o.link[0]+'">'+o.link[1]+' '+ICON.arr+'</a>';
  h+=pics(o.pics,o.pm);
  return h+'</div>';
}
/* ---- hotels: one per night ---- */
var HOTELS=[
 {id:"hotel1",night:1,nightDate:"18 ธ.ค.",name:"Delphi Sky HOTEL Nanning",city:"หนานหนิง",stars:5,photo:null,
  stay:["คืนวันที่ 18 ธ.ค. · เดินทางถึงที่พักหลังเที่ยงคืน (สนามบินหนานหนิงถึง 00:40 น. ของวันที่ 19 ธ.ค.)","รับประทานอาหารเช้าที่ห้องอาหารโรงแรมในวันที่ 19 ธ.ค."]},
 {id:"hotel2",night:2,nightDate:"19 ธ.ค.",name:"Argyle Grand Hotel Chong Zuo",city:"เมืองฉงจั่ว",stars:5,photo:null,col:"h2",
  stay:["คืนวันที่ 19 ธ.ค. · ย้ายจากหนานหนิงมาพักที่เมืองฉงจั่ว","รับประทานอาหารเช้าที่ห้องอาหารโรงแรมในวันที่ 20 ธ.ค."]},
 {id:"hotel3",night:3,nightDate:"20 ธ.ค.",name:"Four Points By Sheraton Nanning",city:"หนานหนิง",stars:5,photo:null,col:"h3",
  stay:["คืนวันที่ 20 ธ.ค. · กลับมาพักที่หนานหนิง","รับประทานอาหารเช้าที่ห้องอาหารโรงแรมในวันที่ 21 ธ.ค. ก่อนเดินทางไปสนามบิน"]}
];
function stars(n){var s="";for(var i=0;i<n;i++)s+="★";return s}
function stayCard(n){
  var x=HOTELS[n-1];
  return {name:"คืนนี้พักที่ "+x.name,tag:"ที่พัก",tagc:"opt",p:[x.city+" · โรงแรมระดับ "+x.stars+" ดาว"],link:["#/"+x.id,"ดูข้อมูลที่พัก"]};
}
var DAYS=[
{n:1,dow:"ศุกร์",date:"18 ธ.ค. 2569",hero:null,title:"นัดพบกันที่สนามบิน · ออกเดินทางสู่หนานหนิง",toc:"นัดพบกัน 18:30 · GX8908 ออก 21:30",items:[
 {time:"18:30",name:"นัดพบกันที่สนามบินสุวรรณภูมิ",p:["อาคารผู้โดยสารระหว่างประเทศ ชั้น 4 ประตู 10 เคาน์เตอร์สายการบิน Guangxi Beibu Gulf Airlines (GX) มีเจ้าหน้าที่คอยต้อนรับและดูแลการเช็กอินพร้อมตรวจเอกสารการเดินทาง"],note:"อย่าลืมพาสปอร์ต · ให้ยึดเวลานัดหมายตามใบเตรียมตัวฉบับนี้"},
 {time:"ก่อนออกเดินทาง",name:"เช็กอินและโหลดสัมภาระ",p:["กระเป๋าโหลดใต้ท้องเครื่องคนละ 1 ใบ ตามน้ำหนักที่สายการบินกำหนด"]},
 {time:"21:30",name:"ออกเดินทางสู่เมืองหนานหนิง",p:["สายการบิน Guangxi Beibu Gulf Airlines (GX) เที่ยวบิน GX8908 ใช้เวลาบินประมาณ 2 ชั่วโมง 10 นาที ไม่มีบริการอาหารบนเครื่องบิน"],chips:["GX8908","BKK → NNG"]},
 {time:"00:40 · เช้ามืดวันที่ 19 ธ.ค.",name:"ถึงสนามบินหนานหนิง",p:["ผ่านพิธีการตรวจคนเข้าเมือง รับสัมภาระ แล้วเดินทางเข้าที่พัก เวลาที่จีนเร็วกว่าไทย 1 ชั่วโมง โปรดปรับนาฬิกาให้ตรงกับเวลาท้องถิ่น"]},
 stayCard(1)
]},
{n:2,dow:"เสาร์",date:"19 ธ.ค. 2569",hero:"w4h",title:"เมืองฉงจั่ว · น้ำตกเต๋อเทียน · ถ้ำน้ำแข็งหลงกง · เมืองโบราณไท่ผิง",toc:"น้ำตกเต๋อเทียน · ถ้ำหลงกง · ย้ายพักเมืองฉงจั่ว",items:[
 {name:"อาหารเช้าที่โรงแรม",tag:"อาหารเช้า",tagc:"meal",p:["รับประทานอาหารเช้า ณ ห้องอาหารโรงแรม จากนั้นเดินทางสู่เมืองฉงจั่ว เขตปกครองตนเองกว่างซีจ้วง เมืองชายแดนจีน–เวียดนามที่เป็นถิ่นฐานสำคัญของชาวจ้วง"]},
 {name:"น้ำตกเต๋อเทียน (Detian Falls)",p:["น้ำตกข้ามพรมแดนที่ใหญ่ที่สุดในเอเชีย ฝั่งเวียดนามเรียกว่าน้ำตกบ้านเสียก (Bản Giốc) น้ำไหลลดหลั่นลงมา 3 ระดับ มีภูเขาหินปูนสีเขียวและแม่น้ำกุ้ยชุนล้อมรอบ ให้เวลาเดินชมและถ่ายรูป"],pics:[["w4","น้ำตกเต๋อเทียน"]]},
 {name:"ร้านกาแฟน้ำตกเต๋อเทียน",p:["แวะนั่งพักจิบเครื่องดื่ม ชมน้ำตกเป็นฉากหลัง"]},
 {name:"อาหารกลางวัน",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารกลางวัน ณ ภัตตาคาร"]},
 {name:"ถ้ำน้ำแข็งหลงกง",p:["ถ้ำหินปูนธรรมชาติที่มีหินงอกหินย้อยหลายรูปทรง ประดับไฟหลากสี ภายในมีประติมากรรมน้ำแข็งและหิมะจำลองให้ชม","จากนั้นเดินทางกลับเข้าเมืองฉงจั่ว ใช้เวลาประมาณ 1.5 ชั่วโมง"],pics:[["w5","ถ้ำน้ำแข็งหลงกง"]]},
 {name:"อาหารเย็น",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารเย็น ณ ภัตตาคาร"]},
 {name:"เมืองโบราณไท่ผิง (Taiping Ancient City)",p:["เมืองเก่าริมแม่น้ำที่มีประวัติย้อนไปถึงสมัยราชวงศ์หมิงและชิง สถาปัตยกรรมจีนโบราณ ช่วงกลางคืนเปิดไฟสวยงามสะท้อนผืนน้ำ มีอาหารท้องถิ่นให้ชิม"],pics:[["w6","เมืองโบราณไท่ผิง"]]},
 stayCard(2)
]},
{n:3,dow:"อาทิตย์",date:"20 ธ.ค. 2569",hero:"w7",title:"เขาชิงซิ่ว · ถนนสามตรอกสองซอย · ท่าเรือถิงจื่อ",toc:"เขาชิงซิ่ว · POP MART · ย้ายพักหนานหนิง",items:[
 {name:"อาหารเช้าที่โรงแรม",tag:"อาหารเช้า",tagc:"meal",p:["รับประทานอาหารเช้า ณ ห้องอาหารโรงแรม จากนั้นเดินทางกลับเข้าเมืองหนานหนิง"]},
 {name:"เขาชิงซิ่ว (Qingxiu Mountain)",p:["แหล่งท่องเที่ยวระดับ 5A กลางเมืองหนานหนิง มีชื่อเสียงมาตั้งแต่สมัยราชวงศ์ถังและซ่ง ร่มรื่นด้วยป่าไม้"],pics:[["w7","เขาชิงซิ่ว"]]},
 {name:"อาหารกลางวัน",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารกลางวัน ณ ภัตตาคาร"]},
 {name:"ศาลเจ้าแม่กวนอิมพันกร",p:["สักการะรูปแกะสลักเจ้าแม่กวนอิมจากไม้จันทน์หอม ไหว้ขอพรแล้วออกมาชมวิวหน้าศาลเจ้า มองเห็นเมืองหนานหนิงได้รอบ 360 องศา"]},
 {name:"สวนดอกไม้ 4 ฤดู (Four Seasons Flower Garden)",p:["สวนรวบรวมพรรณไม้จากทั่วโลก หมุนเวียนดอกไม้ตามฤดูกาลตลอดปี รวมค่ารถกอล์ฟในสวนแล้ว"],pics:[["w8","สวนดอกไม้ 4 ฤดู"]]},
 {name:"อาหารเย็น",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารเย็น ณ ภัตตาคาร"]},
 {name:"ถนนสามตรอกสองซอย (Sanjie Liangxiang)",p:["อิสระเดินเล่นช้อปปิ้งในย่านเก่ากลางเมืองหนานหนิง อาคารสไตล์ชิโน-โปรตุกีสและบ้านเก่าสมัยหมิง–ชิง มีสตรีทฟู้ด เช่น ก๋วยเตี๋ยวหลัวซือเฝิน ของฝาก งานแฮนด์เมด และร้าน POP MART สำหรับคนชอบอาร์ตทอย"],tag:"อิสระ",tagc:"opt",pics:[["w9","ถนนสามตรอกสองซอย"]]},
 {name:"ท่าเรือถิงจื่อ (Tingzi Wharf)",p:["เช็กอินจุดเที่ยวกลางคืนริมแม่น้ำหยงเจียง ตกแต่งสไตล์ยุโรป ไฟสวย เดินเล่นถ่ายรูปได้ตามอัธยาศัย"],pics:[["w10","ท่าเรือถิงจื่อ"]]},
 stayCard(3)
]},
{n:4,dow:"จันทร์",date:"21 ธ.ค. 2569",hero:"w12",title:"เมืองโบราณเซียงซือ · ทะเลสาบหมิงเยว่ · เดินทางกลับ",toc:"เซียงซือ · หมิงเยว่ · GX8907 ออก 19:10",items:[
 {name:"อาหารเช้าที่โรงแรม",tag:"อาหารเช้า",tagc:"meal",p:["รับประทานอาหารเช้า ณ ห้องอาหารโรงแรม"]},
 {name:"เมืองโบราณเซียงซือ (Xiangsi Ancient Town)",p:["เมืองเก่าสไตล์ชนเผ่าจ้วง บ้านไม้ริมน้ำ สะพานหิน และตรอกเล็กๆ ให้เดินเล่นถ่ายรูป มีงานหัตถกรรม อาหารพื้นบ้าน และขนมโบราณให้ชิม"],pics:[["w11","เมืองโบราณเซียงซือ"]]},
 {name:"อาหารกลางวัน",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารกลางวัน ณ ภัตตาคาร"]},
 {name:"หมู่บ้านสไตล์ยุโรป ทะเลสาบหมิงเยว่ (Mingyue Lake European Town)",p:["ปราสาทและอาคารสีสดเรียงรายริมทะเลสาบ เดินเล่นถ่ายรูปได้ทั่วบริเวณ"],pics:[["w12","หมู่บ้านสไตล์ยุโรป ทะเลสาบหมิงเยว่"]]},
 {name:"เดินทางไปสนามบินหนานหนิง",p:["อาหารเย็นไม่รวมในโปรแกรม"],tag:"อิสระ",tagc:"opt"},
 {time:"19:10",name:"ออกเดินทางกลับกรุงเทพฯ",p:["Guangxi Beibu Gulf Airlines (GX) เที่ยวบิน GX8907 ไม่มีบริการอาหารบนเครื่องบิน ถึงสุวรรณภูมิ 20:30 น."],chips:["GX8907","NNG → BKK"]}
]}
];
var TITLE="หนานหนิง · ฉงจั่ว 4 วัน 3 คืน";
var ORDER=["home","trip","day1","day2","day3","day4","hotel1","hotel2","hotel3","prep","end","tl"];
var NAMES={home:"สารบัญ",trip:"ข้อมูลทริป",day1:"18 ธ.ค.",day2:"19 ธ.ค.",day3:"20 ธ.ค.",day4:"21 ธ.ค.",hotel1:"ที่พักคืนที่ 1",hotel2:"ที่พักคืนที่ 2",hotel3:"ที่พักคืนที่ 3",prep:"เตรียมตัว",end:"ติดต่อทีมงาน",tl:"TL Login"};
function pn(id){
  var i=ORDER.indexOf(id),p=ORDER[i-1],n=ORDER[i+1]=="tl"?null:ORDER[i+1],h='<div class="wrap pn">';
  if(p)h+='<a class="btn ghost" href="#/'+p+'"><span><small>ก่อนหน้า</small>'+NAMES[p]+'</span></a>';
  if(n)h+='<a class="btn" href="#/'+n+'"><span><small>ถัดไป</small>'+NAMES[n]+'</span>'+ICON.arr+'</a>';
  return h+"</div>";
}
function dayPage(d){
  var h='<section class="hero'+(d.hero?'':' plain')+'">'+(d.hero?'<img src="'+I(d.hero)+'" alt="">':'')+'<div class="wrap"><div class="dn"><small>DAY</small>0'+d.n+'</div><h1>'+d.title.split(' · ').map(function(t){return t.length<24?'<span class="nw">'+t+'</span>':t}).join(' · ')+'</h1><div class="dt">'+d.dow+' · '+d.date+'</div></div></section>';
  h+='<div class="wrap tl">'+d.items.map(item).join("")+'</div>'+pn("day"+d.n);
  return h;
}
function nightsStrip(){
  var h='<div class="nights">';
  HOTELS.forEach(function(x,i){
    h+='<a class="nt" href="#/'+x.id+'"><span class="nn"><small>คืนที่</small>'+x.night+'</span><span class="nb"><em>'+x.nightDate+' · '+x.city+'</em><b>'+x.name+'</b><i>'+stars(x.stars)+'</i></span><span class="ar">'+ICON.arr+'</span></a>';
    if(i<HOTELS.length-1)h+='<div class="nmove">ย้ายที่พัก'+(HOTELS[i+1].city===x.city?'':' · เดินทางไป'+HOTELS[i+1].city)+'</div>';
  });
  return h+'</div>';
}
function home(){
  var h='<section class="cover"><img class="bg" src="'+I("w7")+'" alt=""><div class="cover-top"><div class="wrap"><div class="ktop"><span class="kick">18 – 21 DEC 2026</span><span class="kick">คณะส่วนตัว · หนานหนิง</span></div><a class="tlbtn" href="#/tl" aria-label="TL Login สำหรับหัวหน้าทัวร์">'+ICON.lock+'<span>TL Login</span></a></div></div>';
  h+='<div class="wrap"><div class="kick">NANNING · CHONGZUO · 4 DAYS 3 NIGHTS</div><h1>หนานหนิง <em>ฉงจั่ว</em><br>4 วัน 3 คืน</h1><p class="sub">น้ำตกเต๋อเทียน ถ้ำน้ำแข็งหลงกง เมืองโบราณไท่ผิง เขาชิงซิ่ว ถนนสามตรอกสองซอย เมืองโบราณเซียงซือ และทะเลสาบหมิงเยว่</p>';
  h+='<div class="facts"><span>18 – 21 ธ.ค. 2569</span><span>กรุงเทพฯ ⇄ หนานหนิง</span><span>Guangxi Beibu Gulf Airlines</span></div><a class="btn" href="#/trip">เริ่มดูข้อมูลทริป '+ICON.arr+'</a></div></section>';
  h+='<section class="toc"><div class="wrap"><div class="sec-k">Itinerary</div><h2 class="big">สารบัญการเดินทาง</h2><ul>';
  h+='<li><a href="#/trip"><span class="no"><small>INFO</small>00</span><span class="t">ข้อมูลทริปและเที่ยวบิน</span><span class="d">นัดพบกัน 18:30 · GX8908 / GX8907 · ผู้ประสานงาน</span><span class="ar">'+ICON.arr+'</span></a></li>';
  DAYS.forEach(function(d){h+='<li><a href="#/day'+d.n+'"><span class="no"><small>'+d.dow+' '+d.date.split(" ")[0]+'</small>0'+d.n+'</span><span class="t">'+d.title+'</span><span class="d">'+d.toc+'</span><span class="ar">'+ICON.arr+'</span></a></li>'});
  h+='<li><a href="#/prep"><span class="no"><small>PREP</small>'+ICON.chk.replace("<svg","<svg style=\"width:30px;height:30px\"")+'</span><span class="t">เตรียมตัวก่อนเดินทาง</span><span class="d">เช็กลิสต์ · เอกสารเข้าจีน · ของห้ามเข้าจีน · อากาศ · เงิน · ซิม</span><span class="ar">'+ICON.arr+'</span></a></li>';
  h+='</ul></div></section>';
  h+='<section class="stays"><div class="wrap"><div class="sec-k">Where we stay</div><h2 class="big">ที่พักแต่ละคืน</h2><p class="rnote">3 คืน 3 โรงแรม · เปลี่ยนที่พักทุกคืน</p>'+nightsStrip()+'</div></section>';
  h+=roster();
  return h;
}
var ROSTER=[[1,"คุณวีรวรรณ สุภาษิต"],[2,"คุณสมศักดิ์ กุญชรยาคง"],[3,"คุณนาฎยา แจ็คแมน"],[4,"คุณภาวินี สินสมุทร"],[5,"คุณสฤษดิ์พรรณ จันทร์ละออ"],[6,"คุณวัชราภรณ์ ศรีวรนันทน์"],[7,"คุณพัชรี โรจน์แก้ว"],[8,"คุณวนิดา ขุมทอง"],[9,"คุณพจมาน อินทุเศรษฐ"],[10,"คุณสมใจ สัมมา"],[11,"คุณฐิมพร กลิ่นทอง"],[12,"คุณมานะฉัตร นาที"],[13,"คุณสุวรรณา นาที"],[14,"คุณณัฏฐิรา นาที"],[15,"คุณศิรพงศ์ นาที"],[16,"คุณพักตร์พริ้ง ลิมปิชาติ"],[17,"คุณไมตรี ลิมปิชาติ"],[18,"คุณมณฑิตา ลิมปิชาติ"],[19,"คุณไมตรี บุญกิจรุ่งไพศาล"]];
function roster(){
  var h='<section class="roster"><div class="wrap"><div class="sec-k">Travellers</div><h2 class="big">ทำเนียบผู้ร่วมเดินทาง</h2><p class="rnote">เลข Tag เป็นเลขเดียวกับ Tag กระเป๋า</p><ol class="rl">';
  ROSTER.forEach(function(r){h+='<li><span class="rtag">'+r[0]+'</span><span class="rname">'+r[1]+(r[0]===19?' <em>หัวหน้าทัวร์</em>':'')+'</span></li>'});
  return h+'</ol></div></section>';
}
function trip(){
  var h='<div class="wrap block"><div class="sec-k">Trip info</div><h2 class="big">ข้อมูลทริป</h2>';
  h+='<div class="meet"><div class="mk">นัดพบกันเวลา</div><div class="mt">18:30 น.</div><div class="md">วันศุกร์ที่ 18 ธ.ค. 2569</div><div class="mp"><b>สนามบินสุวรรณภูมิ (BKK)</b><span>อาคารผู้โดยสารระหว่างประเทศ ชั้น 4 ประตู 10 เคาน์เตอร์สายการบิน Guangxi Beibu Gulf Airlines (GX)</span></div></div>';
  h+='<div class="cardl"><div class="fn">เที่ยวบินขาไป · GX8908</div><div class="flight"><div><b>21:30</b><span>สุวรรณภูมิ (BKK)<br>18 ธ.ค.</span></div><div class="mid">'+ICON.plane+'<span class="dur">บินประมาณ<br>2 ชม. 10 นาที</span></div><div><b>00:40</b><span>สนามบินหนานหนิง (NNG)<br>19 ธ.ค. เวลาจีน</span></div></div><p style="margin-top:12px;font-size:14.5px">ไม่มีบริการอาหารบนเครื่องบิน</p></div>';
  h+='<div class="cardl"><div class="fn">เที่ยวบินขากลับ · GX8907</div><div class="flight"><div><b>19:10</b><span>สนามบินหนานหนิง (NNG)<br>21 ธ.ค.</span></div><div class="mid">'+ICON.plane+'<span class="dur">บินประมาณ<br>2 ชม. 20 นาที</span></div><div><b>20:30</b><span>สุวรรณภูมิ (BKK)<br>21 ธ.ค.</span></div></div><p style="margin-top:12px;font-size:14.5px">ไม่มีบริการอาหารบนเครื่องบิน</p></div>';
  h+='<div class="cardl"><h3>ที่พักแต่ละคืน</h3><p style="font-size:14.5px;color:var(--mute);margin:2px 0 8px">เปลี่ยนโรงแรมทุกคืน</p>'+nightsStrip()+'</div>';
  h+='<div class="cardl"><h3>ในโปรแกรมนี้รวม</h3><ul><li>ตั๋วเครื่องบิน กรุงเทพฯ – หนานหนิง – กรุงเทพฯ พร้อมภาษีสนามบินและค่าธรรมเนียมเชื้อเพลิงตามรายการ</li><li>ที่พักห้องละ 2 ท่าน ค่าพาหนะ อาหารและเครื่องดื่มตามรายการ ค่าเข้าชมสถานที่ตามรายการ</li><li>สัมภาระโหลด 1 ชิ้น ไม่เกิน 20 กก. และถือขึ้นเครื่องไม่เกิน 7 กก.</li><li>ประกันอุบัติเหตุระหว่างเดินทาง วงเงินท่านละ 3,000,000 บาท ค่ารักษาพยาบาลจากอุบัติเหตุ 500,000 บาท ตามเงื่อนไขกรมธรรม์</li><li>ทิปมัคคุเทศก์ท้องถิ่นและพนักงานขับรถ</li></ul></div>';
  h+='<div class="cardl"><h3>ไม่รวม</h3><ul><li>ค่าใช้จ่ายส่วนตัว เช่น โทรศัพท์ อาหารและเครื่องดื่มนอกรายการ</li><li>ค่าน้ำหนักสัมภาระส่วนที่เกินที่สายการบินกำหนด</li><li>ทิปหัวหน้าทัวร์ ตามความพึงพอใจ</li><li>ค่าล่องเรือชมเมืองยามค่ำคืนที่ท่าเรือถิงจื่อ</li></ul></div>';
  h+='<div class="cardl"><h3>ผู้ประสานงานและหัวหน้าทัวร์</h3><div class="ct"><div><span>ผู้ประสานงานการเดินทาง</span><b>โบ</b></div><a class="btn" href="tel:0816393791">081 639 3791</a></div><div class="ct"><div><span>หัวหน้าทัวร์</span><b>ไมค์</b></div><a class="btn" href="tel:0839048686">083 904 8686</a></div></div>';
  h+='<div class="note">รายการทัวร์อาจเปลี่ยนแปลงได้ตามสภาพอากาศ การจราจร สายการบิน หรือสถานการณ์ โดยจะคำนึงถึงประโยชน์ของผู้เดินทางเป็นหลัก · รถนำเที่ยวให้บริการได้วันละ 10 ชั่วโมงตามกฎหมาย</div></div>';
  return h+pn("trip");
}
function hotelPage(x){
  var h='<section class="hero'+(x.photo?'':' plain')+'">'+(x.photo?'<img src="'+I(x.photo)+'" alt="">':'')+'<div class="wrap"><div class="dn"><small>STAY · คืนที่</small>'+x.night+'</div><h1>'+x.name+'</h1><div class="dt">'+stars(x.stars)+' · '+x.city+' · คืนวันที่ '+x.nightDate+'</div></div></section>';
  h+='<div class="wrap block"><div class="tnav">'+HOTELS.map(function(y){return '<a href="#/'+y.id+'"'+(y===x?' class="on"':'')+'>คืนที่ '+y.night+'<small>'+y.nightDate+'</small></a>'}).join("")+'</div>';
  h+='<div class="cardl"><h3>ข้อมูลที่พัก</h3><ul>'+x.stay.map(function(t){return '<li>'+t+'</li>'}).join("")+'<li>โรงแรมระดับ '+x.stars+' ดาว ตามโปรแกรมระบุ</li><li>ห้องพักมาตรฐาน 2 ท่านต่อ 1 ห้อง</li></ul></div>';
  h+='<div class="cardl"><h3>ควรรู้เกี่ยวกับห้องพัก</h3><ul><li>บริษัทขอห้อง Non-Smoking ทุกครั้ง แต่ที่จีนยังพบกลิ่นบุหรี่ได้ หากพบ แจ้งไกด์ท้องถิ่นเพื่อเปลี่ยนห้อง</li><li>มินิบาร์ราคาสูง ซื้อของจากข้างนอกมารับประทานในห้องได้</li><li>ระวังการใช้โทรศัพท์ในห้องและช่องทีวีแบบเสียเงิน จะต้องชำระเองตอนเช็กเอาต์</li><li>ไกด์ท้องถิ่นช่วยอธิบายการใช้ทีวี แอร์ เครื่องทำน้ำอุ่น และประสานงานเมื่อมีปัญหาได้</li></ul></div>';
  if(x.col)h+='<div class="hcol"><img src="'+I(x.col)+'" alt="'+x.name+'" loading="lazy" decoding="async"></div>';
  return h+'</div>'+pn(x.id);
}
function end(){
  return '<section class="end"><div class="wrap"><img class="grp" src="img/teaw_logo.png" alt="เที่ยวสนุก ทราเวลเซ็นเตอร์ Teawsanook Travel Center" style="width:min(70vw,300px)"><div class="kick" style="margin-top:20px">NANNING · 18 – 21 DEC 2026</div><h1>'+TITLE+'</h1>'
  +'<dl class="meta"><div><dt>วันเดินทาง</dt><dd>18 – 21 ธ.ค. 2569 · 4 วัน 3 คืน</dd></div><div><dt>สายการบิน</dt><dd>Guangxi Beibu Gulf Airlines · GX8908 / GX8907</dd></div><div><dt>ที่พัก</dt><dd>3 โรงแรม · คืนละหนึ่งแห่ง</dd></div><div><dt>ผู้ประสานงาน</dt><dd>โบ · <a href="tel:0816393791">081 639 3791</a></dd></div><div><dt>หัวหน้าทัวร์</dt><dd>ไมค์ · <a href="tel:0839048686">083 904 8686</a></dd></div></dl>'
  +'<div class="site">TEAWSANOOK.COM</div><a class="btn" style="margin-top:28px" href="#/home">กลับไปสารบัญ</a></div></section>';
}
var VIEWS={tl:function(){return '<div id="tl-root"></div>'},home:home,trip:trip,end:end,day1:function(){return dayPage(DAYS[0])},day2:function(){return dayPage(DAYS[1])},day3:function(){return dayPage(DAYS[2])},day4:function(){return dayPage(DAYS[3])},hotel1:function(){return hotelPage(HOTELS[0])},hotel2:function(){return hotelPage(HOTELS[1])},hotel3:function(){return hotelPage(HOTELS[2])},prep:prep};
var root=document.getElementById("app"),tabs=document.getElementById("tabs");
ORDER.forEach(function(id){var s=document.createElement("div");s.className="page";s.id="pg-"+id;s.innerHTML=VIEWS[id]();root.appendChild(s)});
var TAB=[["home",ICON.home,"สารบัญ"],["day1","<b>18</b>","18 ธ.ค."],["day2","<b>19</b>","19 ธ.ค."],["day3","<b>20</b>","20 ธ.ค."],["day4","<b>21</b>","21 ธ.ค."],["hotel1",ICON.bed,"ที่พัก"]];
tabs.innerHTML='<div class="tabs-in">'+TAB.map(function(t){return '<a href="#/'+t[0]+'" data-t="'+t[0]+'" aria-label="'+t[2]+'">'+t[1]+'<span>'+t[2]+'</span></a>'}).join("")+"</div>";
var KEY="op26-071-chk";
try{var saved=JSON.parse(localStorage.getItem(KEY)||"{}");Array.prototype.forEach.call(document.querySelectorAll(".cl input"),function(c){c.checked=!!saved[c.getAttribute("data-k")]})}catch(e){}
document.addEventListener("change",function(e){var c=e.target;if(c.matches&&c.matches(".cl input")){try{var s=JSON.parse(localStorage.getItem(KEY)||"{}");s[c.getAttribute("data-k")]=c.checked;localStorage.setItem(KEY,JSON.stringify(s))}catch(x){}}});
function route(){
  var id=(location.hash||"").replace(/^#\/?/,"")||"home";
  if(ORDER.indexOf(id)<0)id="home";
  var tabId=({hotel2:"hotel1",hotel3:"hotel1",prep:"home",trip:"home",end:"home",tl:"home"})[id]||id;
  Array.prototype.forEach.call(document.querySelectorAll(".page"),function(p){p.classList.toggle("on",p.id==="pg-"+id)});
  Array.prototype.forEach.call(tabs.querySelectorAll("a"),function(a){a.classList.toggle("on",a.getAttribute("data-t")===tabId);if(a.classList.contains("on"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  var tt=id=="home"?"หนานหนิง · ฉงจั่ว 4 วัน 3 คืน · 18-21 ธ.ค. 2569":NAMES[id]+" · หนานหนิง 18-21 ธ.ค.";
  document.title=tt;window.scrollTo(0,0);
  if(id=="tl")tlShow();else tlHide();
}
/* ---- Pre-trip preparation page (OP26-071 Nanning). Built from team template OP26-082 Shenzhen (23 Nov 2026), updated for this trip. ---- */
function prep(){
  var B=function(t){return '<b style="font-weight:600">'+t+'</b>'};
  var CHECK=[
    ["พาสปอร์ต (ตัวจริง) อายุเหลือมากกว่า 6 เดือนนับจากวันเดินทางกลับ และมีหน้าว่างอย่างน้อย 3 หน้า","pp"],
    ["ปลั๊กแปลงอเนกประสงค์ (Universal Travel Adapter)","ad"],
    ["แจ็คเก็ตกันลมหรือเสื้อกันหนาวบาง และเสื้อแขนยาวสวมเป็นชั้นๆ","cl"],
    ["รองเท้าที่ใส่สบายและเคยใส่เดินแล้ว (ไม่ใช่คู่ใหม่)","sh"],
    ["ร่มพับหรือเสื้อกันฝน (บางวันอาจมีฝน)","um"],
    ["ยาประจำตัว พร้อมฉลากยา ใส่กระเป๋าถือขึ้นเครื่อง","md"],
    ["เด็กอายุต่ำกว่า 18 ปี: สูติบัตร (ตัวจริง สำเนา หรือภาพถ่ายในมือถือ) และหนังสือยินยอมที่ออกโดยอำเภอ/สำนักงานเขต หากพ่อแม่ไม่ได้ไปด้วยกันทั้งคู่","kd"],
    ["ไม่พกเนื้อสัตว์ ผัก ผลไม้สด หรือของสดอื่นๆ เข้าจีน","fd"],
    ["พาวเวอร์แบงก์ (ไม่เกิน 20,000 mAh มีสัญลักษณ์ CCC ไม่เกิน 2 ก้อน) ถือขึ้นเครื่อง","pb"],
    ["ของเหลวบนเครื่อง ขวดละไม่เกิน 100 มล. ใส่ถุงใสแยก","lq"],
    ["กระเป๋าโหลดไม่เกิน 20 กก. และกระเป๋าถือขึ้นเครื่องไม่เกิน 7 กก.","bg"],
    ["เมมโมรี่การ์ดหรือพื้นที่เก็บไฟล์ให้เพียงพอสำหรับถ่ายรูป","mm"],
    ["ซิมหรือแพ็กเกจโรมมิ่งสำหรับใช้อินเทอร์เน็ตที่จีน","sm"],
    ["เงินหยวน บัตรเครดิต หรือบัตรทราเวลการ์ด · ติดตั้ง TrueMoney","mn"],
    ["เก็บ QR Code บัตรขาเข้า (Arrival Card) ไว้ในมือถือ","qr"]
  ];
  var h='<div class="wrap block"><div class="sec-k">Before you go</div><h2 class="big">เตรียมตัวก่อนเดินทาง</h2>';
  h+='<div class="cardl"><h3>เช็กลิสต์ก่อนออกจากบ้าน</h3><p style="font-size:13.5px;color:var(--mute);margin-top:2px">แตะเพื่อติ๊ก ระบบจำให้ในเครื่องของท่าน</p><ul class="cl">'+CHECK.map(function(c){return '<li><label><input type="checkbox" data-k="'+c[1]+'"><span>'+c[0]+'</span></label></li>'}).join("")+'</ul></div>';

  h+='<div class="cardl"><h3>เอกสารเข้าประเทศจีน</h3><ul>'
   +'<li>'+B('หนังสือเดินทาง:')+' ต้องมีอายุเหลือมากกว่า 6 เดือนนับจากวันเดินทางกลับ และมีหน้าว่างอย่างน้อย 3 หน้า โปรดตรวจสอบก่อนเดินทาง</li>'
   +'<li>'+B('บัตรขาเข้าจีน (Arrival Card) ออนไลน์:')+' เที่ยวสนุก ทราเวลเซ็นเตอร์ดำเนินการจัดทำให้ท่านเอง เมื่อได้รับ QR Code แล้ว โปรดบันทึกไว้ในมือถือเพื่อแสดงต่อเจ้าหน้าที่ตรวจคนเข้าเมืองในวันที่เดินทางถึงหนานหนิง</li>'
   +'<li>'+B('วีซ่า:')+' ผู้ถือหนังสือเดินทางไทยเข้าจีนแบบไม่ต้องขอวีซ่าได้ตามข้อตกลงยกเว้นวีซ่าระหว่างไทยกับจีน หากมีการเปลี่ยนแปลงจะยึดตามประกาศของรัฐบาลจีน ทีมงานจะแจ้งให้ทราบ</li>'
   +'<li>เดินทางถึงหนานหนิงเวลา 00:40 น. ของวันที่ 19 ธ.ค. ควรเก็บเอกสารและโทรศัพท์ไว้ในกระเป๋าถือที่หยิบง่าย</li></ul></div>';

  h+='<div class="cardl" id="kids"><h3>เด็กและเยาวชนที่เดินทางออกนอกประเทศ</h3><p style="font-size:13.5px;color:var(--mute)">กฎของด่านตรวจคนเข้าเมือง ใช้กับเด็กสัญชาติไทยอายุต่ำกว่า 18 ปีบริบูรณ์ ทุกเส้นทางที่ออกจากประเทศไทย</p><p style="margin-top:10px">'+B('ต้องมีทุกกรณี')+'</p><ul><li>หนังสือเดินทางของเด็กที่ยังไม่หมดอายุ</li><li>สูติบัตรของเด็ก ใช้ได้ทั้งฉบับจริง สำเนา หรือภาพถ่ายอิเล็กทรอนิกส์ในมือถือ</li></ul><p style="margin-top:10px">'+B('เพิ่มตามกรณี')+'</p><ul><li>'+B('เดินทางกับพ่อและแม่ทั้งสองคน:')+' หนังสือเดินทางและสูติบัตรก็เพียงพอ</li><li>'+B('เดินทางกับพ่อหรือแม่เพียงคนเดียว:')+' ต้องมีหนังสือยินยอมจากอีกฝ่าย ที่ออกโดยหน่วยงานรัฐ และถ้าพ่อแม่ไม่ได้จดทะเบียนสมรสหรือหย่าร้างแล้ว ต้องมีเอกสารแสดงอำนาจปกครองบุตรเพิ่ม</li><li>'+B('เดินทางกับผู้แทนโดยชอบธรรมที่ศาลแต่งตั้ง:')+' ต้องมีสำเนาคำสั่งศาลแต่งตั้ง</li><li>'+B('เดินทางกับบุคคลอื่น')+' (ปู่ย่าตายาย ญาติ เพื่อน หรือหัวหน้าทัวร์): ต้องมีหนังสือยินยอมจากทั้งพ่อและแม่ (หรือผู้แทนโดยชอบธรรม) ที่ออกโดยหน่วยงานรัฐ</li></ul><p style="margin-top:10px">หนังสือยินยอมต้องทำต่อหน้าเจ้าหน้าที่ที่อำเภอ/สำนักงานเขต หรือสถานทูต และมีอายุไม่เกิน 60 วัน หนังสือที่เขียนเองไม่สามารถใช้ได้</p></div>';
  h+='<div class="note">ข้อมูลอ้างอิงจากประกาศของด่านตรวจคนเข้าเมืองท่าอากาศยานสุวรรณภูมิ (3 ส.ค. 2569) และการแถลงของสำนักงานตรวจคนเข้าเมือง (4 พ.ย. 2569) ตามที่สื่อรายงาน ข้อกำหนดอาจปรับเปลี่ยน ก่อนเดินทางควรสอบถามที่อำเภอ/สำนักงานเขต หรือเจ้าหน้าที่เที่ยวสนุก ทราเวลเซ็นเตอร์ เพื่อยืนยันเอกสารของแต่ละครอบครัว</div>';

  h+='<div class="cardl"><h3>ห้ามนำเนื้อสัตว์ ผัก และผลไม้สดเข้าประเทศจีน</h3><p>ศุลกากรจีนห้ามพกหรือฝากส่งเข้าประเทศ ทั้งในกระเป๋าถือและกระเป๋าโหลด ตามบัญชีสิ่งของที่ห้ามนำเข้า (ประกาศกระทรวงเกษตรและกิจการชนบท กับกรมศุลกากรจีน ฉบับที่ 470 ปี 2021)</p><ul><li>'+B('เนื้อสัตว์ทุกชนิด')+' ทั้งดิบและสุก รวมเครื่องใน และผลิตภัณฑ์จากเนื้อสัตว์ เช่น หมูหยอง กุนเชียง เนื้อแห้ง</li><li>'+B('ผักและผลไม้สด')+'</li><li>ดอกไม้สด เมล็ดพันธุ์ ต้นกล้า และพืชที่ขยายพันธุ์ได้</li><li>สัตว์มีชีวิต</li><li>นมสด เนย และผลิตภัณฑ์จากสัตว์บางอย่าง ต้องผ่านการอนุมัติตรวจกักกันก่อน (นมผงไม่อยู่ในรายการห้ามนี้)</li></ul><p style="margin-top:10px">หากไม่แน่ใจว่าสิ่งของในกระเป๋าเข้าข่ายหรือไม่ ขอให้งดนำมา หรือผ่านช่องสีแดง (Goods to Declare) เพื่อแจ้งเจ้าหน้าที่ศุลกากรเมื่อถึงหนานหนิง</p><p style="margin-top:10px">หากต้องการเตรียมอาหารระหว่างทาง ควรเลือกขนมหรืออาหารบรรจุซองที่มีฉลากชัดเจน และรับประทานให้หมดก่อนถึงด่านศุลกากร</p></div>';
  h+='<div class="note">แหล่งข้อมูล: เว็บไซต์ศุลกากรฉงชิ่ง (รายการสิ่งของต้องห้ามนำเข้า) และคำถามที่พบบ่อยของรัฐบาลนครเซี่ยงไฮ้ อ้างอิงประกาศฉบับที่ 470 ตรวจเมื่อ พ.ย. 2569 ระเบียบอาจเปลี่ยนแปลง</div>';

  h+='<div class="cardl wxc" id="wx"><h3>สภาพอากาศและการแต่งกาย</h3><p class="wxs">หนานหนิง จาก weather.com ณ วันที่ 4 ธ.ค. 2569 วันเดินทางยังอยู่เกินช่วงพยากรณ์ 10 วัน ตัวเลขด้านล่างจึงเป็นค่าเฉลี่ยของช่วงเวลานี้ ไม่ใช่พยากรณ์ของวันนั้น จะปรับให้เมื่อใกล้วันเดินทาง</p><div class="wxr wxh"><span>วันที่</span><span>สูงสุด</span><span>ต่ำสุด</span><span>ข้อมูล</span></div><div class="wxr"><span>เสาร์ 19 ธ.ค.</span><span>19°C</span><span>11°C</span><span>ค่าเฉลี่ย</span></div><div class="wxr"><span>อาทิตย์ 20 ธ.ค.</span><span>19°C</span><span>11°C</span><span>ค่าเฉลี่ย</span></div><div class="wxr"><span>จันทร์ 21 ธ.ค.</span><span>19°C</span><span>11°C</span><span>ค่าเฉลี่ย</span></div><ul class="wxl"><li>พยากรณ์ล่วงหน้าระยะไกลของ weather.com สำหรับวันที่ 18 ธ.ค. อยู่ที่ประมาณ 9–13°C ซึ่งเย็นกว่าค่าเฉลี่ย ความแม่นยำยังต่ำ แต่ควรเตรียมแจ็คเก็ตให้พร้อม</li><li>ช่วงเช้าและค่ำอากาศเย็น กลางวันสบาย ทริปนี้เดินกลางแจ้งหลายจุด เช่น น้ำตกเต๋อเทียน และเขาชิงซิ่ว</li></ul><h4>การเตรียมเสื้อผ้า</h4><ul><li>เสื้อแขนยาวบาง และแจ็คเก็ตกันลมหรือเสื้อกันหนาวบางๆ สวมเป็นชั้นๆ ถอดเพิ่มลดได้</li><li>รองเท้าที่ใส่เดินสบาย พื้นไม่ลื่น เหมาะกับการเดินนาน</li><li>ร่มพับหรือเสื้อกันฝน และหมวกหรือแว่นกันแดด</li><li>เด็กและผู้สูงอายุ ควรเพิ่มชั้นเสื้อผ้า</li></ul></div>';
  h+='<div class="cardl"><h3>ภาษาและเวลา</h3><ul><li>ภาษาที่ใช้คือภาษาจีนกลาง ไกด์ท้องถิ่นยินดีช่วยเหลือเมื่อจำเป็น</li><li>เวลาที่จีนเร็วกว่าไทย 1 ชั่วโมง เมื่อถึงแล้วปรับนาฬิกาให้ตรงกัน เวลานัดหมายตลอดทริปยึดเวลาท้องถิ่นของจีนเท่านั้น</li></ul></div>';
  h+='<div class="cardl"><h3>ไฟฟ้า</h3><p>220 โวลต์ 50 Hz เท่ากับไทย แต่ลักษณะเต้าเสียบต่างกันในแต่ละพื้นที่ ควรนำปลั๊กแปลงอเนกประสงค์ไปด้วย</p><div class="stack one"><img src="'+I("plug")+'" alt="ตัวอย่างเต้าปลั๊กไฟที่จีน" loading="lazy" decoding="async" style="aspect-ratio:auto"></div></div>';
  h+='<div class="cardl"><h3>เงินหยวนและการชำระเงิน</h3><ul><li>สกุลเงินคือ เหรินหมินปี้ หรือ หยวน (RMB) แลกได้ที่ธนาคารพาณิชย์และเคาน์เตอร์แลกเงินในสนามบิน</li><li>อัตราอ้างอิง: 1 หยวน ประมาณ 5.12 บาท (อัตราขายธนบัตรใบละ 100 หยวน ร้านแลกเงิน Superrich สาขาราชดำริ 1 วันที่ 4 ธ.ค. 2569 เวลา 16:38 น.) อัตราจริงเปลี่ยนทุกวัน และต่างกันตามผู้ให้บริการ ตรวจก่อนแลก</li><li>'+B('TrueMoney')+' จ่ายผ่าน Alipay+ ได้: ถ้าร้านมี QR Code ของ Alipay+ ให้สแกนในแอป TrueMoney ได้เลย ถ้าไม่มี ให้เลือกเมนู “จ่ายเงินร้านค้า” แล้วเลือกแท็บ Alipay+ และประเทศจีน ยอดจะถูกแปลงเป็นหยวนให้ นำ QR ไปสแกนที่ร้านได้</li></ul><div class="stack one"><img src="'+I("truemoney")+'" alt="ตัวอย่างหน้าแอป TrueMoney" loading="lazy" decoding="async" style="aspect-ratio:auto;max-width:260px;margin:0 auto"></div></div>';
  h+='<div class="cardl"><h3>บัตรเครดิต เดบิต และทราเวลการ์ด</h3><ul><li>บัตรเครดิต/เดบิตแบบปกติใช้ได้ทั่วไป แนะนำใช้ในร้านที่น่าเชื่อถือ เช่น สนามบิน ห้างสรรพสินค้า เอาท์เล็ต ร้านแบรนด์เนม ค่าธรรมเนียมใช้ต่างสกุลประมาณ 2.5% ของยอด และอัตราแลกเปลี่ยนมักสูงกว่าทราเวลการ์ด</li><li>ทราเวลการ์ดใช้กดเงินสดและรูดจ่ายได้ อัตราแลกเปลี่ยนดูได้ในแอปของบัตรแต่ละธนาคาร กดเงินสดที่ตู้ ATM มีค่าธรรมเนียมครั้งละประมาณ 100 บาท และแตะจ่ายที่ร้านสะดวกซื้อหรือตลาดได้</li></ul></div>';
  h+='<div class="cardl"><h3>โทรศัพท์และอินเทอร์เน็ต</h3><ul><li>'+B('โรมมิ่งเบอร์ไทย:')+' ต้องซื้อแพ็กเกจโรมมิ่งจากเครือข่ายของท่าน (เริ่มต้นประมาณ 400 บาท) การเปิดโรมมิ่งเฉยๆ โดยไม่ซื้อแพ็กเกจ ค่าบริการสูงมาก และระวังการรับสายจากไทยที่คิดเป็นนาที</li><li>'+B('ซิมสำหรับต่างประเทศ:')+' เช่น Sim2Fly ราคา 399 บาท ใช้เน็ตสูงสุด 6GB ภายใน 10 วัน (ตัวอย่างในเอกสาร แต่ละเครือข่ายใกล้เคียงกัน) ไม่เผลอรับสายจากไทยที่คิดค่าบริการสูง</li><li>'+B('ซิมหรือ eSIM ของจีน:')+' ทางเลือกสำหรับผู้ใช้เน็ตเยอะ มีแพ็กเกจให้เลือกมาก</li><li>โทรกลับไทยให้กด +66 แล้วตามด้วยเบอร์ปลายทางโดยตัด 0 หน้าออก เช่น +6681-9876543 สำหรับมือถือ 081-9876543</li></ul></div>';
  h+='<div class="cardl"><h3>ความปลอดภัยบนเครื่องบิน</h3><ul><li>ของเหลวทุกชนิด เช่น น้ำหอม น้ำยาล้างคอนแทคเลนส์ ที่ติดตัวขึ้นห้องโดยสาร ต้องไม่เกิน 100 มล. ต่อภาชนะ และแยกใส่ถุงพลาสติกใสให้เจ้าหน้าที่เห็นก่อนเอกซเรย์</li><li>มีดพับ ของมีคม หรือวัสดุที่อาจใช้ก่อเหตุ ให้เก็บในกระเป๋าใบใหญ่ที่ฝากใต้ท้องเครื่อง หากพบในห้องโดยสารอาจถูกยึดโดยไม่คืน</li><li>พาวเวอร์แบงก์ความจุไม่เกิน 20,000 mAh และต้องมีสัญลักษณ์ CCC นำขึ้นได้ไม่เกินคนละ 2 ก้อน ถือติดตัวในห้องโดยสารเท่านั้น ห้ามใส่กระเป๋าโหลดโดยเด็ดขาด</li></ul></div>';
  h+='<div class="cardl"><h3>กระเป๋าเดินทาง</h3><ul><li>กระเป๋าโหลดใต้ท้องเครื่อง ท่านละ 1 ชิ้น น้ำหนักไม่เกิน 20 กก. ถ้าเกิน สายการบินเก็บค่าน้ำหนักเพิ่มจากเจ้าของกระเป๋า</li><li>กระเป๋าถือขึ้นเครื่องท่านละ 1 ใบ น้ำหนักไม่เกิน 7 กก. และขนาดต้องใส่ที่เก็บของเหนือศีรษะได้</li><li>เที่ยวบินทั้งไปและกลับของสาย Guangxi Beibu Gulf Airlines ไม่มีบริการอาหารบนเครื่อง ควรเตรียมอาหารว่างที่ไม่ผิดกฎศุลกากรไว้</li></ul></div>';
  h+='<div class="cardl"><h3>สิ่งของต้องห้าม</h3><ul><li>ห้ามนำเข้าอาวุธปืน กระสุน วัตถุระเบิด อุปกรณ์ขุดเจาะ สื่อลามกอนาจาร และยาเสพติดร้ายแรง</li><li>ห้ามนำเข้าอาหาร เครื่องดื่ม หรือยาที่มีส่วนผสมจากกัญชา ซึ่งผิดกฎหมายในจีน ตรวจให้ดีก่อนจัดกระเป๋า</li></ul></div>';
  h+='<div class="cardl"><h3>ยาประจำตัว</h3><p>ผู้ที่มีโรคประจำตัวควรนำยาไปเอง พร้อมฉลากกำกับ ไม่ควรซื้อยาที่จีนเพราะชนิดและคุณภาพอาจต่างจากที่ใช้ประจำ ยาประจำหรือยาฉุกเฉินให้ถือขึ้นเครื่องในห้องโดยสาร</p></div>';
  h+='<div class="cardl"><h3>อาหารระหว่างทริป</h3><p>เป็นอาหารท้องถิ่น เช่น อาหารจีนและผักพื้นบ้าน ไกด์ท้องถิ่นจะพาไปยังร้านที่สำรองไว้ เมนูอาหารจีนที่ถูกปากคนไทยมีไม่กี่ชนิด บางมื้ออาจมีเมนูซ้ำกันบ้าง จึงขออภัยล่วงหน้า</p></div>';
  h+='<div class="cardl"><h3>ห้องพักและสิ่งอำนวยความสะดวก</h3><ul><li>โรงแรมส่วนใหญ่ในจีนมีเครื่องใช้ที่จำเป็นให้ผู้เข้าพัก ควรอ่านใบแจ้งราคาอาหารและเครื่องดื่มในห้องให้ชัดเจน มินิบาร์มักมีราคาสูง ซื้อจากข้างนอกมาทานในโรงแรมได้</li><li>ไกด์ท้องถิ่นช่วยแนะนำการใช้โทรทัศน์ เครื่องปรับอากาศ เครื่องทำน้ำอุ่น และประสานงานเมื่ออุปกรณ์มีปัญหา</li><li>ระวังการใช้โทรศัพท์ในห้องพักและช่องโทรทัศน์แบบเสียเงิน ผู้ใช้ต้องชำระเองเมื่อเช็กเอาต์</li><li>ทริปนี้เปลี่ยนโรงแรมทุกคืน (3 คืน 3 โรงแรม) ควรจัดกระเป๋าให้หยิบของใช้จำเป็นได้ง่ายโดยไม่ต้องรื้อทั้งใบ</li><li>บริษัทร้องขอห้องปลอดบุหรี่ (Non-Smoking) ทุกครั้ง แต่ในจีนยังพบการสูบบุหรี่ได้ทั่วไป หากเข้าห้องแล้วพบกลิ่นบุหรี่ แจ้งไกด์ท้องถิ่นทันทีเพื่อเปลี่ยนห้องหรือแก้ไข</li></ul></div>';
  h+='<div class="cardl"><h3>ระหว่างเดินทางกับกรุ๊ป</h3><ul><li>รถนำเที่ยวจอดที่จุดจอดรถเพื่อส่งผู้โดยสาร แล้ววนมารับที่จุดนัดหมาย ไกด์จะนัดเวลาและสถานที่ทุกครั้ง</li><li>หากพลัดหลงกลุ่มและไม่มีอุปกรณ์สื่อสาร ให้หยุดยืนอยู่กับที่ ไกด์จะย้อนกลับมาหา</li><li>ห้องน้ำตามสถานที่ท่องเที่ยวอาจไม่สะอาดเท่าที่ควร ควรทำธุระที่โรงแรมหรือภัตตาคารให้เรียบร้อย ผู้ที่นั่งยองไม่ได้ควรเตรียมผ้าอ้อมผู้ใหญ่</li><li>ค่าทิปไกด์ท้องถิ่นและคนขับรวมในทริปแล้ว ส่วนบริการอื่น เช่น โรงแรม ร้านอาหาร ให้เพิ่มได้ตามความพอใจ ทิปหัวหน้าทัวร์ไม่ได้รวมไว้</li><li>รถนำเที่ยวให้บริการได้วันละ 10 ชั่วโมงตามกฎหมาย</li></ul></div>';
  h+='<div class="cardl"><h3>ติดต่อทีมงาน</h3><div class="ct"><div><span>ผู้ประสานงานการเดินทาง</span><b>โบ</b></div><a class="btn" href="tel:0816393791">081 639 3791</a></div><div class="ct"><div><span>หัวหน้าทัวร์</span><b>ไมค์</b></div><a class="btn" href="tel:0839048686">083 904 8686</a></div></div>';
  h+='<div class="cardl"><h3>สถานกงสุลใหญ่ ณ นครหนานหนิง</h3><p>Royal Thai Consulate-General, Nanning<br>ชั้น 1-2 เลขที่ 52-1 ถนนจินหู นครหนานหนิง เขตปกครองตนเองกว่างซีจ้วง 530022<br>1st and 2nd Floor, 52-1 Jinhu Road, Nanning, Guangxi 530022</p><ul style="padding-left:0;list-style:none;margin-top:8px"><li>โทร <a href="tel:+867715526942">(86-771) 5526942-47</a></li></ul></div>';
  h+='<div class="note">ที่อยู่และเบอร์โทรสถานกงสุลตรวจจากเว็บไซต์สถานกงสุลใหญ่ ณ นครหนานหนิง (nanning.thaiembassy.org) เมื่อ 4 ธ.ค. 2569 ในกรณีฉุกเฉิน โปรดแจ้งหัวหน้าทัวร์หรือผู้ประสานงานก่อน</div></div>';
  return h+pn("prep");
}
/* ===== TL (Tour Leader) area: everything sits behind a 6-digit passcode; data is AES-GCM encrypted in tl-data.js ===== */
var JOB="op26-071",TLD=null,TLKEY=null,TLTAB="rooms",TLSS=JOB+"-tlp",TLRK=JOB+"-tl-rooms";
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
var TH_M=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
var EN_M=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
function thd(iso){var a=iso.split("-");return ("0"+a[2]).slice(-2)+" "+EN_M[+a[1]-1]+" "+a[0]}
function ageAt(dob,ref){var d=dob.split("-").map(Number),r=ref.split("-").map(Number),a=r[0]-d[0];if(r[1]<d[1]||(r[1]==d[1]&&r[2]<d[2]))a--;return a}
function plus6(iso){var a=iso.split("-").map(Number),m=a[1]-1+6,y=a[0]+Math.floor(m/12);m=m%12;var dd=Math.min(a[2],new Date(y,m+1,0).getDate());return y+"-"+("0"+(m+1)).slice(-2)+"-"+("0"+dd).slice(-2)}
async function tlDecrypt(pass){
  if(!window.TLE)throw new Error("nodata");
  if(!(window.crypto&&crypto.subtle))throw new Error("nocrypto");
  var e=window.TLE,base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]);
  var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(e.s),iterations:e.it,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"]);
  var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64(e.iv)},key,b64(e.ct));
  TLD=JSON.parse(new TextDecoder().decode(pt));TLKEY=key;
}
function tlRoot(){return document.getElementById("tl-root")}
function tlHide(){var r=tlRoot();if(r)r.innerHTML=""}
async function tlShow(){
  var r=tlRoot();if(!r)return;
  if(!TLD){var sp=null;try{sp=sessionStorage.getItem(TLSS)}catch(x){}
    if(sp){try{await tlDecrypt(sp)}catch(x){try{sessionStorage.removeItem(TLSS)}catch(y){}}}}
  if(location.hash.replace(/^#\/?/,"")!=="tl")return;
  if(TLD)tlRender();else tlGate("");
}
function tlGate(msg){
  var r=tlRoot();
  r.innerHTML='<div class="wrap block tlg"><a class="tlback" href="#/home">&#8249; กลับสารบัญ</a><div class="tllock">'+ICON.lock+'</div><div class="sec-k">Tour Leader</div><h2 class="big">TL Login</h2><p class="tlp">สำหรับหัวหน้าทัวร์ (Tour Leader) เท่านั้น กรุณาใส่รหัส 6 หลัก</p>'
   +'<form id="tl-f" autocomplete="off"><input id="tl-pin" class="tlpin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" aria-label="รหัส 6 หลัก" placeholder="&bull; &bull; &bull; &bull; &bull; &bull;"><div class="tlerr" id="tl-err" role="alert">'+esc(msg)+'</div><button class="btn" type="submit" id="tl-go">เข้าสู่ระบบ</button></form></div>';
  var f=document.getElementById("tl-f"),pin=document.getElementById("tl-pin"),err=document.getElementById("tl-err"),go=document.getElementById("tl-go");
  f.addEventListener("submit",async function(ev){
    ev.preventDefault();var v=pin.value.replace(/\D/g,"");
    if(v.length!==6){err.textContent="กรุณาใส่รหัสให้ครบ 6 หลัก";return}
    go.disabled=true;go.textContent="กำลังตรวจสอบ…";err.textContent="";
    try{await tlDecrypt(v);try{sessionStorage.setItem(TLSS,v)}catch(x){}tlRender()}
    catch(x){go.disabled=false;go.textContent="เข้าสู่ระบบ";pin.value="";
      err.textContent=(x&&x.message=="nocrypto")?"เปิดแอปนี้ผ่านลิงก์ https เท่านั้นจึงจะใช้งานส่วน TL ได้":(x&&x.message=="nodata")?"ไม่พบข้อมูลส่วน TL":"รหัสไม่ถูกต้อง กรุณาลองใหม่";pin.focus()}
  });
  setTimeout(function(){try{pin.focus()}catch(x){}},50);
}
function tlOut(){TLD=null;TLKEY=null;try{sessionStorage.removeItem(TLSS)}catch(x){}tlGate("")}
function rmGet(){try{return JSON.parse(localStorage.getItem(TLRK)||"{}")}catch(x){return {}}}
function rmSet(o){try{localStorage.setItem(TLRK,JSON.stringify(o));return true}catch(x){return false}}
function pById(id){return TLD.people.filter(function(p){return p.id===id})[0]}
function tlRender(){
  var r=tlRoot(),tabs=[["rooms","ห้องพัก"],["air","ตั๋ว/เที่ยวบิน"],["meal","อาหาร"],["go","เดินทาง/แผนที่"]];
  var h='<div class="wrap block tl-top"><div class="tl-hd"><div><div class="sec-k">Tour Leader</div><h2 class="big">เครื่องมือ TL</h2></div><button class="btn ghost sm" id="tl-out" type="button">ออกจากระบบ</button></div>';
  h+='<div class="tl-seg" role="tablist">'+tabs.map(function(t){return '<button type="button" role="tab" data-tt="'+t[0]+'" aria-selected="'+(t[0]===TLTAB)+'" class="'+(t[0]===TLTAB?"on":"")+'">'+t[1]+'</button>'}).join("")+'</div></div>';
  h+='<div class="wrap tl-body">'+({rooms:tlRooms,air:tlAir,meal:tlMeal,go:tlGo})[TLTAB]()+'</div>';
  r.innerHTML=h;
  document.getElementById("tl-out").onclick=tlOut;
  Array.prototype.forEach.call(r.querySelectorAll(".tl-seg button"),function(b){b.onclick=function(){TLTAB=b.getAttribute("data-tt");tlRender();window.scrollTo(0,0)}});
  if(TLTAB==="rooms")tlRoomsBind();
  if(TLTAB==="air")tlAirBind();
}
/* --- rooms --- */
var TLPK=JOB+"-tl-pool",TLHK=JOB+"-tl-hotel",TLOPEN={},TLINC=true,TYPES=["Single","Double","Twin","Triple","Family","Suite"];
function jget(k){try{return JSON.parse(localStorage.getItem(k)||"{}")}catch(x){return {}}}
function jset(k,o){try{localStorage.setItem(k,JSON.stringify(o));return true}catch(x){return false}}
function pbadge(p){
  var last=p.end||(p.back===10?TLD.trip.end10:TLD.trip.end7),need=plus6(last),ok=p.exp>=need;
  return '<span class="pb '+(ok?"ok":"bad")+'">'+(ok?"พาสปอร์ตผ่านเกณฑ์ 6 เดือน":"พาสปอร์ตเหลือไม่ถึง 6 เดือนหลังจบทริป")+'</span>';
}
var TLNK=JOB+"-tl-people";
var IC_PP='<svg class="ic ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="พาสปอร์ตผ่านเกณฑ์"><title>พาสปอร์ตผ่านเกณฑ์</title><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/></svg>';
var IC_PPX='<svg class="ic bad" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="พาสปอร์ตไม่ผ่านเกณฑ์"><title>พาสปอร์ตเหลือไม่ถึง 6 เดือนหลังจบทริป</title><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9.5 8.5l5 5M14.5 8.5l-5 5"/><path d="M9 17h6"/></svg>';
var IC_BD='<svg class="ic bd" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>วันเกิดในเดือนที่เดินทาง</title><path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"/><path d="M5 17c2 1.5 3.5 1.5 5 0s3-1.5 4 0 3 1.5 5 0"/><path d="M12 12V8"/><path d="M12 3c1.3 1.2 1.5 2.4 0 3.6-1.5-1.2-1.3-2.4 0-3.6z"/></svg>';
var IC_NT='<svg class="ic nt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>มีโน้ต</title><path d="M5 4h14v12l-4 4H5z"/><path d="M15 20v-4h4"/><path d="M8 9h8M8 13h4"/></svg>';
function pplGet(){return jget(TLNK)}
function pplSave(id,k,v){var a=pplGet();a[id]=a[id]||{};a[id][k]=v;jset(TLNK,a)}
function bdThisMonth(p){return p.dob.slice(5,7)===TLD.trip.start.slice(5,7)}
function personHtml(p){
  var last=p.end||(p.back===10?TLD.trip.end10:TLD.trip.end7),ok=p.exp>=plus6(last),n=pplGet()[p.id]||{},bd=bdThisMonth(p),open=TLOPEN["pp"+p.id];
  var sum='<summary><span class="pname">'+esc(p.th)+(n.nick?' <span class="pnick">('+esc(n.nick)+')</span>':'')+(p.id===(TLD.trip.tlId||20)?' <span class="tltl">TL</span>':'')+'</span><span class="pic">'+(ok?IC_PP:IC_PPX)+(bd?IC_BD:'')+(n.note?IC_NT:'')+'</span></summary>';
  var body='<div class="pn2">'+esc(p.title+" "+p.en+" "+p.sn)+' · อายุ '+ageAt(p.dob,TLD.trip.start)+' ปี · กลับ '+(p.retLabel||p.back+' ธ.ค.')+'</div>'
   +'<dl class="pp"><div><dt>เลขพาสปอร์ต</dt><dd>'+esc(p.pp)+'</dd></div><div><dt>วันเกิด</dt><dd>'+thd(p.dob)+'</dd></div><div><dt>ออกให้เมื่อ</dt><dd>'+thd(p.issue)+'</dd></div><div><dt>หมดอายุ</dt><dd>'+thd(p.exp)+'</dd></div></dl>'+pbadge(p)
   +(bd?' <span class="pb bdb">'+IC_BD+' วันเกิดเดือนนี้ ('+thd(p.dob).split(" ").slice(0,2).join(" ")+')</span>':'')
   +'<div class="pnote"><label><small>ชื่อเล่น</small><input type="text" class="pi" data-p="'+p.id+'" data-k="nick" value="'+esc(n.nick||"")+'" maxlength="30" autocomplete="off"></label>'
   +'<label><small>โน้ตส่วนตัว (เช่น แพ้อาหาร ยาประจำตัว ต้องการเตียงเดี่ยว)</small><textarea class="pi" data-p="'+p.id+'" data-k="note" rows="2" maxlength="400">'+esc(n.note||"")+'</textarea></label></div>';
  return '<li><details class="tlperson" data-p="'+p.id+'"'+(open?' open':'')+'>'+sum+'<div class="pbody">'+body+'</div></details></li>';
}
function stayOf(night){var S=TLD.trip.stays;for(var i=0;i<S.length;i++)if(S[i].nights.indexOf(night)>=0)return S[i];return S[0]}
function poolGet(st){var a=jget(TLPK);return a[st.id]||{}}
function poolSave(st,pool){var a=jget(TLPK);a[st.id]=pool;jset(TLPK,a)}
function poolCount(pool){return TYPES.reduce(function(a,t){return a+(pool[t]||[]).length},0)}
function typeOfNum(pool,num){for(var i=0;i<TYPES.length;i++)if((pool[TYPES[i]]||[]).indexOf(num)>=0)return TYPES[i];return null}
function usedOn(night){var rm=rmGet(),u={};TLD.rooms.forEach(function(x){var v=(rm["r"+x.id]||{})["n"+night];if(v)(u[v]=u[v]||[]).push(x.id)});return u}
function parseNums(txt){
  var out=[];txt.split(/[\s,;]+/).forEach(function(t){
    if(!t)return;var m=t.match(/^(\d+)-(\d+)$/);
    if(m&&+m[2]>=+m[1]&&+m[2]-+m[1]<=60){for(var n=+m[1];n<=+m[2];n++)out.push(String(n))}else out.push(t.toUpperCase())});
  return out;
}
function infoLines(st){
  var h=jget(TLHK)[st.id]||{},L=[];
  if(h.ssid||h.pw)L.push("\uD83D\uDCF6 Wifi: "+(h.ssid||"-")+(h.pw?" | รหัสผ่าน: "+h.pw:""));
  if(h.bfp||h.bft)L.push("\uD83C\uDF73 ห้องอาหารเช้า: "+[h.bfp,h.bft?"เปิด "+h.bft:""].filter(Boolean).join(" · "));
  if(h.op)L.push("\u260E\uFE0F โอเปอเรเตอร์ กด "+h.op);
  if(h.r2r)L.push("\uD83D\uDCDE Room to Room กด "+h.r2r);
  if(h.note)L.push("\uD83D\uDCDD "+h.note);
  return L;
}
function infoForm(st){
  var h=jget(TLHK)[st.id]||{};
  function f(k,l,ph){return '<label><small>'+l+'</small><input type="text" class="hi" data-s="'+st.id+'" data-k="'+k+'" value="'+esc(h[k]||"")+'" placeholder="'+esc(ph||"")+'" autocomplete="off" autocapitalize="off"></label>'}
  return '<div class="tlhf">'+f("ssid","ชื่อ Wi-Fi")+f("pw","รหัสผ่าน Wi-Fi")+f("bfp","ห้องอาหารเช้า (ชื่อ/ชั้น)","เช่น ชั้น 2")+f("bft","เวลาเปิด-ปิด","เช่น 06:30-10:00")+f("op","โทรหาโอเปอเรเตอร์ กด","เช่น 0 หรือ 9")+f("r2r","Room to Room กด","เช่น 8 + เลขห้อง")
   +'<label class="wide"><small>หมายเหตุอื่นๆ</small><textarea class="hi" data-s="'+st.id+'" data-k="note" rows="2">'+esc(h.note||"")+'</textarea></label></div>';
}
function poolPanel(st){
  var pool=poolGet(st),rm=rmGet(),need={};
  TLD.rooms.forEach(function(x){need[x.type]=(need[x.type]||0)+1});
  var usedAny={};st.nights.forEach(function(n){var u=usedOn(n);for(var k in u)usedAny[k]=usedAny[k]||u[k][0]});
  var h='<div class="tladd"><select class="pl-t" aria-label="ประเภทห้อง">'+TYPES.map(function(t){return '<option>'+t+'</option>'}).join("")+'</select><input class="pl-n" type="text" inputmode="text" placeholder="เช่น 1201 1203 หรือ 1201-1205" autocomplete="off"><button type="button" class="btn sm pl-add" data-s="'+st.id+'">เพิ่ม</button></div><div class="tlerr pl-err" role="alert"></div><button type="button" class="btn ghost sm pl-clear" data-s="'+st.id+'">ล้างข้อมูลห้องของโรงแรมนี้ (Clear)</button>';
  TYPES.forEach(function(t){
    var arr=pool[t]||[],nd=need[t]||0;if(!arr.length&&!nd)return;
    var free=arr.filter(function(n){return !usedAny[n]}).length,cls=arr.length<nd?"low":"";
    h+='<div class="tlpt"><div class="tlpth"><b>'+t+'</b><span class="'+cls+'">ต้องการ '+nd+' · ได้มา '+arr.length+' · เหลือ '+free+'</span></div><div class="tlchips">'+
      (arr.length?arr.map(function(n){var u=usedAny[n];return u?'<span class="tlchip used" title="ใช้แล้ว">'+esc(n)+'<small>ห้อง '+u+'</small></span>':'<span class="tlchip">'+esc(n)+'<button type="button" class="pl-del" data-s="'+st.id+'" data-t="'+t+'" data-n="'+esc(n)+'" aria-label="ลบ '+esc(n)+'">&times;</button></span>'}).join(""):'<span class="tlhint">ยังไม่มีเลขห้อง</span>')+'</div></div>';
  });
  return h;
}
function roomSelect(x,i,st,val){
  var pool=poolGet(st),u=usedOn(i),inPool=!!typeOfNum(pool,val);
  function opts(t,wrong){return (pool[t]||[]).filter(function(n){return !u[n]||n===val}).map(function(n){return '<option value="'+esc(n)+'"'+(n===val?" selected":"")+'>'+esc(n)+(wrong?" ("+t+")":"")+'</option>'}).join("")}
  var same=opts(x.type,false),other=TYPES.filter(function(t){return t!==x.type}).map(function(t){return opts(t,true)}).join("");
  var s='<select class="rs" data-r="'+x.id+'" data-n="'+i+'" aria-label="เลขห้อง"><option value="">— เลือกห้อง —</option>';
  if(val&&!inPool)s+='<option value="'+esc(val)+'" selected>'+esc(val)+' (ไม่อยู่ในรายการ)</option>';
  if(same)s+='<optgroup label="ห้อง '+x.type+' ที่ว่าง">'+same+'</optgroup>';
  if(other)s+='<optgroup label="ประเภทอื่น (ไม่ตรงที่จอง)">'+other+'</optgroup>';
  return s+'<option value="__new">+ เลขห้องที่ไม่อยู่ในรายการ…</option></select>';
}
function roomWarn(x,i,st,val){
  if(!val)return "";var pool=poolGet(st),t=typeOfNum(pool,val),u=usedOn(i)[val]||[],w=[];
  if(u.length>1)w.push("เลข "+val+" ซ้ำกับห้อง "+u.filter(function(id){return id!==x.id}).join(", "));
  if(t&&t!==x.type)w.push("ห้อง "+val+" เป็นประเภท "+t+" แต่ที่จองคือ "+x.type);
  return w.length?'<div class="tlwarn">⚠ '+esc(w.join(" · "))+'</div>':"";
}
function tlRooms(){
  var rm=rmGet(),N=TLD.trip.nights,tot=0,filled=0;
  TLD.rooms.forEach(function(x){N.forEach(function(n,i){tot++;if(rm["r"+x.id]&&rm["r"+x.id]["n"+i])filled++})});
  var h='<div class="cardl tlsum"><div><b>'+TLD.rooms.length+'</b> ห้อง · <b>'+TLD.people.length+'</b> ท่าน (รวม TL)'+(TLD.people.some(function(p){return p.back===10})?' · กลับ 10 ธ.ค. <b>'+TLD.people.filter(function(p){return p.back===10}).length+'</b> ท่าน':'')+'</div><div class="tlprog" id="tl-prog">บันทึกเลขห้องแล้ว '+filled+' / '+tot+' ช่อง</div><label class="tlinc"><input type="checkbox" id="tl-inc"'+(TLINC?" checked":"")+'> รวมข้อมูลโรงแรม (Wi-Fi, อาหารเช้า, โทรศัพท์) ในข้อความที่คัดลอก</label><button class="btn sm" type="button" id="tl-copy">คัดลอกสรุปเลขห้อง</button><div class="tlhint">ข้อมูลที่กรอกเก็บในเครื่องนี้เท่านั้น (ไม่ส่งออกอินเทอร์เน็ต) กดคัดลอกแล้วส่งเข้า LINE เพื่อสำรองข้อมูล</div></div>';
  TLD.trip.stays.forEach(function(st){
    var pool=poolGet(st),filledInfo=infoLines(st).length;
    h+='<details class="cardl tlfold" data-k="h-'+st.id+'"'+(TLOPEN["h-"+st.id]?" open":"")+'><summary>ข้อมูลโรงแรม <small>'+esc(st.name)+(filledInfo?" · กรอกแล้ว "+filledInfo+" รายการ":" · ยังไม่ได้กรอก")+'</small></summary>'+infoForm(st)+'</details>';
    h+='<details class="cardl tlfold" data-k="p-'+st.id+'"'+(TLOPEN["p-"+st.id]?" open":"")+'><summary>ห้องที่ได้จากโรงแรม <small>'+poolCount(pool)+' ห้อง · แตะเพื่อเพิ่ม/ดูรายการ</small></summary>'+poolPanel(st)+'</details>';
  });
  TLD.rooms.forEach(function(x){
    var v=rm["r"+x.id]||{};
    h+='<div class="cardl tlroom"><div class="tlrh"><span class="tlrn">ห้อง '+x.id+'</span><span class="tlrt">'+esc(x.type)+'</span>'+(x.note?'<span class="tlrq">'+esc(x.note)+'</span>':"")+'</div>';
    h+='<div class="tlnum">'+N.map(function(n,i){var st=stayOf(i),has=poolCount(poolGet(st))>0,val=v["n"+i]||"";
      return '<label><small>คืน '+esc(n)+(TLD.trip.stays.length>1?' · '+esc(st.name):'')+' · เลขห้อง</small>'+(has?roomSelect(x,i,st,val):'<input type="text" class="rn" data-r="'+x.id+'" data-n="'+i+'" value="'+esc(val)+'" maxlength="10" inputmode="text" autocomplete="off" placeholder="เช่น 1208">')+roomWarn(x,i,st,val)+'</label>'}).join("")+'</div>';
    if(TLD.trip.stays.some(function(q){return q.nights.length>1}))h+='<button type="button" class="tlsame" data-r="'+x.id+'">'+(TLD.trip.stays.length>1?'คืนถัดไปในโรงแรมเดียวกัน ใช้ห้องเดียวกับคืนแรก':'คืนถัดไปใช้ห้องเดียวกับคืนแรก')+'</button>';
    h+='<ul class="tlpp">';
    x.members.forEach(function(id){h+=personHtml(pById(id))});
    h+='</ul></div>';
  });
  h+='<p class="tlsrc">ที่มา: การจัดห้องจากไฟล์รายชื่อส่งแลนด์ (ประเภทห้อง) · ข้อมูลพาสปอร์ตจากไฟล์ Namelist · เกณฑ์ตรวจ: หมดอายุหลังวันสุดท้ายของทริปอย่างน้อย 6 เดือน</p>';
  return h;
}
function tlToast(msg,ok){
  var old=document.querySelector(".tltoast");if(old)old.remove();
  var t=document.createElement("div");t.className="tltoast";t.setAttribute("role","alert");t.textContent=(ok?"\u2705 ":"\u26A0\uFE0F ")+msg;document.body.appendChild(t);
  setTimeout(function(){t.classList.add("out")},3400);setTimeout(function(){t.remove()},3900);
}
function tlConfirm(title,msg,okLabel,onOk){
  var old=document.querySelector(".tlmodal");if(old)old.remove();
  var m=document.createElement("div");m.className="tlmodal";m.setAttribute("role","alertdialog");m.setAttribute("aria-modal","true");
  m.innerHTML='<div class="tlbox"><h3>'+esc(title)+'</h3><p>'+esc(msg)+'</p><div class="tlact"><button type="button" class="btn ghost sm" data-a="no">ยกเลิก</button><button type="button" class="btn sm danger" data-a="ok">'+esc(okLabel)+'</button></div></div>';
  document.body.appendChild(m);document.body.style.overflow="hidden";
  function close(){m.remove();document.body.style.overflow=""}
  m.addEventListener("click",function(e){var a=e.target.getAttribute&&e.target.getAttribute("data-a");if(a==="ok"){close();onOk()}else if(a==="no"||e.target===m)close()});
  m.querySelector('[data-a="no"]').focus();
}
function tlClearStay(st){
  var pool=poolGet(st),rm=rmGet(),cnt=poolCount(pool),slots=0;
  TLD.rooms.forEach(function(x){st.nights.forEach(function(k){if((rm["r"+x.id]||{})["n"+k])slots++})});
  if(!cnt&&!slots){tlToast("โรงแรมนี้ยังไม่มีข้อมูลห้องให้ล้าง");return}
  tlConfirm("ยืนยันการล้างข้อมูลห้อง","ต้องการล้างข้อมูลห้องของ "+st.name+" จริงหรือไม่?\nรายการห้องจากโรงแรม "+cnt+" ห้อง และเลขห้องที่ระบุให้ผู้เดินทาง "+slots+" ช่อง จะถูกลบทั้งหมดและกู้คืนไม่ได้ (ข้อมูล Wifi/บริการของโรงแรมและโน้ตผู้เดินทางไม่ถูกลบ)","ล้างข้อมูล",function(){
    poolSave(st,{});
    var r2=rmGet();TLD.rooms.forEach(function(x){var v=r2["r"+x.id];if(v)st.nights.forEach(function(k){delete v["n"+k]})});rmSet(r2);
    TLOPEN["p-"+st.id]=true;tlRedraw();tlToast("ล้างข้อมูลห้องของ "+st.name+" แล้ว",true);
  });
}
function tlRedraw(){var y=window.scrollY;tlRender();window.scrollTo(0,y)}
function tlAssign(rid,i,val){var rm=rmGet(),k="r"+rid;rm[k]=rm[k]||{};rm[k]["n"+i]=val;rmSet(rm)}
function tlRoomsBind(){
  var root=tlRoot();
  function upd(){var rm=rmGet(),f=0,t=0;TLD.rooms.forEach(function(x){TLD.trip.nights.forEach(function(n,i){t++;if(rm["r"+x.id]&&rm["r"+x.id]["n"+i])f++})});var e=document.getElementById("tl-prog");if(e)e.textContent="บันทึกเลขห้องแล้ว "+f+" / "+t+" ช่อง"}
  Array.prototype.forEach.call(root.querySelectorAll("details.tlperson"),function(d){d.addEventListener("toggle",function(){TLOPEN["pp"+d.getAttribute("data-p")]=d.open})});
  Array.prototype.forEach.call(root.querySelectorAll(".pi"),function(inp){
    inp.addEventListener("input",function(){pplSave(inp.getAttribute("data-p"),inp.getAttribute("data-k"),inp.value.trim())});
    inp.addEventListener("change",function(){var y=window.scrollY;tlRender();window.scrollTo(0,y)});
  });
  Array.prototype.forEach.call(root.querySelectorAll("details.tlfold"),function(d){d.addEventListener("toggle",function(){TLOPEN[d.getAttribute("data-k")]=d.open})});
  Array.prototype.forEach.call(root.querySelectorAll("input.rn"),function(inp){
    inp.addEventListener("input",function(){tlAssign(inp.getAttribute("data-r"),inp.getAttribute("data-n"),inp.value.trim());upd()});
  });
  Array.prototype.forEach.call(root.querySelectorAll("input.hi,textarea.hi"),function(inp){
    inp.addEventListener("input",function(){var a=jget(TLHK),s=inp.getAttribute("data-s");a[s]=a[s]||{};a[s][inp.getAttribute("data-k")]=inp.value.trim();jset(TLHK,a)});
  });
  Array.prototype.forEach.call(root.querySelectorAll("select.rs"),function(sel){
    sel.addEventListener("change",function(){
      var rid=+sel.getAttribute("data-r"),i=+sel.getAttribute("data-n"),x=TLD.rooms.filter(function(r){return r.id===rid})[0],st=stayOf(i),val=sel.value;
      if(val==="__new"){
        var t=window.prompt("เลขห้องที่ไม่อยู่ในรายการ (ประเภท "+x.type+")","");val=t?parseNums(t)[0]||"":"";
        if(!val){tlRedraw();return}
        var pool=poolGet(st),ex=typeOfNum(pool,val);
        if(!ex){pool[x.type]=(pool[x.type]||[]).concat([val]);poolSave(st,pool)}else tlToast("มีบันทึกห้อง "+val+" ("+ex+") แล้วใน List");
      }
      tlAssign(rid,i,val);
      if(val&&i===st.nights[0]){st.nights.slice(1).forEach(function(k){var cur=(rmGet()["r"+rid]||{})["n"+k];if(!cur&&!(usedOn(k)[val]||[]).length)tlAssign(rid,k,val)})}
      tlRedraw();
    });
  });
  Array.prototype.forEach.call(root.querySelectorAll(".tlsame"),function(b){b.onclick=function(){
    var id=b.getAttribute("data-r"),rm=rmGet(),r=rm["r"+id]||{},did=false;
    TLD.trip.stays.forEach(function(st){var base=r["n"+st.nights[0]];if(base&&st.nights.length>1){for(var k=1;k<st.nights.length;k++){tlAssign(id,st.nights[k],base);did=true}}});
    if(did)tlRedraw()}});
  Array.prototype.forEach.call(root.querySelectorAll(".pl-add"),function(add){add.onclick=function(){
    var box=add.parentElement,st=TLD.trip.stays.filter(function(q){return q.id===add.getAttribute("data-s")})[0],t=box.querySelector(".pl-t").value,inp=box.querySelector(".pl-n");
    var nums=parseNums(inp.value),pool=poolGet(st),dup=[],added=0;
    nums.forEach(function(n){var ex=typeOfNum(pool,n);if(ex){dup.push(n+" ("+ex+")");return}pool[t]=(pool[t]||[]).concat([n]);added++});
    if(added)poolSave(st,pool);
    if(dup.length&&!added){tlToast("มีบันทึกห้อง "+dup.join(", ")+" แล้วใน List"+(TLD.trip.stays.length>1?" ของ "+st.name:""));return}
    TLOPEN["p-"+st.id]=true;tlRedraw();
    if(dup.length)tlToast("มีบันทึกห้อง "+dup.join(", ")+" แล้วใน List (ข้ามเลขที่ซ้ำ เพิ่มใหม่ "+added+" ห้อง)");
  }});
  Array.prototype.forEach.call(root.querySelectorAll(".pl-clear"),function(b){b.onclick=function(){
    tlClearStay(TLD.trip.stays.filter(function(q){return q.id===b.getAttribute("data-s")})[0])}});
  Array.prototype.forEach.call(root.querySelectorAll(".pl-del"),function(b){b.onclick=function(){
    var st=TLD.trip.stays.filter(function(s){return s.id===b.getAttribute("data-s")})[0],pool=poolGet(st),t=b.getAttribute("data-t");
    pool[t]=(pool[t]||[]).filter(function(n){return n!==b.getAttribute("data-n")});poolSave(st,pool);TLOPEN["p-"+st.id]=true;tlRedraw()}});
  var inc=document.getElementById("tl-inc");if(inc)inc.onchange=function(){TLINC=inc.checked};
  document.getElementById("tl-copy").onclick=function(){
    var rm=rmGet(),L=[],N=TLD.trip.nights;
    TLD.trip.stays.forEach(function(st,si){
      if(si)L.push("");L.push("สรุปเลขห้อง "+st.name);L.push("วันที่เข้าพัก "+st.checkin);L.push("วันที่ออก "+st.checkout);
      var il=TLINC?infoLines(st):[];if(il.length){L.push("");L.push("ข้อมูลบริการในโรงแรม");il.forEach(function(l){L.push(l)})}
      TLD.rooms.forEach(function(x){var v=rm["r"+x.id]||{};
        L.push("");L.push("ห้อง "+x.id+" ("+x.type+") "+x.members.map(function(id){return pById(id).th.replace(/^(นางสาว|นาง|นาย|น\.ส\.)\s*/,"คุณ")}).join(", "));
        var ns=st.nights.map(function(i){return {n:N[i],v:v["n"+i]||""}});
        var same=ns.every(function(q){return q.v===ns[0].v});
        L.push(same?"  เลขห้อง "+(ns[0].v||"-"):"  "+ns.map(function(q){return q.n+": "+(q.v||"-")}).join("  |  "))});
    });
    var txt=L.join("\n"),btn=this;
    function done(ok){btn.textContent=ok?"คัดลอกแล้ว ✓":"คัดลอกไม่สำเร็จ ลองกดค้างที่ข้อความ";setTimeout(function(){btn.textContent="คัดลอกสรุปเลขห้อง"},2200)}
    function fb(){var ta=document.createElement("textarea");ta.value=txt;ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand("copy")}catch(x){}document.body.removeChild(ta);done(ok)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true)},function(){fb()})}else fb();
  };
}
/* --- flights & tickets --- */
function tlAir(){
  var h='<div class="sec-k tlk">Tickets</div>';
  h+='<div class="cardl"><h3>ไฟล์ตั๋วเครื่องบิน</h3>';
  if(TLD.tickets.length){h+='<ul class="tltk">'+TLD.tickets.map(function(t,i){return '<li><span>'+esc(t.label||t.name)+'<small>'+(t.tno?'ตั๋วเลข '+esc(t.tno)+' · ':'')+Math.max(1,Math.round(t.size/1024))+' KB</small></span><button type="button" class="btn sm dl" data-i="'+i+'">ดาวน์โหลด</button></li>'}).join("")+'</ul><div class="tlerr" id="dl-err" role="alert"></div>'}
  else h+='<p class="tlp" style="margin:6px 0 0">ยังไม่มีไฟล์ตั๋วในแอปนี้ ขอไฟล์ได้จากเจ้าหน้าที่เที่ยวสนุก ทราเวลเซ็นเตอร์</p>';
  h+='</div><div class="sec-k tlk" style="margin-top:26px">Flights</div>';
  TLD.flights.forEach(function(f){
    var who=TLD.people.filter(function(p){return f.who==="all"||p.back===f.who});
    h+='<div class="cardl"><div class="fn">'+esc(f.no)+' · '+esc(f.date)+'</div><div class="tlfl"><div><small>ออก</small>'+esc(f.dep)+'</div><div><small>ถึง</small>'+esc(f.arr)+'</div></div>';
    h+='<table class="tlseat"><thead><tr><th>ผู้เดินทาง</th>'+(f.seat?'<th>ที่นั่ง</th>':'')+'</tr></thead><tbody>'+who.map(function(p){return '<tr><td>'+esc(p.th)+'</td>'+(f.seat?'<td>'+esc(p[f.seat]||"-")+'</td>':'')+'</tr>'}).join("")+'</tbody></table>';
    h+='<div class="tlsrc">'+who.length+' ท่าน · ที่มา: '+esc(f.src)+'</div></div>';
  });
  return h;
}
function tlAirBind(){
  Array.prototype.forEach.call(tlRoot().querySelectorAll(".dl"),function(b){b.onclick=async function(){
    var t=TLD.tickets[+b.getAttribute("data-i")],er=document.getElementById("dl-err"),old=b.textContent;er.textContent="";b.disabled=true;b.textContent="กำลังเตรียมไฟล์…";
    try{var res=await fetch(t.file,{cache:"no-store"});if(!res.ok)throw new Error("http");var buf=new Uint8Array(await res.arrayBuffer());
      var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:buf.slice(0,12)},TLKEY,buf.slice(12));
      var url=URL.createObjectURL(new Blob([pt],{type:t.mime})),a=document.createElement("a");a.href=url;a.download=t.name;document.body.appendChild(a);a.click();document.body.removeChild(a);
      setTimeout(function(){URL.revokeObjectURL(url)},60000)}
    catch(x){er.textContent="ดาวน์โหลดไม่สำเร็จ กรุณาลองใหม่"}
    b.disabled=false;b.textContent=old}});
}
/* --- meals --- */
function tlMeal(){
  var h='<div class="sec-k tlk">Meals</div>';
  function row(lbl,txt,menu,note){
    return '<div><dt>'+lbl+'</dt><dd>'+esc(txt)+(menu?'<ol class="tlmenu">'+menu.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ol>':"")+(note?'<div class="tlmn">'+esc(note)+'</div>':"")+'</dd></div>'}
  TLD.meals.forEach(function(m){
    h+='<div class="cardl tlmeal"><h3>'+esc(m.date)+'</h3><dl>'+row("เช้า",m.b)+row("กลางวัน",m.l,m.lm,m.ln)+row("เย็น",m.d,m.dm,m.dn)+'</dl></div>'});
  if(TLD.mealNote)h+='<p class="tlsrc">'+esc(TLD.mealNote)+'</p>';
  return h;
}
/* --- travel & maps --- */
function tlGo(){
  var S=TLD.stops,h='<div class="sec-k tlk">Daily route</div>';
  TLD.travel.forEach(function(d){
    var tot=d.legs.reduce(function(a,l){return a+l.min},0),km=d.legs.reduce(function(a,l){return a+(l.km||0)},0),hasKm=d.legs.every(function(l){return l.km});
    h+='<div class="cardl tlday"><div class="fn">DAY '+d.n+' · '+esc(d.date)+'</div>'+(tot>0?'<div class="tlsm">'+(d.legsLabel||'ขับรถรวมประมาณ')+' <b>'+tot+' นาที</b>'+(hasKm?' ('+km.toFixed(1)+' กม.)':'')+'</div>':'')+'<ol class="tlstops">';
    d.stops.forEach(function(k,i){var s=S[k];
      h+='<li><div class="tls"><b>'+esc(s.name)+'</b><span class="tlmap"><a href="'+esc(s.g)+'" target="_blank" rel="noopener">Google Maps</a>'+(s.a?'<a href="'+esc(s.a)+'" target="_blank" rel="noopener">高德 Amap</a>':"")+'</span></div>';
      if(d.legs[i]&&d.legs[i].min)h+='<div class="tlleg">&darr; '+(d.legs[i].label||'ขับรถประมาณ')+' '+d.legs[i].min+' นาที'+(d.legs[i].km?' · '+d.legs[i].km.toFixed(1)+' กม.':'')+(d.legs[i].src?' · '+esc(d.legs[i].src):'')+'</div>';
      h+='</li>'});
    h+='</ol>'+(d.note?'<div class="note">'+esc(d.note)+'</div>':"")+'</div>';
  });
  if(TLD.travelNote)h+='<p class="tlsrc">'+esc(TLD.travelNote)+'</p>';
  return h;
}
var lb=document.createElement("div");lb.className="lb";lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","ดูรูปขยาย");
lb.innerHTML='<button class="lb-x" aria-label="ปิด">&times;</button><button class="lb-p" aria-label="รูปก่อนหน้า">&#8249;</button><img alt=""><button class="lb-n" aria-label="รูปถัดไป">&#8250;</button><div class="lb-c"></div>';
document.body.appendChild(lb);
var lbImg=lb.querySelector("img"),lbC=lb.querySelector(".lb-c"),grp=[],cur=0,pushed=false,sx=0;
function show(i){cur=(i+grp.length)%grp.length;lbImg.src=grp[cur].src;lbImg.alt=grp[cur].alt;lbC.textContent=grp.length>1?(cur+1)+" / "+grp.length:"";lb.classList.toggle("single",grp.length<2)}
function openLb(img){var box=img.closest(".pics,.stack,.hcol");grp=Array.prototype.slice.call(box?box.querySelectorAll("img"):[img]);show(grp.indexOf(img));lb.hidden=false;document.body.style.overflow="hidden";if(!pushed){history.pushState({lb:1},"");pushed=true}lb.querySelector(".lb-x").focus()}
function closeLb(fromPop){if(lb.hidden)return;lb.hidden=true;lbImg.removeAttribute("src");document.body.style.overflow="";if(pushed&&!fromPop){pushed=false;history.back()}else pushed=false}
document.addEventListener("click",function(e){var im=e.target.closest(".pics img,.stack img,.hcol img");if(im){openLb(im);return}
 if(lb.hidden)return;if(e.target.closest(".lb-x")||e.target===lb)closeLb();else if(e.target.closest(".lb-p"))show(cur-1);else if(e.target.closest(".lb-n"))show(cur+1)});
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")closeLb();else if(e.key==="ArrowLeft")show(cur-1);else if(e.key==="ArrowRight")show(cur+1)});
lb.addEventListener("touchstart",function(e){sx=e.changedTouches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50&&grp.length>1)show(cur+(d<0?1:-1))},{passive:true});
window.addEventListener("popstate",function(){closeLb(true)});
window.addEventListener("hashchange",function(){if(!lb.hidden)closeLb(true);route()});route();
})();

