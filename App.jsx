import React, { useMemo, useState } from "react";
import { Globe2, CalendarClock, Video, ShieldCheck, Youtube, Instagram, Facebook, Music2, Plus, Clock3, AlertCircle, ExternalLink, ArrowDown } from "lucide-react";
import { supabase } from "./supabase";

const platforms = [
  {name:"YouTube", icon:Youtube, detail:"Channel · YouTube Data API", docs:"https://developers.google.com/youtube/v3"},
  {name:"Instagram", icon:Instagram, detail:"Creator account · Instagram Graph API", docs:"https://developers.facebook.com/docs/instagram-platform/"},
  {name:"Facebook", icon:Facebook, detail:"Page · Meta Graph API", docs:"https://developers.facebook.com/docs/graph-api/"},
  {name:"TikTok", icon:Music2, detail:"Creator account · Content Posting API", docs:"https://developers.tiktok.com/doc/content-posting-api-get-started"}
];
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
const starter = [
  {id:1,title:"Hidden Duck Challenge #1",date:localDate,time:"12:00",status:"Draft",platforms:["YouTube","Instagram","Facebook","TikTok"]},
  {id:2,title:"Can you find all the ducks?",date:localDate,time:"17:00",status:"Draft",platforms:["YouTube","Instagram","Facebook","TikTok"]},
  {id:3,title:"Only sharp eyes can spot them!",date:localDate,time:"21:00",status:"Draft",platforms:["YouTube","Instagram","Facebook","TikTok"]}
];
export default function App(){
 const [items,setItems]=useState(()=>{try{return JSON.parse(localStorage.getItem("vg-posts"))||starter}catch{return starter}});
 const [title,setTitle]=useState("");
 const [date,setDate]=useState(localDate);
 const [time,setTime]=useState("12:00");
 const [caption,setCaption]=useState("Can you find all the hidden ducks? 🦆 Comment your answer! Follow Puzzles N Luzzles for more challenges. #PuzzlesNLuzzles #HiddenDuck #PuzzleChallenge #BrainTeaser");
 const [notice,setNotice]=useState("Your drafts are saved on this device. No social accounts are connected yet.");
 const [saving,setSaving]=useState(false);
 const count=useMemo(()=>items.length,[items]);
 function goToPlanner(){document.getElementById("planner")?.scrollIntoView({behavior:"smooth",block:"start"});}
 async function addPost(e){
  e.preventDefault();
  if(!title.trim()){setNotice("Please enter a video title.");return;}
  const post={id:Date.now(),title:title.trim(),date,time,status:"Draft",platforms:platforms.map(p=>p.name),caption};
  const next=[post,...items]; setItems(next);
  try{localStorage.setItem("vg-posts",JSON.stringify(next));}catch{}
  setTitle(""); setNotice("Draft added and saved on this device. It has NOT been published.");
  if(supabase){
   setSaving(true);
   const {error}=await supabase.from("posts").insert({title:post.title,scheduled_at:`${date}T${time}:00+05:00`,caption,platforms:post.platforms,status:"draft",timezone:"Asia/Karachi",target_audience:"worldwide"});
   setSaving(false);
   if(error)setNotice("Draft saved on this device. Cloud database save failed: "+error.message);
   else setNotice("Draft saved to your database. It has NOT been published.");
  }
 }
 return <div className="app">
  <header><div className="brandmark">VG</div><div><div className="eyebrow">PUZZLES N LUZZLES</div><h1>ViralGrow <span>AI</span></h1></div><button className="planner-jump" type="button" onClick={goToPlanner}>Planner <ArrowDown size={14}/></button></header>
  <section className="hero"><div className="globe"><Globe2 size={25}/></div><p className="eyebrow">YOUR GLOBAL VIDEO WORKSPACE</p><h2>Grow beyond<br/><em>every border.</em></h2><p className="sub">Plan organic video content for a worldwide audience across your four social platforms.</p><div className="chips"><span>🌍 Worldwide audience</span><span>🇵🇰 Pakistan time (PKT)</span><span>Free-first setup</span></div></section>
  <section className="stats"><div><strong>{count}</strong><small>Planned posts</small></div><div><strong>4</strong><small>Target platforms</small></div><div><strong>3/day</strong><small>Posting goal</small></div></section>
  <section className="section"><div className="sectionhead"><div><p className="eyebrow">DISTRIBUTION</p><h3>Your platforms</h3></div><span className="pending">Setup required</span></div>
   <div className="platforms">{platforms.map(({name,icon:Icon,detail,docs})=><div className="platform" key={name}><div className="platformicon"><Icon size={21}/></div><div className="platformtext"><b>{name}</b><small>{detail}</small></div><a className="setup-link" href={docs} target="_blank" rel="noreferrer">API setup <ExternalLink size={12}/></a></div>)}</div>
   <p className="hint"><ShieldCheck size={15}/> These links open each platform's official developer setup. They do not connect an account by themselves. Secure OAuth and server-side setup must be completed before publishing.</p>
  </section>
  <section className="section" id="planner"><div className="sectionhead"><div><p className="eyebrow">CONTENT PLANNER</p><h3>Schedule a video</h3></div><CalendarClock size={21}/></div>
   <form onSubmit={addPost}>
    <label>Video title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Find 7 hidden ducks" required/></label>
    <div className="twocol"><label>Publish date<input type="date" value={date} min={localDate} onChange={e=>setDate(e.target.value)} required/></label><label>Time (PKT)<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label></div>
    <label>Caption and hashtags<textarea value={caption} onChange={e=>setCaption(e.target.value)} rows="4"/></label>
    <div className="target"><div><Globe2 size={17}/><b>Audience: Worldwide</b></div><span>All eligible regions</span></div>
    <button className="primary" type="submit" disabled={saving}><Plus size={18}/>{saving?"Saving…":"Add to schedule"}</button>
   </form>
  </section>
  <section className="section"><div className="sectionhead"><div><p className="eyebrow">UP NEXT</p><h3>Scheduled drafts</h3></div><Clock3 size={21}/></div>
   <div className="schedule">{items.map(p=><div className="post" key={p.id}><div className="datebox"><b>{new Date(p.date+"T12:00:00").getDate()}</b><small>{new Date(p.date+"T12:00:00").toLocaleDateString("en",{month:"short"})}</small></div><div className="postinfo"><b>{p.title}</b><small>{p.date} · {p.time} PKT · {p.platforms.length} platforms</small></div><span className="draft">{p.status}</span></div>)}</div>
  </section>
  <section className="section notice"><AlertCircle size={18}/><div><b>Publishing status</b><p>{notice}</p><p>Automatic publishing is not enabled yet. It requires approved developer apps, OAuth authorization, secure server-side token storage, media hosting and a background scheduler. No views or follower growth can be guaranteed.</p></div></section>
  <footer>ViralGrow AI · Version 1.1 · Built for Puzzles N Luzzles<br/>Worldwide targeting means eligible global distribution, not guaranteed reach.</footer>
 </div>
}
