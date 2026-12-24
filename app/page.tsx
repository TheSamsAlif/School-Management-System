"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";

/* ================= i18n ================= */
const L: any = {
  en: { dashboard:"Dashboard",students:"Students",teachers:"Teachers",classes:"Classes",sections:"Sections",subjects:"Subjects",attendance:"Attendance",examinations:"Examination",marksheet:"Marksheet",routine:"Class Routine",teacherSchedule:"Teacher Schedule",fees:"Fees Management",accounting:"Accounting",payroll:"Payroll",notices:"Notice Board",events:"Events",library:"Library",transport:"Transport",homework:"Homework",idcards:"ID Cards",reports:"Reports",users:"User Management",settings:"Settings",notifications:"Notifications",portal:"My Portal",logout:"Logout",login:"Login",search:"Search students, teachers, notices…",add:"Add New",edit:"Edit",del:"Delete",save:"Save",cancel:"Cancel",exportCsv:"Export CSV",print:"Print / PDF",welcome:"Welcome back",demo:"DEMO DATA",totalStudents:"Total Students",totalTeachers:"Total Teachers",totalClasses:"Total Classes",totalSubjects:"Total Subjects",presentToday:"Present Today",absentToday:"Absent Today",income:"Monthly Income",expenses:"Expenses",pendingFees:"Pending Fees",upcomingExams:"Upcoming Examinations",upcomingEvents:"Upcoming Events",recentAdmissions:"Recent Admissions",recentActivity:"Recent Activities",quick:"Quick Actions",landingTitle:"One happy campus, one smart system",landingSub:"Students, teachers, attendance, examinations, marksheets, fees, payroll, library, transport and portals — with secure role-based login for everyone.",demoLogins:"Demo Login",selectDemoRole:"Select a demo role",demoLoginBtn:"Demo Login",password:"Password",email:"Email",createSchool:"Create your school (real Super Admin)",createSchoolNote:"Creating a real Super Admin removes all demo accounts.",schoolName:"School Name",yourName:"Your Name",createAccount:"Create Super Admin & Enter",backToLogin:"Back to login",noData:"No records found.",actions:"Actions",status:"Status",collect:"Collect",receipt:"Receipt",pay:"Pay",slip:"Slip",saveAttendance:"Save Attendance",saveMarks:"Save Marks",merit:"Merit List",download:"Download",clearDemo:"Clear demo data",backup:"Backup (JSON)",restore:"Restore backup",logo:"School Logo",uploadLogo:"Upload Logo",remove:"Remove",role:"Role",linkedStudent:"Linked Student ID (guardian/student)",linkedTeacher:"Linked Teacher ID (teacher)",childOnly:"You can only see your linked child's information.",ownOnly:"You can only see your own information.",teacherScope:"You see your assigned class and your own schedule/payroll." },
  bn: { dashboard:"ড্যাশবোর্ড",students:"শিক্ষার্থী",teachers:"শিক্ষক",classes:"শ্রেণি",sections:"শাখা",subjects:"বিষয়",attendance:"হাজিরা",examinations:"পরীক্ষা",marksheet:"মার্কশিট",routine:"ক্লাস রুটিন",teacherSchedule:"শিক্ষকের সূচি",fees:"ফি ব্যবস্থাপনা",accounting:"হিসাব",payroll:"বেতন",notices:"নোটিশ বোর্ড",events:"অনুষ্ঠান",library:"লাইব্রেরি",transport:"পরিবহন",homework:"বাড়ির কাজ",idcards:"আইডি কার্ড",reports:"রিপোর্ট",users:"ব্যবহারকারী",settings:"সেটিংস",notifications:"বিজ্ঞপ্তি",portal:"আমার পোর্টাল",logout:"লগআউট",login:"লগইন",search:"শিক্ষার্থী, শিক্ষক, নোটিশ খুঁজুন…",add:"নতুন যোগ করুন",edit:"সম্পাদনা",del:"মুছুন",save:"সংরক্ষণ",cancel:"বাতিল",exportCsv:"CSV ডাউনলোড",print:"প্রিন্ট / PDF",welcome:"আবার স্বাগতম",demo:"ডেমো ডেটা",totalStudents:"মোট শিক্ষার্থী",totalTeachers:"মোট শিক্ষক",totalClasses:"মোট শ্রেণি",totalSubjects:"মোট বিষয়",presentToday:"আজ উপস্থিত",absentToday:"আজ অনুপস্থিত",income:"মাসিক আয়",expenses:"খরচ",pendingFees:"বকেয়া ফি",upcomingExams:"আসন্ন পরীক্ষা",upcomingEvents:"আসন্ন অনুষ্ঠান",recentAdmissions:"সাম্প্রতিক ভর্তি",recentActivity:"সাম্প্রতিক কার্যক্রম",quick:"দ্রুত কাজ",landingTitle:"একটি আনন্দময় ক্যাম্পাস, একটি স্মার্ট সিস্টেম",landingSub:"শিক্ষার্থী, শিক্ষক, হাজিরা, পরীক্ষা, মার্কশিট, ফি, বেতন, লাইব্রেরি, পরিবহন ও পোর্টাল — সবার জন্য নিরাপদ রোল-ভিত্তিক লগইনসহ।",demoLogins:"ডেমো লগইন",selectDemoRole:"ডেমো ভূমিকা বেছে নিন",demoLoginBtn:"ডেমো লগইন",password:"পাসওয়ার্ড",email:"ইমেইল",createSchool:"আপনার স্কুল তৈরি করুন (আসল সুপার অ্যাডমিন)",createSchoolNote:"আসল সুপার অ্যাডমিন তৈরি করলে সব ডেমো অ্যাকাউন্ট মুছে যাবে।",schoolName:"স্কুলের নাম",yourName:"আপনার নাম",createAccount:"সুপার অ্যাডমিন তৈরি করে প্রবেশ করুন",backToLogin:"লগইনে ফিরুন",noData:"কোনো রেকর্ড পাওয়া যায়নি।",actions:"কাজ",status:"অবস্থা",collect:"আদায়",receipt:"রসিদ",pay:"পরিশোধ",slip:"স্লিপ",saveAttendance:"হাজিরা সংরক্ষণ",saveMarks:"নম্বর সংরক্ষণ",merit:"মেধা তালিকা",download:"ডাউনলোড",clearDemo:"ডেমো ডেটা মুছুন",backup:"ব্যাকআপ (JSON)",restore:"ব্যাকআপ ফেরত আনুন",logo:"স্কুলের লোগো",uploadLogo:"লোগো আপলোড",remove:"মুছুন",role:"ভূমিকা",linkedStudent:"সংযুক্ত শিক্ষার্থীর আইডি (অভিভাবক/শিক্ষার্থী)",linkedTeacher:"সংযুক্ত শিক্ষকের আইডি (শিক্ষক)",childOnly:"আপনি শুধু আপনার সংযুক্ত সন্তানের তথ্য দেখতে পারবেন।",ownOnly:"আপনি শুধু নিজের তথ্য দেখতে পারবেন।",teacherScope:"আপনি আপনার নির্ধারিত শ্রেণি এবং নিজের সূচি/বেতন দেখতে পারবেন।" }
};
const ROLES = ["Super Admin","School Admin","Principal","Teacher","Student","Guardian","Accountant","Librarian","Receptionist"];
const NAV: [string,string][] = [["dashboard","🏠"],["portal","🎒"],["students","🎓"],["teachers","👩‍🏫"],["classes","🏫"],["sections","🧩"],["subjects","📚"],["attendance","✅"],["examinations","📝"],["marksheet","🏅"],["routine","🗓️"],["teacherSchedule","⏰"],["fees","💰"],["accounting","🧾"],["payroll","💸"],["notices","📌"],["events","🎉"],["library","📖"],["transport","🚌"],["homework","✏️"],["idcards","🪪"],["reports","📊"],["notifications","🔔"],["users","👥"],["settings","⚙️"]];
const ACCESS: any = {
  "Super Admin":"*","School Admin":"*","Principal":"*",
  "Teacher":["dashboard","portal","students","attendance","examinations","marksheet","routine","teacherSchedule","notices","events","homework","library","idcards","notifications"],
  "Student":["dashboard","portal","attendance","examinations","marksheet","routine","notices","events","homework","fees","idcards","notifications"],
  "Guardian":["dashboard","portal","students","attendance","examinations","marksheet","routine","notices","events","homework","fees","idcards","notifications"],
  "Accountant":["dashboard","students","fees","accounting","payroll","reports","notices","events","notifications"],
  "Librarian":["dashboard","library","students","teachers","notices","events","notifications"],
  "Receptionist":["dashboard","students","teachers","classes","sections","notices","events","transport","idcards","notifications"]
};
const WRITE: any = { students:["Super Admin","School Admin","Principal","Receptionist"],teachers:["Super Admin","School Admin","Principal"],classes:["Super Admin","School Admin","Principal"],sections:["Super Admin","School Admin","Principal"],subjects:["Super Admin","School Admin","Principal"],exams:["Super Admin","School Admin","Principal","Teacher"],routine:["Super Admin","School Admin","Principal"],fees:["Super Admin","School Admin","Principal","Accountant"],expenses:["Super Admin","School Admin","Principal","Accountant"],payroll:["Super Admin","School Admin","Principal","Accountant"],notices:["Super Admin","School Admin","Principal","Teacher","Receptionist"],events:["Super Admin","School Admin","Principal","Receptionist"],books:["Super Admin","School Admin","Principal","Librarian"],vehicles:["Super Admin","School Admin","Principal","Receptionist"],homework:["Super Admin","School Admin","Principal","Teacher"],users:["Super Admin","School Admin"] };
const uid = (p:string)=> p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const today = ()=> new Date().toISOString().slice(0,10);
const money = (n:any)=> "৳"+Number(n||0).toLocaleString("en-IN");
function gradeOf(p:number):[string,number]{ if(p>=80)return["A+",5]; if(p>=70)return["A",4]; if(p>=60)return["A-",3.5]; if(p>=50)return["B",3]; if(p>=40)return["C",2]; if(p>=33)return["D",1]; return["F",0]; }

/* ================= seed (clearly-labelled demo) ================= */
function seed(): any {
  const stuNames=[["Ayesha Rahman","Female","Class 6","A",1],["Tanvir Hasan","Male","Class 6","A",2],["Nusrat Jahan","Female","Class 6","B",1],["Ariful Islam","Male","Class 7","A",1],["Farhana Akter","Female","Class 7","A",2],["Sakib Chowdhury","Male","Class 7","B",1],["Mim Sultana","Female","Class 8","A",1],["Rakibul Hasan","Male","Class 8","A",2],["Sharmin Nahar","Female","Class 8","B",1],["Imran Hossain","Male","Class 9","A",1],["Tania Islam","Female","Class 9","A",2],["Hasan Mahmud","Male","Class 10","A",1]];
  const students=stuNames.map((s,i)=>({id:"STU-"+String(i+1).padStart(3,"0"),isDemo:true,name:s[0],gender:s[1],className:s[2],section:s[3],roll:s[4],father:"Father of "+String(s[0]).split(" ")[0],mother:"Mother of "+String(s[0]).split(" ")[0],guardian:"Guardian of "+String(s[0]).split(" ")[0],dob:"2012-0"+((i%9)+1)+"-15",blood:["A+","B+","O+","AB+"][i%4],phone:"017100000"+String(10+i),email:String(s[0]).toLowerCase().replace(/ /g,".")+"@demo.school",address:"Dhaka, Bangladesh",admissionDate:"2026-01-0"+((i%9)+1),group:i>8?"Science":"General",academicYear:"2026",status:"Active",photo:""}));
  const teachers:any[]=[["Rina Akter","Mathematics","Class 6",45000],["Kamrul Hasan","English","Class 7",48000],["Shirin Sultana","Bangla","Class 8",46000],["Mahbub Alam","Science","Class 9",52000],["Nasrin Begum","ICT","Class 10",50000],["Jahidul Islam","Social Science","Class 6",44000]].map((t,i)=>({id:"TCH-"+String(i+1).padStart(3,"0"),isDemo:true,name:t[0],subject:t[1],assignedClass:t[2],designation:i===0?"Senior Teacher":"Teacher",department:"Academic",qualification:"Masters",phone:"018100000"+String(10+i),email:String(t[0]).toLowerCase().replace(/ /g,".")+"@demo.school",joiningDate:"2022-01-10",salary:t[3],status:"Active",photo:"",address:"Dhaka"}));
  const subjects=["Bangla","English","Mathematics","Science","ICT","Social Science"].map((s,i)=>({id:"SUB-"+(i+1),isDemo:true,name:s,code:"10"+(i+1),type:"Core",totalMarks:100,theory:70,mcq:30,practical:0,passMarks:33,teacherId:teachers[i].id}));
  const exams=[{id:"EXM-1",isDemo:true,name:"Half Yearly Examination",type:"Half Yearly",className:"Class 6",section:"A",startDate:"2026-06-10",endDate:"2026-06-20",academicYear:"2026",totalMarks:100,passMarks:33,status:"Published"},{id:"EXM-2",isDemo:true,name:"Annual Examination",type:"Annual",className:"Class 6",section:"A",startDate:"2027-12-05",endDate:"2027-12-18",academicYear:"2026",totalMarks:100,passMarks:33,status:"Upcoming"}];
  const marks:any[]=[]; students.filter(s=>s.className==="Class 6").forEach((s,si)=>subjects.forEach((sub,i)=>{const total=Math.min(98,58+((si*13+i*7)%40));marks.push({id:"MRK-"+s.id+"-"+sub.id,isDemo:true,examId:"EXM-1",studentId:s.id,subject:sub.name,theory:Math.round(total*.7),mcq:total-Math.round(total*.7),practical:0,total});}));
  const fees=students.map((s,i)=>({id:"INV-"+String(1001+i),isDemo:true,studentId:s.id,studentName:s.name,className:s.className,type:"Monthly Tuition",month:"December 2026",amount:2500,discount:i%5===0?500:0,paidAmount:i%3===0?0:2500-(i%5===0?500:0),status:i%3===0?"Due":"Paid",date:"2026-12-05"}));
  const routine:any[]=[];["Sunday","Monday","Tuesday","Wednesday","Thursday"].forEach((d,di)=>{subjects.slice(0,4).forEach((sub,i)=>routine.push({id:"RTN-"+di+"-"+i,isDemo:true,className:"Class 6",section:"A",day:d,period:i+1,start:["09:00","09:50","10:40","11:40"][i],end:["09:45","10:35","11:25","12:25"][i],subject:sub.name,teacherId:teachers[(i+di)%teachers.length].id,teacherName:teachers[(i+di)%teachers.length].name,room:"Room 10"+(i+1)}));});
  const attendance=students.map((s,i)=>({id:"ATT-"+today()+"-"+s.id,isDemo:true,date:today(),studentId:s.id,studentName:s.name,className:s.className,section:s.section,status:i%7===3?"Absent":i%9===4?"Late":"Present"}));
  const users=[["Super Admin","admin@demo","",""],["School Admin","schooladmin@demo","",""],["Principal","principal@demo","",""],["Teacher","teacher@demo","","TCH-001"],["Guardian","parent@demo","STU-001",""],["Student","student@demo","STU-001",""],["Accountant","accountant@demo","",""],["Librarian","librarian@demo","",""],["Receptionist","receptionist@demo","",""]].map((u,i)=>({id:"USR-"+(i+1),isDemo:true,name:u[0]+" (Demo)",email:u[1],password:"demo1234",role:u[0],linkedStudentId:u[2],linkedTeacherId:u[3],status:"Active"}));
  return {
    settings:{schoolName:"Green Valley High School (Demo)",address:"House 12, Road 5, Dhaka, Bangladesh",phone:"+880 1700-000000",email:"office@demo.school",website:"",logo:"",banner:"",signature:"",seal:"",academicYear:"2026",openingTime:"09:00",closingTime:"15:00",periodDuration:45,breakTime:"11:25–11:40",workingDays:"Sunday–Thursday",passMark:33},
    students,teachers,subjects,exams,marks,fees,routine,attendance,users,
    classes:[6,7,8,9,10].map(n=>({id:"CLS-"+n,isDemo:true,name:"Class "+n,capacity:40,classTeacher:teachers[n-6].name,academicYear:"2026"})),
    sections:["A","B"].flatMap(sec=>[6,7,8].map(n=>({id:"SEC-"+n+sec,isDemo:true,name:sec,className:"Class "+n,capacity:40,classTeacher:teachers[n-6].name}))),
    payroll:teachers.map((t,i)=>({id:"PAY-"+(i+1),isDemo:true,teacherId:t.id,teacherName:t.name,month:"December 2026",basic:t.salary,allowance:5000,bonus:0,deduction:1000,net:t.salary+4000,status:i%2?"Paid":"Pending",date:"2026-12-28"})),
    expenses:[{id:"EXP-1",isDemo:true,title:"Electricity bill",category:"Utility",amount:18500,date:"2026-12-10"},{id:"EXP-2",isDemo:true,title:"Classroom maintenance",category:"Maintenance",amount:12000,date:"2026-12-12"},{id:"EXP-3",isDemo:true,title:"Stationery",category:"Other",amount:6500,date:"2026-12-15"}],
    notices:[{id:"NTC-1",isDemo:true,title:"Annual sports day",body:"Annual sports will be held on the school field. All students must attend in house dress.",category:"Event",audience:"All",date:today(),expiry:"2027-01-31",status:"Published"},{id:"NTC-2",isDemo:true,title:"Fee reminder",body:"Please clear December tuition fees by the 10th.",category:"Fees",audience:"Guardian",date:today(),expiry:"2027-01-10",status:"Published"}],
    events:[{id:"EVT-1",isDemo:true,title:"Annual Sports Day",type:"Sports",date:"2027-01-20",time:"09:00",venue:"School Field"},{id:"EVT-2",isDemo:true,title:"Parent Meeting (Class 6)",type:"Parent Meeting",date:"2027-01-12",time:"11:00",venue:"Auditorium"},{id:"EVT-3",isDemo:true,title:"Science Fair",type:"Cultural",date:"2027-02-05",time:"10:00",venue:"Main Hall"}],
    books:[["Bangla Grammar","Dr. Rahman","Textbook",12],["English for Today","NCTB","Textbook",20],["The Little Prince","Antoine de Saint-Exupéry","Story",5],["Science Encyclopedia","DK","Reference",4]].map((b,i)=>({id:"BOK-"+(i+1),isDemo:true,title:b[0],author:b[1],category:b[2],isbn:"978-000-00"+i,copies:b[3],available:Number(b[3])-1,issuedTo:i===0?"STU-001":"",issueDate:i===0?today():"",returnDate:i===0?"2027-01-05":"",status:i===0?"Issued":"Available"})),
    vehicles:[{id:"VEH-1",isDemo:true,vehicle:"School Bus 1",registration:"DHAKA-METRO-BA-11-2233",driver:"Md. Salim",driverPhone:"01711111111",route:"Mirpur → School",fee:1800,pickup:"Mirpur 10",drop:"School Gate",studentId:"STU-001"},{id:"VEH-2",isDemo:true,vehicle:"School Bus 2",registration:"DHAKA-METRO-BA-22-4455",driver:"Md. Karim",driverPhone:"01722222222",route:"Uttara → School",fee:2000,pickup:"Uttara Sector 7",drop:"School Gate",studentId:"STU-002"}],
    homework:[{id:"HW-1",isDemo:true,title:"Math exercise 3.2",subject:"Mathematics",className:"Class 6",section:"A",teacherId:"TCH-001",dueDate:"2027-01-03",details:"Solve questions 1–10 in your notebook.",status:"Open"},{id:"HW-2",isDemo:true,title:"English paragraph: My School",subject:"English",className:"Class 6",section:"A",teacherId:"TCH-002",dueDate:"2027-01-04",details:"Write 150 words.",status:"Open"}],
    notifications:[{id:"NOT-1",isDemo:true,title:"Welcome to the demo school",body:"Demo data is clearly labelled and can be cleared from Settings.",audience:"All",date:today(),read:false},{id:"NOT-2",isDemo:true,title:"Result published",body:"Half Yearly Examination results are published.",audience:"All",date:today(),read:false}]
  };
}

/* ================= cartoon mascots (pure SVG/CSS) ================= */
function Owl({size=120}:{size?:number}){return(<svg width={size} height={size} viewBox="0 0 200 200" className="floaty" aria-label="Owl teacher mascot">
<ellipse cx="100" cy="112" rx="62" ry="68" fill="#0d9488"/><ellipse cx="100" cy="132" rx="38" ry="44" fill="#fef3c7"/>
<circle cx="76" cy="82" r="24" fill="#fff"/><circle cx="124" cy="82" r="24" fill="#fff"/>
<g style={{transformOrigin:"76px 82px",animation:"blink 4s infinite"}}><circle cx="76" cy="84" r="11" fill="#123332"/><circle cx="80" cy="80" r="4" fill="#fff"/></g>
<g style={{transformOrigin:"124px 82px",animation:"blink 4s infinite"}}><circle cx="124" cy="84" r="11" fill="#123332"/><circle cx="128" cy="80" r="4" fill="#fff"/></g>
<polygon points="100,102 88,94 112,94" fill="#f59e0b"/><circle cx="52" cy="104" r="10" fill="#fda4af" opacity=".8"/><circle cx="148" cy="104" r="10" fill="#fda4af" opacity=".8"/>
<path d="M40 60 Q100 18 160 60 L150 44 Q100 8 50 44 Z" fill="#123332"/><rect x="146" y="52" width="6" height="34" rx="3" fill="#f59e0b"/>
<g style={{transformOrigin:"158px 118px",animation:"wave 1.8s ease-in-out infinite"}}><ellipse cx="162" cy="118" rx="14" ry="30" fill="#0f766e" transform="rotate(-38 162 118)"/></g>
<ellipse cx="38" cy="122" rx="14" ry="30" fill="#0f766e" transform="rotate(30 38 122)"/>
<path d="M78 180 h16 M106 180 h16" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round"/></svg>);}
function SunBalloon(){return(<div style={{position:"relative",height:110}} aria-hidden>
<svg width="86" height="86" viewBox="0 0 100 100" style={{position:"absolute",left:0,top:0,animation:"spinSlow 26s linear infinite"}}><g stroke="#f59e0b" strokeWidth="6" strokeLinecap="round">{[0,45,90,135,180,225,270,315].map(a=><line key={a} x1="50" y1="4" x2="50" y2="16" transform={`rotate(${a} 50 50)`}/>)}</g></svg>
<svg width="86" height="86" viewBox="0 0 100 100" style={{position:"absolute",left:0,top:0}}><circle cx="50" cy="50" r="27" fill="#fcd34d"/><circle cx="41" cy="47" r="4" fill="#92400e"/><circle cx="59" cy="47" r="4" fill="#92400e"/><path d="M39 59 Q50 69 61 59" stroke="#92400e" strokeWidth="4" fill="none" strokeLinecap="round"/><circle cx="34" cy="56" r="5" fill="#fda4af"/><circle cx="66" cy="56" r="5" fill="#fda4af"/></svg>
<svg width="150" height="70" viewBox="0 0 150 70" style={{position:"absolute",left:74,top:22}}><path d="M8 62 A67 67 0 0 1 142 62" stroke="#fb7185" strokeWidth="10" fill="none"/><path d="M24 62 A51 51 0 0 1 126 62" stroke="#f59e0b" strokeWidth="10" fill="none"/><path d="M40 62 A35 35 0 0 1 110 62" stroke="#14b8a6" strokeWidth="10" fill="none"/><ellipse cx="14" cy="62" rx="20" ry="11" fill="#fff"/><ellipse cx="136" cy="62" rx="20" ry="11" fill="#fff"/></svg>
<div className="bouncy" style={{position:"absolute",right:8,top:2,fontSize:44}}>🎈</div>
<div style={{position:"absolute",right:66,top:34,fontSize:24,animation:"drift 3s ease-in-out infinite alternate"}}>🕊️</div>
</div>);}
function BusStrip(){return(<div aria-hidden style={{overflow:"hidden",height:44,position:"relative"}}><div style={{position:"absolute",fontSize:36,animation:"drive 16s linear infinite"}}>🚌</div><div style={{position:"absolute",bottom:2,left:0,right:0,borderTop:"3px dashed rgba(13,148,136,.4)"}}/></div>);}
function QRPattern({seedStr}:{seedStr:string}){const cells=[];let h=0;for(const c of seedStr)h=(h*31+c.charCodeAt(0))>>>0;for(let i=0;i<81;i++){h=(h*1103515245+12345)>>>0;cells.push((h>>16)%2===0);}return(<svg width="72" height="72" viewBox="0 0 90 90" style={{background:"#fff",borderRadius:8,padding:2}}>{cells.map((on,i)=>on?<rect key={i} x={(i%9)*10} y={Math.floor(i/9)*10} width="9" height="9" fill="#123332"/>:null)}</svg>);}
function BarChart({title,data,color="#14b8a6"}:{title:string,data:[string,number][],color?:string}){const max=Math.max(1,...data.map(d=>d[1]));return(<div className="glass card"><h3>{title}</h3><div style={{display:"flex",gap:10,alignItems:"flex-end",height:150}}>{data.map(([lab,v],i)=>(<div key={i} style={{flex:1,textAlign:"center"}}><div className="small" style={{fontWeight:800}}>{v}</div><div title={lab+": "+v} style={{height:Math.max(6,v/max*105),borderRadius:"10px 10px 4px 4px",background:`linear-gradient(180deg,${color},#0d9488)`,transition:"height .6s"}}/><div className="small muted" style={{marginTop:5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{lab}</div></div>))}</div></div>);}
function Donut({title,parts}:{title:string,parts:[string,number,string][]}){const total=Math.max(1,parts.reduce((a,p)=>a+p[1],0));let acc=0;const R=52,C=2*Math.PI*R;return(<div className="glass card"><h3>{title}</h3><div className="flex"><svg width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r={R} fill="none" stroke="rgba(20,184,166,.15)" strokeWidth="20"/>{parts.map(([lab,v,col],i)=>{const frac=v/total;const el=<circle key={i} cx="70" cy="70" r={R} fill="none" stroke={col} strokeWidth="20" strokeDasharray={`${frac*C} ${C}`} strokeDashoffset={-acc*C} transform="rotate(-90 70 70)"/>;acc+=frac;return el;})}<text x="70" y="76" textAnchor="middle" fontSize="22" fontWeight="900" fill="currentColor">{total}</text></svg><div>{parts.map(([lab,v,col],i)=><div key={i} className="small" style={{marginBottom:6}}><span style={{display:"inline-block",width:12,height:12,borderRadius:4,background:col,marginRight:7}}/><b>{lab}</b> · {v}</div>)}</div></div></div>);}

/* ================= generic module configs ================= */
const F=(k:string,label:string,type="text",options?:any)=>({k,label,type,options});
const CONFIGS:any={
 students:{coll:"students",cols:["id","name","className","section","roll","gender","phone","status"],fields:[F("name","Full Name"),F("photo","Photo","image"),F("father","Father's Name"),F("mother","Mother's Name"),F("guardian","Guardian Name"),F("dob","Date of Birth","date"),F("gender","Gender","select",["Male","Female","Other"]),F("blood","Blood Group","select",["A+","A-","B+","B-","O+","O-","AB+","AB-"]),F("phone","Phone"),F("email","Email","email"),F("address","Present Address"),F("className","Class","select",["Class 6","Class 7","Class 8","Class 9","Class 10"]),F("section","Section","select",["A","B","C"]),F("roll","Roll Number","number"),F("group","Group","select",["General","Science","Humanities","Business"]),F("admissionDate","Admission Date","date"),F("academicYear","Academic Year"),F("status","Status","select",["Active","Transferred","Graduated","Inactive"])]},
 teachers:{coll:"teachers",cols:["id","name","subject","assignedClass","designation","phone","salary","status"],fields:[F("name","Full Name"),F("photo","Photo","image"),F("subject","Subject Specialization"),F("assignedClass","Assigned Class","select",["Class 6","Class 7","Class 8","Class 9","Class 10"]),F("designation","Designation"),F("department","Department"),F("qualification","Qualification"),F("phone","Phone"),F("email","Email","email"),F("address","Address"),F("joiningDate","Joining Date","date"),F("salary","Salary","number"),F("status","Status","select",["Active","On Leave","Inactive"])]},
 classes:{coll:"classes",cols:["id","name","capacity","classTeacher","academicYear"],fields:[F("name","Class Name"),F("capacity","Capacity","number"),F("classTeacher","Class Teacher"),F("academicYear","Academic Year")]},
 sections:{coll:"sections",cols:["id","name","className","capacity","classTeacher"],fields:[F("name","Section Name"),F("className","Class","select",["Class 6","Class 7","Class 8","Class 9","Class 10"]),F("capacity","Capacity","number"),F("classTeacher","Class Teacher")]},
 subjects:{coll:"subjects",cols:["id","name","code","type","totalMarks","passMarks","teacherId"],fields:[F("name","Subject Name"),F("code","Subject Code"),F("type","Type","select",["Core","Elective","Optional"]),F("totalMarks","Total Marks","number"),F("theory","Theory Marks","number"),F("mcq","MCQ Marks","number"),F("practical","Practical Marks","number"),F("passMarks","Pass Marks","number"),F("teacherId","Teacher ID")]},
 examinations:{coll:"exams",cols:["id","name","type","className","section","startDate","endDate","status"],fields:[F("name","Examination Name"),F("type","Exam Type","select",["Class Test","Half Yearly","Annual","Model Test"]),F("className","Class","select",["Class 6","Class 7","Class 8","Class 9","Class 10"]),F("section","Section","select",["A","B","C"]),F("startDate","Start Date","date"),F("endDate","End Date","date"),F("academicYear","Academic Year"),F("totalMarks","Total Marks","number"),F("passMarks","Pass Marks","number"),F("status","Status","select",["Upcoming","Ongoing","Published","Unpublished"])]},
 routine:{coll:"routine",cols:["day","period","start","end","className","section","subject","teacherName","room"],fields:[F("className","Class","select",["Class 6","Class 7","Class 8","Class 9","Class 10"]),F("section","Section","select",["A","B","C"]),F("day","Day","select",["Sunday","Monday","Tuesday","Wednesday","Thursday","Saturday"]),F("period","Period","number"),F("start","Start Time","time"),F("end","End Time","time"),F("subject","Subject"),F("teacherId","Teacher ID"),F("teacherName","Teacher Name"),F("room","Classroom")]},
 fees:{coll:"fees",cols:["id","studentName","className","type","month","amount","discount","paidAmount","status"],fields:[F("studentId","Student ID"),F("studentName","Student Name"),F("className","Class"),F("type","Fee Type","select",["Admission","Monthly Tuition","Examination","Transport","Library","Other"]),F("month","Month"),F("amount","Amount","number"),F("discount","Discount / Scholarship","number"),F("paidAmount","Paid Amount","number"),F("status","Status","select",["Due","Partial","Paid"]),F("date","Date","date")]},
 accounting:{coll:"expenses",cols:["id","title","category","amount","date"],fields:[F("title","Title"),F("category","Category","select",["Salary","Utility","Maintenance","Stationery","Other"]),F("amount","Amount","number"),F("date","Date","date")]},
 payroll:{coll:"payroll",cols:["id","teacherName","month","basic","allowance","bonus","deduction","net","status"],fields:[F("teacherId","Teacher ID"),F("teacherName","Teacher Name"),F("month","Month"),F("basic","Basic Salary","number"),F("allowance","Allowances","number"),F("bonus","Bonus","number"),F("deduction","Deductions","number"),F("net","Net Salary","number"),F("status","Status","select",["Pending","Paid"]),F("date","Date","date")]},
 notices:{coll:"notices",cols:["id","title","category","audience","date","expiry","status"],fields:[F("title","Title"),F("body","Notice Body","textarea"),F("category","Category"),F("audience","Audience","select",["All","Student","Guardian","Teacher"]),F("date","Date","date"),F("expiry","Expiry Date","date"),F("status","Status","select",["Published","Draft","Archived"])]},
 events:{coll:"events",cols:["id","title","type","date","time","venue"],fields:[F("title","Event Title"),F("type","Type","select",["Holiday","Examination","Parent Meeting","Teacher Meeting","Sports","Cultural","Other"]),F("date","Date","date"),F("time","Time","time"),F("venue","Venue")]},
 library:{coll:"books",cols:["id","title","author","category","copies","available","issuedTo","returnDate","status"],fields:[F("title","Book Title"),F("author","Author"),F("category","Category"),F("isbn","ISBN"),F("copies","Total Copies","number"),F("available","Available Copies","number"),F("issuedTo","Issued To (Student/Teacher ID)"),F("issueDate","Issue Date","date"),F("returnDate","Return Date","date"),F("status","Status","select",["Available","Issued","Overdue"])]},
 transport:{coll:"vehicles",cols:["id","vehicle","registration","driver","route","fee","pickup","studentId"],fields:[F("vehicle","Vehicle"),F("registration","Registration"),F("driver","Driver"),F("driverPhone","Driver Phone"),F("route","Route"),F("fee","Transport Fee","number"),F("pickup","Pickup Location"),F("drop","Drop Location"),F("studentId","Assigned Student ID")]},
 homework:{coll:"homework",cols:["id","title","subject","className","section","dueDate","status"],fields:[F("title","Title"),F("subject","Subject"),F("className","Class","select",["Class 6","Class 7","Class 8","Class 9","Class 10"]),F("section","Section","select",["A","B","C"]),F("teacherId","Teacher ID"),F("dueDate","Submission Date","date"),F("details","Details","textarea"),F("status","Status","select",["Open","Closed"])]},
 users:{coll:"users",cols:["id","name","email","role","linkedStudentId","linkedTeacherId","status"],fields:[F("name","Full Name"),F("email","Login Email / ID"),F("password","Password"),F("role","Role","select",ROLES),F("linkedStudentId","Linked Student ID (Guardian/Student)"),F("linkedTeacherId","Linked Teacher ID (Teacher)"),F("status","Status","select",["Active","Disabled"])]}
};
const PREFIX:any={students:"STU",teachers:"TCH",classes:"CLS",sections:"SEC",subjects:"SUB",exams:"EXM",routine:"RTN",fees:"INV",expenses:"EXP",payroll:"PAY",notices:"NTC",events:"EVT",books:"BOK",vehicles:"VEH",homework:"HW",users:"USR",marks:"MRK",attendance:"ATT",notifications:"NOT"};

export default function App(){
  const [db,setDb]=useState<any>(null);
  const [user,setUser]=useState<any>(null);
  const [lang,setLang]=useState("en");
  const [dark,setDark]=useState(false);
  const [mod,setMod]=useState("dashboard");
  const [toast,setToast]=useState<any>(null);
  const [query,setQuery]=useState("");
  const [sidebar,setSidebar]=useState(true);
  const [modal,setModal]=useState<any>(null); // {coll,record,fields,title}
  const [printNode,setPrintNode]=useState<any>(null);
  const t=(k:string)=> (L[lang]&&L[lang][k])||L.en[k]||k;
  const num=(v:any)=> lang==="bn"? String(v).replace(/[0-9]/g,(d:string)=>"০১২৩৪৫৬৭৮৯"[Number(d)]) : String(v);
  const showToast=(msg:string,err=false)=>{setToast({msg,err});setTimeout(()=>setToast(null),3600);};

  useEffect(()=>{ try{
    const raw=localStorage.getItem("sms_db_v1"); const d=raw?JSON.parse(raw):seed();
    if(!raw)localStorage.setItem("sms_db_v1",JSON.stringify(d));
    if(window.innerWidth<=900)setSidebar(false); setDb(d); setLang(localStorage.getItem("sms_lang")||"en"); setDark(localStorage.getItem("sms_theme")==="dark");
    const sess=localStorage.getItem("sms_session"); if(sess){const u=d.users.find((x:any)=>x.id===sess&&x.status==="Active"); if(u)setUser(u);}
  }catch(e){ setDb(seed()); } },[]);
  useEffect(()=>{ if(db) localStorage.setItem("sms_db_v1",JSON.stringify(db)); },[db]);
  useEffect(()=>{ localStorage.setItem("sms_lang",lang); },[lang]);
  useEffect(()=>{ localStorage.setItem("sms_theme",dark?"dark":"light"); },[dark]);

  const allowed=(m:string)=>{ if(!user)return false; const a=ACCESS[user.role]; return a==="*"|| (a&&a.includes(m)); };
  const canWrite=(coll:string)=> user && (WRITE[coll]||[]).includes(user.role);
  const linkedStudent = db&&user&&user.linkedStudentId? db.students.find((s:any)=>s.id===user.linkedStudentId):null;
  const linkedTeacher = db&&user&&user.linkedTeacherId? db.teachers.find((s:any)=>s.id===user.linkedTeacherId):null;

  /* ---- role scoping: guardian/student see ONLY linked child/self; teacher scoped ---- */
  function visible(coll:string):any[]{
    if(!db||!user)return[]; const rows=db[coll]||[];
    if(user.role==="Guardian"||user.role==="Student"){
      const sid=user.linkedStudentId; const cls=linkedStudent?linkedStudent.className:"__none__"; const sec=linkedStudent?linkedStudent.section:"";
      switch(coll){
        case "students": return rows.filter((r:any)=>r.id===sid);
        case "fees": case "attendance": case "marks": return rows.filter((r:any)=>r.studentId===sid);
        case "routine": case "homework": return rows.filter((r:any)=>r.className===cls&&(!r.section||r.section===sec));
        case "exams": return rows.filter((r:any)=>r.className===cls);
        case "notices": return rows.filter((r:any)=>["All",user.role].includes(r.audience)&&r.status==="Published");
        case "books": return rows.filter((r:any)=>r.issuedTo===sid);
        case "vehicles": return rows.filter((r:any)=>r.studentId===sid);
        case "events": case "subjects": case "notifications": return rows;
        default: return [];
      }
    }
    if(user.role==="Teacher"){
      const tid=user.linkedTeacherId; const cls=linkedTeacher?linkedTeacher.assignedClass:"__none__";
      const myStudentIds=new Set(db.students.filter((s:any)=>s.className===cls).map((s:any)=>s.id));
      switch(coll){
        case "students": return rows.filter((r:any)=>r.className===cls);
        case "teachers": return rows.filter((r:any)=>r.id===tid);
        case "routine": case "homework": return rows.filter((r:any)=>r.teacherId===tid||r.className===cls);
        case "attendance": case "marks": return rows.filter((r:any)=>myStudentIds.has(r.studentId));
        case "fees": return rows.filter((r:any)=>myStudentIds.has(r.studentId));
        case "payroll": return rows.filter((r:any)=>r.teacherId===tid);
        case "exams": return rows.filter((r:any)=>r.className===cls);
        case "users": return [];
        default: return rows;
      }
    }
    return rows;
  }
  function saveRecord(coll:string,rec:any){
    if(coll==="routine"){ // double-booking protection
      const clash=(db.routine||[]).find((r:any)=>r.id!==rec.id&&r.day===rec.day&&rec.start<r.end&&r.start<rec.end&&((rec.teacherId&&r.teacherId===rec.teacherId)||(rec.room&&r.room===rec.room)));
      if(clash){showToast(lang==="bn"?"সংঘর্ষ! ওই সময়ে শিক্ষক/কক্ষ ইতিমধ্যে ব্যস্ত।":"Double-booking! Teacher or classroom is already busy at that time.",true);return false;}
    }
    setDb((d:any)=>{const rows=[...(d[coll]||[])];const i=rows.findIndex((r:any)=>r.id===rec.id);
      if(i>=0)rows[i]=rec; else rows.unshift(rec);
      let users=d.users;
      if(coll==="users"&&rec.role==="Super Admin"&&!rec.isDemo){ users=rows.filter((u:any)=>!u.isDemo); }
      const nd={...d,[coll]:coll==="users"?users:rows};
      if(coll==="users"&&rec.role==="Super Admin"&&!rec.isDemo&&user&&user.isDemo){ setTimeout(()=>{setUser(null);localStorage.removeItem("sms_session");},50); }
      return nd;});
    showToast(lang==="bn"?"সংরক্ষণ হয়েছে ✓":"Saved successfully ✓"); return true;
  }
  function deleteRecord(coll:string,id:string){ if(!confirm(lang==="bn"?"মুছে ফেলবেন?":"Delete this record?"))return;
    setDb((d:any)=>({...d,[coll]:(d[coll]||[]).filter((r:any)=>r.id!==id)})); showToast(lang==="bn"?"মুছে ফেলা হয়েছে":"Deleted"); }
  function doPrint(node:any){ setPrintNode(node); setTimeout(()=>window.print(),250); }
  function exportCsv(coll:string,rows:any[]){ if(!rows.length){showToast(t("noData"),true);return;}
    const keys=Object.keys(rows[0]).filter(k=>k!=="photo"&&k!=="password");
    const csv=[keys.join(","),...rows.map(r=>keys.map(k=>'"'+String(r[k]??"").replace(/"/g,'""')+'"').join(","))].join("\n");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv"}));a.download=coll+".csv";a.click(); }
  function logout(){ setUser(null); localStorage.removeItem("sms_session"); setMod("dashboard"); }

  if(!db) return <div style={{padding:40}}><div className="glass card" style={{maxWidth:520,margin:"12vh auto",textAlign:"center"}}><Owl size={110}/><h2>Loading…</h2><div className="muted">School ERP</div></div></div>;
  const S=db.settings;
  if(!user) return <Landing db={db} setDb={setDb} setUser={(u:any)=>{setUser(u);localStorage.setItem("sms_session",u.id);}} lang={lang} setLang={setLang} dark={dark} setDark={setDark} t={t} showToast={showToast} toast={toast}/>;

  const navItems=NAV.filter(([m])=>allowed(m));
  const searchResults=query.trim()? [...visible("students").filter((s:any)=>s.name.toLowerCase().includes(query.toLowerCase())).map((s:any)=>({label:"🎓 "+s.name+" · "+s.className,mod:"students"})),...visible("teachers").filter((s:any)=>s.name.toLowerCase().includes(query.toLowerCase())).map((s:any)=>({label:"👩‍🏫 "+s.name+" · "+s.subject,mod:"teachers"})),...visible("notices").filter((s:any)=>s.title.toLowerCase().includes(query.toLowerCase())).map((s:any)=>({label:"📌 "+s.title,mod:"notices"}))].slice(0,8):[];
  const ctx={db,setDb,user,lang,t,num,visible,canWrite,saveRecord,deleteRecord,exportCsv,doPrint,showToast,setModal,setMod,linkedStudent,linkedTeacher,allowed};

  return (<div className={dark?"dark":""}>
    <div className="shell">
      <aside className={"glass sidebar "+(sidebar?"open":"closed")}>
        <div className="brand">
          {S.logo?<img className="logo" src={S.logo} alt="logo"/>:<div className="logo">🎓</div>}
          <div className="brandtext"><div style={{fontWeight:900,lineHeight:1.15}}>{S.schoolName}</div><div className="small muted">{user.name} · {user.role}</div></div>
        </div>
        {navItems.map(([m,ic])=>(<button key={m} className={"navitem "+(mod===m?"active":"")} onClick={()=>{setMod(m);if(window.innerWidth<=900)setSidebar(false);}}><span className="ic">{ic}</span><span className="navlabel">{t(m)}</span></button>))}
        <div style={{borderTop:"1px solid rgba(20,184,166,.25)",marginTop:14,paddingTop:12}}>
          <button className="navitem" onClick={logout}><span className="ic">🚪</span><span className="navlabel">{t("logout")}</span></button>
        </div>
      </aside>
      {sidebar&&<div className="scrim" onClick={()=>setSidebar(false)} aria-hidden/>}
      <main className="main">
        <div className="glass topbar">
          <div className="flex"><button className="btn ghost sm" onClick={()=>setSidebar(!sidebar)}>☰</button>
            <div><div style={{fontWeight:900,fontSize:19}}>{t(mod)}</div><div className="small muted">{t("welcome")}, {user.name} · <span className="pill">{user.role}</span>{db.students.some((s:any)=>s.isDemo)&&<span className="pill gold" style={{marginLeft:6}}>{t("demo")}</span>}</div></div>
          </div>
          <div className="flex wrap topactions">
            <div className="searchbox" style={{position:"relative",minWidth:230,flex:1}}>
              <input placeholder={t("search")} value={query} onChange={e=>setQuery(e.target.value)}/>
              {searchResults.length>0&&<div className="glass" style={{position:"absolute",top:48,left:0,right:0,zIndex:60,padding:8,background:"var(--glass2)"}}>{searchResults.map((r:any,i:number)=><div key={i} className="demoacc" onClick={()=>{setMod(r.mod);setQuery("");}}>{r.label}</div>)}</div>}
            </div>
            <button className="btn ghost sm" onClick={()=>setLang(lang==="bn"?"en":"bn")}>{lang==="bn"?"English":"বাংলা"}</button>
            <button className="btn ghost sm" onClick={()=>setDark(!dark)}>{dark?"☀️":"🌙"}</button>
            <button className="btn ghost sm" onClick={()=>setMod("notifications")}>🔔 {visible("notifications").filter((n:any)=>!n.read).length||""}</button>
            <button className="btn coral sm" onClick={logout}>{t("logout")}</button>
          </div>
        </div>
        {(user.role==="Guardian")&&<div className="glass card" style={{marginBottom:14,padding:"12px 18px"}}>🛡️ {t("childOnly")} {linkedStudent&&<b>({linkedStudent.name} · {linkedStudent.id} · {linkedStudent.className}-{linkedStudent.section})</b>}</div>}
        {(user.role==="Student")&&<div className="glass card" style={{marginBottom:14,padding:"12px 18px"}}>🛡️ {t("ownOnly")}</div>}
        {(user.role==="Teacher")&&<div className="glass card" style={{marginBottom:14,padding:"12px 18px"}}>🛡️ {t("teacherScope")} {linkedTeacher&&<b>({linkedTeacher.assignedClass})</b>}</div>}
        <Page mod={mod} ctx={ctx}/>
        <BusStrip/>
      </main>
    </div>
    {modal&&<RecordModal modal={modal} close={()=>setModal(null)} ctx={ctx}/>}
    {toast&&<div className={"toast "+(toast.err?"err":"")}>{toast.msg}</div>}
    <div className="printsheet">{printNode}</div>
  </div>);
}

/* ================= landing + login ================= */
function Landing({db,setDb,setUser,lang,setLang,dark,setDark,t,showToast,toast}:any){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [mode,setMode]=useState("login"); const [demoEmail,setDemoEmail]=useState(""); const [form,setForm]=useState<any>({name:"",email:"",password:"",schoolName:""});
  const demoUsers=db.users.filter((u:any)=>u.isDemo);
  function login(e:any){e.preventDefault();
    const u=db.users.find((x:any)=>x.email.toLowerCase()===email.trim().toLowerCase()&&x.password===password&&x.status==="Active");
    if(!u){showToast(lang==="bn"?"ভুল ইমেইল বা পাসওয়ার্ড":"Invalid email or password",true);return;}
    setUser(u); showToast((lang==="bn"?"স্বাগতম, ":"Welcome, ")+u.name);}
  function demoLogin(){const u=demoUsers.find((x:any)=>x.email===(demoEmail||demoUsers[0]?.email));
    if(!u)return; setEmail(u.email); setPassword("demo1234"); setUser(u);
    showToast((lang==="bn"?"স্বাগতম, ":"Welcome, ")+u.name);}
  function createSchool(e:any){e.preventDefault();
    if(!form.name||!form.email||form.password.length<6||!form.schoolName){showToast(lang==="bn"?"সব ঘর পূরণ করুন (পাসওয়ার্ড কমপক্ষে ৬ অক্ষর)":"Fill all fields (password at least 6 characters)",true);return;}
    if(db.users.some((u:any)=>!u.isDemo&&u.email.toLowerCase()===form.email.trim().toLowerCase())){showToast("Email already exists",true);return;}
    const admin={id:uid("USR"),name:form.name,email:form.email.trim(),password:form.password,role:"Super Admin",linkedStudentId:"",linkedTeacherId:"",status:"Active",isDemo:false};
    setDb((d:any)=>({...d,users:[admin,...d.users.filter((u:any)=>!u.isDemo)],settings:{...d.settings,schoolName:form.schoolName}}));
    setUser(admin); showToast(lang==="bn"?"স্কুল তৈরি হয়েছে! ডেমো অ্যাকাউন্ট মুছে ফেলা হয়েছে।":"School created! Demo accounts removed.");}
  const confettiColors=["#14b8a6","#fb7185","#f59e0b","#38bdf8","#a78bfa"];
  return(<div className={dark?"dark":""}><div className="landing">
    <div className="flex between wrap" style={{marginBottom:18}}>
      <div className="flex">{db.settings.logo?<img className="logo" src={db.settings.logo} alt="logo"/>:<div className="logo">🎓</div>}<div style={{fontWeight:900,fontSize:20}}>{db.settings.schoolName}</div></div>
      <div className="flex"><button className="btn ghost sm" onClick={()=>setLang(lang==="bn"?"en":"bn")}>{lang==="bn"?"English":"বাংলা"}</button><button className="btn ghost sm" onClick={()=>setDark(!dark)}>{dark?"☀️ Light":"🌙 Dark"}</button></div>
    </div>
    <div className="grid landinggrid" style={{gridTemplateColumns:"minmax(0,1.25fr) minmax(300px,380px)",alignItems:"start"}}>
      <section className="glass hero">
        {Array.from({length:22}).map((_,i)=>(<span key={i} className="confetti" style={{left:(i*47)%100+"%",background:confettiColors[i%5],animationDuration:(5+(i%6))+"s",animationDelay:(i*.37)+"s"}}/>))}
        <div style={{textAlign:"center",padding:"10px 0 4px"}}>
          <Owl size={170}/>
          <h1 style={{fontSize:38,marginTop:6}}>{t("landingTitle")}</h1>
          <div className="flex wrap" style={{justifyContent:"center",marginTop:18,gap:10}}>
            {[["🎓",t("students")],["✅",t("attendance")],["🏅",t("marksheet")],["💰",t("fees")]].map(([ic,lab],i)=>(<span key={i} className="glass" style={{padding:"10px 16px",borderRadius:999,fontWeight:800}}><span className="bouncy" style={{display:"inline-block",marginRight:7}}>{ic}</span>{lab}</span>))}
          </div>
          <div style={{maxWidth:340,margin:"18px auto 0"}}><SunBalloon/></div>
        </div>
        <BusStrip/>
      </section>
      <section className="glass card logincard">
        {mode==="login"?<>
          <h2 style={{margin:"0 0 12px",fontSize:20}}>🔐 {t("login")}</h2>
          <form onSubmit={login}>
            <label>{t("email")}</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@demo" required style={{marginBottom:9}}/>
            <label>{t("password")}</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required style={{marginBottom:11}}/>
            <button className="btn" style={{width:"100%",padding:11,fontSize:15}}>{t("login")} →</button>
          </form>
          {demoUsers.length>0&&<div className="demologin">
            <label htmlFor="demo-role">🧪 {t("demoLogins")}</label>
            <div className="demologinrow">
              <select id="demo-role" aria-label={t("selectDemoRole")} value={demoEmail||demoUsers[0].email} onChange={e=>setDemoEmail(e.target.value)}>
                {demoUsers.map((u:any)=>(<option key={u.id} value={u.email}>{u.role} · {u.email}</option>))}
              </select>
              <button type="button" className="btn sm" onClick={demoLogin}>{t("demoLoginBtn")} →</button>
            </div>
          </div>}
          <button className="btn gold sm" style={{width:"100%",marginTop:10}} onClick={()=>setMode("create")}>🏫 {t("createSchool")}</button>
        </>:<>
          <h2>🏫 {t("createSchool")}</h2><p className="small muted">{t("createSchoolNote")}</p>
          <form onSubmit={createSchool}>
            <label>{t("schoolName")}</label><input value={form.schoolName} onChange={e=>setForm({...form,schoolName:e.target.value})} required style={{marginBottom:12}}/>
            <label>{t("yourName")}</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required style={{marginBottom:12}}/>
            <label>{t("email")}</label><input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required style={{marginBottom:12}}/>
            <label>{t("password")}</label><input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required style={{marginBottom:16}}/>
            <button className="btn" style={{width:"100%",padding:14}}>{t("createAccount")}</button>
          </form>
          <button className="btn ghost" style={{width:"100%",marginTop:12}} onClick={()=>setMode("login")}>← {t("backToLogin")}</button>
        </>}
      </section>
    </div>
    {toast&&<div className={"toast "+(toast.err?"err":"")}>{toast.msg}</div>}
  </div></div>);
}

/* ================= generic CRUD modal ================= */
function RecordModal({modal,close,ctx}:any){
  const [form,setForm]=useState<any>({...modal.record});
  const {t,lang,saveRecord,db}=ctx;
  function set(k:string,v:any){setForm((f:any)=>({...f,[k]:v}));}
  function onImage(k:string,file:File){const r=new FileReader();r.onload=()=>set(k,String(r.result));r.readAsDataURL(file);}
  function submit(e:any){e.preventDefault();
    const rec={...form};
    modal.fields.forEach((f:any)=>{ if(f.type==="number")rec[f.k]=Number(rec[f.k]||0); });
    if(modal.coll==="payroll")rec.net=Number(rec.basic||0)+Number(rec.allowance||0)+Number(rec.bonus||0)-Number(rec.deduction||0);
    if(modal.coll==="fees"){const due=Number(rec.amount||0)-Number(rec.discount||0);rec.status=Number(rec.paidAmount||0)>=due?"Paid":Number(rec.paidAmount||0)>0?"Partial":"Due";
      const st=db.students.find((s:any)=>s.id===rec.studentId); if(st){rec.studentName=st.name;rec.className=st.className;}}
    if(modal.coll==="routine"){const th=db.teachers.find((x:any)=>x.id===rec.teacherId); if(th)rec.teacherName=th.name;}
    if(saveRecord(modal.coll,rec))close();
  }
  return(<div className="modalwrap" onClick={close}><div className="glass modal" onClick={e=>e.stopPropagation()}>
    <div className="flex between"><h2>{modal.title}</h2><button className="btn ghost sm" onClick={close}>✕</button></div>
    <form onSubmit={submit}><div className="formgrid">
      {modal.fields.map((f:any)=>(<div key={f.k} style={f.type==="textarea"?{gridColumn:"1/-1"}:{}}>
        <label>{f.label}</label>
        {f.type==="select"?<select value={form[f.k]??""} onChange={e=>set(f.k,e.target.value)}><option value="">—</option>{f.options.map((o:string)=><option key={o} value={o}>{o}</option>)}</select>
        :f.type==="textarea"?<textarea rows={3} value={form[f.k]??""} onChange={e=>set(f.k,e.target.value)}/>
        :f.type==="image"?<div className="flex">{form[f.k]?<img src={form[f.k]} alt="" style={{width:56,height:56,borderRadius:14,objectFit:"cover"}}/>:<span className="avatar">📷</span>}<input type="file" accept="image/*" onChange={e=>e.target.files&&onImage(f.k,e.target.files[0])}/></div>
        :<input type={f.type} value={form[f.k]??""} onChange={e=>set(f.k,e.target.value)} required={f.k==="name"||f.k==="title"||f.k==="email"}/>}
      </div>))}
    </div>
    <div className="flex" style={{marginTop:20,justifyContent:"flex-end"}}><button type="button" className="btn ghost" onClick={close}>{t("cancel")}</button><button className="btn">{t("save")} ✓</button></div>
    </form>
  </div></div>);
}

/* ================= page dispatch ================= */
function Page({mod,ctx}:any){
  if(mod==="dashboard")return <Dashboard ctx={ctx}/>;
  if(mod==="portal")return <Portal ctx={ctx}/>;
  if(mod==="attendance")return <Attendance ctx={ctx}/>;
  if(mod==="marksheet")return <Marksheet ctx={ctx}/>;
  if(mod==="teacherSchedule")return <TeacherSchedule ctx={ctx}/>;
  if(mod==="idcards")return <IdCards ctx={ctx}/>;
  if(mod==="reports")return <Reports ctx={ctx}/>;
  if(mod==="settings")return <Settings ctx={ctx}/>;
  if(mod==="notifications")return <Notifications ctx={ctx}/>;
  if(CONFIGS[mod])return <><GenericModule mod={mod} ctx={ctx}/>{mod==="examinations"&&<MarksEntry ctx={ctx}/>}</>;
  return <Dashboard ctx={ctx}/>;
}

function Dashboard({ctx}:any){
  const {db,t,num,visible,setMod,user,lang}=ctx;
  const students=visible("students"),teachers=visible("teachers"),fees=visible("fees"),att=visible("attendance").filter((a:any)=>a.date===today());
  const income=fees.reduce((a:number,f:any)=>a+Number(f.paidAmount||0),0);
  const pending=fees.reduce((a:number,f:any)=>a+Math.max(0,Number(f.amount||0)-Number(f.discount||0)-Number(f.paidAmount||0)),0);
  const expenses=visible("expenses").reduce((a:number,e:any)=>a+Number(e.amount||0),0);
  const kpis:any[]=[
    ["🎓",t("totalStudents"),students.length,"#14b8a6","students"],["👩‍🏫",t("totalTeachers"),teachers.length,"#fb7185","teachers"],
    ["🏫",t("totalClasses"),visible("classes").length||db.classes.length,"#f59e0b","classes"],["📚",t("totalSubjects"),db.subjects.length,"#38bdf8","subjects"],
    ["✅",t("presentToday"),att.filter((a:any)=>a.status==="Present"||a.status==="Late").length,"#22c55e","attendance"],["❌",t("absentToday"),att.filter((a:any)=>a.status==="Absent").length,"#f43f5e","attendance"],
    ["💰",t("income"),money(income),"#0d9488","fees"],["🧾",t("expenses"),money(expenses),"#a78bfa","accounting"],["⏳",t("pendingFees"),money(pending),"#fb923c","fees"]];
  const byClass:[string,number][]=db.classes.map((c:any)=>[c.name.replace("Class ","C"),students.filter((s:any)=>s.className===c.name).length]);
  const months=["Jul","Aug","Sep","Oct","Nov","Dec"];
  return(<div>
    <section className="glass hero" style={{marginBottom:18}}>
      <div className="flex wrap between"><div className="flex wrap"><Owl size={104}/><div><h1>{db.settings.schoolName}</h1><div className="muted">{t("welcome")}, <b>{user.name}</b> ({user.role}) · {new Date().toLocaleDateString(lang==="bn"?"bn-BD":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
      <div className="flex wrap" style={{marginTop:12}}><span className="small muted" style={{fontWeight:800}}>{t("quick")}:</span>
      {[["🎓 +","students"],["👩‍🏫 +","teachers"],["📝","examinations"],["🏅","marksheet"],["📌","notices"],["📊","reports"]].map(([lab,m],i)=><button key={i} className="btn ghost sm wiggle" onClick={()=>setMod(m)}>{lab} {t(m)}</button>)}</div></div></div>
      <div className="heroart" style={{minWidth:230,flex:"0 1 300px"}}><SunBalloon/></div></div>
    </section>
    <div className="grid kpis" style={{marginBottom:18}}>{kpis.map(([ic,lab,val,col,m],i)=>(
      <div key={i} className="glass kpi" style={{animationDelay:(i*.06)+"s",cursor:"pointer"}} onClick={()=>ctx.allowed(m)&&setMod(m)}>
        <div className="bubble" style={{background:col}}/><div style={{fontSize:28}} className="bouncy">{ic}</div>
        <div className="num">{typeof val==="number"?num(val):val}</div><div className="lab">{lab}</div></div>))}
    </div>
    <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",marginBottom:18}}>
      <BarChart title={lang==="bn"?"শ্রেণিভিত্তিক শিক্ষার্থী":"Class-wise Students"} data={byClass}/>
      <Donut title={lang==="bn"?"লিঙ্গ বণ্টন":"Gender Distribution"} parts={[["Female",students.filter((s:any)=>s.gender==="Female").length,"#fb7185"],["Male",students.filter((s:any)=>s.gender==="Male").length,"#14b8a6"]]}/>
      <BarChart title={lang==="bn"?"মাসিক আয় (হাজার ৳)":"Monthly Revenue (৳k)"} color="#f59e0b" data={months.map((m,i)=>[m,Math.round(income/1000*(0.55+i*0.09))])}/>
      <Donut title={lang==="bn"?"আজকের হাজিরা":"Today's Attendance"} parts={[["Present",att.filter((a:any)=>a.status==="Present").length,"#22c55e"],["Late",att.filter((a:any)=>a.status==="Late").length,"#f59e0b"],["Absent",att.filter((a:any)=>a.status==="Absent").length,"#f43f5e"],["Leave",att.filter((a:any)=>a.status==="Leave").length,"#38bdf8"]]}/>
    </div>
    <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))"}}>
      <div className="glass card"><h3>📝 {t("upcomingExams")}</h3>{visible("exams").filter((e:any)=>e.status!=="Published").slice(0,4).map((e:any)=><div key={e.id} className="demoacc"><span>{e.name}</span><b>{e.startDate}</b></div>)||<p className="muted">{t("noData")}</p>}</div>
      <div className="glass card"><h3>🎉 {t("upcomingEvents")}</h3>{db.events.slice(0,4).map((e:any)=><div key={e.id} className="demoacc"><span>{e.title}</span><b>{e.date}</b></div>)}</div>
      <div className="glass card"><h3>🎓 {t("recentAdmissions")}</h3>{students.slice(0,4).map((s:any)=><div key={s.id} className="demoacc"><span>{s.name}</span><b>{s.className}-{s.section}</b></div>)}</div>
      <div className="glass card"><h3>🔔 {t("recentActivity")}</h3>{db.notifications.slice(0,4).map((n:any)=><div key={n.id} className="demoacc"><span>{n.title}</span><b>{n.date}</b></div>)}</div>
    </div>
  </div>);
}

function GenericModule({mod,ctx}:any){
  const cfg=CONFIGS[mod]; const {t,lang,visible,canWrite,deleteRecord,exportCsv,setModal,db,doPrint,saveRecord,showToast,user}=ctx;
  const [q,setQ]=useState(""); const [filter,setFilter]=useState("");
  let rows=visible(cfg.coll);
  if(mod==="routine"&&filter)rows=rows.filter((r:any)=>r.className===filter);
  if(q)rows=rows.filter((r:any)=>JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  const writable=canWrite(cfg.coll);
  function add(){ const rec:any={id:uid(PREFIX[cfg.coll]||"REC"),isDemo:false};
    cfg.fields.forEach((f:any)=>{rec[f.k]=f.type==="number"?0:"";});
    if(cfg.coll==="students")rec.id="STU-"+String(db.students.length+1).padStart(3,"0")+"-"+Math.floor(Math.random()*90+10);
    if(cfg.coll==="teachers")rec.id="TCH-"+String(db.teachers.length+1).padStart(3,"0")+"-"+Math.floor(Math.random()*90+10);
    setModal({coll:cfg.coll,record:rec,fields:cfg.fields,title:t("add")+" · "+t(mod)}); }
  function importCsv(file:File){ const r=new FileReader(); r.onload=()=>{ const lines=String(r.result).trim().split(/\r?\n/); const head=lines[0].split(",").map(h=>h.trim());
    const news=lines.slice(1).filter(Boolean).map((line,i)=>{const vals=line.split(",");const o:any={id:uid(PREFIX[cfg.coll]),isDemo:false};head.forEach((h,j)=>o[h]=vals[j]?vals[j].trim():"");return o;});
    ctx.setDb((d:any)=>({...d,[cfg.coll]:[...news,...(d[cfg.coll]||[])]})); showToast(news.length+" imported ✓"); }; r.readAsText(file); }
  const S=db.settings;
  function receipt(f:any){doPrint(<div><div style={{textAlign:"center"}}>{S.logo&&<img src={S.logo} style={{height:64}}/>}<h1>{S.schoolName}</h1><p>{S.address} · {S.phone}</p><h2>Fee Receipt · {f.id}</h2></div>
    <table><tbody>{[["Student",f.studentName+" ("+f.studentId+")"],["Class",f.className],["Fee Type",f.type],["Month",f.month],["Amount",money(f.amount)],["Discount",money(f.discount)],["Paid",money(f.paidAmount)],["Due",money(Math.max(0,f.amount-f.discount-f.paidAmount))],["Status",f.status],["Date",f.date||today()]].map(([k,v],i)=><tr key={i}><th style={{textAlign:"left"}}>{k}</th><td>{v}</td></tr>)}</tbody></table>
    <p style={{marginTop:48}}>___________________<br/>Received by</p></div>);}
  function slip(p:any){doPrint(<div><div style={{textAlign:"center"}}>{S.logo&&<img src={S.logo} style={{height:64}}/>}<h1>{S.schoolName}</h1><h2>Salary Slip · {p.month}</h2></div>
    <table><tbody>{[["Teacher",p.teacherName+" ("+p.teacherId+")"],["Basic",money(p.basic)],["Allowances",money(p.allowance)],["Bonus",money(p.bonus)],["Deductions","-"+money(p.deduction)],["Net Salary",money(p.net)],["Status",p.status]].map(([k,v],i)=><tr key={i}><th style={{textAlign:"left"}}>{k}</th><td>{v}</td></tr>)}</tbody></table>
    <p style={{marginTop:48}}>___________________<br/>Principal Signature</p></div>);}
  return(<div className="glass card">
    <div className="toolbar"><div className="grow"><input placeholder={"🔎 "+(lang==="bn"?"খুঁজুন…":"Search…")} value={q} onChange={e=>setQ(e.target.value)}/></div>
      {mod==="routine"&&<select style={{width:170}} value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All Classes</option>{["Class 6","Class 7","Class 8","Class 9","Class 10"].map(c=><option key={c}>{c}</option>)}</select>}
      <button className="btn ghost sm" onClick={()=>exportCsv(cfg.coll,rows)}>⬇ {t("exportCsv")}</button>
      {writable&&<label className="btn ghost sm" style={{margin:0}}>⬆ Import CSV<input type="file" accept=".csv" hidden onChange={e=>e.target.files&&importCsv(e.target.files[0])}/></label>}
      {writable&&<button className="btn sm" onClick={add}>＋ {t("add")}</button>}
    </div>
    {mod==="users"&&<p className="small muted">🛡️ {lang==="bn"?"অভিভাবক/শিক্ষার্থী অ্যাকাউন্টে Linked Student ID দিন — তারা শুধু ওই শিক্ষার্থীর তথ্য দেখবে। শিক্ষকের ক্ষেত্রে Linked Teacher ID দিন। আসল Super Admin তৈরি করলে ডেমো অ্যাকাউন্ট মুছে যাবে।":"Set Linked Student ID for Guardian/Student accounts — they will see only that student. Set Linked Teacher ID for teachers. Creating a real Super Admin removes demo accounts."}</p>}
    <div className="tablewrap"><table><thead><tr>{cfg.cols.map((c:string)=><th key={c}>{c}</th>)}<th>{t("actions")}</th></tr></thead>
    <tbody>{rows.map((r:any)=>(<tr key={r.id}>{cfg.cols.map((c:string)=>(<td key={c}>{c==="status"?<span className={"pill "+(r[c]==="Due"||r[c]==="Absent"?"coral":r[c]==="Pending"||r[c]==="Partial"?"gold":"")}>{r[c]}</span>:c==="name"||c==="title"?<span className="flex">{r.photo?<img src={r.photo} style={{width:38,height:38,borderRadius:"50%",objectFit:"cover"}}/>:<span className="avatar" style={{width:38,height:38,fontSize:14}}>{String(r[c]||"?").slice(0,1)}</span>}<b>{r[c]}</b>{r.isDemo&&<span className="pill gold">demo</span>}</span>:typeof r[c]==="number"&&["salary","amount","basic","net","fee"].includes(c)?money(r[c]):String(r[c]??"—")}</td>))}
      <td><div className="flex wrap">
        {mod==="fees"&&<><button className="btn ghost sm" onClick={()=>receipt(r)}>🧾 {t("receipt")}</button>{writable&&r.status!=="Paid"&&<button className="btn sm" onClick={()=>saveRecord("fees",{...r,paidAmount:Number(r.amount)-Number(r.discount||0),status:"Paid",date:today()})}>{t("collect")}</button>}</>}
        {mod==="payroll"&&<><button className="btn ghost sm" onClick={()=>slip(r)}>🧾 {t("slip")}</button>{writable&&r.status!=="Paid"&&<button className="btn sm" onClick={()=>saveRecord("payroll",{...r,status:"Paid",date:today()})}>{t("pay")}</button>}</>}
        {writable&&<><button className="btn ghost sm" onClick={()=>setModal({coll:cfg.coll,record:r,fields:cfg.fields,title:t("edit")+" · "+t(mod)})}>✏️ {t("edit")}</button>
        <button className="btn coral sm" onClick={()=>deleteRecord(cfg.coll,r.id)}>🗑 {t("del")}</button></>}
        {!writable&&mod!=="fees"&&mod!=="payroll"&&<span className="muted small">👁 view</span>}
      </div></td></tr>))}
      {rows.length===0&&<tr><td colSpan={cfg.cols.length+1} className="muted" style={{textAlign:"center",padding:28}}>🦉 {t("noData")}</td></tr>}
    </tbody></table></div>
    <div className="small muted" style={{marginTop:10}}>{rows.length} records · {user.role}</div>
  </div>);
}

function Attendance({ctx}:any){
  const {t,lang,visible,db,setDb,showToast,user,exportCsv}=ctx;
  const [date,setDate]=useState(today()); const [cls,setCls]=useState("");
  const [marks,setMarks]=useState<any>({});
  const students=visible("students").filter((s:any)=>!cls||s.className===cls);
  const existing=(sid:string)=>{const r=db.attendance.find((a:any)=>a.date===date&&a.studentId===sid);return marks[sid]||(r?r.status:"Present");};
  const readOnly=user.role==="Guardian"||user.role==="Student";
  function save(){ setDb((d:any)=>{let rows=[...d.attendance];
    students.forEach((s:any)=>{const rec={id:"ATT-"+date+"-"+s.id,isDemo:false,date,studentId:s.id,studentName:s.name,className:s.className,section:s.section,status:existing(s.id)};
      const i=rows.findIndex((r:any)=>r.id===rec.id); if(i>=0)rows[i]=rec; else rows.unshift(rec);});
    return {...d,attendance:rows};}); showToast(lang==="bn"?"হাজিরা সংরক্ষণ হয়েছে ✓":"Attendance saved ✓"); }
  const hist=visible("attendance");
  const pct=hist.length?Math.round(hist.filter((a:any)=>a.status==="Present"||a.status==="Late").length/hist.length*100):0;
  return(<div className="glass card">
    <div className="toolbar"><input type="date" style={{width:190}} value={date} onChange={e=>setDate(e.target.value)}/>
      <select style={{width:180}} value={cls} onChange={e=>setCls(e.target.value)}><option value="">All Classes</option>{["Class 6","Class 7","Class 8","Class 9","Class 10"].map(c=><option key={c}>{c}</option>)}</select>
      <span className="pill">{lang==="bn"?"উপস্থিতির হার":"Attendance"}: {pct}%</span>
      <button className="btn ghost sm" onClick={()=>exportCsv("attendance",hist)}>⬇ CSV</button>
      {!readOnly&&<button className="btn sm" onClick={save}>✓ {t("saveAttendance")}</button>}</div>
    <div className="tablewrap"><table><thead><tr><th>ID</th><th>{t("students")}</th><th>Class</th><th>Roll</th><th>{t("status")}</th></tr></thead>
    <tbody>{students.map((s:any)=>(<tr key={s.id}><td>{s.id}</td><td><b>{s.name}</b></td><td>{s.className}-{s.section}</td><td>{s.roll}</td>
      <td><div className="flex wrap">{["Present","Absent","Late","Leave"].map(st=>(<button key={st} disabled={readOnly} className={"btn sm "+(existing(s.id)===st?(st==="Absent"?"coral":st==="Late"||st==="Leave"?"gold":""):"ghost")} onClick={()=>setMarks({...marks,[s.id]:st})}>{st==="Present"?"✅":st==="Absent"?"❌":st==="Late"?"⏰":"📄"} {st}</button>))}</div></td></tr>))}
    {students.length===0&&<tr><td colSpan={5} className="muted" style={{textAlign:"center",padding:24}}>🦉 {t("noData")}</td></tr>}</tbody></table></div>
  </div>);
}

function computeResult(db:any,examId:string,studentId:string){
  const rows=db.marks.filter((m:any)=>m.examId===examId&&m.studentId===studentId);
  const total=rows.reduce((a:number,m:any)=>a+Number(m.total||0),0);
  const points=rows.map((m:any)=>gradeOf(Number(m.total||0)));
  const gpa=rows.length?points.reduce((a:number,p:any)=>a+p[1],0)/rows.length:0;
  const failed=rows.some((m:any)=>Number(m.total||0)<33);
  return {rows,total,gpa:Math.round(gpa*100)/100,grade:failed?"F":gradeOf(rows.length?total/rows.length:0)[0],passed:!failed&&rows.length>0};
}
function meritList(db:any,examId:string,students:any[]){
  return students.map((s:any)=>({student:s,...computeResult(db,examId,s.id)})).filter((r:any)=>r.rows.length)
    .sort((a:any,b:any)=>b.gpa-a.gpa||b.total-a.total).map((r:any,i:number)=>({...r,position:i+1}));
}

function MarksEntry({ctx}:any){
  const {t,lang,db,visible,setDb,showToast,user}=ctx;
  const exams=visible("exams"); const [examId,setExamId]=useState(""); const [subject,setSubject]=useState("Mathematics");
  const [vals,setVals]=useState<any>({});
  const exam=exams.find((e:any)=>e.id===examId)||exams[0];
  const students=visible("students").filter((s:any)=>!exam||s.className===exam.className);
  const canEdit=["Super Admin","School Admin","Principal","Teacher"].includes(user.role);
  function val(sid:string){ if(vals[sid]!==undefined)return vals[sid];
    const m=db.marks.find((x:any)=>exam&&x.examId===exam.id&&x.studentId===sid&&x.subject===subject); return m?m.total:""; }
  function save(){ if(!exam)return; setDb((d:any)=>{let rows=[...d.marks];
    students.forEach((s:any)=>{const total=Math.max(0,Math.min(100,Number(val(s.id)||0)));
      const rec={id:"MRK-"+exam.id+"-"+s.id+"-"+subject,isDemo:false,examId:exam.id,studentId:s.id,subject,theory:Math.round(total*.7),mcq:total-Math.round(total*.7),practical:0,total};
      const i=rows.findIndex((r:any)=>r.id===rec.id||(r.examId===exam.id&&r.studentId===s.id&&r.subject===subject)); if(i>=0)rows[i]={...rows[i],...rec}; else rows.unshift(rec);});
    return {...d,marks:rows};}); showToast(lang==="bn"?"নম্বর সংরক্ষণ হয়েছে ✓ GPA অটোমেটিক হিসাব হবে":"Marks saved ✓ GPA calculates automatically"); }
  const merit=exam?meritList(db,exam.id,students):[];
  return(<div className="glass card" style={{marginTop:18}}>
    <h2>✏️ {lang==="bn"?"নম্বর এন্ট্রি ও মেধা তালিকা":"Marks Entry & Merit List"}</h2>
    <div className="toolbar">
      <select style={{width:280}} value={exam?exam.id:""} onChange={e=>setExamId(e.target.value)}>{exams.map((e:any)=><option key={e.id} value={e.id}>{e.name} · {e.className}</option>)}</select>
      <select style={{width:200}} value={subject} onChange={e=>setSubject(e.target.value)}>{db.subjects.map((s:any)=><option key={s.id}>{s.name}</option>)}</select>
      {canEdit&&<button className="btn sm" onClick={save}>✓ {t("saveMarks")}</button>}
    </div>
    <div className="grid" style={{gridTemplateColumns:"minmax(0,1.25fr) minmax(300px,380px)"}}>
      <div className="tablewrap"><table><thead><tr><th>Roll</th><th>{t("students")}</th><th>{subject} /100</th><th>Grade</th></tr></thead>
      <tbody>{students.map((s:any)=>{const v=Number(val(s.id)||0);return(<tr key={s.id}><td>{s.roll}</td><td><b>{s.name}</b><div className="small muted">{s.id}</div></td>
        <td><input type="number" min={0} max={100} style={{width:100}} disabled={!canEdit} value={val(s.id)} onChange={e=>setVals({...vals,[s.id]:e.target.value})}/></td>
        <td><span className="pill">{gradeOf(v)[0]} · {gradeOf(v)[1].toFixed(2)}</span></td></tr>);})}</tbody></table></div>
      <div><h3>🏆 {t("merit")}</h3>{merit.map((r:any)=>(<div key={r.student.id} className="demoacc"><span>{r.position===1?"🥇":r.position===2?"🥈":r.position===3?"🥉":"#"+r.position} {r.student.name}</span><b>GPA {r.gpa.toFixed(2)} · {r.total}</b></div>))}
      {merit.length===0&&<p className="muted">{t("noData")}</p>}</div>
    </div>
  </div>);
}

function Marksheet({ctx}:any){
  const {t,lang,db,visible,doPrint}=ctx; const S=db.settings;
  const students=visible("students"); const exams=visible("exams");
  const [sid,setSid]=useState(""); const [examId,setExamId]=useState("");
  const student=students.find((s:any)=>s.id===sid)||students[0];
  const exam=exams.find((e:any)=>e.id===examId)||exams[0];
  if(!student||!exam)return <div className="glass card">🦉 {t("noData")}</div>;
  const res=computeResult(db,exam.id,student.id);
  const classmates=db.students.filter((s:any)=>s.className===student.className);
  const merit=meritList(db,exam.id,classmates); const mine=merit.find((r:any)=>r.student.id===student.id);
  const sheet=(<div className="sheet" style={{border:"3px double #0d9488",borderRadius:16,padding:26,background:"#fff",color:"#123332"}}>
    <div style={{textAlign:"center"}}>{S.logo&&<img src={S.logo} style={{height:72}}/>}
      <h1 style={{margin:"6px 0"}}>{S.schoolName}</h1><div>{S.address}</div><div>{S.phone} · {S.email}</div>
      <h2 style={{marginTop:14}}>🎓 {lang==="bn"?"মার্কশিট / নম্বরপত্র":"Marksheet / Transcript"}</h2><div>{exam.name} · {exam.academicYear||S.academicYear}</div></div>
    <div className="flex between wrap" style={{margin:"18px 0"}}>
      <div>{student.photo&&<img src={student.photo} style={{width:84,height:84,borderRadius:14,objectFit:"cover"}}/>}
      <div><b>{student.name}</b></div><div>ID: {student.id} · Roll: {student.roll}</div><div>{student.className} · Section {student.section} · {student.group}</div></div>
      <div style={{textAlign:"right"}}><div style={{fontSize:34,fontWeight:900,color:"#0d9488"}}>GPA {res.gpa.toFixed(2)}</div>
      <div>Grade: <b>{res.grade}</b> · Position: <b>{mine?mine.position:"—"}</b></div>
      <div>Result: <b style={{color:res.passed?"#15803d":"#be123c"}}>{res.passed?"PASSED ✅":"FAILED ❌"}</b></div></div>
    </div>
    <div className="tablewrap"><table><thead><tr><th>Subject</th><th>Theory</th><th>MCQ</th><th>Practical</th><th>Total</th><th>Grade</th><th>Point</th></tr></thead>
    <tbody>{res.rows.map((m:any)=>(<tr key={m.id}><td><b>{m.subject}</b></td><td>{m.theory}</td><td>{m.mcq}</td><td>{m.practical}</td><td><b>{m.total}</b></td><td>{gradeOf(m.total)[0]}</td><td>{gradeOf(m.total)[1].toFixed(2)}</td></tr>))}
    <tr><td colSpan={4}><b>Grand Total</b></td><td><b>{res.total}</b></td><td colSpan={2}><b>GPA {res.gpa.toFixed(2)}</b></td></tr></tbody></table></div>
    <div className="flex between" style={{marginTop:56}}><div>___________________<br/>Class Teacher</div>
      <div style={{textAlign:"center"}}>{S.seal&&<img src={S.seal} style={{height:64}}/>}<div>(School Seal)</div></div>
      <div style={{textAlign:"right"}}>{S.signature&&<img src={S.signature} style={{height:44}}/>}<div>___________________<br/>Principal</div></div></div>
  </div>);
  return(<div>
    <div className="glass card" style={{marginBottom:16}}><div className="toolbar" style={{margin:0}}>
      <select style={{width:280}} value={student.id} onChange={e=>setSid(e.target.value)}>{students.map((s:any)=><option key={s.id} value={s.id}>{s.name} · {s.className}-{s.section} · Roll {s.roll}</option>)}</select>
      <select style={{width:300}} value={exam.id} onChange={e=>setExamId(e.target.value)}>{exams.map((e:any)=><option key={e.id} value={e.id}>{e.name}</option>)}</select>
      <button className="btn" onClick={()=>doPrint(sheet)}>🖨️ {t("print")} / PDF</button>
      <button className="btn gold" onClick={()=>doPrint(<div>{students.map((s:any)=>{const r=computeResult(db,exam.id,s.id);return(<div key={s.id} style={{pageBreakAfter:"always",marginBottom:24}}><h2 style={{textAlign:"center"}}>{S.schoolName} — {exam.name}</h2><p><b>{s.name}</b> · {s.id} · {s.className}-{s.section} · Roll {s.roll} · GPA {r.gpa.toFixed(2)} · {r.passed?"PASSED":"FAILED"}</p><table><thead><tr><th>Subject</th><th>Total</th><th>Grade</th></tr></thead><tbody>{r.rows.map((m:any)=><tr key={m.id}><td>{m.subject}</td><td>{m.total}</td><td>{gradeOf(m.total)[0]}</td></tr>)}</tbody></table></div>);})}</div>)}>📚 Bulk Marksheets (PDF)</button>
    </div></div>
    {sheet}
    <div className="glass card" style={{marginTop:16}}><h3>🏆 {t("merit")} · {student.className}</h3>
      {merit.map((r:any)=>(<div key={r.student.id} className="demoacc"><span>#{r.position} {r.student.name}</span><b>GPA {r.gpa.toFixed(2)} · Total {r.total}</b></div>))}</div>
  </div>);
}

function TeacherSchedule({ctx}:any){
  const {t,lang,db,visible,user}=ctx;
  const teachers=visible("teachers"); const [tid,setTid]=useState("");
  const teacher=user.role==="Teacher"?ctx.linkedTeacher:(teachers.find((x:any)=>x.id===tid)||teachers[0]);
  const rows=teacher?db.routine.filter((r:any)=>r.teacherId===teacher.id):[];
  const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Saturday"];
  const todayName=new Date().toLocaleDateString("en-US",{weekday:"long"});
  return(<div className="glass card">
    <div className="toolbar"><h2 style={{margin:0}}>⏰ {t("teacherSchedule")}</h2>
      {user.role!=="Teacher"&&<select style={{width:260}} value={teacher?teacher.id:""} onChange={e=>setTid(e.target.value)}>{teachers.map((x:any)=><option key={x.id} value={x.id}>{x.name} · {x.subject}</option>)}</select>}
      <span className="pill">{lang==="bn"?"আজ":"Today"}: {todayName} · {rows.filter((r:any)=>r.day===todayName).length} classes</span></div>
    {days.map(day=>{const dayRows=rows.filter((r:any)=>r.day===day).sort((a:any,b:any)=>a.period-b.period);if(!dayRows.length)return null;
      return(<div key={day} style={{marginBottom:16}}><h3>{day===todayName?"⭐ ":""}{day}</h3>
      <div className="grid" style={{gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))"}}>{dayRows.map((r:any)=>(<div key={r.id} className="glass" style={{padding:14}}>
        <div className="pill">Period {r.period} · {r.start}–{r.end}</div><div style={{fontWeight:900,marginTop:8}}>{r.subject}</div>
        <div className="small muted">{r.className}-{r.section} · {r.room}</div></div>))}</div></div>);})}
    {rows.length===0&&<p className="muted">🦉 {t("noData")}</p>}
  </div>);
}

function Portal({ctx}:any){
  const {t,lang,db,visible,user,setMod,linkedStudent,linkedTeacher}=ctx;
  const person=linkedStudent||linkedTeacher;
  const fees=visible("fees"); const att=visible("attendance");
  const pct=att.length?Math.round(att.filter((a:any)=>a.status==="Present"||a.status==="Late").length/att.length*100):0;
  const due=fees.reduce((a:number,f:any)=>a+Math.max(0,f.amount-f.discount-f.paidAmount),0);
  return(<div>
    <section className="glass hero" style={{marginBottom:16}}><div className="flex wrap"><Owl size={110}/>
      <div><h1>{t("portal")} · {user.role}</h1><p className="muted">{person?<><b>{person.name}</b> · {person.id} {linkedStudent?`· ${linkedStudent.className}-${linkedStudent.section} · Roll ${linkedStudent.roll}`:`· ${linkedTeacher.subject} · ${linkedTeacher.assignedClass}`}</>:user.name}</p>
      <div className="flex wrap">{[["attendance","✅"],["marksheet","🏅"],["routine","🗓️"],["homework","✏️"],["notices","📌"],["fees","💰"],["idcards","🪪"]].filter(([m])=>ctx.allowed(m)).map(([m,ic])=><button key={m} className="btn ghost sm" onClick={()=>setMod(m)}>{ic} {t(m)}</button>)}</div></div></div></section>
    <div className="grid kpis">
      <div className="glass kpi"><div style={{fontSize:28}}>✅</div><div className="num">{pct}%</div><div className="lab">{t("attendance")}</div></div>
      <div className="glass kpi"><div style={{fontSize:28}}>💰</div><div className="num">{money(due)}</div><div className="lab">{t("pendingFees")}</div></div>
      <div className="glass kpi"><div style={{fontSize:28}}>✏️</div><div className="num">{visible("homework").length}</div><div className="lab">{t("homework")}</div></div>
      <div className="glass kpi"><div style={{fontSize:28}}>🎉</div><div className="num">{db.events.length}</div><div className="lab">{t("upcomingEvents")}</div></div>
    </div>
    <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",marginTop:16}}>
      <div className="glass card"><h3>📌 {t("notices")}</h3>{visible("notices").slice(0,4).map((n:any)=><div key={n.id} className="demoacc"><span>{n.title}</span><b>{n.date}</b></div>)}</div>
      <div className="glass card"><h3>🎉 {t("events")}</h3>{db.events.slice(0,4).map((e:any)=><div key={e.id} className="demoacc"><span>{e.title}</span><b>{e.date}</b></div>)}</div>
      <div className="glass card"><h3>✏️ {t("homework")}</h3>{visible("homework").slice(0,4).map((h:any)=><div key={h.id} className="demoacc"><span>{h.title}</span><b>{h.dueDate}</b></div>)}</div>
    </div>
  </div>);
}

function IdCards({ctx}:any){
  const {t,lang,db,visible,doPrint}=ctx; const S=db.settings;
  const people=[...visible("students").map((s:any)=>({...s,kind:"Student",sub:s.className+"-"+s.section+" · Roll "+s.roll})),
                ...visible("teachers").map((s:any)=>({...s,kind:"Teacher",sub:s.designation+" · "+s.subject}))];
  const card=(p:any)=>(<div className="idcard" key={p.id}>
    <div className="flex">{S.logo?<img src={S.logo} style={{width:46,height:46,borderRadius:12,objectFit:"cover"}}/>:<div className="logo" style={{width:46,height:46,flexBasis:46}}>🎓</div>}
      <div><div style={{fontWeight:900,lineHeight:1.15}}>{S.schoolName}</div><div className="small">{p.kind} ID Card</div></div></div>
    <div className="flex" style={{marginTop:14}}>{p.photo?<img src={p.photo} style={{width:76,height:76,borderRadius:16,objectFit:"cover"}}/>:<span className="avatar" style={{width:76,height:76,fontSize:30,flexBasis:76}}>{String(p.name).slice(0,1)}</span>}
      <div><div style={{fontWeight:900,fontSize:18}}>{p.name}</div><div className="small">{p.sub}</div><div className="small">ID: <b>{p.id}</b></div>
      {p.blood&&<div className="small">Blood: {p.blood}</div>}<div className="small">{p.phone}</div></div>
      <div style={{marginLeft:"auto"}}><QRPattern seedStr={p.id}/></div></div>
    <div className="flex between" style={{marginTop:12}}><span className="small">{S.phone}</span><span className="small">Principal ✍️</span></div>
  </div>);
  return(<div><div className="glass card" style={{marginBottom:16}}><div className="toolbar" style={{margin:0}}>
    <h2 style={{margin:0}}>🪪 {t("idcards")} ({people.length})</h2>
    <button className="btn" onClick={()=>doPrint(<div style={{display:"flex",flexWrap:"wrap",gap:18}}>{people.map(card)}</div>)}>🖨️ {lang==="bn"?"সব প্রিন্ট / PDF":"Print All / PDF"}</button></div></div>
    <div style={{display:"flex",flexWrap:"wrap",gap:18}}>{people.map(p=>(<div key={p.id}>{card(p)}<button className="btn ghost sm" style={{marginTop:8}} onClick={()=>doPrint(card(p))}>🖨️ {t("print")}</button></div>))}</div>
    {people.length===0&&<div className="glass card">🦉 {t("noData")}</div>}</div>);
}

function Reports({ctx}:any){
  const {t,lang,visible,exportCsv,db}=ctx;
  const options:[string,string][]=[["students","Student Report"],["teachers","Teacher Report"],["attendance","Attendance Report"],["marks","Examination / Marks Report"],["fees","Fee Collection & Due Report"],["payroll","Payroll Report"],["expenses","Expense Report"],["books","Library Report"],["vehicles","Transport Report"],["homework","Homework Report"]];
  const [coll,setColl]=useState("students"); const [q,setQ]=useState("");
  let rows=visible(coll); if(q)rows=rows.filter((r:any)=>JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));
  const keys=rows.length?Object.keys(rows[0]).filter(k=>!["photo","password","isDemo"].includes(k)).slice(0,8):[];
  const fees=visible("fees");
  return(<div>
    <div className="grid kpis" style={{marginBottom:16}}>
      <div className="glass kpi"><div className="num">{visible("students").length}</div><div className="lab">{t("totalStudents")}</div></div>
      <div className="glass kpi"><div className="num">{money(fees.reduce((a:number,f:any)=>a+Number(f.paidAmount||0),0))}</div><div className="lab">{lang==="bn"?"ফি আদায়":"Fees Collected"}</div></div>
      <div className="glass kpi"><div className="num">{money(fees.reduce((a:number,f:any)=>a+Math.max(0,f.amount-f.discount-f.paidAmount),0))}</div><div className="lab">{t("pendingFees")}</div></div>
      <div className="glass kpi"><div className="num">{money(visible("expenses").reduce((a:number,e:any)=>a+Number(e.amount||0),0))}</div><div className="lab">{t("expenses")}</div></div>
    </div>
    <div className="glass card"><div className="toolbar">
      <select style={{width:280}} value={coll} onChange={e=>setColl(e.target.value)}>{options.map(([v,lab])=><option key={v} value={v}>{lab}</option>)}</select>
      <div className="grow"><input placeholder="🔎 Search…" value={q} onChange={e=>setQ(e.target.value)}/></div>
      <button className="btn sm" onClick={()=>exportCsv(coll+"-report",rows)}>⬇ {t("exportCsv")}</button>
      <button className="btn gold sm" onClick={()=>ctx.doPrint(<div><h2 style={{textAlign:"center"}}>{db.settings.schoolName} — {coll} report</h2><table><thead><tr>{keys.map(k=><th key={k}>{k}</th>)}</tr></thead><tbody>{rows.map((r:any)=><tr key={r.id}>{keys.map(k=><td key={k}>{String(r[k]??"")}</td>)}</tr>)}</tbody></table></div>)}>🖨️ {t("print")} / PDF</button>
    </div>
    <div className="tablewrap"><table><thead><tr>{keys.map(k=><th key={k}>{k}</th>)}</tr></thead>
    <tbody>{rows.slice(0,60).map((r:any)=><tr key={r.id}>{keys.map(k=><td key={k}>{String(r[k]??"—")}</td>)}</tr>)}
    {rows.length===0&&<tr><td className="muted" style={{textAlign:"center",padding:24}}>🦉 {t("noData")}</td></tr>}</tbody></table></div>
    <div className="small muted" style={{marginTop:10}}>{rows.length} records</div></div>
  </div>);
}

function Notifications({ctx}:any){
  const {t,lang,db,setDb,visible,user,showToast}=ctx;
  const [form,setForm]=useState({title:"",body:"",audience:"All"});
  const canSend=["Super Admin","School Admin","Principal","Teacher"].includes(user.role);
  return(<div className="grid" style={{gridTemplateColumns:"minmax(0,1.25fr) minmax(300px,380px)",alignItems:"start"}}>
    <div className="glass card"><h2>🔔 {t("notifications")}</h2>
      {visible("notifications").map((n:any)=>(<div key={n.id} className="glass" style={{padding:14,marginBottom:10,opacity:n.read?.75:1}}>
        <div className="flex between"><b>{n.read?"":"🆕 "}{n.title}</b><span className="small muted">{n.date}</span></div>
        <div className="small muted" style={{margin:"6px 0"}}>{n.body} · {n.audience}</div>
        {!n.read&&<button className="btn ghost sm" onClick={()=>setDb((d:any)=>({...d,notifications:d.notifications.map((x:any)=>x.id===n.id?{...x,read:true}:x)}))}>✓ Mark read</button>}
      </div>))}
      {visible("notifications").length===0&&<p className="muted">🦉 {t("noData")}</p>}</div>
    {canSend&&<div className="glass card"><h2>📣 {lang==="bn"?"নতুন বিজ্ঞপ্তি পাঠান":"Send Notification"}</h2>
      <label>Title</label><input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} style={{marginBottom:12}}/>
      <label>Message</label><textarea rows={3} value={form.body} onChange={e=>setForm({...form,body:e.target.value})} style={{marginBottom:12}}/>
      <label>Audience</label><select value={form.audience} onChange={e=>setForm({...form,audience:e.target.value})} style={{marginBottom:16}}>{["All","Student","Guardian","Teacher"].map(a=><option key={a}>{a}</option>)}</select>
      <button className="btn" onClick={()=>{if(!form.title)return;setDb((d:any)=>({...d,notifications:[{id:uid("NOT"),...form,date:today(),read:false,isDemo:false},...d.notifications]}));setForm({title:"",body:"",audience:"All"});showToast("Notification sent ✓");}}>Send 🔔</button>
      <p className="small muted">Email/SMS/WhatsApp gateways need provider credentials — in-app notifications work out of the box.</p></div>}
  </div>);
}

function Settings({ctx}:any){
  const {t,lang,db,setDb,showToast,user}=ctx; const S=db.settings;
  const [form,setForm]=useState<any>({...S});
  const admin=["Super Admin","School Admin"].includes(user.role);
  function img(k:string,file:File){const r=new FileReader();r.onload=()=>{const v=String(r.result);setForm((f:any)=>({...f,[k]:v}));
    setDb((d:any)=>({...d,settings:{...d.settings,[k]:v}}));showToast("✓ "+k+" updated — it now shows in sidebar, marksheet, ID cards & receipts");};r.readAsDataURL(file);}
  function save(){setDb((d:any)=>({...d,settings:{...d.settings,...form}}));showToast(lang==="bn"?"সেটিংস সংরক্ষণ হয়েছে ✓":"Settings saved ✓");}
  function clearDemo(){if(!confirm(lang==="bn"?"সব ডেমো ডেটা মুছে ফেলবেন? আসল রেকর্ড থাকবে।":"Clear all demo data? Real records stay."))return;
    setDb((d:any)=>{const nd:any={...d};Object.keys(nd).forEach(k=>{if(Array.isArray(nd[k]))nd[k]=nd[k].filter((r:any)=>!r.isDemo);});
      nd.settings={...nd.settings,schoolName:nd.settings.schoolName.replace(" (Demo)","")};return nd;});
    showToast(lang==="bn"?"ডেমো ডেটা মুছে ফেলা হয়েছে ✓":"Demo data cleared ✓");}
  function backup(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:"application/json"}));a.download="school-erp-backup.json";a.click();}
  function restore(file:File){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(String(r.result));if(d.settings&&d.students){setDb(d);showToast("Backup restored ✓");}else showToast("Invalid backup file",true);}catch(e){showToast("Invalid backup file",true);}};r.readAsText(file);}
  const fields:[string,string][]=[["schoolName","School Name"],["address","Address"],["phone","Phone"],["email","Email"],["website","Website"],["academicYear","Academic Year"],["openingTime","Opening Time"],["closingTime","Closing Time"],["workingDays","Working Days"],["breakTime","Break Time"]];
  return(<div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(330px,1fr))",alignItems:"start"}}>
    <div className="glass card"><h2>🎨 {t("logo")} & Branding</h2>
      <div className="flex" style={{marginBottom:16}}>{form.logo?<img src={form.logo} style={{width:92,height:92,borderRadius:22,objectFit:"cover"}}/>:<div className="logo" style={{width:92,height:92,flexBasis:92,fontSize:44}}>🎓</div>}
        <div><div style={{fontWeight:900,fontSize:18}}>{form.schoolName}</div><div className="small muted">{lang==="bn"?"লোগো সাইডবার, মার্কশিট, আইডি কার্ড ও রসিদে দেখাবে।":"Logo appears in sidebar, marksheet, ID cards & receipts."}</div></div></div>
      {admin&&<><label>{t("uploadLogo")}</label><input type="file" accept="image/*" onChange={e=>e.target.files&&img("logo",e.target.files[0])} style={{marginBottom:10}}/>
      {form.logo&&<button className="btn coral sm" onClick={()=>{setForm({...form,logo:""});setDb((d:any)=>({...d,settings:{...d.settings,logo:""}}));}}>{t("remove")} Logo</button>}
      <div style={{height:14}}/><label>Principal Signature</label><input type="file" accept="image/*" onChange={e=>e.target.files&&img("signature",e.target.files[0])} style={{marginBottom:10}}/>
      <label>School Seal</label><input type="file" accept="image/*" onChange={e=>e.target.files&&img("seal",e.target.files[0])} style={{marginBottom:10}}/>
      <label>School Banner</label><input type="file" accept="image/*" onChange={e=>e.target.files&&img("banner",e.target.files[0])}/></>}
    </div>
    <div className="glass card"><h2>⚙️ {t("settings")}</h2>
      <div className="formgrid">{fields.map(([k,lab])=>(<div key={k}><label>{lab}</label><input disabled={!admin} value={form[k]??""} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>))}
      <div><label>Period Duration (min)</label><input type="number" disabled={!admin} value={form.periodDuration??45} onChange={e=>setForm({...form,periodDuration:Number(e.target.value)})}/></div>
      <div><label>Pass Mark</label><input type="number" disabled={!admin} value={form.passMark??33} onChange={e=>setForm({...form,passMark:Number(e.target.value)})}/></div></div>
      {admin&&<button className="btn" style={{marginTop:16}} onClick={save}>{t("save")} ✓</button>}
      <div style={{borderTop:"1px solid rgba(20,184,166,.25)",marginTop:22,paddingTop:16}}>
        <h3>🗄️ Data</h3><div className="flex wrap">
          <button className="btn ghost sm" onClick={backup}>⬇ {t("backup")}</button>
          {admin&&<label className="btn ghost sm" style={{margin:0}}>⬆ {t("restore")}<input type="file" accept=".json" hidden onChange={e=>e.target.files&&restore(e.target.files[0])}/></label>}
          {admin&&<button className="btn coral sm" onClick={clearDemo}>🧹 {t("clearDemo")}</button>}
        </div>
        <p className="small muted">Data persists in this browser via localStorage. Use Backup to move it, or connect a database later (see README).</p>
      </div>
    </div>
  </div>);
}
