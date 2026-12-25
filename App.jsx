import React, { useMemo, useState } from "react";
import { Globe2, CalendarClock, Video, BarChart3, ShieldCheck, Youtube, Instagram, Facebook, Music2, Plus, Clock3, CheckCircle2, AlertCircle } from "lucide-react";
import { supabase } from "./supabase";

const platforms = [
  {name:"YouTube", icon:Youtube, detail:"Channel · Official YouTube Data API"},
  {name:"Instagram", icon:Instagram, detail:"Creator account · Instagram publishing API"},
  {name:"Facebook", icon:Facebook, detail:"Page · Meta Graph API"},
  {name:"TikTok", icon:Music2, detail:"Creator account · TikTok Content Posting API"}
];
const starter = [
  {id:1,title:"Hidden Duck Challenge #1",date:"2026-12-27",time:"12:00",status:"Draft",platforms:["YouTube","Instagram","Facebook","TikTok"]},
  {id:2,title:"Can you find all the ducks?",date:"2026-12-27",time:"17:00",status:"Draft",platforms:["YouTube","Instagram","Facebook","TikTok"]},
  {id:3,title:"Only sharp eyes can spot them!",date:"2026-12-27",time:"21:00",status:"Draft",platforms:["YouTube","Instagram","Facebook","TikTok"]}
];
export default function App(){
 const [items,setItems]=useState(starter);
 const [title,setTitle]=useState("");
 const [date,setDate]=useState("2026-12-28");
 const [time,setTime]=useState("12:00");
 const [caption,setCaption]=useState("Can you find all the hidden ducks? 🦆 Comment your answer! Follow Puzzles N Luzzles for more challenges. #PuzzlesNLuzzles #HiddenDuck #PuzzleChallenge #BrainTeaser");
 const [notice,setNotice]=useState("Demo mode: posts are saved as drafts. No social accounts are connected yet.");
 const [global,setGlobal]=useState(true);
 const [saving,setSaving]=useState(false);
 const count=useMemo(()=>items.length,[items]);
 async function addPost(e){
  e.preventDefault(); if(!title.trim()) return;
  const post={id:Date.now(),title:title.trim(),date,time,status:"Draft",platforms:platforms.map(p=>p.name),caption};
  setItems(v=>[post,...v]); setTitle(""); setNotice("Draft added to your schedule. It has not been published.");
  if(supabase){ setSaving(true); const {error}=await supabase.from("posts").insert({title:post.title,scheduled_at:`${date}T${time}:00+05:00`,caption,platforms:post.platforms,status:"draft",timezone:"Asia/Karachi",target_audience:"worldwide"}); setSaving(false); if(error)setNotice("Saved on this device, but database save failed: "+error.message); else setNotice("Draft saved to your secure database. Publishing is not enabled yet.");}
 }
 return <div className="app">
  <header><div className="brandmark">VG</div><div><div className="eyebrow">PUZZLES N LUZZLES</div><h1>ViralGrow <span>AI</span></h1></div><div className="live"><i/> Planner</div></header>
  <section className="hero"><div className="globe"><Globe2 size={25}/></div><p className="eyebrow">YOUR GLOBAL VIDEO WORKSPACE</p><h2>Grow beyond<br/><em>every border.</em></h2><p className="sub">Plan organic video content for a worldwide audience across your four social platforms.</p><div className="chips"><span>🌍 Worldwide audience</span><span>🇵🇰 Pakistan time (PKT)</span><span>Free-first setup</span></div></section>
  <section className="stats"><div><strong>{count}</strong><small>Planned posts</small></div><div><strong>4</strong><small>Target platforms</small></div><div><strong>3/day</strong><small>Posting goal</small></div></section>
  <section className="section"><div className="sectionhead"><div><p className="eyebrow">DISTRIBUTION</p><h3>Your platforms</h3></div><span className="pending">Not connected</span></div><div className="platforms">{platforms.map(({name,icon:Icon,detail})=><div className="platform" key={name}><div className="platformicon"><Icon size={21}/></div><div className="platformtext"><b>{name}</b><small>{detail}</small></div><span className="dotstatus">Pending</span></div>)}</div><p className="hint"><ShieldCheck size={15}/> Connect accounts through official authorization. Never enter passwords or tokens into this app.</p></section>
  <section className="section"><div className="sectionhead"><div><p className="eyebrow">CONTENT PLANNER</p><h3>Schedule a video</h3></div><CalendarClock size={21}/></div>
   <form onSubmit={addPost}>
    <label>Video title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Find 7 hidden ducks" required/></label>
    <div className="twocol"><label>Publish date<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label><label>Time (PKT)<input type="time" value={time} onChange={e=>setTime(e.target.value)} required/></label></div>
    <label>Caption and hashtags<textarea value={caption} onChange={e=>setCaption(e.target.value)} rows="4"/></label>
    <div className="target"><div><Globe2 size={17}/><b>Audience: Worldwide</b></div><span>All eligible regions</span></div>
    <button className="primary" disabled={saving}><Plus size={18}/>{saving?"Saving…":"Add to schedule"}</button>
   </form>
  </section>
  <section className="section"><div className="sectionhead"><div><p className="eyebrow">UP NEXT</p><h3>Scheduled drafts</h3></div><Clock3 size={21}/></div>
   <div className="schedule">{items.map(p=><div className="post" key={p.id}><div className="datebox"><b>{new Date(p.date+"T12:00:00").getDate()}</b><small>{new Date(p.date+"T12:00:00").toLocaleDateString("en",{month:"short"})}</small></div><div className="postinfo"><b>{p.title}</b><small>{p.time} PKT · {p.platforms.length} platforms</small></div><span className="draft">{p.status}</span></div>)}</div>
  </section>
  <section className="section notice"><AlertCircle size={18}/><div><b>Publishing status</b><p>{notice}</p><p>Automatic publishing requires approved API access, secure server-side credentials, and your authorization for each platform. This planner does not promise views or follower growth.</p></div></section>
  <footer>ViralGrow AI · Version 1.0 · Built for Puzzles N Luzzles<br/>Worldwide targeting means eligible global distribution, not guaranteed reach.</footer>
 </div>
}