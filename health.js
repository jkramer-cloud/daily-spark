/* Original simplified teaching diagrams. Front/back regions, not clinical illustrations. */
function renderHealth(v){
 const box=el('figure','health-figure');
 const muscle=v.kind==='muscle';
 const back=['triceps','hamstrings','traps','glutes','calves','lats'].includes(v.region);
 const side=back?'Back view':'Front view';
 box.append(el('figcaption','',muscle?'Muscle region • '+side:'Organ location • Front view'));
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 260 430');svg.setAttribute('role','img');svg.setAttribute('aria-label',(muscle?side+' with a highlighted muscle region.':'Front view with a highlighted organ location.')+' Use the question and hint for the associated function.');
 function node(tag,attrs){const n=document.createElementNS(svg.namespaceURI,tag);Object.entries(attrs).forEach(([k,val])=>n.setAttribute(k,val));svg.append(n);return n;}
 const outline='#8496a6', fill='#e4eaf0', muted='#c7d2dd', active='#b34443', organ='#a84651';
 const path=(d,c=fill,stroke=outline,w=1.6)=>node('path',{d,fill:c,stroke,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'});
 const ellipse=(cx,cy,rx,ry,c=fill,stroke=outline)=>node('ellipse',{cx,cy,rx,ry,fill:c,stroke,'stroke-width':1.6});
 ellipse(130,37,25,30);
 path('M116 62 L115 76 Q98 80 85 91 Q69 104 65 132 L50 205 Q47 218 52 234 L62 247 Q69 248 72 237 L78 219 L87 163 L94 133 L91 190 Q87 217 94 242 L103 293 L104 344 L99 394 L92 408 Q92 414 103 414 L122 411 L127 395 L130 303 L133 395 L138 411 L157 414 Q168 414 168 408 L161 394 L156 344 L157 293 L166 242 Q173 217 169 190 L166 133 L173 163 L182 219 L188 237 Q191 248 198 247 L208 234 Q213 218 210 205 L195 132 Q191 104 175 91 Q162 80 145 76 L144 62 Z');
 if(muscle){
  const shapes={
   biceps:['M84 114 Q96 112 94 134 L83 166 Q76 175 74 160 L76 139 Q79 121 84 114Z','M176 114 Q164 112 166 134 L177 166 Q184 175 186 160 L184 139 Q181 121 176 114Z'],
   triceps:['M84 110 Q97 114 93 136 L82 171 Q71 178 72 159 L76 130Z','M176 110 Q163 114 167 136 L178 171 Q189 178 188 159 L184 130Z'],
   deltoid:['M92 87 Q76 90 72 111 L84 129 L96 111 Z','M168 87 Q184 90 188 111 L176 129 L164 111 Z'],
   pecs:['M99 91 L126 96 L126 130 Q106 136 95 117Z','M161 91 L134 96 L134 130 Q154 136 165 117Z'],
   abs:['M116 133 L128 134 L128 191 L115 185 Q109 163 116 133Z','M144 133 L132 134 L132 191 L145 185 Q151 163 144 133Z'],
   obliques:['M98 133 L111 143 L110 190 L96 205 Q91 183 98 133Z','M162 133 L149 143 L150 190 L164 205 Q169 183 162 133Z'],
   quads:['M102 225 Q115 209 124 234 L125 283 Q116 304 108 284 L101 252Z','M158 225 Q145 209 136 234 L135 283 Q144 304 152 284 L159 252Z'],
   hamstrings:['M102 232 Q114 221 123 240 L125 282 L118 300 L108 285Z','M158 232 Q146 221 137 240 L135 282 L142 300 L152 285Z'],
   tibialis:['M113 305 L123 309 L120 362 L114 386 L110 360Z','M147 305 L137 309 L140 362 L146 386 L150 360Z'],
   calves:['M108 307 Q126 300 126 326 Q123 350 116 359 Q103 349 105 329Z','M152 307 Q134 300 134 326 Q137 350 144 359 Q157 349 155 329Z'],
   traps:['M130 75 L94 94 L111 126 L130 158 L149 126 L166 94Z'],
   lats:['M98 117 Q111 131 127 150 L127 193 L98 173 Z','M162 117 Q149 131 133 150 L133 193 L162 173 Z'],
   glutes:['M99 193 Q109 186 128 201 L128 231 Q109 245 99 225Z','M161 193 Q151 186 132 201 L132 231 Q151 245 161 225Z']
  };
  const regions=back?['deltoid','triceps','traps','lats','glutes','hamstrings','calves']:['deltoid','biceps','pecs','abs','obliques','quads','tibialis'];
  for(const k of regions)if(k!==v.region)for(const d of shapes[k])path(d,muted,'#b4c1ce',1.1);
  for(const d of shapes[v.region]||[])path(d,active,'#772f35',2.2);
  if(v.region==='abs')for(const y of [148,164,178])node('line',{x1:113,y1:y,x2:147,y2:y,stroke:'#f4c7c3','stroke-width':1.7});
 }else{
  // Anatomical right is the viewer's left. Layout intentionally schematic, not to scale.
  const regions={brain:['M108 35 Q105 17 121 14 Q134 8 145 19 Q156 22 152 39 Q158 49 145 53 L116 53 Q105 49 108 35Z'],thyroid:['M124 71 Q110 63 111 78 Q113 87 124 80 L136 80 Q147 87 149 78 Q150 63 136 71Z'],lungs:['M125 94 Q114 89 101 104 Q92 117 94 144 Q100 151 122 145 L125 116Z','M135 94 Q146 89 159 104 Q168 117 166 144 Q160 151 138 145 L135 116Z'],heart:['M131 120 Q120 108 115 124 Q111 137 140 152 Q156 133 146 122 Q140 114 131 120Z'],esophagus:['M128 62 L132 62 L133 153 L141 160 L137 165 L127 155Z'],diaphragm:['M93 151 Q110 139 130 150 Q150 139 167 151 L166 157 Q147 146 130 157 Q113 146 94 157Z'],liver:['M95 155 Q115 149 143 158 L139 174 Q120 181 96 171Z'],stomach:['M143 156 Q158 147 164 166 Q171 182 154 190 Q142 193 138 181 Q148 175 143 156Z'],gallbladder:['M117 171 Q123 165 126 174 L125 181 Q119 188 116 179Z'],pancreas:['M123 181 Q146 174 162 180 L157 185 L129 189 L119 185Z'],spleen:['M163 161 Q172 166 168 180 Q162 185 158 176Z'],kidneys:['M107 172 Q94 167 94 184 Q97 199 107 192 Q113 187 106 181Z','M153 169 Q166 164 166 181 Q163 196 153 189 Q147 184 154 178Z'],ureters:['M105 190 L109 203 L121 226 L124 224 L113 201 L108 188Z','M155 187 L151 202 L139 226 L136 224 L147 200 L152 186Z'],small:['M112 193 Q145 187 150 197 L150 215 Q138 225 111 218 L108 208 Q105 198 112 193Z'],large:['M101 221 L101 190 Q102 184 111 184 L151 184 Q159 184 159 193 L159 221 L145 232 L140 226 L152 218 L152 192 L109 192 L109 221Z'],bladder:['M118 225 Q130 219 142 225 L140 238 Q130 248 120 238Z']};
  // Show the target in isolation to avoid implying visible kidneys behind anterior organs.
  for(const d of regions[v.region]||[])path(d,organ,'#722c3b',2);
  if(v.region==='small')for(const y of [199,207,215])path(`M115 ${y} Q130 ${y-7} 144 ${y}`, 'none','#f6d8d6',2);
 }
 box.append(svg,el('p','health-note',muscle?'Highlighted regions are approximate surface locations; deep muscle layers are not shown.':'Schematic location only • not to scale. Other organs are omitted for clarity.'));
 return box;
}
