/* Daily Spark: original, scale-independent practice illustrations. */
function renderPractical(data){
  const wrap=el('figure','practical-figure');
  if(data.kind==='budget'){
    wrap.append(el('figcaption','','Practice budget • fictional figures'));
    const table=el('table','budget-sheet');
    const body=el('tbody','');
    for(const [name,value] of data.lines){const tr=el('tr',''),th=el('th','',name);th.scope='row';tr.append(th,el('td','',value));body.append(tr);}
    table.append(body);wrap.append(table);return wrap;
  }
  const {unit,div,start,end,length}=data,ns='http://www.w3.org/2000/svg';
  wrap.append(el('figcaption','',unit==='cm'?'Metric ruler • centimeters and millimeters':'Customary ruler • fractional inches'));
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 640 165');svg.setAttribute('role','img');
  const describe=n=>`${Math.floor(n/div)} whole ${unit==='cm'?'centimeters':'inches'} and ${n%div} small ticks`;
  svg.setAttribute('aria-label',`Ruler with ${div} small divisions per ${unit==='cm'?'centimeter':'inch'}. Left arrow at ${describe(start)}; right arrow at ${describe(end)}.`);
  function node(tag,attrs,t){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(t!==undefined)n.textContent=t;svg.append(n);return n;}
  const x=n=>32+n/(length*div)*576;
  node('rect',{x:16,y:47,width:608,height:102,rx:9,fill:'#fff2ce',stroke:'#9e8156','stroke-width':1.5});
  for(let i=0;i<=length*div;i++){
    const major=i%div===0;const tick=major?38:unit==='cm'?(i%5===0?27:15):(i%(div/2)===0?29:i%(div/4)===0?22: i%(div/8)===0?17:12);
    node('line',{x1:x(i),y1:48,x2:x(i),y2:48+tick,stroke:'#293b46','stroke-width':major?2:1.4});
    if(major)node('text',{x:x(i),y:106,'text-anchor':'middle','font-size':17,'font-weight':700,fill:'#293b46'},String(i/div));
  }
  node('text',{x:320,y:138,'text-anchor':'middle','font-size':15,fill:'#604b32'},unit==='cm'?'CENTIMETERS':'INCHES');
  node('line',{x1:x(start),y1:24,x2:x(end),y2:24,stroke:'#1564a2','stroke-width':8,'stroke-linecap':'round'});
  for(const n of [start,end]){node('line',{x1:x(n),y1:24,x2:x(n),y2:45,stroke:'#1564a2','stroke-width':2.5});node('path',{d:`M${x(n)-5} 39 L${x(n)} 47 L${x(n)+5} 39 Z`,fill:'#1564a2'});}
  wrap.append(svg);
  const details=el('details','ruler-description');details.append(el('summary','','Read marker positions as text'),el('p','',`Left: ${describe(start)}. Right: ${describe(end)}. There are ${div} small divisions per whole unit.`));wrap.append(details);
  wrap.append(el('p','graph-note','Illustration is not physically to scale on your screen. Read the tick marks.'));
  return wrap;
}
