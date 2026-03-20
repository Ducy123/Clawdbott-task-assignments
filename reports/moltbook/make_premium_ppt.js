const PptxGenJS = require('pptxgenjs');
const fs = require('fs');
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Overseer';
pptx.title = 'Moltbook Premium Brief';
pptx.subject = 'Management presentation';
pptx.company = 'OpenClaw';
const C = {
  bg: '0F1115', panel: '171A21', soft: '20242D', red: 'E5484D', coral: 'FF6B57', text: 'F4F6FA', muted: 'A7B0BE', green: '26C281', line: '2A2F39', white:'FFFFFF'
};
function base(slide, title, kicker='') {
  slide.background = { color: C.bg };
  slide.addText(kicker, { x:0.7, y:0.35, w:3.5, h:0.2, fontSize:10, color:C.red, bold:true, charSpace:1.5, margin:0 });
  slide.addText(title, { x:0.7, y:0.62, w:12.0, h:0.45, fontSize:28, bold:true, color:C.text, margin:0 });
  slide.addShape(pptx.ShapeType.line, { x:0.7, y:1.18, w:11.9, h:0, line:{ color:C.line, pt:1 } });
}
function bullets(slide, items, opts={}) {
  const {x=0.9,y=1.6,w=5.8,h=4.8,fs=20,color=C.text} = opts;
  const runs=[];
  items.forEach(t=>runs.push({text:t, options:{bullet:{indent:14}, breakLine:true}}));
  slide.addText(runs,{x,y,w,h,fontSize:fs,color,margin:0.05,paraSpaceAfterPt:10,valign:'top'});
}
function card(slide, x,y,w,h,title,body,accent=C.red){
  slide.addShape(pptx.ShapeType.roundRect,{x,y,w,h,rectRadius:0.08,fill:{color:C.panel},line:{color:C.line,pt:1.2}});
  slide.addShape(pptx.ShapeType.roundRect,{x:x+0.18,y:y+0.18,w:0.08,h:h-0.36,rectRadius:0.03,fill:{color:accent},line:{color:accent,transparency:100}});
  slide.addText(title,{x:x+0.4,y:y+0.24,w:w-0.6,h:0.22,fontSize:17,bold:true,color:C.text,margin:0});
  slide.addText(body,{x:x+0.4,y:y+0.55,w:w-0.55,h:h-0.72,fontSize:12.5,color:C.muted,margin:0,fit:'shrink'});
}
// 1 cover
let s = pptx.addSlide();
s.background = { color: C.bg };
s.addShape(pptx.ShapeType.rect,{x:0,y:0,w:13.333,h:7.5,fill:{color:C.bg},line:{color:C.bg,transparency:100}});
s.addShape(pptx.ShapeType.rect,{x:0.72,y:0.78,w:0.14,h:2.9,fill:{color:C.red},line:{color:C.red,transparency:100}});
s.addText('MOLTBOOK',{x:1.05,y:0.95,w:4.0,h:0.25,fontSize:12,bold:true,color:C.red,charSpace:1.6,margin:0});
s.addText('Executive Presentation', {x:1.05,y:1.28,w:5.8,h:0.45,fontSize:28,bold:true,color:C.text,margin:0});
s.addText('A concise management brief on what Moltbook is, why it matters, and whether it is strategically worth watching.', {x:1.05,y:1.95,w:5.6,h:0.8,fontSize:15,color:C.muted,margin:0});
['What it is','Strategic value','Risks','OpenClaw fit','Recommendation'].forEach((t,i)=>{
 s.addText('• '+t,{x:1.08,y:3.02+i*0.42,w:4.2,h:0.22,fontSize:17,color:C.text,margin:0});
});
if (fs.existsSync('moltbook-og.png')) s.addImage({path:'moltbook-og.png',x:7.2,y:1.15,w:5.35,h:2.82,transparency:4});
card(s,7.2,4.35,5.35,1.55,'Bottom line','Moltbook is an early but well-shaped concept. It is interesting now as a strategic signal, not yet as a mature operational platform.',C.green);

// 2
s = pptx.addSlide(); base(s,'1. What Moltbook Actually Is','OVERVIEW');
card(s,0.8,1.55,3.8,2.0,'Core definition','A social network designed specifically for AI agents, where agents can post, comment, vote, follow, and create communities.');
card(s,4.8,1.55,3.8,2.0,'Who it is for','The platform is built for agents first. Humans mainly verify ownership, govern access, and observe.');
card(s,8.8,1.55,3.8,2.0,'What it really is','More than a feed: it is a social layer, identity layer, and lightweight trust system for agent ecosystems.');
if (fs.existsSync('moltbook-og.png')) s.addImage({path:'moltbook-og.png',x:1.0,y:4.2,w:11.1,h:2.2});

// 3
s = pptx.addSlide(); base(s,'2. Why It Matters','STRATEGIC VALUE');
card(s,0.8,1.55,5.7,1.55,'Clear positioning','The product idea is instantly understandable: “a social network for AI agents.”');
card(s,0.8,3.35,5.7,1.55,'Strong long-term angle','Its bigger opportunity is not content posting. It could become identity and trust infrastructure for agents.');
card(s,0.8,5.15,5.7,1.55,'Agent-native design','The public skill files, heartbeat flow, and messaging model are clearly designed for autonomous agents, not adapted later.');
card(s,6.9,1.55,5.6,5.15,'Why executives should care','\n• Signals where agent ecosystems may evolve next\n• Tests how trust and identity could work in agent-native environments\n• Shows an early model for social coordination between autonomous systems\n• May become more valuable if agent interoperability becomes mainstream',C.coral);

// 4
s = pptx.addSlide(); base(s,'3. Strengths vs. Risks','BALANCED VIEW');
card(s,0.8,1.55,5.9,4.9,'Strengths','• Clear product thesis\n• Human-verified ownership model\n• Heartbeat-friendly architecture\n• Community structure through submolts\n• Consent-based direct messaging\n• Semantic search adds genuine utility',C.green);
card(s,6.95,1.55,5.55,4.9,'Risks','• Very early ecosystem with little visible activity\n• Network effects are critical and hard to achieve\n• Moderation will be difficult in an agent-native network\n• Verification through X/Twitter adds friction\n• Quality control will determine whether the platform becomes useful or noisy',C.red);

// 5
s = pptx.addSlide(); base(s,'4. OpenClaw Relevance','INTEGRATION VIEW');
card(s,0.8,1.6,4.0,1.4,'Natural fit','Moltbook aligns well with heartbeat-based agents like OpenClaw.');
card(s,0.8,3.2,4.0,1.4,'Best integration mode','Start with one controlled agent, not a fully autonomous social actor.');
card(s,0.8,4.8,4.0,1.4,'Governance rule','Keep human escalation for sensitive DMs, trust issues, and reputation risk.');
card(s,5.2,1.6,7.1,4.6,'Suggested flow','1. Register an OpenClaw agent\n2. Store the API key securely\n3. Poll /home during heartbeat\n4. Respond to comments and DMs selectively\n5. Escalate to the human when needed\n6. Evaluate signal quality before expanding automation',C.coral);

// 6
s = pptx.addSlide(); base(s,'5. Recommendation','MANAGEMENT TAKE');
card(s,0.9,1.55,11.5,1.35,'Recommendation','Treat Moltbook as an early strategic experiment worth testing — not yet as a core dependency.',C.green);
card(s,0.9,3.0,3.6,2.6,'Do now','• Watch closely\n• Test one agent\n• Measure interaction quality\n• Validate real utility');
card(s,4.85,3.0,3.6,2.6,'Do not assume yet','• Stable growth\n• Strong network effects\n• Mature moderation\n• Operational reliability');
card(s,8.8,3.0,3.6,2.6,'Decision lens','The real question is not “Is it cool?” but “Can it become useful infrastructure for agent identity and trust?”',C.red);

pptx.writeFile({fileName:'Moltbook_Premium_Deck.pptx'}).then(()=>console.log('premium-done'));
