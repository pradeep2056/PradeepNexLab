import { useState, useEffect, useRef } from "react";

// ── Palette ────────────────────────────────────────────────────────────────
const C = {
  bg: "#0a0e1a", panel: "#111827", card: "#1a2235", border: "#1e3a5f",
  accent: "#00d4ff", accent2: "#00ff88", accent3: "#ff6b35",
  text: "#e2e8f0", muted: "#64748b", warn: "#fbbf24",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Rajdhani:wght@400;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:${C.bg};color:${C.text};font-family:'Rajdhani',sans-serif}
  ::-webkit-scrollbar{width:6px} ::-webkit-scrollbar-track{background:#0a0e1a}
  ::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:3px}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
  @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  @keyframes ping{0%{transform:scale(1);opacity:1}100%{transform:scale(2.5);opacity:0}}
  @keyframes slideIn{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
  .cli-inp{background:transparent;border:none;outline:none;color:#00ff88;font-family:'Space Mono',monospace;font-size:12px;flex:1}
`;

function Badge({ color, children }) {
  return <span style={{ background:color+"22", color, border:`1px solid ${color}44`, borderRadius:4, padding:"2px 8px", fontSize:12, fontFamily:"Space Mono", fontWeight:700 }}>{children}</span>;
}
function SectionTitle({ children }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
      <div style={{ width:4, height:28, background:`linear-gradient(${C.accent},${C.accent2})`, borderRadius:2 }} />
      <h2 style={{ fontSize:22, fontWeight:700, color:C.text, letterSpacing:1 }}>{children}</h2>
    </div>
  );
}

// ── OSI ────────────────────────────────────────────────────────────────────
const OSI_LAYERS = [
  { n:7, name:"Application", color:"#ff6b35", icon:"🌐", desc:"HTTP, FTP, DNS, SMTP — User-facing protocols", example:"Jab aap browser mein URL type karte hain" },
  { n:6, name:"Presentation", color:"#ff9f1c", icon:"🔐", desc:"Encryption, compression, data format (SSL/TLS, JPEG)", example:"HTTPS encryption yahan hoti hai" },
  { n:5, name:"Session", color:"#ffd60a", icon:"🔗", desc:"Session establish, maintain, terminate karna", example:"Login session manage karna" },
  { n:4, name:"Transport", color:"#00ff88", icon:"🚀", desc:"TCP (reliable) / UDP (fast), Port numbers", example:"Port 80 (HTTP), Port 443 (HTTPS)" },
  { n:3, name:"Network", color:"#00d4ff", icon:"🌍", desc:"IP Addressing, Routing (OSPF, RIP)", example:"Router packet ko destination tak bhejta hai" },
  { n:2, name:"Data Link", color:"#818cf8", icon:"📡", desc:"MAC Address, Ethernet, Switch, Frame", example:"LAN Switch yahan kaam karta hai" },
  { n:1, name:"Physical", color:"#e879f9", icon:"⚡", desc:"Cables, Bits, Signals, NIC", example:"Ethernet cable, Fiber optic" },
];
function OSIView() {
  const [active, setActive] = useState(null);
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>OSI Model — 7 Layers</SectionTitle>
      <p style={{color:C.muted,marginBottom:20,fontSize:15}}>OSI model network communication ko 7 layers mein divide karta hai. Layer pe click karo detail dekhne ke liye.</p>
      <div style={{display:"flex",gap:16}}>
        <div style={{flex:1}}>
          {OSI_LAYERS.map(l=>(
            <div key={l.n} onClick={()=>setActive(active?.n===l.n?null:l)}
              style={{display:"flex",alignItems:"center",gap:12,padding:"14px 18px",marginBottom:6,background:active?.n===l.n?l.color+"18":C.card,border:`1px solid ${active?.n===l.n?l.color:C.border}`,borderRadius:8,cursor:"pointer",transition:"all .2s"}}>
              <div style={{width:32,height:32,borderRadius:6,background:l.color+"22",border:`1px solid ${l.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{l.icon}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}><Badge color={l.color}>Layer {l.n}</Badge><span style={{fontWeight:700,fontSize:16}}>{l.name}</span></div>
                <div style={{color:C.muted,fontSize:13,marginTop:2}}>{l.desc}</div>
              </div>
              <span style={{color:C.muted}}>{active?.n===l.n?"▲":"▼"}</span>
            </div>
          ))}
        </div>
        {active&&(
          <div style={{width:260,background:C.card,border:`1px solid ${active.color}`,borderRadius:12,padding:20,animation:"slideIn .3s ease",alignSelf:"flex-start"}}>
            <div style={{fontSize:36,marginBottom:8}}>{active.icon}</div>
            <div style={{color:active.color,fontWeight:700,fontSize:20,marginBottom:6}}>Layer {active.n}: {active.name}</div>
            <div style={{color:C.text,fontSize:14,lineHeight:1.6,marginBottom:12}}>{active.desc}</div>
            <div style={{background:active.color+"11",border:`1px solid ${active.color}33`,borderRadius:8,padding:12}}>
              <div style={{color:C.muted,fontSize:12,marginBottom:4}}>REAL LIFE EXAMPLE</div>
              <div style={{color:C.text,fontSize:14}}>{active.example}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── IP ─────────────────────────────────────────────────────────────────────
function IPView() {
  const [ip,setIp]=useState("192.168.1.1");const [cidr,setCidr]=useState(24);const [result,setResult]=useState(null);
  function calculate(){
    const parts=ip.split(".").map(Number);
    if(parts.length!==4||parts.some(p=>isNaN(p)||p<0||p>255))return;
    const mask=cidr===0?0:(0xffffffff<<(32-cidr))>>>0;
    const ipNum=(parts[0]<<24|parts[1]<<16|parts[2]<<8|parts[3])>>>0;
    const network=(ipNum&mask)>>>0;const broadcast=(network|(~mask>>>0))>>>0;
    const hosts=Math.max(0,broadcast-network-1);
    const toIP=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join(".");
    const cls=parts[0]<128?"A":parts[0]<192?"B":parts[0]<224?"C":"D/E";
    setResult({network:toIP(network),broadcast:toIP(broadcast),hosts,mask:toIP(mask),first:toIP(network+1),last:toIP(broadcast-1),cls});
  }
  function toBin(n){return n.toString(2).padStart(8,"0");}
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>IP Addressing & Subnetting</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
          <div style={{color:C.accent,fontWeight:700,marginBottom:16}}>IP Calculator</div>
          <div style={{marginBottom:12}}><label style={{color:C.muted,fontSize:13,display:"block",marginBottom:6}}>IP ADDRESS</label><input value={ip} onChange={e=>setIp(e.target.value)} style={{width:"100%",background:"#0a0e1a",border:`1px solid ${C.border}`,borderRadius:6,padding:"8px 12px",color:C.text,fontFamily:"Space Mono",fontSize:14,outline:"none"}}/></div>
          <div style={{marginBottom:16}}><label style={{color:C.muted,fontSize:13,display:"block",marginBottom:6}}>CIDR: /{cidr}</label><input type="range" min={1} max={32} value={cidr} onChange={e=>setCidr(+e.target.value)} style={{width:"100%",accentColor:C.accent}}/></div>
          <button onClick={calculate} style={{width:"100%",background:`linear-gradient(135deg,${C.accent},${C.accent2})`,border:"none",borderRadius:8,padding:"10px",color:"#0a0e1a",fontWeight:700,fontSize:15,cursor:"pointer"}}>Calculate</button>
        </div>
        {result&&(<div style={{background:C.card,border:`1px solid ${C.accent}44`,borderRadius:12,padding:20,animation:"fadeIn .3s ease"}}>
          {[["Network",result.network,C.accent],["Subnet Mask",result.mask,C.accent2],["Broadcast",result.broadcast,C.accent3],["First Host",result.first,C.warn],["Last Host",result.last,C.warn],["Usable Hosts",result.hosts.toLocaleString(),"#00ff88"],["Class",result.cls,"#818cf8"]].map(([k,v,c])=>(<div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}><span style={{color:C.muted,fontSize:14}}>{k}</span><span style={{color:c,fontFamily:"Space Mono",fontSize:14,fontWeight:700}}>{v}</span></div>))}
        </div>)}
      </div>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
        <div style={{color:C.accent2,fontWeight:700,marginBottom:12}}>Binary View</div>
        <div style={{fontFamily:"Space Mono",fontSize:13}}>
          {ip.split(".").map((oct,i)=>{const n=parseInt(oct);return !isNaN(n)?(<div key={i} style={{display:"flex",gap:12,alignItems:"center",marginBottom:6}}><span style={{color:C.muted,width:30}}>{n}</span><span style={{color:C.muted}}>→</span><span style={{letterSpacing:3}}>{toBin(n).split("").map((b,j)=><span key={j} style={{color:b==="1"?C.accent:C.muted}}>{b}</span>)}</span></div>):null;})}
        </div>
      </div>
    </div>
  );
}

// ── TCP ────────────────────────────────────────────────────────────────────
function TCPView() {
  const [step,setStep]=useState(0);
  const tcpSteps=[{label:"SYN",from:"Client",color:C.accent,desc:"Client connection request bhejta hai"},{label:"SYN-ACK",from:"Server",color:C.accent2,desc:"Server accept karta hai"},{label:"ACK",from:"Client",color:C.warn,desc:"Connection established!"},{label:"DATA",from:"Client",color:C.accent3,desc:"Actual data transfer shuru"},{label:"FIN",from:"Client",color:"#e879f9",desc:"Connection close karna"}];
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>TCP vs UDP</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
        {[{name:"TCP",color:C.accent,icon:"🛡️",points:["Reliable delivery","3-way handshake","Error checking","Flow control","Use: HTTP, FTP, Email"]},{name:"UDP",color:C.accent3,icon:"⚡",points:["No guarantee","No handshake","Lightweight","Fast but lossy","Use: Video, DNS, Gaming"]}].map(p=>(
          <div key={p.name} style={{background:C.card,border:`1px solid ${p.color}44`,borderRadius:12,padding:20}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}><span style={{fontSize:24}}>{p.icon}</span><span style={{color:p.color,fontWeight:700,fontSize:20}}>{p.name}</span></div>
            {p.points.map(pt=><div key={pt} style={{color:C.text,fontSize:14,padding:"4px 0",borderBottom:`1px solid ${C.border}`}}>• {pt}</div>)}
          </div>
        ))}
      </div>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
        <div style={{color:C.accent,fontWeight:700,marginBottom:16}}>TCP 3-Way Handshake</div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
          {["CLIENT","SERVER"].map(n=><div key={n} style={{textAlign:"center"}}><div style={{fontSize:36}}>{n==="CLIENT"?"💻":"🖥️"}</div><div style={{color:C.accent,fontFamily:"Space Mono",fontSize:12}}>{n}</div></div>)}
        </div>
        <div style={{position:"relative",height:175,marginBottom:16}}>
          <div style={{position:"absolute",left:"10%",top:0,bottom:0,width:2,background:C.border}}/><div style={{position:"absolute",right:"10%",top:0,bottom:0,width:2,background:C.border}}/>
          {tcpSteps.slice(0,step+1).map((s,i)=>(<div key={i} style={{position:"absolute",top:i*34,left:"10%",right:"10%",display:"flex",alignItems:"center",animation:"slideIn .3s ease"}}>
            {s.from==="Client"?(<><div style={{flex:1,height:2,background:s.color,position:"relative"}}><div style={{position:"absolute",right:-6,top:-6,borderLeft:`12px solid ${s.color}`,borderTop:"6px solid transparent",borderBottom:"6px solid transparent"}}/></div><Badge color={s.color}>{s.label}</Badge></>):(<><Badge color={s.color}>{s.label}</Badge><div style={{flex:1,height:2,background:s.color,position:"relative"}}><div style={{position:"absolute",left:-6,top:-6,borderRight:`12px solid ${s.color}`,borderTop:"6px solid transparent",borderBottom:"6px solid transparent"}}/></div></>)}
          </div>))}
        </div>
        <div style={{background:tcpSteps[step].color+"11",border:`1px solid ${tcpSteps[step].color}33`,borderRadius:8,padding:10,marginBottom:12,color:tcpSteps[step].color,fontSize:14}}>Step {step+1}: {tcpSteps[step].label} — {tcpSteps[step].desc}</div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0} style={{flex:1,padding:"8px",background:C.card,border:`1px solid ${C.border}`,borderRadius:6,color:step===0?C.muted:C.text,cursor:step===0?"default":"pointer"}}>← Back</button>
          <button onClick={()=>setStep(Math.min(tcpSteps.length-1,step+1))} disabled={step===tcpSteps.length-1} style={{flex:1,padding:"8px",background:C.accent,border:"none",borderRadius:6,color:"#0a0e1a",fontWeight:700,cursor:step===tcpSteps.length-1?"default":"pointer"}}>Next →</button>
        </div>
      </div>
    </div>
  );
}

// ── DNS ────────────────────────────────────────────────────────────────────
function DNSView() {
  const [step,setStep]=useState(-1);const [domain,setDomain]=useState("www.google.com");
  const steps=[{icon:"💻",label:"Browser Cache Check",color:C.accent,desc:`Browser check karta hai domain cache mein hai?`},{icon:"🖥️",label:"OS Cache / Hosts File",color:C.accent2,desc:"Local OS cache check hoti hai"},{icon:"📡",label:"Recursive Resolver",color:C.warn,desc:"ISP ka DNS resolver query forward karta hai"},{icon:"🌍",label:"Root Name Server",color:C.accent3,desc:"Root server TLD server ka address deta hai"},{icon:"🔖",label:"TLD Name Server",color:"#818cf8",desc:"'.com' server authoritative server batata hai"},{icon:"✅",label:"Authoritative Server",color:"#00ff88",desc:"Actual IP address milta hai!"}];
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>DNS — Domain Name System</SectionTitle>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
        <div style={{display:"flex",gap:8,marginBottom:16}}>
          <input value={domain} onChange={e=>setDomain(e.target.value)} style={{flex:1,background:"#0a0e1a",border:`1px solid ${C.border}`,borderRadius:6,padding:"8px 12px",color:C.text,fontFamily:"Space Mono",fontSize:14,outline:"none"}}/>
          <button onClick={()=>setStep(0)} style={{padding:"8px 20px",background:C.accent,border:"none",borderRadius:6,color:"#0a0e1a",fontWeight:700,cursor:"pointer"}}>Resolve ▶</button>
        </div>
        {step>=0&&steps.map((s,i)=>(<div key={i} onClick={()=>i===step+1&&setStep(i)} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",marginBottom:6,background:i<=step?s.color+"11":"#0a0e1a",border:`1px solid ${i<=step?s.color+"44":C.border}`,borderRadius:8,opacity:i<=step?1:0.3,transition:"all .3s",cursor:i===step+1?"pointer":"default"}}>
          <span style={{fontSize:20}}>{s.icon}</span>
          <div style={{flex:1}}><div style={{color:i<=step?s.color:C.muted,fontWeight:700,fontSize:14}}>{s.label}</div>{i<=step&&<div style={{color:C.text,fontSize:13,marginTop:2}}>{s.desc}</div>}</div>
          {i<step&&<span style={{color:C.accent2}}>✓</span>}{i===step&&<span style={{color:s.color,animation:"pulse 1s infinite"}}>●</span>}
        </div>))}
        {step>=0&&step<steps.length-1&&<button onClick={()=>setStep(step+1)} style={{width:"100%",marginTop:8,padding:"10px",background:steps[step+1].color,border:"none",borderRadius:6,color:"#0a0e1a",fontWeight:700,cursor:"pointer"}}>Next →</button>}
        {step===steps.length-1&&<div style={{marginTop:12,padding:12,background:"#00ff8811",border:`1px solid #00ff8844`,borderRadius:8,color:"#00ff88",fontFamily:"Space Mono",textAlign:"center"}}>✓ IP Resolved!</div>}
      </div>
    </div>
  );
}

// ── HTTP ───────────────────────────────────────────────────────────────────
function HTTPView() {
  const codes=[{code:"200",label:"OK",color:C.accent2,desc:"Request successful"},{code:"301",label:"Moved",color:C.warn,desc:"Redirect permanently"},{code:"404",label:"Not Found",color:C.accent3,desc:"Resource nahi mila"},{code:"500",label:"Server Error",color:"#ef4444",desc:"Server mein gadbad"}];
  const methods=[{m:"GET",color:C.accent2,use:"Data fetch karna"},{m:"POST",color:C.accent,use:"Data submit karna"},{m:"PUT",color:C.warn,use:"Data update karna"},{m:"DELETE",color:C.accent3,use:"Data delete karna"}];
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>HTTP & HTTPS</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        {[{name:"HTTP",port:80,icon:"🌐",color:C.accent3,desc:"Plain text. Man-in-middle attack possible."},{name:"HTTPS",port:443,icon:"🔒",color:C.accent2,desc:"SSL/TLS encryption. Safe!"}].map(p=>(<div key={p.name} style={{background:C.card,border:`2px solid ${p.color}44`,borderRadius:12,padding:20}}><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><span style={{fontSize:28}}>{p.icon}</span><div><div style={{color:p.color,fontWeight:700,fontSize:20}}>{p.name}</div><Badge color={p.color}>Port {p.port}</Badge></div></div><p style={{color:C.text,fontSize:14,lineHeight:1.6}}>{p.desc}</p></div>))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}><div style={{color:C.accent,fontWeight:700,marginBottom:12}}>HTTP Methods</div>{methods.map(m=><div key={m.m} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:`1px solid ${C.border}`}}><Badge color={m.color}>{m.m}</Badge><span style={{color:C.text,fontSize:14}}>{m.use}</span></div>)}</div>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}><div style={{color:C.accent2,fontWeight:700,marginBottom:12}}>Status Codes</div>{codes.map(c=><div key={c.code} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:`1px solid ${C.border}`}}><Badge color={c.color}>{c.code}</Badge><div><span style={{color:c.color,fontWeight:700,fontSize:14}}>{c.label} </span><span style={{color:C.muted,fontSize:13}}>— {c.desc}</span></div></div>)}</div>
      </div>
    </div>
  );
}

// ── LAN ────────────────────────────────────────────────────────────────────
function LANView() {
  const [active,setActive]=useState(null);
  const devs=[{id:"A",mac:"AA:BB:CC:11:22:33",ip:"192.168.1.10",port:1,x:80,y:40},{id:"B",mac:"AA:BB:CC:44:55:66",ip:"192.168.1.11",port:2,x:280,y:40},{id:"C",mac:"AA:BB:CC:77:88:99",ip:"192.168.1.12",port:3,x:80,y:200},{id:"D",mac:"AA:BB:CC:AA:BB:CC",ip:"192.168.1.13",port:4,x:280,y:200}];
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>LAN Switch</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
          <svg viewBox="0 0 380 260" style={{width:"100%",background:"#0a0e1a",borderRadius:8}}>
            {devs.map(d=>(<line key={d.id} x1={d.x+20} y1={d.y+20} x2={190} y2={130} stroke={active===d.id?C.accent:C.border} strokeWidth={active===d.id?2:1} strokeDasharray={active===d.id?"6 3":"none"}/>))}
            <rect x={155} y={105} width={70} height={50} rx={8} fill={C.panel} stroke={C.accent} strokeWidth={2}/><text x={190} y={135} textAnchor="middle" fill={C.accent} fontSize={11} fontFamily="Space Mono">SWITCH</text>
            {devs.map(d=>(<g key={d.id} onClick={()=>setActive(active===d.id?null:d.id)} style={{cursor:"pointer"}}><rect x={d.x} y={d.y} width={40} height={40} rx={6} fill={active===d.id?C.accent+"33":C.panel} stroke={active===d.id?C.accent:C.border} strokeWidth={1.5}/><text x={d.x+20} y={d.y+26} textAnchor="middle" fontSize={18}>💻</text><text x={d.x+20} y={d.y+55} textAnchor="middle" fill={C.muted} fontSize={10} fontFamily="Space Mono">PC-{d.id}</text></g>))}
          </svg>
        </div>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
          <div style={{color:C.accent2,fontWeight:700,marginBottom:12}}>MAC Address Table</div>
          <table style={{width:"100%",borderCollapse:"collapse",fontFamily:"Space Mono",fontSize:12}}>
            <thead><tr>{["Port","MAC","IP"].map(h=><th key={h} style={{color:C.muted,padding:"6px 4px",borderBottom:`1px solid ${C.border}`,textAlign:"left"}}>{h}</th>)}</tr></thead>
            <tbody>{devs.map(d=>(<tr key={d.id} style={{background:active===d.id?C.accent+"11":"transparent"}} onClick={()=>setActive(active===d.id?null:d.id)}><td style={{padding:"6px 4px",color:C.accent}}>{d.port}</td><td style={{padding:"6px 4px",color:C.text}}>{d.mac}</td><td style={{padding:"6px 4px",color:C.accent2}}>{d.ip}</td></tr>))}</tbody>
          </table>
          {active&&<div style={{marginTop:12,padding:10,background:C.accent+"11",border:`1px solid ${C.accent}33`,borderRadius:8,color:C.accent,fontSize:13}}>✓ Switch PC-{active} ko directly port {devs.find(d=>d.id===active)?.port} pe forward karega</div>}
        </div>
      </div>
    </div>
  );
}

// ── OSPF ───────────────────────────────────────────────────────────────────
function OSPFView() {
  const [selected,setSelected]=useState(null);
  const routers=[{id:"R1",x:60,y:80,area:"Area 0",color:C.accent},{id:"R2",x:220,y:40,area:"Area 0",color:C.accent},{id:"R3",x:340,y:120,area:"Area 1",color:C.accent2},{id:"R4",x:160,y:180,area:"Area 0",color:C.accent},{id:"R5",x:300,y:220,area:"Area 1",color:C.accent2}];
  const ospfLinks=[["R1","R2",1],["R2","R3",2],["R1","R4",1],["R4","R5",1],["R2","R4",3],["R3","R5",2]];
  const getRtr=id=>routers.find(r=>r.id===id);
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>OSPF — Open Shortest Path First</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"3fr 2fr",gap:16}}>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
          <svg viewBox="0 0 420 280" style={{width:"100%",background:"#0a0e1a",borderRadius:8}}>
            {ospfLinks.map(([a,b,cost])=>{const ra=getRtr(a),rb=getRtr(b);return(<g key={a+b}><line x1={ra.x+20} y1={ra.y+20} x2={rb.x+20} y2={rb.y+20} stroke={C.border} strokeWidth={2}/><text x={(ra.x+rb.x)/2+20} y={(ra.y+rb.y)/2+20} fill={C.warn} fontSize={11} fontFamily="Space Mono" textAnchor="middle">{cost}</text></g>);})}
            {routers.map(r=>(<g key={r.id} onClick={()=>setSelected(selected?.id===r.id?null:r)} style={{cursor:"pointer"}}><circle cx={r.x+20} cy={r.y+20} r={22} fill={selected?.id===r.id?r.color+"33":C.panel} stroke={r.color} strokeWidth={2}/><text x={r.x+20} y={r.y+16} textAnchor="middle" fill={r.color} fontSize={11} fontFamily="Space Mono" fontWeight="700">{r.id}</text><text x={r.x+20} y={r.y+28} textAnchor="middle" fill={C.muted} fontSize={9}>{r.area}</text></g>))}
          </svg>
        </div>
        <div>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:16,marginBottom:12}}>
            <div style={{color:C.accent2,fontWeight:700,marginBottom:10}}>OSPF Concepts</div>
            {[["LSA","Link State Advertisement",C.accent],["SPF","Dijkstra Algorithm",C.accent2],["Area 0","Backbone area",C.warn],["Hello","Neighbor discovery",C.accent3],["DR/BDR","Designated Router",C.accent]].map(([k,v,c])=>(<div key={k} style={{padding:"6px 0",borderBottom:`1px solid ${C.border}`}}><Badge color={c}>{k}</Badge><span style={{color:C.muted,fontSize:12,marginLeft:8}}>{v}</span></div>))}
          </div>
          {selected&&<div style={{background:selected.color+"11",border:`1px solid ${selected.color}44`,borderRadius:12,padding:16,animation:"fadeIn .3s"}}><div style={{color:selected.color,fontWeight:700,marginBottom:8}}>{selected.id}</div><div style={{color:C.text,fontSize:13}}>Area: {selected.area}</div></div>}
        </div>
      </div>
    </div>
  );
}

// ── Router ─────────────────────────────────────────────────────────────────
function RouterView() {
  const [dest,setDest]=useState("");
  const table=[{net:"192.168.1.0/24",next:"Direct",iface:"eth0",metric:0},{net:"10.0.0.0/8",next:"192.168.1.1",iface:"eth1",metric:10},{net:"172.16.0.0/16",next:"10.0.0.1",iface:"eth1",metric:20},{net:"0.0.0.0/0",next:"192.168.1.254",iface:"eth0",metric:100}];
  const match=dest?table.find(r=>dest.startsWith(r.net.split("/")[0].split(".").slice(0,dest.split(".").length).join("."))):null;
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>Router & Routing</SectionTitle>
      <div style={{display:"grid",gridTemplateColumns:"3fr 2fr",gap:16}}>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
          <div style={{color:C.accent,fontWeight:700,marginBottom:12}}>Routing Table</div>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"Space Mono"}}><thead><tr>{["Network","Next Hop","Interface","Metric"].map(h=><th key={h} style={{color:C.muted,padding:"6px 8px",borderBottom:`1px solid ${C.border}`,textAlign:"left",fontSize:11}}>{h}</th>)}</tr></thead><tbody>{table.map((r,i)=>(<tr key={i} style={{background:match?.net===r.net?C.accent+"11":"transparent"}}><td style={{padding:"7px 8px",color:match?.net===r.net?C.accent:C.text}}>{r.net}</td><td style={{padding:"7px 8px",color:C.accent2}}>{r.next}</td><td style={{padding:"7px 8px",color:C.muted}}>{r.iface}</td><td style={{padding:"7px 8px",color:C.warn}}>{r.metric}</td></tr>))}</tbody></table>
        </div>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
          <div style={{color:C.accent2,fontWeight:700,marginBottom:12}}>Route Lookup</div>
          <input value={dest} onChange={e=>setDest(e.target.value)} placeholder="Destination IP..." style={{width:"100%",background:"#0a0e1a",border:`1px solid ${C.border}`,borderRadius:6,padding:"8px 12px",color:C.text,fontFamily:"Space Mono",fontSize:12,outline:"none",marginBottom:12}}/>
          {match?<div style={{background:C.accent2+"11",border:`1px solid ${C.accent2}44`,borderRadius:8,padding:12,color:C.accent2,fontSize:13}}>✓ Via: {match.next} / {match.iface}</div>:dest?<div style={{background:C.accent3+"11",border:`1px solid ${C.accent3}44`,borderRadius:8,padding:12,color:C.accent3,fontSize:13}}>Default route</div>:null}
        </div>
      </div>
    </div>
  );
}

// ── Packet Sim ──────────────────────────────────────────────────────────────
function PacketView() {
  const [running,setRunning]=useState(false);const [pos,setPos]=useState(0);const [log,setLog]=useState([]);
  const nodes=[{id:"PC",icon:"💻",label:"Your PC",color:C.accent},{id:"SW",icon:"🔀",label:"Switch",color:C.accent2},{id:"RT",icon:"📡",label:"Router",color:C.warn},{id:"DNS",icon:"🔍",label:"DNS",color:C.accent3},{id:"WEB",icon:"🌐",label:"Web Server",color:"#818cf8"}];
  const steps=["PC ne packet create kiya","Switch ne MAC check kiya, forward kiya","Router ne IP check kiya","DNS ne IP resolve kiya","Web server ne response bheja ✓"];
  const timer=useRef(null);
  function start(){setPos(0);setLog([]);setRunning(true);}
  useEffect(()=>{if(!running)return;if(pos>=nodes.length-1){setRunning(false);return;}timer.current=setTimeout(()=>{setPos(p=>p+1);setLog(l=>[...l,steps[pos]]);},900);return()=>clearTimeout(timer.current);},[running,pos]);
  return (
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>Packet Travel Animation</SectionTitle>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:24}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,position:"relative"}}>
          {nodes.map((n,i)=>(<div key={n.id} style={{textAlign:"center",position:"relative",zIndex:2}}><div style={{width:56,height:56,borderRadius:12,background:i<=pos?n.color+"22":C.panel,border:`2px solid ${i<=pos?n.color:C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,transition:"all .3s",margin:"0 auto"}}>{n.icon}{i===pos&&running&&<div style={{position:"absolute",width:56,height:56,borderRadius:12,border:`2px solid ${n.color}`,animation:"ping 1s infinite"}}/>}</div><div style={{color:i<=pos?n.color:C.muted,fontSize:12,marginTop:6,fontWeight:700}}>{n.label}</div></div>))}
          <div style={{position:"absolute",left:28,right:28,top:27,height:2,background:C.border,zIndex:1}}><div style={{height:"100%",background:`linear-gradient(90deg,${C.accent},${C.accent2})`,width:`${(pos/(nodes.length-1))*100}%`,transition:"width .7s ease"}}/></div>
        </div>
        <button onClick={start} disabled={running} style={{width:"100%",padding:"12px",background:running?C.muted:`linear-gradient(135deg,${C.accent},${C.accent2})`,border:"none",borderRadius:8,color:"#0a0e1a",fontWeight:700,fontSize:16,cursor:running?"default":"pointer",marginBottom:16}}>{running?"Packet travelling... ✈️":"Send Packet ▶"}</button>
        <div style={{background:"#0a0e1a",borderRadius:8,padding:14,minHeight:100,fontFamily:"Space Mono",fontSize:12}}>
          {log.length===0&&<div style={{color:C.muted}}>// Packet log yahan dikhega...</div>}
          {log.map((l,i)=><div key={i} style={{color:nodes[i].color,marginBottom:4}}>[{String(i+1).padStart(2,"0")}] {l}</div>)}
          {!running&&pos===nodes.length-1&&<div style={{color:C.accent2,marginTop:8,fontWeight:700}}>✓ Round-trip complete!</div>}
        </div>
      </div>
    </div>
  );
}

// ── Quiz ───────────────────────────────────────────────────────────────────
const QQ=[
  {q:"OSI Model mein kitne layers hain?",opts:["4","5","7","8"],ans:2},
  {q:"IP Address kitne bits ka hota hai (IPv4)?",opts:["16-bit","32-bit","64-bit","128-bit"],ans:1},
  {q:"TCP aur UDP mein kya fark hai?",opts:["TCP fast","TCP reliable, UDP fast","Dono same","TCP wireless"],ans:1},
  {q:"DNS ka kaam kya hai?",opts:["Packets route","Domain to IP convert","Encryption","Switching"],ans:1},
  {q:"HTTPS mein 'S' ka matlab?",opts:["Speed","Secure","Server","Switch"],ans:1},
  {q:"Router kaunse OSI Layer pe?",opts:["Layer 1","Layer 2","Layer 3","Layer 4"],ans:2},
  {q:"LAN Switch kaunse layer pe?",opts:["Layer 1","Layer 2","Layer 3","Layer 7"],ans:1},
  {q:"OSPF kya hai?",opts:["Email protocol","Link-state routing","Encryption","DNS server"],ans:1},
  {q:"Class C default subnet mask?",opts:["255.0.0.0","255.255.0.0","255.255.255.0","255.255.255.255"],ans:2},
  {q:"HTTP ka default port?",opts:["21","22","80","443"],ans:2},
];
function QuizView() {
  const [qi,setQi]=useState(0);const [sel,setSel]=useState(null);const [score,setScore]=useState(0);const [done,setDone]=useState(false);
  const q=QQ[qi];
  function choose(i){if(sel!==null)return;setSel(i);if(i===q.ans)setScore(s=>s+1);}
  function next(){if(qi+1>=QQ.length){setDone(true);return;}setQi(qi+1);setSel(null);}
  function reset(){setQi(0);setSel(null);setScore(0);setDone(false);}
  if(done)return(<div style={{animation:"fadeIn .4s ease"}}><SectionTitle>Quiz Result</SectionTitle><div style={{background:C.card,border:`2px solid ${C.accent2}`,borderRadius:16,padding:40,textAlign:"center"}}><div style={{fontSize:60,marginBottom:16}}>🏆</div><div style={{fontSize:32,fontWeight:700,color:C.accent2,marginBottom:8}}>{score}/{QQ.length}</div><div style={{color:C.muted,fontSize:16,marginBottom:24}}>{score>=8?"Expert! 🎉":score>=5?"Good job! 👍":"Keep learning! 📚"}</div><button onClick={reset} style={{padding:"12px 32px",background:C.accent,border:"none",borderRadius:8,color:"#0a0e1a",fontWeight:700,fontSize:16,cursor:"pointer"}}>Try Again 🔄</button></div></div>);
  return(<div style={{animation:"fadeIn .4s ease"}}><SectionTitle>Networking Quiz</SectionTitle><div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:24}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><Badge color={C.accent}>Q {qi+1}/{QQ.length}</Badge><Badge color={C.accent2}>Score: {score}</Badge></div><div style={{height:4,background:C.border,borderRadius:2,marginBottom:20,overflow:"hidden"}}><div style={{height:"100%",width:`${(qi/QQ.length)*100}%`,background:`linear-gradient(90deg,${C.accent},${C.accent2})`,transition:"width .5s"}}/></div><div style={{fontSize:18,fontWeight:600,color:C.text,marginBottom:20,lineHeight:1.5}}>{q.q}</div>
    {q.opts.map((o,i)=>{const isC=i===q.ans,isS=i===sel;let bg=C.panel,border=C.border,color=C.text;if(sel!==null){if(isC){bg=C.accent2+"22";border=C.accent2;color=C.accent2;}else if(isS){bg=C.accent3+"22";border=C.accent3;color=C.accent3;}}return(<div key={i} onClick={()=>choose(i)} style={{padding:"12px 16px",marginBottom:8,background:bg,border:`1.5px solid ${border}`,borderRadius:8,color,cursor:sel===null?"pointer":"default",transition:"all .2s",display:"flex",alignItems:"center",gap:10}}><div style={{width:24,height:24,borderRadius:6,background:border+"33",border:`1px solid ${border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontFamily:"Space Mono",fontWeight:700}}>{["A","B","C","D"][i]}</div>{o}{sel!==null&&isC&&<span style={{marginLeft:"auto"}}>✓</span>}{sel!==null&&isS&&!isC&&<span style={{marginLeft:"auto"}}>✗</span>}</div>);})}{sel!==null&&<button onClick={next} style={{width:"100%",marginTop:8,padding:"12px",background:C.accent,border:"none",borderRadius:8,color:"#0a0e1a",fontWeight:700,fontSize:15,cursor:"pointer"}}>{qi+1>=QQ.length?"See Result 🏆":"Next →"}</button>}
  </div></div>);
}

// ═══════════════════════════════════════════════════════════════════════════
//  NETWORK LAB — CLI + Drag Topology + Full Switch/PC/Router Management
// ═══════════════════════════════════════════════════════════════════════════

function genMAC(){return Array.from({length:6},()=>Math.floor(Math.random()*256).toString(16).padStart(2,"0").toUpperCase()).join(":");}
function isIP(ip){const p=ip.split(".").map(Number);return p.length===4&&p.every(n=>!isNaN(n)&&n>=0&&n<=255);}
function getNet(ip,mask){return ip.split(".").map((b,i)=>(+b&+mask.split(".")[i])).join(".");}

const INIT_DEVICES = {
  "SW1":{ type:"switch",name:"SW1",ports:8,macTable:{},x:340,y:200 },
  "PC1":{ type:"pc",name:"PC1",ip:"192.168.1.10",mask:"255.255.255.0",gw:"192.168.1.1",mac:genMAC(),x:120,y:100 },
  "PC2":{ type:"pc",name:"PC2",ip:"192.168.1.11",mask:"255.255.255.0",gw:"192.168.1.1",mac:genMAC(),x:120,y:300 },
};
const INIT_LINKS = [];

function runCLI(cmd, ctx) {
  const { cliTarget, devices, links, setCLI, setDevices, setLinks, cliMode, setCLIMode } = ctx;
  const p = cmd.trim().split(/\s+/);
  const v = p[0]?.toLowerCase();
  const ok = (m) => ({t:"ok",m});
  const err = (m) => ({t:"err",m});
  const info = (m) => ({t:"info",m});
  const head = (m) => ({t:"head",m});
  const muted = (m) => ({t:"muted",m});

  // ── help ──────────────────────────────────────────────────────────────
  if (v==="help"||v==="?") return [
    head("╔══ NetLab CLI Commands ══╗"),
    head("GLOBAL:"),
    {t:"cmd",m:"  add pc <name> <ip> <mask>       New PC add karo"},
    {t:"cmd",m:"  add switch <name> [ports]       New Switch add karo"},
    {t:"cmd",m:"  add router <name> <ip> <mask>   New Router add karo"},
    {t:"cmd",m:"  connect <A> <B>                 Link do devices"},
    {t:"cmd",m:"  disconnect <A> <B>              Link remove karo"},
    {t:"cmd",m:"  remove <name>                   Device hatao"},
    {t:"cmd",m:"  cli <name>                      Device CLI open karo"},
    {t:"cmd",m:"  show devices                    Sab devices list"},
    {t:"cmd",m:"  show topology                   Network links"},
    head("DEVICE CLI (after: cli <device>):"),
    {t:"cmd",m:"  show ip                         IP info"},
    {t:"cmd",m:"  show mac-table                  MAC table (switch only)"},
    {t:"cmd",m:"  show interfaces                 Ports / interfaces"},
    {t:"cmd",m:"  show neighbors                  Connected devices"},
    {t:"cmd",m:"  show running-config             Running config"},
    {t:"cmd",m:"  ip address <ip> <mask>          IP set karo"},
    {t:"cmd",m:"  ip default-gateway <ip>         Gateway set karo"},
    {t:"cmd",m:"  hostname <name>                 Device rename karo"},
    {t:"cmd",m:"  ping <ip>                       Ping test"},
    {t:"cmd",m:"  enable                          Privileged mode"},
    {t:"cmd",m:"  configure terminal              Config mode"},
    {t:"cmd",m:"  exit                            Back / disconnect"},
    muted("Tip: Tab = autocomplete, ↑↓ = command history"),
  ];

  // ── show devices ──────────────────────────────────────────────────────
  if (v==="show"&&p[1]==="devices") {
    const out=[head("Devices:")];
    Object.values(devices).forEach(d=>{
      const conn=links.filter(l=>l.a===d.name||l.b===d.name).map(l=>l.a===d.name?l.b:l.a).join(", ")||"none";
      if(d.type==="switch") out.push(ok(`  [SW]  ${d.name.padEnd(8)} Ports:${d.ports}  Connected: ${conn}`));
      else out.push(ok(`  [${d.type.slice(0,2).toUpperCase()}]  ${d.name.padEnd(8)} ${d.ip}/${d.mask}  GW:${d.gw||"—"}  Connected: ${conn}`));
    });
    return out;
  }

  // ── show topology ─────────────────────────────────────────────────────
  if (v==="show"&&p[1]==="topology") {
    if(links.length===0) return [head("Topology:"),muted("  No links. Use: connect <A> <B>")];
    return [head("Topology:"),...links.map(l=>ok(`  ${l.a.padEnd(8)} ───── ${l.b}`))];
  }

  // ── add pc ────────────────────────────────────────────────────────────
  if (v==="add"&&p[1]==="pc") {
    const name=p[2],ip=p[3]||"192.168.1.100",mask=p[4]||"255.255.255.0";
    if(!name) return [err("Usage: add pc <name> <ip> <mask>")];
    if(devices[name]) return [err(`Device '${name}' already exists.`)];
    if(!isIP(ip)) return [err(`Invalid IP: ${ip}`)];
    const pcCount=Object.values(devices).filter(d=>d.type==="pc").length;
    setDevices(d=>({...d,[name]:{type:"pc",name,ip,mask,gw:"",mac:genMAC(),x:90+Math.random()*60,y:80+pcCount*90}}));
    return [ok(`✓ PC '${name}' added`),info(`  IP: ${ip}  Mask: ${mask}`)];
  }

  // ── add switch ────────────────────────────────────────────────────────
  if (v==="add"&&p[1]==="switch") {
    const name=p[2],ports=parseInt(p[3])||8;
    if(!name) return [err("Usage: add switch <name> [ports]")];
    if(devices[name]) return [err(`'${name}' already exists.`)];
    const swCount=Object.values(devices).filter(d=>d.type==="switch").length;
    setDevices(d=>({...d,[name]:{type:"switch",name,ports,macTable:{},x:300+swCount*120,y:180+Math.random()*60}}));
    return [ok(`✓ Switch '${name}' added — ${ports} ports`)];
  }

  // ── add router ───────────────────────────────────────────────────────
  if (v==="add"&&p[1]==="router") {
    const name=p[2],ip=p[3]||"10.0.0.1",mask=p[4]||"255.255.255.0";
    if(!name) return [err("Usage: add router <name> <ip> <mask>")];
    if(devices[name]) return [err(`'${name}' already exists.`)];
    if(!isIP(ip)) return [err(`Invalid IP: ${ip}`)];
    const rCount=Object.values(devices).filter(d=>d.type==="router").length;
    setDevices(d=>({...d,[name]:{type:"router",name,ip,mask,gw:"",mac:genMAC(),x:540+rCount*80,y:200}}));
    return [ok(`✓ Router '${name}' added`),info(`  IP: ${ip}/${mask}`)];
  }

  // ── connect ───────────────────────────────────────────────────────────
  if (v==="connect") {
    const a=p[1],b=p[2];
    if(!a||!b) return [err("Usage: connect <device1> <device2>")];
    if(!devices[a]) return [err(`Device '${a}' not found.`)];
    if(!devices[b]) return [err(`Device '${b}' not found.`)];
    if(a===b) return [err("Cannot connect to itself.")];
    if(links.find(l=>(l.a===a&&l.b===b)||(l.a===b&&l.b===a))) return [{t:"warn",m:`Link ${a}↔${b} already exists.`}];
    const sw=[devices[a],devices[b]].find(d=>d.type==="switch");
    if(sw){const used=links.filter(l=>l.a===sw.name||l.b===sw.name).length;if(used>=sw.ports)return [err(`Switch '${sw.name}' ke saare ${sw.ports} ports full hain!`)];}
    setLinks(lk=>[...lk,{a,b,id:`${a}-${b}-${Date.now()}`}]);
    return [ok(`✓ Link: ${a} ─────── ${b}`),info("  Layer 2 connection established.")];
  }

  // ── disconnect ────────────────────────────────────────────────────────
  if (v==="disconnect") {
    const a=p[1],b=p[2];
    if(!a||!b) return [err("Usage: disconnect <A> <B>")];
    const before=links.length;
    setLinks(lk=>lk.filter(l=>!((l.a===a&&l.b===b)||(l.a===b&&l.b===a))));
    return [ok(`✓ Link ${a}↔${b} removed.`)];
  }

  // ── remove ────────────────────────────────────────────────────────────
  if (v==="remove") {
    const name=p[1];
    if(!name) return [err("Usage: remove <name>")];
    if(!devices[name]) return [err(`'${name}' not found.`)];
    setDevices(d=>{const nd={...d};delete nd[name];return nd;});
    setLinks(lk=>lk.filter(l=>l.a!==name&&l.b!==name));
    if(cliTarget===name) setCLI(null,null,"user");
    return [ok(`✓ '${name}' removed.`)];
  }

  // ── cli <device> ──────────────────────────────────────────────────────
  if (v==="cli") {
    const name=p[1];
    if(!name) return [err("Usage: cli <name>")];
    if(!devices[name]) return [err(`Device '${name}' not found.`)];
    setCLI(name,"user");
    const d=devices[name];
    return [head(`Connecting to ${name}...`),ok(`Connected to ${d.name} (${d.type.toUpperCase()})`),muted("Type 'help' for commands. 'exit' to disconnect.")];
  }

  // ── exit ──────────────────────────────────────────────────────────────
  if (v==="exit") {
    if(!cliTarget) return [muted("Already in global mode.")];
    if(cliMode==="config") { setCLIMode("priv"); return [ok(`${devices[cliTarget]?.name||cliTarget}#`)]; }
    if(cliMode==="priv") { setCLIMode("user"); return [ok(`${devices[cliTarget]?.name||cliTarget}>`)]; }
    const prev=cliTarget; setCLI(null,"user"); return [ok(`Disconnected from ${prev}.`)];
  }

  // ── Device-specific commands ───────────────────────────────────────────
  if (cliTarget) {
    const dev=devices[cliTarget];
    if(!dev) return [err("Device not found.")];

    if(v==="enable"){setCLIMode("priv");return [ok(`${dev.name}#`)];}
    if(v==="configure"&&p[1]==="terminal"){setCLIMode("config");return [ok(`${dev.name}(config)#`)];}
    if(v==="end"){setCLIMode("user");return [ok(`${dev.name}>`)];}

    if(v==="hostname"){
      const nn=p[1];
      if(!nn) return [err("Usage: hostname <name>")];
      if(devices[nn]) return [err(`'${nn}' already taken.`)];
      setDevices(d=>{const nd={...d};nd[nn]={...nd[cliTarget],name:nn};delete nd[cliTarget];return nd;});
      setLinks(lk=>lk.map(l=>({...l,a:l.a===cliTarget?nn:l.a,b:l.b===cliTarget?nn:l.b})));
      setCLI(nn,cliMode);
      return [ok(`Hostname changed to '${nn}'.`)];
    }

    if(v==="ip"&&p[1]==="address"){
      const newIP=p[2],newMask=p[3];
      if(!newIP||!newMask) return [err("Usage: ip address <ip> <mask>")];
      if(!isIP(newIP)) return [err(`Invalid IP: ${newIP}`)];
      if(!isIP(newMask)) return [err(`Invalid mask: ${newMask}`)];
      setDevices(d=>({...d,[cliTarget]:{...d[cliTarget],ip:newIP,mask:newMask}}));
      return [ok(`✓ IP: ${newIP} ${newMask}`),info(`  Network: ${getNet(newIP,newMask)}`)];
    }

    if(v==="ip"&&p[1]==="default-gateway"){
      const gw=p[2];
      if(!gw||!isIP(gw)) return [err("Usage: ip default-gateway <ip>")];
      setDevices(d=>({...d,[cliTarget]:{...d[cliTarget],gw}}));
      return [ok(`✓ Default gateway: ${gw}`)];
    }

    if(v==="show"&&p[1]==="ip"){
      if(dev.type==="switch") return [info(`Switch '${dev.name}' — Layer 2 device, no IP`)];
      return [head(`${dev.name} IP Config:`),ok(`  IP      : ${dev.ip}`),ok(`  Mask    : ${dev.mask}`),ok(`  Gateway : ${dev.gw||"Not set"}`),ok(`  MAC     : ${dev.mac}`),info(`  Network : ${getNet(dev.ip,dev.mask)}`)];
    }

    if(v==="show"&&p[1]==="mac-table"){
      if(dev.type!=="switch") return [err("Only for switches.")];
      const conns=links.filter(l=>l.a===dev.name||l.b===dev.name);
      const out=[head(`${dev.name} — MAC Table:`),muted("  Port  MAC                VLAN  Device")];
      if(conns.length===0) out.push(muted("  (No entries)"));
      conns.forEach((l,i)=>{const peer=l.a===dev.name?l.b:l.a;const d2=devices[peer];if(d2)out.push(ok(`  ${String(i+1).padEnd(4)}  ${d2.mac||"FF:FF:FF:FF:FF:FF"}  1     ${peer}`));});
      return out;
    }

    if(v==="show"&&p[1]==="interfaces"){
      const connL=links.filter(l=>l.a===dev.name||l.b===dev.name);
      const out=[head(`${dev.name} — Interfaces:`)];
      if(dev.type==="switch"){for(let i=1;i<=Math.min(dev.ports,8);i++){const lnk=connL[i-1];const peer=lnk?(lnk.a===dev.name?lnk.b:lnk.a):"";out.push({t:lnk?"ok":"muted",m:`  Fa0/${i}  ${lnk?"UP  ":"DOWN"}  ${peer}`.trimEnd()});}}
      else{out.push(ok(`  eth0  ${dev.ip}/${dev.mask}  ${connL.length?"UP":"DOWN"}`))}
      return out;
    }

    if(v==="show"&&p[1]==="neighbors"){
      const conn=links.filter(l=>l.a===dev.name||l.b===dev.name).map(l=>l.a===dev.name?l.b:l.a);
      const out=[head(`${dev.name} — Neighbors:`)];
      if(conn.length===0) out.push(muted("  None."));
      conn.forEach((n,i)=>{const d2=devices[n];if(d2)out.push(ok(`  [${i+1}] ${n.padEnd(8)} ${d2.type.toUpperCase().padEnd(8)} ${d2.ip||"—"}`));});
      return out;
    }

    if(v==="show"&&p[1]==="running-config"){
      const out=[head(`${dev.name} Running Config:`),muted("!")];
      out.push(ok(`hostname ${dev.name}`));
      if(dev.type!=="switch"){out.push(ok(`interface eth0`));out.push(ok(` ip address ${dev.ip} ${dev.mask}`));if(dev.gw)out.push(ok(`ip default-gateway ${dev.gw}`));}
      out.push(muted("!"));
      return out;
    }

    if(v==="ping"){
      const target=p[1];
      if(!target) return [err("Usage: ping <ip>")];
      if(dev.type==="switch") return [err("Switch ping nahi kar sakta (Layer 2 only).")];
      const targetDev=Object.values(devices).find(d=>d.ip===target);
      const out=[info(`Pinging ${target} from ${dev.ip}...`)];
      if(!targetDev){out.push(err("  Request timeout — no device with this IP"));out.push(err("  ✗ Unreachable"));return out;}
      const myConns=links.filter(l=>l.a===dev.name||l.b===dev.name).map(l=>l.a===dev.name?l.b:l.a);
      const direct=myConns.includes(targetDev.name);
      const viaSwitch=myConns.some(n=>{const sw=devices[n];return sw?.type==="switch"&&links.some(l=>(l.a===n&&l.b===targetDev.name)||(l.b===n&&l.a===targetDev.name));});
      const reach=direct||viaSwitch;
      for(let i=1;i<=4;i++){const ms=Math.floor(Math.random()*3)+1;out.push({t:reach?"ok":"err",m:`  Reply ${i}: ${reach?`bytes=32 time=${ms}ms TTL=64`:"Request timeout"}`});}
      out.push({t:reach?"ok":"err",m:reach?`  ✓ ${targetDev.name} reachable!`:"  ✗ Failed — check links & IP config."});
      return out;
    }

    return [err(`Unknown: '${v}'. Type 'help'.`)];
  }

  return [err(`Unknown: '${v}'. Type 'help'.`)];
}

// ── Topology Canvas ────────────────────────────────────────────────────────
function TopoCanvas({ devices, links, selDev, setSelDev, setDevices }) {
  const svgRef=useRef(null);const drag=useRef(null);
  const icon=t=>t==="switch"?"🔀":t==="router"?"📡":"💻";
  const color=t=>t==="switch"?C.accent2:t==="router"?C.warn:C.accent;
  function onMD(e,name){e.stopPropagation();setSelDev(name);const svg=svgRef.current.getBoundingClientRect();drag.current={name,ox:e.clientX-devices[name].x,oy:e.clientY-devices[name].y};}
  function onMM(e){if(!drag.current)return;const{name,ox,oy}=drag.current;setDevices(d=>({...d,[name]:{...d[name],x:Math.max(30,Math.min(710,e.clientX-ox)),y:Math.max(30,Math.min(360,e.clientY-oy))}}));}
  function onMU(){drag.current=null;}
  return(
    <svg ref={svgRef} viewBox="0 0 760 400" style={{width:"100%",background:"#060b14",borderRadius:10,border:`1px solid ${C.border}`}} onMouseMove={onMM} onMouseUp={onMU} onMouseLeave={onMU}>
      <defs><pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0L0 0 0 40" fill="none" stroke="#1e3a5f" strokeWidth="0.3"/></pattern></defs>
      <rect width="760" height="400" fill="url(#grid2)"/>
      {links.map(lk=>{const a=devices[lk.a],b=devices[lk.b];if(!a||!b)return null;return(<g key={lk.id}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.border} strokeWidth={2}/><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.accent+"55"} strokeWidth={1} strokeDasharray="8 5"><animate attributeName="stroke-dashoffset" from="100" to="0" dur="3s" repeatCount="indefinite"/></line></g>);})}
      {Object.values(devices).map(dev=>{const c=color(dev.type);const isSel=selDev===dev.name;return(<g key={dev.name} onMouseDown={e=>onMD(e,dev.name)} style={{cursor:"grab"}}>
        {isSel&&<circle cx={dev.x} cy={dev.y} r={30} fill={c+"15"} stroke={c} strokeWidth={1.5} strokeDasharray="4 3"/>}
        <circle cx={dev.x} cy={dev.y} r={22} fill={C.panel} stroke={isSel?c:C.border} strokeWidth={isSel?2:1.5}/>
        <text x={dev.x} y={dev.y+7} textAnchor="middle" fontSize="18" style={{userSelect:"none"}}>{icon(dev.type)}</text>
        <text x={dev.x} y={dev.y+38} textAnchor="middle" fill={isSel?c:C.text} fontSize="11" fontFamily="Space Mono" fontWeight={isSel?700:400} style={{userSelect:"none"}}>{dev.name}</text>
        {dev.ip&&<text x={dev.x} y={dev.y+50} textAnchor="middle" fill={C.muted} fontSize="9" fontFamily="Space Mono" style={{userSelect:"none"}}>{dev.ip}</text>}
      </g>);})}
    </svg>
  );
}

// ── Device Info Panel ──────────────────────────────────────────────────────
function DevInfo({ dev, devices, links, onCLI }) {
  if(!dev) return(<div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:20,textAlign:"center",color:C.muted}}><div style={{fontSize:32,marginBottom:8}}>🖱️</div><div style={{fontSize:14}}>Topology mein device click karo</div></div>);
  const c=dev.type==="switch"?C.accent2:dev.type==="router"?C.warn:C.accent;
  const conns=links.filter(l=>l.a===dev.name||l.b===dev.name).map(l=>l.a===dev.name?l.b:l.a);
  return(<div style={{background:C.card,border:`1px solid ${c}44`,borderRadius:10,padding:16}}>
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><span style={{fontSize:26}}>{dev.type==="switch"?"🔀":dev.type==="router"?"📡":"💻"}</span><div><div style={{color:c,fontWeight:700}}>{dev.name}</div><Badge color={c}>{dev.type.toUpperCase()}</Badge></div></div>
    {dev.type!=="switch"&&[["IP",dev.ip],["Mask",dev.mask],["GW",dev.gw||"—"],["MAC",dev.mac]].map(([k,v])=>(<div key={k} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:`1px solid ${C.border}`,fontSize:13}}><span style={{color:C.muted}}>{k}</span><span style={{color:C.text,fontFamily:"Space Mono",fontSize:11}}>{v}</span></div>))}
    {dev.type==="switch"&&[["Total Ports",dev.ports],["Used",conns.length],["Free",dev.ports-conns.length]].map(([k,v])=>(<div key={k} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:`1px solid ${C.border}`,fontSize:13}}><span style={{color:C.muted}}>{k}</span><span style={{color:C.text,fontFamily:"Space Mono"}}>{v}</span></div>))}
    <div style={{marginTop:10,marginBottom:10}}>
      <div style={{color:C.muted,fontSize:11,marginBottom:4}}>CONNECTIONS</div>
      {conns.length===0?<div style={{color:C.muted,fontSize:13}}>No connections</div>:conns.map(n=>{const d2=devices[n];return d2?<div key={n} style={{fontSize:13,padding:"2px 0"}}><span style={{color:c}}>↔ </span><span style={{color:C.text}}>{n}</span><span style={{color:C.muted}}> ({d2.type})</span></div>:null;})}
    </div>
    <button onClick={()=>onCLI(dev.name)} style={{width:"100%",padding:"8px",background:c+"22",border:`1px solid ${c}44`,borderRadius:6,color:c,fontWeight:700,cursor:"pointer",fontSize:14}}>Open CLI →</button>
  </div>);
}

// ── CLI Terminal ───────────────────────────────────────────────────────────
function CLITerminal({ devices, links, setDevices, setLinks, initTarget }) {
  const [out, setOut] = useState([
    {t:"head",m:"╔══════════════════════════════════╗"},
    {t:"head",m:"║    NetLab CLI — Network Simulator  ║"},
    {t:"head",m:"╚══════════════════════════════════╝"},
    {t:"muted",m:"Type 'help' ya '?' for all commands."},
    {t:"muted",m:"Tab = autocomplete  |  ↑↓ = history"},
    {t:"muted",m:""},
  ]);
  const [inp, setInp] = useState("");
  const [cliTarget, setCLITargetRaw] = useState(initTarget||null);
  const [cliMode, setCLIMode] = useState("user");
  const [hist, setHist] = useState([]);
  const [hidx, setHidx] = useState(-1);
  const bottom = useRef(null);
  const inputRef = useRef(null);

  useEffect(()=>{ bottom.current?.scrollIntoView({behavior:"smooth"}); },[out]);
  useEffect(()=>{if(initTarget&&initTarget!==cliTarget){setCLITargetRaw(initTarget);setOut(o=>[...o,{t:"head",m:`Connecting to ${initTarget}...`},{t:"ok",m:`Connected (${devices[initTarget]?.type||""})`},{t:"muted",m:"Type 'help'. 'exit' to disconnect."}]);}},[initTarget]);

  function setCLI(target, mode){setCLITargetRaw(target);if(mode!==undefined)setCLIMode(mode);}
  function prompt(){
    if(!cliTarget)return "NetLab> ";
    const n=devices[cliTarget]?.name||cliTarget;
    if(cliMode==="config")return `${n}(config)# `;
    if(cliMode==="priv")return `${n}# `;
    return `${n}> `;
  }
  function submit(){
    const cmd=inp.trim();if(!cmd)return;
    setOut(o=>[...o,{t:"prompt",m:`${prompt()}${cmd}`}]);
    setHist(h=>[cmd,...h.slice(0,49)]);setHidx(-1);
    const res=runCLI(cmd,{cliTarget,devices,links,setCLI,setDevices,setLinks,cliMode,setCLIMode});
    setOut(o=>[...o,...res]);setInp("");
  }
  function onKey(e){
    if(e.key==="Enter"){submit();return;}
    if(e.key==="ArrowUp"){const i=Math.min(hidx+1,hist.length-1);setHidx(i);setInp(hist[i]||"");return;}
    if(e.key==="ArrowDown"){const i=Math.max(hidx-1,-1);setHidx(i);setInp(i===-1?"":hist[i]||"");return;}
    if(e.key==="Tab"){e.preventDefault();const cmds=["help","add pc ","add switch ","add router ","connect ","disconnect ","remove ","cli ","show devices","show topology","show ip","show mac-table","show interfaces","show neighbors","show running-config","ping ","ip address ","ip default-gateway ","hostname ","enable","configure terminal","exit"];const m=cmds.find(c=>c.startsWith(inp));if(m)setInp(m);}
  }
  const col=(t)=>{if(t==="err")return "#ef4444";if(t==="ok")return C.accent2;if(t==="head")return C.accent;if(t==="warn")return C.warn;if(t==="cmd")return C.text;if(t==="prompt")return "#818cf8";return C.muted;};

  return(
    <div style={{display:"flex",flexDirection:"column",height:"100%",background:"#060b14",borderRadius:10,border:`1px solid ${C.border}`,overflow:"hidden"}}>
      <div style={{background:C.panel,borderBottom:`1px solid ${C.border}`,padding:"7px 14px",display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:10,height:10,borderRadius:"50%",background:"#ef4444"}}/><div style={{width:10,height:10,borderRadius:"50%",background:C.warn}}/><div style={{width:10,height:10,borderRadius:"50%",background:C.accent2}}/>
        <span style={{color:C.muted,fontSize:11,fontFamily:"Space Mono",marginLeft:6}}>{cliTarget?`${prompt().trim()} [${devices[cliTarget]?.type||""}]`:"NetLab Global CLI"}</span>
        {cliTarget&&<button onClick={()=>{setCLI(null,"user");setOut(o=>[...o,{t:"ok",m:"Disconnected."}]);}} style={{marginLeft:"auto",background:"transparent",border:`1px solid ${C.border}`,borderRadius:4,color:C.muted,fontSize:11,cursor:"pointer",padding:"2px 8px"}}>disconnect ✕</button>}
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"10px 14px",fontFamily:"Space Mono",fontSize:12}} onClick={()=>inputRef.current?.focus()}>
        {out.map((line,i)=><div key={i} style={{color:col(line.t),lineHeight:1.75,whiteSpace:"pre-wrap",wordBreak:"break-all"}}>{line.m}</div>)}
        <div ref={bottom}/>
      </div>
      <div style={{borderTop:`1px solid ${C.border}`,padding:"7px 14px",display:"flex",alignItems:"center",gap:6,background:C.panel}}>
        <span style={{color:"#818cf8",fontFamily:"Space Mono",fontSize:12,whiteSpace:"nowrap"}}>{prompt()}</span>
        <input ref={inputRef} className="cli-inp" value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={onKey} placeholder="command... (Tab=autocomplete, ↑↓=history)" autoFocus/>
      </div>
    </div>
  );
}

// ── Quick Action Bar ────────────────────────────────────────────────────────
function QuickBar({ devices, setDevices, links, setLinks }) {
  const pcs=Object.values(devices).filter(d=>d.type==="pc").length;
  const sws=Object.values(devices).filter(d=>d.type==="switch").length;
  const rts=Object.values(devices).filter(d=>d.type==="router").length;
  function addPC(){const n=`PC${pcs+1}`;setDevices(d=>({...d,[n]:{type:"pc",name:n,ip:`192.168.1.${10+pcs}`,mask:"255.255.255.0",gw:"192.168.1.1",mac:genMAC(),x:80+Math.random()*60,y:80+pcs*80}}));}
  function addSW(){const n=`SW${sws+1}`;setDevices(d=>({...d,[n]:{type:"switch",name:n,ports:8,macTable:{},x:300+sws*120,y:200+Math.random()*40}}));}
  function addRT(){const n=`R${rts+1}`;setDevices(d=>({...d,[n]:{type:"router",name:n,ip:`10.0.${rts}.1`,mask:"255.255.255.0",gw:"",mac:genMAC(),x:540+rts*80,y:200}}));}
  function autoConnect(){
    const pcList=Object.values(devices).filter(d=>d.type==="pc");
    const sw=Object.values(devices).find(d=>d.type==="switch");
    if(!sw)return;
    pcList.forEach(pc=>{if(!links.find(l=>(l.a===pc.name&&l.b===sw.name)||(l.a===sw.name&&l.b===pc.name))){setLinks(lk=>[...lk,{a:pc.name,b:sw.name,id:`${pc.name}-${sw.name}-${Date.now()}`}]);}});
  }
  function clearAll(){if(confirm("Lab reset karna chahte ho?")){{setDevices(INIT_DEVICES);setLinks([]);}}}
  const btn=(label,color,fn)=>(<button onClick={fn} style={{padding:"6px 14px",background:color+"18",border:`1px solid ${color}44`,borderRadius:6,color,fontWeight:700,cursor:"pointer",fontSize:13}}>{label}</button>);
  return(<div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
    {btn("+ PC",C.accent,addPC)}{btn("+ Switch",C.accent2,addSW)}{btn("+ Router",C.warn,addRT)}{btn("⚡ Auto-Connect",C.accent3,autoConnect)}
    <button onClick={clearAll} style={{marginLeft:"auto",padding:"6px 14px",background:"#ef444418",border:"1px solid #ef444444",borderRadius:6,color:"#ef4444",fontWeight:700,cursor:"pointer",fontSize:13}}>🗑 Reset</button>
  </div>);
}

// ── Lab View ─────────────────────────────────────────────────────────────────
function LabView() {
  const [devices,setDevices]=useState(INIT_DEVICES);
  const [links,setLinks]=useState(INIT_LINKS);
  const [selDev,setSelDev]=useState(null);
  const [view,setView]=useState("split");
  const [cliInitTarget,setCLIInitTarget]=useState(null);
  const dev=selDev?devices[selDev]:null;

  function openCLI(name){setCLIInitTarget(name);}

  return(
    <div style={{animation:"fadeIn .4s ease"}}>
      <SectionTitle>🧪 Network Lab — CLI Simulator + Visual Topology</SectionTitle>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:12}}>
        <div style={{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"}}>
          {[["split","◫ Split"],["topology","🗺 Topology"],["cli","⌨ CLI Only"]].map(([v,l])=>(<button key={v} onClick={()=>setView(v)} style={{padding:"5px 14px",background:view===v?C.accent+"22":"transparent",border:`1px solid ${view===v?C.accent:C.border}`,borderRadius:6,color:view===v?C.accent:C.muted,cursor:"pointer",fontSize:13,fontWeight:700}}>{l}</button>))}
          <div style={{marginLeft:"auto",color:C.muted,fontSize:12,display:"flex",alignItems:"center",gap:10,fontFamily:"Space Mono"}}>
            <span style={{color:C.accent}}>●</span>{Object.keys(devices).length} devices
            <span style={{color:C.accent2}}>●</span>{links.length} links
          </div>
        </div>
        <QuickBar devices={devices} setDevices={setDevices} links={links} setLinks={setLinks}/>
        <div style={{background:"#0a0e1a",borderRadius:6,padding:"8px 12px",fontFamily:"Space Mono",fontSize:11,color:C.muted}}>
          💡 <span style={{color:C.accent}}>CLI commands:</span> add pc PC3 192.168.1.12 255.255.255.0 | connect PC3 SW1 | cli PC1 | ping 192.168.1.11
          &nbsp;&nbsp;|&nbsp;&nbsp;<span style={{color:C.accent2}}>Topology:</span> devices drag kar sakte ho
        </div>
      </div>

      {view==="split"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,alignItems:"start"}}>
          <div>
            <div style={{color:C.muted,fontSize:10,fontFamily:"Space Mono",marginBottom:6}}>▸ TOPOLOGY (drag to move)</div>
            <TopoCanvas devices={devices} links={links} selDev={selDev} setSelDev={setSelDev} setDevices={setDevices}/>
            <div style={{marginTop:10}}><DevInfo dev={dev} devices={devices} links={links} onCLI={openCLI}/></div>
          </div>
          <div>
            <div style={{color:C.muted,fontSize:10,fontFamily:"Space Mono",marginBottom:6}}>▸ CLI TERMINAL</div>
            <div style={{height:570}}><CLITerminal devices={devices} links={links} setDevices={setDevices} setLinks={setLinks} initTarget={cliInitTarget}/></div>
          </div>
        </div>
      )}
      {view==="topology"&&(<div>
        <div style={{color:C.muted,fontSize:10,fontFamily:"Space Mono",marginBottom:8}}>▸ TOPOLOGY</div>
        <TopoCanvas devices={devices} links={links} selDev={selDev} setSelDev={setSelDev} setDevices={setDevices}/>
        <div style={{marginTop:12}}><DevInfo dev={dev} devices={devices} links={links} onCLI={n=>{setView("split");openCLI(n);}}/></div>
      </div>)}
      {view==="cli"&&(<div style={{height:640}}>
        <div style={{color:C.muted,fontSize:10,fontFamily:"Space Mono",marginBottom:6}}>▸ CLI TERMINAL</div>
        <CLITerminal devices={devices} links={links} setDevices={setDevices} setLinks={setLinks} initTarget={cliInitTarget}/>
      </div>)}
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────
const TOPICS=[
  {id:"lab",   label:"Network Lab",  icon:"🧪",  badge:"NEW"},
  {id:"osi",   label:"OSI Model",    icon:"📊"},
  {id:"ip",    label:"IP & Subnet",  icon:"🔢"},
  {id:"tcp",   label:"TCP / UDP",    icon:"📦"},
  {id:"dns",   label:"DNS",          icon:"🔍"},
  {id:"http",  label:"HTTP/HTTPS",   icon:"🌐"},
  {id:"lan",   label:"LAN Switch",   icon:"🔀"},
  {id:"ospf",  label:"OSPF",         icon:"🗺️"},
  {id:"router",label:"Router",       icon:"📡"},
  {id:"packet",label:"Packet Sim",   icon:"✈️"},
  {id:"quiz",  label:"Quiz",         icon:"🧠"},
];
const VIEWS={lab:LabView,osi:OSIView,ip:IPView,tcp:TCPView,dns:DNSView,http:HTTPView,lan:LANView,ospf:OSPFView,router:RouterView,packet:PacketView,quiz:QuizView};

export default function App() {
  const [tab,setTab]=useState("lab");
  const View=VIEWS[tab];
  return(
    <>
      <style>{css}</style>
      <div style={{minHeight:"100vh",background:C.bg}}>
        <div style={{background:C.panel,borderBottom:`1px solid ${C.border}`,padding:"12px 24px",display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:36,height:36,background:`linear-gradient(135deg,${C.accent},${C.accent2})`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🌐</div>
          <div><div style={{fontWeight:700,fontSize:18,letterSpacing:1}}>PradeepNexLab <span style={{color:C.accent,fontSize:12,fontFamily:"Space Mono"}}>v2</span></div><div style={{color:C.muted,fontSize:11,fontFamily:"Space Mono"}}>“Learn Networking by Doing, Not Just Reading”</div></div>
          <div style={{marginLeft:"auto",display:"flex",gap:6}}><Badge color={C.accent2}>CLI Lab ✓</Badge><Badge color={C.accent}>Ping Sim</Badge><Badge color={C.warn}>Drag Topo</Badge></div>
        </div>
        <div style={{display:"flex",minHeight:"calc(100vh - 64px)"}}>
          <div style={{width:185,background:C.panel,borderRight:`1px solid ${C.border}`,padding:"12px 8px",flexShrink:0,overflowY:"auto"}}>
            <div style={{color:C.muted,fontSize:10,fontFamily:"Space Mono",padding:"0 8px",marginBottom:8}}>TOPICS</div>
            {TOPICS.map(t=>(<div key={t.id} onClick={()=>setTab(t.id)} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:7,marginBottom:2,background:tab===t.id?C.accent+"18":"transparent",border:`1px solid ${tab===t.id?C.accent+"44":"transparent"}`,cursor:"pointer",transition:"all .15s"}}>
              <span style={{fontSize:15}}>{t.icon}</span>
              <span style={{color:tab===t.id?C.accent:C.text,fontWeight:tab===t.id?700:400,fontSize:13,flex:1}}>{t.label}</span>
              {t.badge&&<span style={{background:C.accent2+"22",color:C.accent2,fontSize:9,padding:"1px 5px",borderRadius:3,fontFamily:"Space Mono"}}>{t.badge}</span>}
            </div>))}
            <div style={{marginTop:14,padding:10,background:C.card,borderRadius:8,border:`1px solid ${C.border}`}}>
              <div style={{color:C.muted,fontSize:10,fontFamily:"Space Mono",marginBottom:6}}>QUICK START</div>
              {["add pc PC3 192.168.1.12","connect PC3 SW1","cli PC1","show devices","ping 192.168.1.11"].map(c=>(<div key={c} style={{color:C.accent2,fontSize:10,fontFamily:"Space Mono",padding:"2px 0",opacity:0.7,cursor:"pointer"}}>{c}</div>))}
            </div>
          </div>
          <div style={{flex:1,padding:20,overflowY:"auto"}}>
            <View key={tab}/>
          </div>
        </div>
      </div>
    </>
  );
}
