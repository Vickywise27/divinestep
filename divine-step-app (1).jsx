import { useState, useRef, useEffect } from "react";

const STUDENTS = [
  { id: "STU001", name: "Amara Okonkwo", class: "JSS 3A", pin: "1234" },
  { id: "STU002", name: "Chidi Eze", class: "JSS 3A", pin: "5678" },
  { id: "STU003", name: "Fatima Bello", class: "JSS 3A", pin: "9012" },
  { id: "STU004", name: "Emeka Nwosu", class: "JSS 3A", pin: "3456" },
];
const STAFF = [
  { id: "TCH001", name: "Mr. Adeyemi", subject: "Mathematics", pin: "0000" },
  { id: "TCH002", name: "Mrs. Okafor", subject: "English Language", pin: "1111" },
];
const GRADES_INIT = {
  STU001: { Mathematics:{assignments:8,tests:7,notes:5,exams:58}, English:{assignments:7,tests:8,notes:6,exams:62}, Science:{assignments:9,tests:8,notes:5,exams:55} },
  STU002: { Mathematics:{assignments:6,tests:6,notes:4,exams:50}, English:{assignments:8,tests:7,notes:5,exams:60}, Science:{assignments:7,tests:6,notes:4,exams:48} },
  STU003: { Mathematics:{assignments:9,tests:9,notes:6,exams:65}, English:{assignments:9,tests:8,notes:6,exams:68}, Science:{assignments:8,tests:9,notes:6,exams:63} },
  STU004: { Mathematics:{assignments:7,tests:7,notes:5,exams:55}, English:{assignments:7,tests:7,notes:5,exams:57}, Science:{assignments:8,tests:7,notes:5,exams:52} },
};
const CHAT_INIT = [
  {id:1,sender:"STU002",text:"Hey everyone! Did anyone finish the math assignment?",time:"09:12"},
  {id:2,sender:"STU003",text:"Yes! Question 5 was tricky but I got it 😅",time:"09:15"},
  {id:3,sender:"STU001",text:"Can someone explain question 5?",time:"09:17"},
  {id:4,sender:"STU004",text:"Sure! You need to use simultaneous equations for that one",time:"09:18"},
];
const GALLERY = [
  {id:1,emoji:"🏆",title:"Academic Excellence Award",caption:"2023 Regional Champions",color:"#C9982A"},
  {id:2,emoji:"⚽",title:"Inter-School Football",caption:"Sports Day 2024",color:"#3b82f6"},
  {id:3,emoji:"🎨",title:"Art Exhibition",caption:"Annual Art Showcase",color:"#ec4899"},
  {id:4,emoji:"🔬",title:"Science Fair",caption:"Innovation Challenge",color:"#22c55e"},
  {id:5,emoji:"🎭",title:"Cultural Festival",caption:"Heritage Celebration",color:"#f97316"},
  {id:6,emoji:"📚",title:"Reading Week",caption:"Library Month 2024",color:"#8b5cf6"},
  {id:7,emoji:"🎓",title:"Graduation Ceremony",caption:"Class of 2024",color:"#C9982A"},
  {id:8,emoji:"🏅",title:"Athletics Day",caption:"Inter-House Competition",color:"#14b8a6"},
  {id:9,emoji:"🎵",title:"Music Concert",caption:"Christmas Carol Night",color:"#ef4444"},
];

const calcTotal = g => g ? (g.assignments||0)+(g.tests||0)+(g.notes||0)+(g.exams||0) : 0;
const getGrade = s => s>=75?{l:"A",c:"#22c55e"}:s>=65?{l:"B",c:"#3b82f6"}:s>=55?{l:"C",c:"#f59e0b"}:s>=45?{l:"D",c:"#f97316"}:{l:"F",c:"#ef4444"};
const ini = name => name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();

const CSS = (dk) => `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
:root{
  --gold:#C9982A;--gl:#E8B84B;--gd:#9A700A;
  --bg:${dk?"#0C1220":"#F5F2EC"};
  --bg2:${dk?"#131D2E":"#FFFFFF"};
  --bg3:${dk?"#1A2540":"#EBE7DF"};
  --sf:${dk?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.04)"};
  --sf2:${dk?"rgba(255,255,255,0.09)":"rgba(0,0,0,0.07)"};
  --bd:${dk?"rgba(201,152,42,0.22)":"rgba(201,152,42,0.28)"};
  --bd2:${dk?"rgba(255,255,255,0.09)":"rgba(0,0,0,0.1)"};
  --tx:${dk?"#EDE8DF":"#1A1208"};
  --tx2:${dk?"#8FA0B4":"#5A4A36"};
  --tx3:${dk?"#5C6E82":"#8A7862"};
  --nb:${dk?"rgba(12,18,32,0.96)":"rgba(245,242,236,0.96)"};
  --sh:${dk?"0 20px 60px rgba(0,0,0,0.55)":"0 20px 60px rgba(0,0,0,0.1)"};
  --csh:${dk?"0 6px 28px rgba(0,0,0,0.4)":"0 6px 28px rgba(0,0,0,0.07)"};
}
body{background:var(--bg);color:var(--tx);font-family:'DM Sans',sans-serif;transition:background .3s,color .3s}
.wrap{width:390px;height:844px;margin:0 auto;background:var(--bg);display:flex;flex-direction:column;position:relative;overflow:hidden;border-radius:44px;box-shadow:0 50px 140px rgba(0,0,0,.75),0 0 0 1px rgba(201,152,42,.3)}

/* NAV */
.tnav{position:absolute;top:0;left:0;right:0;z-index:100;background:var(--nb);backdrop-filter:blur(20px);border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:44px 44px 0 0}
.nlogo{display:flex;align-items:center;gap:7px;cursor:pointer}
.nlogo-ic{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--gold),var(--gd));display:flex;align-items:center;justify-content:center;font-size:15px}
.nlogo-tx{font-family:'Playfair Display',serif;font-size:15px;font-weight:700;color:var(--tx)}
.nlinks{display:flex;gap:1px;align-items:center}
.nlink{padding:5px 8px;border-radius:7px;font-size:11.5px;font-weight:500;color:var(--tx2);cursor:pointer;border:none;background:none;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap}
.nlink:hover,.nlink.on{color:var(--gold);background:rgba(201,152,42,.1)}
.ttoggle{width:30px;height:30px;border-radius:9px;background:var(--sf2);border:1px solid var(--bd2);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;transition:all .2s;flex-shrink:0}
.ttoggle:hover{background:rgba(201,152,42,.15);border-color:var(--gold)}

/* SCROLL */
.pgc{flex:1;overflow-y:auto;padding-top:58px}
.pgc::-webkit-scrollbar{width:0}

/* HERO */
.hero{background:${dk?"linear-gradient(160deg,#0C1220,#111D30,#0C1220)":"linear-gradient(160deg,#F5F2EC,#EBE7DF,#F5F2EC)"};padding:36px 22px 32px;position:relative;overflow:hidden;text-align:center}
.hpat{position:absolute;inset:0;opacity:.04;background-image:repeating-linear-gradient(45deg,var(--gold) 0,var(--gold) 1px,transparent 0,transparent 50%);background-size:18px 18px;pointer-events:none}
.hglow{position:absolute;top:-80px;left:50%;transform:translateX(-50%);width:320px;height:220px;background:radial-gradient(ellipse,rgba(201,152,42,.16) 0%,transparent 70%);pointer-events:none}
.hbadge{display:inline-flex;align-items:center;gap:5px;background:rgba(201,152,42,.11);border:1px solid var(--bd);border-radius:20px;padding:4px 12px;font-size:10px;font-weight:700;color:var(--gold);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px}
.hcrest{width:76px;height:76px;background:linear-gradient(135deg,var(--gold),var(--gd));border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:38px;margin:0 auto 14px;box-shadow:0 14px 44px rgba(201,152,42,.35);animation:cIn .7s cubic-bezier(.34,1.56,.64,1) both}
@keyframes cIn{from{opacity:0;transform:scale(.6) translateY(20px)}to{opacity:1;transform:none}}
.htitle{font-family:'Playfair Display',serif;font-size:32px;font-weight:900;color:var(--tx);line-height:1.1;margin-bottom:7px;animation:fup .6s .1s both}
.htitle span{color:var(--gold)}
.hsub{font-size:12px;color:var(--tx2);letter-spacing:2.5px;text-transform:uppercase;font-weight:400;margin-bottom:12px;animation:fup .6s .2s both}
.hmotto{font-family:'Playfair Display',serif;font-size:14px;font-style:italic;color:var(--gl);margin-bottom:20px;animation:fup .6s .3s both}
@keyframes fup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.hstats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:20px;animation:fup .6s .4s both}
.hstat{background:var(--sf2);border:1px solid var(--bd2);border-radius:12px;padding:11px 6px;text-align:center}
.hstat-n{font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:var(--gold)}
.hstat-l{font-size:10px;color:var(--tx3);margin-top:2px;font-weight:500}
.hcta{display:flex;gap:9px;animation:fup .6s .5s both}
.bgold{flex:1;padding:13px;background:linear-gradient(135deg,var(--gold),var(--gd));border:none;border-radius:13px;color:#fff;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 6px 20px rgba(201,152,42,.3);transition:all .2s}
.bgold:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(201,152,42,.45)}
.boutl{flex:1;padding:13px;background:transparent;border:1.5px solid var(--bd);border-radius:13px;color:var(--gold);font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all .2s}
.boutl:hover{background:rgba(201,152,42,.08);border-color:var(--gold)}

/* SECTIONS */
.sec{padding:22px 20px;border-bottom:1px solid var(--bd2)}
.eyebrow{font-size:10px;font-weight:700;color:var(--gold);letter-spacing:2px;text-transform:uppercase;margin-bottom:5px}
.shead{font-family:'Playfair Display',serif;font-size:21px;font-weight:700;color:var(--tx);margin-bottom:12px;line-height:1.25}
.sbody{font-size:13px;color:var(--tx2);line-height:1.7}
.vgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px}
.vc{background:var(--sf);border:1px solid var(--bd2);border-radius:13px;padding:13px;transition:all .2s}
.vc:hover{border-color:var(--gold);background:rgba(201,152,42,.05)}
.vi{font-size:22px;margin-bottom:5px}
.vt{font-size:12px;font-weight:700;color:var(--tx);margin-bottom:2px}
.vd{font-size:11px;color:var(--tx3);line-height:1.5}
.nc{background:var(--bg2);border:1px solid var(--bd2);border-radius:15px;padding:14px;margin-bottom:9px;display:flex;gap:11px;align-items:flex-start;box-shadow:var(--csh);cursor:pointer;transition:all .2s}
.nc:hover{border-color:var(--gold);transform:translateY(-2px)}
.ndb{width:42px;flex-shrink:0;background:linear-gradient(135deg,var(--gold),var(--gd));border-radius:11px;padding:7px 4px;text-align:center}
.ndd{font-family:'Playfair Display',serif;font-size:17px;font-weight:900;color:#fff;line-height:1}
.ndm{font-size:9px;font-weight:700;color:rgba(255,255,255,.8);text-transform:uppercase}
.nt{font-size:13px;font-weight:600;color:var(--tx);margin-bottom:3px;line-height:1.4}
.nd{font-size:12px;color:var(--tx3);line-height:1.5}

/* ABOUT */
.ahero{background:${dk?"linear-gradient(135deg,rgba(201,152,42,.1),transparent)":"linear-gradient(135deg,rgba(201,152,42,.07),transparent)"};padding:28px 22px 24px;border-bottom:1px solid var(--bd2)}
.ahero-row{display:flex;gap:14px;align-items:center;margin-bottom:18px}
.aico{width:62px;height:62px;flex-shrink:0;background:linear-gradient(135deg,var(--gold),var(--gd));border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 8px 24px rgba(201,152,42,.3)}
.atitle{font-family:'Playfair Display',serif;font-size:24px;font-weight:900;color:var(--tx);line-height:1.15}
.asub{font-size:12px;color:var(--tx3);margin-top:3px}
.adiv{height:2px;background:linear-gradient(90deg,var(--gold),transparent);border-radius:2px;margin:18px 0}
.pcrd{display:flex;gap:12px;align-items:center;background:var(--bg2);border:1px solid var(--bd2);border-radius:17px;padding:15px;box-shadow:var(--csh)}
.pava{width:54px;height:54px;border-radius:15px;background:linear-gradient(135deg,var(--gd),var(--gold));display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0}
.pname{font-family:'Playfair Display',serif;font-size:15px;font-weight:700;color:var(--tx)}
.prole{font-size:11px;color:var(--gold);margin-top:2px;font-weight:700}
.pq{font-size:12px;color:var(--tx2);margin-top:5px;font-style:italic;line-height:1.5}
.sgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px}
.sc{background:var(--bg2);border:1px solid var(--bd2);border-radius:13px;padding:13px;text-align:center;box-shadow:var(--csh);transition:all .2s}
.sc:hover{border-color:var(--gold)}
.se{font-size:26px;margin-bottom:5px}
.sn{font-size:12px;font-weight:700;color:var(--tx)}
.ss{font-size:11px;color:var(--gold);margin-top:2px}
.tl{padding:0 22px 22px}
.tli{display:flex;gap:14px;padding-bottom:18px;position:relative}
.tli:not(:last-child)::after{content:'';position:absolute;left:18px;top:34px;bottom:0;width:2px;background:var(--bd2)}
.tld{width:38px;height:38px;flex-shrink:0;border-radius:11px;background:linear-gradient(135deg,var(--gold),var(--gd));display:flex;align-items:center;justify-content:center;font-size:17px}
.tly{font-size:10px;font-weight:700;color:var(--gold);letter-spacing:1px}
.tle{font-size:13px;font-weight:700;color:var(--tx);margin-top:2px}
.tldesc{font-size:11px;color:var(--tx3);margin-top:2px;line-height:1.5}

/* GALLERY */
.ghdr{padding:26px 22px 18px;background:var(--bg2);border-bottom:1px solid var(--bd2)}
.ggrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:18px}
.gi{border-radius:17px;overflow:hidden;background:var(--bg2);border:1px solid var(--bd2);cursor:pointer;transition:all .25s;box-shadow:var(--csh)}
.gi:hover{transform:scale(1.02);border-color:var(--gold)}
.gt{height:95px;display:flex;align-items:center;justify-content:center;font-size:46px;position:relative}
.gi:nth-child(3n+1) .gt{height:125px;font-size:60px}
.gov{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,rgba(0,0,0,.45) 100%)}
.ginf{padding:9px 11px 11px}
.gtt{font-size:11.5px;font-weight:700;color:var(--tx)}
.gcap{font-size:10.5px;color:var(--tx3);margin-top:2px}

/* CONTACT */
.chero{padding:26px 22px;background:var(--bg2);border-bottom:1px solid var(--bd2);text-align:center}
.ccds{display:flex;flex-direction:column;gap:9px;padding:18px}
.ccd{background:var(--bg2);border:1px solid var(--bd2);border-radius:17px;padding:14px 16px;display:flex;align-items:center;gap:13px;box-shadow:var(--csh);cursor:pointer;transition:all .2s}
.ccd:hover{border-color:var(--gold);transform:translateX(3px)}
.cico{width:44px;height:44px;flex-shrink:0;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:21px}
.clbl{font-size:10.5px;font-weight:700;color:var(--tx3);text-transform:uppercase;letter-spacing:1px}
.cval{font-size:13px;font-weight:600;color:var(--tx);margin-top:2px}
.cfw{padding:0 18px 28px}
.cftitle{font-family:'Playfair Display',serif;font-size:19px;font-weight:700;color:var(--tx);margin-bottom:14px}
.cfg{margin-bottom:12px}
.cfl{font-size:11px;font-weight:700;color:var(--tx3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px;display:block}
.cfi{width:100%;background:var(--bg2);border:1.5px solid var(--bd2);border-radius:11px;padding:12px 13px;color:var(--tx);font-family:'DM Sans',sans-serif;font-size:13px;outline:none;transition:all .2s}
.cfi:focus{border-color:var(--gold)}
.cfi::placeholder{color:var(--tx3)}
textarea.cfi{resize:none;height:90px}

/* PORTAL */
.portal{padding:30px 22px;display:flex;flex-direction:column;align-items:center;min-height:580px}
.ptico{width:76px;height:76px;background:linear-gradient(135deg,var(--gold),var(--gd));border-radius:22px;display:flex;align-items:center;justify-content:center;font-size:38px;margin-bottom:14px;box-shadow:0 14px 44px rgba(201,152,42,.3)}
.pttitle{font-family:'Playfair Display',serif;font-size:26px;font-weight:900;color:var(--tx);margin-bottom:5px;text-align:center}
.ptsub{font-size:12px;color:var(--tx2);margin-bottom:28px;text-align:center}
.ptcds{display:flex;flex-direction:column;gap:12px;width:100%}
.ptcd{background:var(--bg2);border:1.5px solid var(--bd2);border-radius:19px;padding:18px 20px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:all .3s;box-shadow:var(--csh)}
.ptcd:hover{border-color:var(--gold);background:${dk?"rgba(201,152,42,.06)":"rgba(201,152,42,.04)"};transform:translateY(-3px);box-shadow:0 14px 44px rgba(201,152,42,.18)}
.ptcico{width:52px;height:52px;flex-shrink:0;border-radius:15px;font-size:27px;display:flex;align-items:center;justify-content:center}
.ptctitle{font-family:'Playfair Display',serif;font-size:17px;font-weight:700;color:var(--tx)}
.ptcdesc{font-size:11.5px;color:var(--tx2);margin-top:2px}
.ptarr{margin-left:auto;font-size:20px;color:var(--gold)}

/* LOGIN */
.logp{padding:22px;display:flex;flex-direction:column;min-height:580px}
.bback{display:flex;align-items:center;gap:5px;background:none;border:none;color:var(--tx2);font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;padding:0;margin-bottom:24px;transition:color .2s}
.bback:hover{color:var(--gold)}
.lico{width:62px;height:62px;background:linear-gradient(135deg,var(--gold),var(--gd));border-radius:19px;font-size:30px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;box-shadow:0 10px 32px rgba(201,152,42,.3)}
.ltitle{font-family:'Playfair Display',serif;font-size:24px;font-weight:900;color:var(--tx);margin-bottom:3px}
.lsub{font-size:12px;color:var(--tx2);margin-bottom:24px}
.flbl{font-size:10.5px;font-weight:700;color:var(--tx3);text-transform:uppercase;letter-spacing:.9px;margin-bottom:6px;display:block}
.finp{width:100%;background:var(--bg2);border:1.5px solid var(--bd2);border-radius:13px;padding:14px 15px;color:var(--tx);font-family:'DM Sans',sans-serif;font-size:14px;outline:none;transition:all .2s;margin-bottom:14px}
.finp:focus{border-color:var(--gold)}
.finp::placeholder{color:var(--tx3)}
.bprimary{width:100%;padding:15px;background:linear-gradient(135deg,var(--gold),var(--gd));border:none;border-radius:13px;color:#fff;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 7px 24px rgba(201,152,42,.33);transition:all .2s}
.bprimary:hover{transform:translateY(-2px)}
.errmsg{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.25);border-radius:11px;padding:11px 13px;color:#ef4444;font-size:12.5px;margin:8px 0}
.dhint{margin-top:16px;padding:13px 15px;background:var(--sf);border:1px solid var(--bd2);border-radius:13px;font-size:11.5px;color:var(--tx2);line-height:1.9}
.dhint strong{color:var(--gold)}

/* STUDENT/STAFF SHELL */
.shell{display:flex;flex-direction:column;height:100%}
.atbar{background:var(--nb);backdrop-filter:blur(20px);border-bottom:1px solid var(--bd);padding:13px 18px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.attitle{font-family:'Playfair Display',serif;font-size:17px;font-weight:700;color:var(--tx)}
.atsub{font-size:10.5px;color:var(--gold);margin-top:1px;font-weight:600}
.uava{width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,var(--gold),var(--gd));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;cursor:pointer}
.icont{flex:1;overflow-y:auto;padding:16px 16px 78px}
.icont::-webkit-scrollbar{width:0}
.bnav{position:absolute;bottom:0;left:0;right:0;background:var(--nb);backdrop-filter:blur(20px);border-top:1px solid var(--bd);display:flex;padding:6px 0 17px;border-radius:0 0 44px 44px}
.bni{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:7px 0;border:none;background:none}
.bnico{font-size:19px}
.bnlbl{font-size:9px;color:var(--tx3);letter-spacing:.3px;font-weight:500}
.bni.on .bnlbl{color:var(--gold);font-weight:700}

/* DASHBOARD */
.dgreet{font-family:'Playfair Display',serif;font-size:21px;font-weight:900;color:var(--tx);margin-bottom:3px}
.dsub{font-size:12px;color:var(--tx2);margin-bottom:18px}
.dstats{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:14px}
.dst{background:var(--bg2);border:1px solid var(--bd2);border-radius:15px;padding:15px 11px;text-align:center;box-shadow:var(--csh)}
.dstn{font-family:'Playfair Display',serif;font-size:24px;font-weight:900;color:var(--gold)}
.dstl{font-size:10.5px;color:var(--tx3);margin-top:3px;font-weight:500}
.card{background:var(--bg2);border:1px solid var(--bd2);border-radius:17px;padding:16px;margin-bottom:13px;box-shadow:var(--csh)}
.ctitle{font-size:10px;font-weight:700;color:var(--gold);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:12px}
.srow{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--bd2)}
.srow:last-child{border-bottom:none}
.srnm{font-size:13.5px;font-weight:600;color:var(--tx)}
.gpill{padding:3px 9px;border-radius:7px;font-size:11.5px;font-weight:700;background:var(--sf2)}
.sbk{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:13px}
.sbi{background:var(--sf);border-radius:9px;padding:8px 4px;text-align:center}
.sbv{font-family:'Playfair Display',serif;font-size:16px;font-weight:900}
.sbl{font-size:9px;color:var(--tx3);margin-top:2px}

/* CHAT */
.cghdr{background:${dk?"rgba(201,152,42,.07)":"rgba(201,152,42,.07)"};border:1px solid var(--bd);border-radius:13px;padding:11px 13px;margin-bottom:14px;display:flex;align-items:center;gap:7px}
.odot{width:7px;height:7px;background:#22c55e;border-radius:50%;animation:blink 2s infinite;flex-shrink:0}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
.msgs{display:flex;flex-direction:column;gap:9px;margin-bottom:13px}
.bbl{padding:10px 13px;border-radius:15px;font-size:13px;line-height:1.55;max-width:76%}
.bbl.me{background:linear-gradient(135deg,var(--gold),var(--gd));color:#fff;align-self:flex-end;border-bottom-right-radius:3px}
.bbl.ot{background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);align-self:flex-start;border-bottom-left-radius:3px}
.msn{font-size:10px;font-weight:700;color:var(--gold);margin-bottom:3px}
.mst{font-size:10px;opacity:.55;margin-top:2px;text-align:right}
.cinrow{display:flex;gap:7px}
.cinp{flex:1;background:var(--bg2);border:1.5px solid var(--bd2);border-radius:13px;padding:12px 13px;color:var(--tx);font-family:'DM Sans',sans-serif;font-size:13px;outline:none;resize:none;transition:border-color .2s}
.cinp:focus{border-color:var(--gold)}
.cinp::placeholder{color:var(--tx3)}
.sbtn{width:44px;height:44px;border-radius:13px;flex-shrink:0;background:linear-gradient(135deg,var(--gold),var(--gd));border:none;cursor:pointer;font-size:15px;color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .15s}
.sbtn:hover{transform:scale(1.06)}

/* BOT */
.brow{display:flex;gap:7px;align-items:flex-start;margin-bottom:12px}
.bico{width:32px;height:32px;flex-shrink:0;border-radius:11px;background:linear-gradient(135deg,var(--gold),var(--gd));display:flex;align-items:center;justify-content:center;font-size:15px}
.bbbl{background:var(--sf2);border:1px solid var(--bd2);border-radius:15px;border-top-left-radius:3px;padding:10px 13px;font-size:13px;line-height:1.6;flex:1;color:var(--tx)}
.urow{display:flex;justify-content:flex-end;margin-bottom:12px}
.ubbl{max-width:72%;background:linear-gradient(135deg,var(--gold),var(--gd));color:#fff;border-radius:15px;border-bottom-right-radius:3px;padding:10px 13px;font-size:13px;line-height:1.5}
.tdots{display:flex;gap:3px;padding:2px 0}
.tdots span{width:5px;height:5px;background:var(--tx3);border-radius:50%;animation:td 1.2s infinite}
.tdots span:nth-child(2){animation-delay:.2s}.tdots span:nth-child(3){animation-delay:.4s}
@keyframes td{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-5px);opacity:1}}
.qchips{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}
.qchip{padding:5px 11px;border-radius:18px;border:1px solid var(--bd2);background:var(--sf);color:var(--tx2);font-size:11px;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif}
.qchip:hover{border-color:var(--gold);color:var(--gold)}

/* STAFF */
.tabrow{display:flex;gap:7px;margin-bottom:16px;overflow-x:auto}
.tabrow::-webkit-scrollbar{height:0}
.tabp{padding:7px 15px;border-radius:9px;border:1px solid var(--bd2);background:var(--sf);color:var(--tx2);font-family:'DM Sans',sans-serif;font-size:11.5px;cursor:pointer;white-space:nowrap;transition:all .2s}
.tabp.on{background:linear-gradient(135deg,var(--gold),var(--gd));color:#fff;border-color:var(--gold);font-weight:700}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.chp{padding:6px 13px;border-radius:9px;background:var(--sf);border:1px solid var(--bd2);color:var(--tx2);font-size:11.5px;cursor:pointer;transition:all .2s}
.chp.on{background:rgba(201,152,42,.12);border-color:var(--gold);color:var(--gold);font-weight:600}
.grange{width:100%;height:4px;background:var(--sf2);border-radius:2px;outline:none;-webkit-appearance:none}
.grange::-webkit-slider-thumb{-webkit-appearance:none;width:17px;height:17px;border-radius:50%;background:linear-gradient(135deg,var(--gold),var(--gd));cursor:pointer;box-shadow:0 3px 10px rgba(201,152,42,.4)}
.svbtn{width:100%;padding:14px;background:linear-gradient(135deg,var(--gold),var(--gd));border:none;border-radius:13px;color:#fff;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 7px 22px rgba(201,152,42,.3);transition:all .2s}
.svbtn:hover{transform:translateY(-2px)}
.regitem{display:flex;align-items:center;gap:11px;background:var(--bg2);border:1px solid var(--bd2);border-radius:15px;padding:12px 13px;margin-bottom:9px;box-shadow:var(--csh)}
.rava{width:40px;height:40px;border-radius:12px;background:var(--sf2);display:flex;align-items:center;justify-content:center;font-size:19px;flex-shrink:0}
.rname{font-size:13.5px;font-weight:700;color:var(--tx)}
.rdet{font-size:11px;color:var(--tx3);margin-top:2px}
.addform{background:${dk?"rgba(201,152,42,.05)":"rgba(201,152,42,.04)"};border:1.5px dashed var(--gold);border-radius:15px;padding:16px;margin-top:12px}
.grow{margin-bottom:12px}
.grlbl{display:flex;justify-content:space-between;font-size:11.5px;color:var(--tx2);margin-bottom:6px;font-weight:600}
.grlbl span{color:var(--gold)}

.toast{position:fixed;bottom:102px;left:50%;transform:translateX(-50%);background:#22c55e;color:#fff;padding:10px 20px;border-radius:11px;font-size:13px;font-weight:700;z-index:999;white-space:nowrap;animation:tin .3s cubic-bezier(.34,1.56,.64,1) both}
@keyframes tin{from{opacity:0;transform:translateX(-50%) translateY(18px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
.sin{animation:sin .3s cubic-bezier(.25,.46,.45,.94) both}
@keyframes sin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
select.finp option,select.cfi option{background:var(--bg2);color:var(--tx)}
`;

export default function App() {
  const [dk, setDk] = useState(true);
  const [page, setPage] = useState("home");
  const [stab, setStab] = useState("dashboard");
  const [ssec, setSsec] = useState("students");
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [lid, setLid] = useState("");
  const [lpin, setLpin] = useState("");
  const [lerr, setLerr] = useState("");
  const [cmsg, setCmsg] = useState("");
  const [chats, setChats] = useState(CHAT_INIT);
  const [bots, setBots] = useState([{r:"bot",t:"Hi! I'm your Claude-powered AI study assistant. Ask me anything — I'm here to help you learn! 📚"}]);
  const [binp, setBinp] = useState("");
  const [bload, setBload] = useState(false);
  const [selStu, setSelStu] = useState("STU001");
  const [selSub, setSelSub] = useState("Mathematics");
  const [gi, setGi] = useState({assignments:8,tests:8,notes:6,exams:58});
  const [gdata, setGdata] = useState(GRADES_INIT);
  const [stus, setStus] = useState(STUDENTS);
  const [showAdd, setShowAdd] = useState(false);
  const [newStu, setNewStu] = useState({name:"",id:"",class:"JSS 1A"});
  const [toast, setToast] = useState(null);
  const [cf, setCf] = useState({name:"",email:"",msg:""});
  const [exSub, setExSub] = useState(null);
  const ceRef = useRef(null);
  const beRef = useRef(null);

  useEffect(()=>{ceRef.current?.scrollIntoView({behavior:"smooth"})},[chats]);
  useEffect(()=>{beRef.current?.scrollIntoView({behavior:"smooth"})},[bots]);
  useEffect(()=>{const g=(gdata[selStu]||{})[selSub];if(g)setGi({...g})},[selStu,selSub]);

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(null),3000)};
  const doLogin=()=>{
    setLerr("");
    if(role==="student"){
      const s=stus.find(s=>s.id===lid.trim()&&s.pin===lpin.trim());
      if(s){setUser(s);setPage("student");setLid("");setLpin("");}else setLerr("Invalid Student ID or PIN.");
    }else{
      const s=STAFF.find(s=>s.id===lid.trim()&&s.pin===lpin.trim());
      if(s){setUser(s);setPage("staff");setLid("");setLpin("");}else setLerr("Invalid Staff ID or PIN.");
    }
  };
  const sendChat=()=>{
    if(!cmsg.trim())return;
    setChats(p=>[...p,{id:p.length+1,sender:user.id,text:cmsg,time:new Date().toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"})}]);
    setCmsg("");
  };
  const sendBot=async()=>{
    if(!binp.trim()||bload)return;
    const txt=binp;setBinp("");
    setBots(p=>[...p,{r:"user",t:txt}]);
    setBload(true);
    try{
      const hist=bots.filter(m=>m.r!=="bot").map(m=>({role:"user",content:m.t}));
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:"You are a friendly AI study assistant for Divine Step School students. Keep answers concise, clear, and encouraging.",messages:[...hist,{role:"user",content:txt}]})});
      const d=await res.json();
      setBots(p=>[...p,{r:"bot",t:d.content?.[0]?.text||"Try again in a moment!"}]);
    }catch{setBots(p=>[...p,{r:"bot",t:"Connection error. Please try again."}]);}
    setBload(false);
  };
  const saveGrades=()=>{
    setGdata(p=>({...p,[selStu]:{...p[selStu],[selSub]:{...gi}}}));
    showToast("✅ Grades saved!");
  };
  const addStu=()=>{
    if(!newStu.name||!newStu.id)return;
    setStus(p=>[...p,{id:newStu.id,name:newStu.name,class:newStu.class,pin:"0000"}]);
    setNewStu({name:"",id:"",class:"JSS 1A"});setShowAdd(false);
    showToast("✅ Student registered!");
  };

  const navs=[{k:"home",l:"Home"},{k:"about",l:"About"},{k:"gallery",l:"Gallery"},{k:"contact",l:"Contact"},{k:"portal",l:"Portal"}];
  const isApp=["student","staff"].includes(page);

  return(<>
    <style>{CSS(dk)}</style>
    <div style={{minHeight:"100vh",background:dk?"#060a12":"#C8C4BC",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div className="wrap">

      {/* TOP NAV */}
      {!isApp&&<nav className="tnav">
        <div className="nlogo" onClick={()=>setPage("home")}>
          <div className="nlogo-ic">🏫</div>
          <span className="nlogo-tx">Divine Step</span>
        </div>
        <div className="nlinks">
          {navs.map(n=><button key={n.k} className={`nlink ${page===n.k||((page==="login-student"||page==="login-staff")&&n.k==="portal")?"on":""}`} onClick={()=>setPage(n.k)}>{n.l}</button>)}
        </div>
        <div className="ttoggle" onClick={()=>setDk(d=>!d)}>{dk?"☀️":"🌙"}</div>
      </nav>}

      {/* ── HOME ── */}
      {page==="home"&&<div className="pgc sin">
        <div className="hero">
          <div className="hpat"/><div className="hglow"/>
          <div className="hbadge">✦ Est. 2005 · Lagos, Nigeria</div>
          <div className="hcrest">🏫</div>
          <div className="htitle">Divine <span>Step</span><br/>School</div>
          <div className="hsub">Excellence · Faith · Character</div>
          <div className="hmotto">"Each step is divinely guided"</div>
          <div className="hstats">
            {[["1,200+","Students"],["80+","Staff"],["19","Years"]].map(([n,l])=><div key={l} className="hstat"><div className="hstat-n">{n}</div><div className="hstat-l">{l}</div></div>)}
          </div>
          <div className="hcta">
            <button className="bgold" onClick={()=>setPage("portal")}>Student Portal</button>
            <button className="boutl" onClick={()=>setPage("about")}>Learn More</button>
          </div>
        </div>
        <div className="sec">
          <div className="eyebrow">Welcome</div>
          <div className="shead">Nurturing Tomorrow's Leaders Today</div>
          <div className="sbody">Divine Step School is a premier educational institution in Lagos, dedicated to developing well-rounded individuals through academic excellence, strong moral values, and spiritual grounding. We provide a safe, stimulating environment where every child can thrive and discover their full potential.</div>
          <div className="vgrid">
            {[["⭐","Academic Excellence","Top-quality curriculum with experienced educators"],["🙏","Faith & Values","Character formation guided by strong moral principles"],["🔬","Innovation","Modern STEM-focused programs and digital learning"],["🤝","Community","A warm, inclusive family-like school environment"]].map(([i,t,d])=><div key={t} className="vc"><div className="vi">{i}</div><div className="vt">{t}</div><div className="vd">{d}</div></div>)}
          </div>
        </div>
        <div className="sec">
          <div className="eyebrow">Latest News</div>
          <div className="shead">School Updates</div>
          {[{day:"18",mon:"Feb",t:"2024/2025 Third Term Begins",d:"Third term officially commences. All students are expected to resume with full materials."},
            {day:"05",mon:"Mar",t:"Annual Science Fair Registration",d:"Registration now open for the 2025 inter-school science & innovation competition."},
            {day:"22",mon:"Mar",t:"Parent-Teacher Conference",d:"Quarterly PTA meeting scheduled. Parents are urged to attend for student progress review."}].map(n=>(
            <div key={n.day} className="nc">
              <div className="ndb"><div className="ndd">{n.day}</div><div className="ndm">{n.mon}</div></div>
              <div><div className="nt">{n.t}</div><div className="nd">{n.d}</div></div>
            </div>
          ))}
        </div>
      </div>}

      {/* ── ABOUT ── */}
      {page==="about"&&<div className="pgc sin">
        <div className="ahero">
          <div className="ahero-row">
            <div className="aico">🏫</div>
            <div><div className="atitle">About Divine Step</div><div className="asub">Shaping futures since 2005</div></div>
          </div>
          <div className="sbody">Founded in 2005 by Dr. Grace Adebayo, Divine Step School was born from a vision to provide quality, value-based education to every child regardless of background. Today we stand as one of Lagos State's most respected institutions, proud of our academic pedigree and the leaders we have produced across Nigeria.</div>
          <div className="adiv"/>
          <div className="pcrd">
            <div className="pava">👩‍💼</div>
            <div>
              <div className="pname">Dr. Grace Adebayo</div>
              <div className="prole">Founder & Principal</div>
              <div className="pq">"Every child carries a divine purpose. Our role is to help them discover and walk in it."</div>
            </div>
          </div>
        </div>
        <div className="sec">
          <div className="eyebrow">Our Team</div>
          <div className="shead">Meet the Staff</div>
          <div className="sgrid">
            {[["👨‍🏫","Mr. Adeyemi","Mathematics"],["👩‍🏫","Mrs. Okafor","English"],["👨‍🔬","Mr. Balogun","Sciences"],["👩‍🎨","Mrs. Eze","Creative Arts"],["👨‍💻","Mr. Yakubu","ICT"],["👩‍⚕️","Mrs. Dada","Guidance"]].map(([e,n,s])=>(
              <div key={n} className="sc"><div className="se">{e}</div><div className="sn">{n}</div><div className="ss">{s}</div></div>
            ))}
          </div>
        </div>
        <div className="tl" style={{paddingTop:0}}>
          <div className="eyebrow" style={{paddingTop:22}}>Our Journey</div>
          <div className="shead">School Milestones</div>
          {[["🏗️","2005","School Founded","Opened with 120 students and a vision for excellence"],
            ["🏆","2010","First WAEC Cohort","100% pass rate — a record in our first external exams"],
            ["🔬","2015","STEM Lab Opens","State-of-the-art science & computer labs commissioned"],
            ["🌍","2020","Digital Learning","Launched e-learning platform through COVID-19 pandemic"],
            ["🎓","2024","1,200 Students","Milestone enrollment — our largest class in 19 years"]].map(([ic,yr,ev,desc])=>(
            <div key={yr} className="tli">
              <div className="tld">{ic}</div>
              <div><div className="tly">{yr}</div><div className="tle">{ev}</div><div className="tldesc">{desc}</div></div>
            </div>
          ))}
        </div>
      </div>}

      {/* ── GALLERY ── */}
      {page==="gallery"&&<div className="pgc sin">
        <div className="ghdr">
          <div className="eyebrow">Media</div>
          <div className="shead" style={{marginBottom:3}}>School Gallery</div>
          <div style={{fontSize:12,color:"var(--tx2)"}}>Moments that define our community</div>
        </div>
        <div className="ggrid">
          {GALLERY.map((item,i)=>(
            <div key={item.id} className="gi" style={{gridColumn:i%3===0?"span 2":"span 1"}}>
              <div className="gt" style={{background:`linear-gradient(135deg,${item.color}22,${item.color}0f)`}}>
                <span>{item.emoji}</span><div className="gov"/>
              </div>
              <div className="ginf"><div className="gtt">{item.title}</div><div className="gcap">{item.caption}</div></div>
            </div>
          ))}
        </div>
      </div>}

      {/* ── CONTACT ── */}
      {page==="contact"&&<div className="pgc sin">
        <div className="chero">
          <div style={{fontSize:42,marginBottom:9}}>📬</div>
          <div className="shead" style={{marginBottom:3}}>Get In Touch</div>
          <div style={{fontSize:12,color:"var(--tx2)"}}>We'd love to hear from you</div>
        </div>
        <div className="ccds">
          {[["📍","rgba(201,152,42,.12)","Address","12 Divine Step Close, Surulere, Lagos"],
            ["📞","rgba(34,197,94,.1)","Phone","+234 802 345 6789"],
            ["📧","rgba(59,130,246,.1)","Email","info@divinestepschool.edu.ng"],
            ["🕐","rgba(139,92,246,.1)","Office Hours","Mon–Fri, 7:30 AM – 4:00 PM"]].map(([ic,bg,l,v])=>(
            <div key={l} className="ccd">
              <div className="cico" style={{background:bg}}>{ic}</div>
              <div><div className="clbl">{l}</div><div className="cval">{v}</div></div>
            </div>
          ))}
        </div>
        <div className="cfw">
          <div className="cftitle">Send a Message</div>
          {[["Your Name","text","name","Full name"],["Email Address","email","email","email@example.com"]].map(([lbl,tp,key,ph])=>(
            <div key={key} className="cfg">
              <label className="cfl">{lbl}</label>
              <input className="cfi" type={tp} placeholder={ph} value={cf[key]} onChange={e=>setCf({...cf,[key]:e.target.value})}/>
            </div>
          ))}
          <div className="cfg">
            <label className="cfl">Message</label>
            <textarea className="cfi" placeholder="How can we help you?" value={cf.msg} onChange={e=>setCf({...cf,msg:e.target.value})}/>
          </div>
          <button className="bgold" style={{width:"100%"}} onClick={()=>{showToast("✅ Message sent!");setCf({name:"",email:"",msg:""});}}>Send Message</button>
        </div>
      </div>}

      {/* ── PORTAL ── */}
      {page==="portal"&&<div className="pgc sin">
        <div className="portal">
          <div className="ptico">🔐</div>
          <div className="pttitle">School Portal</div>
          <div className="ptsub">Select your role to continue</div>
          <div className="ptcds">
            <div className="ptcd" onClick={()=>{setRole("student");setPage("login-student");}}>
              <div className="ptcico" style={{background:"rgba(59,130,246,.12)"}}>🎒</div>
              <div><div className="ptctitle">Student Portal</div><div className="ptcdesc">View grades, chat & AI study tutor</div></div>
              <div className="ptarr">›</div>
            </div>
            <div className="ptcd" onClick={()=>{setRole("staff");setPage("login-staff");}}>
              <div className="ptcico" style={{background:"rgba(201,152,42,.12)"}}>👨‍🏫</div>
              <div><div className="ptctitle">Staff Portal</div><div className="ptcdesc">Register students & manage grades</div></div>
              <div className="ptarr">›</div>
            </div>
          </div>
          <div style={{marginTop:26,padding:"13px 15px",background:"var(--sf)",border:"1px solid var(--bd2)",borderRadius:13,fontSize:11.5,color:"var(--tx2)",width:"100%",lineHeight:1.9}}>
            <strong style={{color:"var(--gold)"}}>Demo Logins:</strong><br/>
            Student: STU001 / 1234 &nbsp;|&nbsp; STU003 / 9012<br/>
            Staff: TCH001 / 0000
          </div>
        </div>
      </div>}

      {/* ── LOGIN ── */}
      {(page==="login-student"||page==="login-staff")&&<div className="pgc sin">
        <div className="logp">
          <button className="bback" onClick={()=>{setPage("portal");setLerr("");setLid("");setLpin("");}}>‹ Back to Portal</button>
          <div className="lico">{page==="login-student"?"🎒":"👨‍🏫"}</div>
          <div className="ltitle">{page==="login-student"?"Student Login":"Staff Login"}</div>
          <div className="lsub">{page==="login-student"?"Enter your Student ID and PIN":"Enter your Staff ID and PIN"}</div>
          <label className="flbl">{page==="login-student"?"Student ID":"Staff ID"}</label>
          <input className="finp" placeholder={page==="login-student"?"e.g. STU001":"e.g. TCH001"} value={lid} onChange={e=>setLid(e.target.value)}/>
          <label className="flbl">PIN</label>
          <input className="finp" type="password" placeholder="Enter PIN" value={lpin} onChange={e=>setLpin(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
          {lerr&&<div className="errmsg">{lerr}</div>}
          <button className="bprimary" onClick={doLogin}>Sign In →</button>
          <div className="dhint"><strong>Demo:</strong>{page==="login-student"?" STU001 / 1234 or STU003 / 9012":" TCH001 / 0000"}</div>
        </div>
      </div>}

      {/* ── STUDENT APP ── */}
      {page==="student"&&user&&(()=>{
        const gr=gdata[user.id]||{};
        const subs=Object.keys(gr);
        const avg=subs.length?Math.round(subs.reduce((s,sub)=>s+calcTotal(gr[sub]),0)/subs.length):0;
        const {l,c}=getGrade(avg);
        return<div className="shell">
          <div className="atbar">
            <div><div className="attitle">Divine Step</div><div className="atsub">{user.class}</div></div>
            <div style={{display:"flex",gap:7,alignItems:"center"}}>
              <div className="ttoggle" onClick={()=>setDk(d=>!d)}>{dk?"☀️":"🌙"}</div>
              <div style={{textAlign:"right",fontSize:11,color:"var(--tx2)"}}>
                <div style={{fontWeight:600}}>{user.name.split(" ")[0]}</div>
                <div style={{color:"var(--gold)",fontSize:10}}>{user.id}</div>
              </div>
              <div className="uava" onClick={()=>{setPage("home");setUser(null);}} title="Logout">{ini(user.name)}</div>
            </div>
          </div>
          <div className="icont">
            {/* DASHBOARD */}
            {stab==="dashboard"&&<div className="sin">
              <div className="dgreet">Hello, {user.name.split(" ")[0]}! 👋</div>
              <div className="dsub">{new Date().toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric"})}</div>
              <div className="dstats">
                <div className="dst"><div className="dstn">{avg}%</div><div className="dstl">Overall Avg</div></div>
                <div className="dst"><div className="dstn" style={{color:c}}>{l}</div><div className="dstl">Grade</div></div>
                <div className="dst"><div className="dstn">{subs.length}</div><div className="dstl">Subjects</div></div>
                <div className="dst"><div className="dstn">{chats.filter(m=>m.sender===user.id).length}</div><div className="dstl">Messages</div></div>
              </div>
              <div className="card">
                <div className="ctitle">Subject Summary</div>
                {subs.map(sub=>{const t=calcTotal(gr[sub]);const g=getGrade(t);return(
                  <div key={sub} className="srow">
                    <div className="srnm">{sub}</div>
                    <div style={{display:"flex",gap:7,alignItems:"center"}}>
                      <span style={{fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:900,color:g.c}}>{t}</span>
                      <span className="gpill" style={{color:g.c}}>{g.l}</span>
                    </div>
                  </div>
                );})}
              </div>
              <div className="card" style={{background:`linear-gradient(135deg,rgba(201,152,42,.1),transparent)`,borderColor:"rgba(201,152,42,.3)"}}>
                <div style={{display:"flex",gap:11,alignItems:"center"}}>
                  <span style={{fontSize:30}}>🤖</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:14,color:"var(--tx)"}}>AI Study Assistant</div>
                    <div style={{fontSize:11.5,color:"var(--tx2)",marginTop:2}}>Powered by Claude — ask anything</div>
                  </div>
                </div>
                <button className="svbtn" style={{marginTop:13}} onClick={()=>setStab("ai")}>Open AI Tutor →</button>
              </div>
            </div>}
            {/* RESULTS */}
            {stab==="results"&&<div className="sin">
              <div style={{marginBottom:14}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:700,color:"var(--tx)",marginBottom:3}}>Academic Results</div>
                <div style={{fontSize:11.5,color:"var(--tx2)"}}>Exams 70% · Assignments 10% · Tests 10% · Notes 10%</div>
              </div>
              {subs.map(sub=>{
                const g=gr[sub];const t=calcTotal(g);const grd=getGrade(t);const open=exSub===sub;
                return<div key={sub} className="card" style={{cursor:"pointer"}} onClick={()=>setExSub(open?null:sub)}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"var(--tx)"}}>{sub}</div>
                      <div style={{fontSize:10.5,color:"var(--tx3)",marginTop:1}}>{open?"Tap to collapse":"Tap for breakdown"}</div>
                    </div>
                    <div style={{display:"flex",gap:7,alignItems:"center"}}>
                      <span style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:900,color:grd.c}}>{t}</span>
                      <span className="gpill" style={{color:grd.c,fontSize:13}}>{grd.l}</span>
                    </div>
                  </div>
                  {open&&<div className="sbk">
                    {[["Assignments",g.assignments,10],["Tests",g.tests,10],["Notes",g.notes,10],["Exams",g.exams,70]].map(([l,v,m])=>(
                      <div key={l} className="sbi">
                        <div className="sbv" style={{color:"var(--gold)"}}>{v}</div>
                        <div style={{fontSize:9,color:"var(--tx3)"}}>/{m}</div>
                        <div className="sbl">{l}</div>
                      </div>
                    ))}
                  </div>}
                </div>;
              })}
            </div>}
            {/* CHAT */}
            {stab==="chat"&&<div className="sin">
              <div className="cghdr">
                <div className="odot"/>
                <div style={{fontSize:12.5,color:"var(--tx2)"}}><strong style={{color:"var(--tx)"}}>{user.class}</strong> Class · {stus.filter(s=>s.class===user.class).length} members online</div>
              </div>
              <div className="msgs">
                {chats.map(msg=>{
                  const mine=msg.sender===user.id;
                  const sndr=stus.find(s=>s.id===msg.sender);
                  return<div key={msg.id} style={{alignSelf:mine?"flex-end":"flex-start",display:"flex",flexDirection:"column"}}>
                    {!mine&&<div className="msn">{sndr?.name?.split(" ")[0]}</div>}
                    <div className={`bbl ${mine?"me":"ot"}`}>{msg.text}<div className="mst">{msg.time}</div></div>
                  </div>;
                })}
                <div ref={ceRef}/>
              </div>
              <div className="cinrow">
                <textarea className="cinp" rows={1} placeholder="Message classmates…" value={cmsg} onChange={e=>setCmsg(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendChat();}}}/>
                <button className="sbtn" onClick={sendChat}>➤</button>
              </div>
            </div>}
            {/* AI */}
            {stab==="ai"&&<div className="sin">
              <div style={{display:"flex",gap:9,alignItems:"center",marginBottom:18}}>
                <div style={{width:44,height:44,borderRadius:13,background:"linear-gradient(135deg,var(--gold),var(--gd))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:21}}>🤖</div>
                <div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"var(--tx)"}}>Claude Study Assistant</div>
                  <div style={{fontSize:10.5,color:"var(--gold)",fontWeight:600}}>Powered by Anthropic · Always ready</div>
                </div>
              </div>
              {bots.map((m,i)=>m.r==="bot"?
                <div key={i} className="brow"><div className="bico">🤖</div><div className="bbbl">{m.t}</div></div>:
                <div key={i} className="urow"><div className="ubbl">{m.t}</div></div>
              )}
              {bload&&<div className="brow"><div className="bico">🤖</div><div className="bbbl"><div className="tdots"><span/><span/><span/></div></div></div>}
              <div ref={beRef}/>
              <div style={{marginTop:12}}>
                <div className="cinrow">
                  <textarea className="cinp" rows={2} placeholder="Ask anything about your studies…" value={binp} onChange={e=>setBinp(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendBot();}}}/>
                  <button className="sbtn" onClick={sendBot}>➤</button>
                </div>
                <div className="qchips">
                  {["Explain photosynthesis","Help with algebra","Essay writing tips","History of Nigeria"].map(q=>(
                    <button key={q} className="qchip" onClick={()=>setBinp(q)}>{q}</button>
                  ))}
                </div>
              </div>
            </div>}
          </div>
          <div className="bnav">
            {[["dashboard","🏠","Home"],["results","📊","Results"],["chat","💬","Chat"],["ai","🤖","AI Tutor"]].map(([k,ic,lb])=>(
              <button key={k} className={`bni ${stab===k?"on":""}`} onClick={()=>setStab(k)}>
                <span className="bnico">{ic}</span><span className="bnlbl">{lb}</span>
              </button>
            ))}
          </div>
        </div>;
      })()}

      {/* ── STAFF APP ── */}
      {page==="staff"&&user&&<div className="shell">
        <div className="atbar">
          <div><div className="attitle">Staff Portal</div><div className="atsub">{user.subject}</div></div>
          <div style={{display:"flex",gap:7,alignItems:"center"}}>
            <div className="ttoggle" onClick={()=>setDk(d=>!d)}>{dk?"☀️":"🌙"}</div>
            <div style={{textAlign:"right",fontSize:11,color:"var(--tx2)"}}>
              <div style={{fontWeight:600}}>{user.name}</div>
              <div style={{color:"var(--gold)",fontSize:10}}>{user.id}</div>
            </div>
            <div className="uava" onClick={()=>{setPage("home");setUser(null);}} title="Logout">{ini(user.name)}</div>
          </div>
        </div>
        <div className="icont">
          <div className="tabrow">
            <button className={`tabp ${ssec==="students"?"on":""}`} onClick={()=>setSsec("students")}>👥 Students</button>
            <button className={`tabp ${ssec==="grades"?"on":""}`} onClick={()=>setSsec("grades")}>📊 Grades</button>
          </div>
          {ssec==="students"&&<div className="sin">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"var(--tx)"}}>Registered Students</div>
              <button onClick={()=>setShowAdd(!showAdd)} style={{padding:"6px 13px",borderRadius:9,background:showAdd?"var(--sf)":"linear-gradient(135deg,var(--gold),var(--gd))",border:"none",color:showAdd?"var(--tx2)":"#fff",fontSize:11.5,fontWeight:700,cursor:"pointer"}}>
                {showAdd?"Cancel":"+ Add"}
              </button>
            </div>
            {showAdd&&<div className="addform">
              <label className="flbl">Full Name</label>
              <input className="finp" placeholder="Student full name" value={newStu.name} onChange={e=>setNewStu({...newStu,name:e.target.value})}/>
              <label className="flbl">Student ID</label>
              <input className="finp" placeholder="e.g. STU005" value={newStu.id} onChange={e=>setNewStu({...newStu,id:e.target.value})}/>
              <label className="flbl">Class</label>
              <select className="finp" value={newStu.class} onChange={e=>setNewStu({...newStu,class:e.target.value})}>
                {["JSS 1A","JSS 2A","JSS 3A","SS 1A","SS 2A","SS 3A"].map(c=><option key={c}>{c}</option>)}
              </select>
              <button className="svbtn" onClick={addStu}>Register Student</button>
            </div>}
            {stus.map(s=><div key={s.id} className="regitem">
              <div className="rava">👤</div>
              <div><div className="rname">{s.name}</div><div className="rdet">{s.id} · {s.class}</div></div>
              <div style={{marginLeft:"auto",padding:"3px 9px",borderRadius:7,background:"rgba(34,197,94,.1)",color:"#22c55e",fontSize:11,fontWeight:700}}>Active</div>
            </div>)}
          </div>}
          {ssec==="grades"&&<div className="sin">
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"var(--tx)",marginBottom:5}}>Upload Grades</div>
            <div style={{fontSize:11.5,color:"var(--tx2)",padding:"9px 11px",background:"var(--sf)",borderRadius:9,border:"1px solid var(--bd2)",marginBottom:14}}>
              📌 Exams (70pts) + Assignments (10) + Tests (10) + Notes (10) = 100
            </div>
            <div style={{fontSize:10.5,fontWeight:700,color:"var(--tx3)",textTransform:"uppercase",letterSpacing:1,marginBottom:7}}>Select Student</div>
            <div className="chips">
              {stus.map(s=><button key={s.id} className={`chp ${selStu===s.id?"on":""}`} onClick={()=>setSelStu(s.id)}>{s.name.split(" ")[0]}</button>)}
            </div>
            <div style={{fontSize:10.5,fontWeight:700,color:"var(--tx3)",textTransform:"uppercase",letterSpacing:1,marginBottom:7}}>Select Subject</div>
            <div className="chips">
              {["Mathematics","English","Science","Social Studies","Civic Education"].map(sub=>(
                <button key={sub} className={`chp ${selSub===sub?"on":""}`} onClick={()=>setSelSub(sub)}>{sub}</button>
              ))}
            </div>
            <div className="card">
              <div className="ctitle">{selSub} — {stus.find(s=>s.id===selStu)?.name.split(" ")[0]}</div>
              {[["assignments","Assignments",10],["tests","Tests",10],["notes","Notes",10],["exams","Exams",70]].map(([key,lbl,mx])=>(
                <div key={key} className="grow">
                  <div className="grlbl">{lbl} <span>{gi[key]||0} / {mx}</span></div>
                  <input type="range" className="grange" min={0} max={mx} value={gi[key]||0} onChange={e=>setGi({...gi,[key]:parseInt(e.target.value)})}/>
                </div>
              ))}
              <div style={{display:"flex",justifyContent:"space-between",padding:"11px 0 3px",borderTop:"1px solid var(--bd2)",marginTop:3}}>
                <span style={{fontWeight:700,color:"var(--tx)",fontSize:13}}>Total</span>
                <span style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:900,color:getGrade(calcTotal(gi)).c}}>{calcTotal(gi)} / 100</span>
              </div>
            </div>
            <button className="svbtn" onClick={saveGrades}>Save Grades</button>
          </div>}
        </div>
      </div>}

      {toast&&<div className="toast">{toast}</div>}
    </div>
    </div>
  </>);
}
