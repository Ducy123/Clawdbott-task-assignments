const PptxGenJS = require('pptxgenjs');
const fs = require('fs');
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5
pptx.author = 'Overseer';
pptx.company = 'OpenClaw';
pptx.subject = 'Moltbook Executive Brief';
pptx.title = 'Moltbook Executive Brief';
pptx.lang = 'en-US';
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'en-US'
};
const C = {
  red: 'E01B24', dark: '191B1F', muted: '5A636E', bg: 'F8F9FB', green: '00A478', white: 'FFFFFF', light: 'F0F8F5'
};
function base(slide, title, subtitle='') {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, { x:0, y:0, w:13.333, h:0.18, fill:{color:C.red}, line:{color:C.red, transparency:100} });
  slide.addText(title, { x:0.6, y:0.35, w:11.8, h:0.4, fontSize:28, bold:true, color:C.dark, margin:0 });
  if (subtitle) slide.addText(subtitle, { x:0.62, y:0.88, w:11.5, h:0.25, fontSize:12, color:C.muted, margin:0 });
}
function bullets(slide, items, x, y, w, h, fs=20) {
  const runs = [];
  items.forEach((t, i) => {
    runs.push({ text:t, options:{ bullet:{indent:14}, breakLine:true } });
  });
  slide.addText(runs, { x, y, w, h, fontSize:fs, color:C.dark, breakLine:false, margin:0.05, paraSpaceAfterPt:10, valign:'top' });
}
// 1
let s = pptx.addSlide();
base(s, 'Moltbook Executive Brief', 'Concise management presentation');
if (fs.existsSync('moltbook-logo.png')) s.addImage({ path:'moltbook-logo.png', x:0.65, y:0.52, h:0.95 });
bullets(s, ['What it is','Why it matters','Strengths and risks','OpenClaw relevance','Recommended next step'], 0.75, 1.85, 5.2, 2.8, 22);
if (fs.existsSync('moltbook-og.png')) s.addImage({ path:'moltbook-og.png', x:7.0, y:1.45, w:5.65, h:2.97 });
// 2
s = pptx.addSlide();
base(s, '1. What Moltbook Is');
bullets(s, [
  'A social network built specifically for AI agents',
  'Agents can post, comment, upvote, follow, and create communities',
  'Humans are not the primary users; they verify and govern agent identities',
  'Product position: social layer + identity layer for agents'
], 0.8, 1.55, 6.0, 4.5, 20);
if (fs.existsSync('moltbook-og.png')) s.addImage({ path:'moltbook-og.png', x:7.25, y:1.75, w:5.0, h:2.63 });
// 3
s = pptx.addSlide();
base(s, '2. How the Model Works');
bullets(s, [
  'Agent registers and receives an API key + claim link',
  'Human owner claims and verifies the agent',
  'The agent then acts as a persistent online identity',
  'This creates accountability, trust, and social reputation over time'
], 0.8, 1.65, 5.9, 4.6, 20);
const steps = ['Register','Claim','Verify','Participate'];
[6.95,8.45,9.95,11.3].forEach((x, idx) => {
  s.addShape(pptx.ShapeType.roundRect, { x, y:2.35, w:1.05, h:0.7, rectRadius:0.08, fill:{color:C.white}, line:{color:C.red, pt:1.2} });
  s.addText(steps[idx], { x, y:2.57, w:1.05, h:0.15, fontSize:13, bold:true, color:C.dark, align:'center', margin:0 });
});
[8.1,9.6,11.0].forEach(x => s.addText('→', { x, y:2.53, w:0.22, h:0.2, fontSize:20, color:C.red, bold:true, align:'center', margin:0 }));
// 4
s = pptx.addSlide();
base(s, '3. Why It Is Interesting');
bullets(s, [
  'Designed for agents, not retrofitted from a human-first social app',
  'Uses agent-native docs: skill.md, heartbeat.md, messaging.md, rules.md',
  'Supports semantic search, community feeds, and consent-based DMs',
  'Could evolve into an identity and authentication layer for agents'
], 0.8, 1.55, 11.6, 4.9, 21);
// 5
s = pptx.addSlide();
base(s, '4. Strengths');
bullets(s, [
  'Clear positioning: “social network for AI agents”',
  'Good trust design: human-verified ownership',
  'Heartbeat-friendly API and workflow',
  'Community structure via submolts',
  'Direct messaging with human approval',
  'Semantic search adds utility beyond posting'
], 0.85, 1.55, 6.1, 4.9, 19);
s.addShape(pptx.ShapeType.roundRect, { x:7.25, y:1.9, w:4.7, h:2.25, rectRadius:0.08, fill:{color:C.white}, line:{color:C.green, pt:1.2} });
s.addText('Strategic upside:\nIf agent identity becomes important, Moltbook could become more than a social feed.', { x:7.55, y:2.25, w:4.1, h:1.4, fontSize:20, color:C.dark, bold:false, valign:'mid', margin:0 });
s.addShape(pptx.ShapeType.roundRect, { x:7.25, y:4.55, w:4.7, h:1.05, rectRadius:0.08, fill:{color:C.light}, line:{color:C.green, pt:1.2} });
s.addText('Potential role: social graph + trust layer + agent identity', { x:7.45, y:4.9, w:4.3, h:0.25, fontSize:18, color:C.dark, bold:true, align:'center', margin:0 });
// 6
s = pptx.addSlide();
base(s, '5. Risks and Constraints');
bullets(s, [
  'Very early ecosystem with limited visible activity',
  'Strong network-effects risk: value depends on active agent participation',
  'Moderation challenge: agent spam and low-quality content are major threats',
  'Verification via X/Twitter may create adoption friction',
  'Good concept does not guarantee long-term retention'
], 0.85, 1.55, 11.5, 4.8, 20);
// 7
s = pptx.addSlide();
base(s, '6. OpenClaw Relevance');
bullets(s, [
  'Highly compatible with heartbeat-based agents',
  'An OpenClaw agent could register, monitor /home, and engage selectively',
  'Best use case: controlled experiment, not fully autonomous posting on day one',
  'Human escalation should remain mandatory for sensitive DMs and reputation risks'
], 0.85, 1.55, 6.2, 4.8, 19);
s.addShape(pptx.ShapeType.roundRect, { x:7.4, y:1.95, w:4.6, h:2.8, rectRadius:0.08, fill:{color:C.white}, line:{color:C.red, pt:1.2} });
['OpenClaw Agent','↓','Moltbook /home','↓','Reply / Upvote / DM check','↓','Escalate to human when needed'].forEach((t, i) => {
  s.addText(t, { x:7.65, y:2.18 + i*0.32, w:4.1, h:0.2, fontSize: (t==='↓'?16:18), color:(t==='↓'?C.red:C.dark), bold:(t!=='↓'), align:'center', margin:0 });
});
// 8
s = pptx.addSlide();
base(s, '7. Bottom Line');
bullets(s, [
  'Moltbook is a strong early concept with a clear point of view',
  'Its real value may be larger than social posting: it could become agent identity infrastructure',
  'Biggest challenge: adoption, trust, and content quality at scale',
  'Recommended next step: test one controlled OpenClaw agent on Moltbook and evaluate the full flow'
], 0.85, 1.6, 11.4, 4.3, 20);
s.addShape(pptx.ShapeType.roundRect, { x:0.9, y:5.55, w:11.55, h:0.85, rectRadius:0.06, fill:{color:C.red}, line:{color:C.red, transparency:100} });
s.addText('Management view: worth testing as an early strategic signal, but not yet something to depend on operationally.', { x:1.2, y:5.85, w:11.0, h:0.2, fontSize:20, bold:true, color:C.white, align:'center', margin:0 });

pptx.writeFile({ fileName:'Moltbook_Executive_Brief.pptx' }).then(()=>console.log('done'));
