const projects=[
['perf-kernels','Performance kernels','Systems','C++20','Four numerical kernels compare how cache blocking, OpenMP and AVX2 change performance. A roofline plot puts each result in context.','#dee6ff','#3a5bf5'],
['raft-kv','Raft key-value store','Systems','Go','A replicated database that keeps a log across nodes. Seeded tests simulate delayed messages, partitions and leader failures.','#fee6d6','#f37139'],
['mini-lsm','LSM storage engine','Systems','Rust','A write-ahead log, Bloom filters and a block cache support persistent key lookups. Crash tests check that acknowledged writes survive.','#d7eee6','#16876e'],
['cited-rag','Cited document search','Data & AI','Python','Search National Archives transcripts with BM25 and FAISS. Answers quote the source paragraph and include its exact character range.','#ede2fc','#9460d7'],
['log-sentinel','Log Sentinel','Security','Python','Compare login alerts from YAML rules and an Isolation Forest, then inspect the flagged events on a Streamlit timeline.','#fbe1e6','#de4667'],
['catalyst-radar','Catalyst Radar','Data & AI','Python','Track filings, company news and trading halts. Save events in SQLite, send Telegram alerts and replay them against historical prices.','#f6edc4','#d29a14'],
['AI-spam-detector','Offline spam detector','Data & AI','Python','Train a multinomial Naive Bayes classifier from CSV files and use TF-IDF features to classify email without an online service.','#e0ecfc','#3974cb'],
['bluetooth','Bluetooth transmissions','Security','Arduino','A two-board Arduino Uno prototype using HC-05 modules. The report covers wireless signals, message exchange and hardware setup.','#e4e6f9','#5451b9']
];
const git='https://github.com/abdoumenm-meriah/';
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function artwork(i,color){
 const dark='#172037';
 const shape=(d,fill='none',sw=1.6)=>'<path d="'+d+'" stroke="'+dark+'" fill="'+fill+'" stroke-width="'+sw+'"/>';
 function cube(x,y,s,h,c=color){
  return shape('M'+x+' '+y+'l'+s+' '+s/2+'v'+h+'l-'+s+' -'+s/2+'z',c)+shape('M'+(x+s)+' '+(y+s/2)+'l'+s+' -'+s/2+'v'+h+'l-'+s+' '+s/2+'z',dark)+shape('M'+x+' '+y+'l'+s+' -'+s/2+' '+s+' '+s/2+' -'+s+' '+s/2+'z','#ffffff')+shape('M'+(x+4)+' '+y+'l'+(s-4)+' -'+(s-4)/2+' '+(s-4)+' '+(s-4)/2+' -'+(s-4)+' '+(s-4)/2+'z',c,0);
 }
 const circ=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+dark+'" stroke-width="1.6"/>';
 let a='';
 if(i===0){
  a=repeat(8,j=>shape('M'+(88+j*27)+' 166v-12l40 -20M'+(63+j*27)+' 74l40 -20V44','none',1));
  for(let n=0;n<7;n++)for(let r=0;r<4;r++){let q=n-r;if(q<0||q>3)continue;
   let h=12+8*((r*5+q*7)%4)+(r===1&&q===1?35:0);a+=cube(156+(q-r)*27,89+n*13.5-h,24,h,(r+q)%3?color:'#94aaff')}
 }
 if(i===1){
  a=shape('M180 48 73 105 180 164 287 105Z M73 105H287 M180 48V164','none',2);
  for(const [x,y] of [[180,48],[73,105],[287,105],[180,164]])a+=cube(x-23,y-5,23,21,'#ffb489');
  a+=cube(142,80,38,35)+shape('M166 78l14 -7 14 7 -14 7z',"white");
 }
 if(i===2){
  a=repeat(3,j=>cube(99,137-34*j,81,18,['#94d9bf','#55b395',color][j])+repeat(4,z=>circ(115+z*9,155-34*j+z*4.5,2,'white')));
  a+=repeat(5,j=>shape('M'+(138+j*14)+' '+(56+j*7)+'l56 -28','none',1.25));
 }
 if(i===3){a=shape('M103 62l92 -28 28 107 -92 24z',color)+shape('M136 38h91l19 20v112H136z','white')+repeat(6,j=>shape('M149 '+(69+j*14)+'h78'));a+=circ(224,120,31,color)+circ(224,120,22,'white')+shape('M245 143l30 32 8 -8 -32 -30z',dark)}
 if(i===4){a=shape('M180 24Q215 51 252 52Q250 151 180 181Q110 151 108 52Q145 51 180 24Z',color)+shape('M180 39Q209 60 236 64Q231 140 180 165Q129 140 124 64Q151 60 180 39Z','white')+shape('M85 102H157l10 -25 17 51 12 -26h79','none',3)}
 if(i===5){a=circ(180,105,78,'white')+circ(180,105,55,color)+circ(180,105,32,'white')+shape('M180 105l14 -76Q234 36 250 71Z',color)+shape('M180 105l70 -34M180 15v180M90 105h180')+circ(218,86,6,dark)+circ(145,140,6,dark)}
 if(i===6){a=shape('M97 56H263V158H97z',color)+shape('M97 158l83 -65 83 65Z','#abc8f7')+shape('M97 56l83 66 83 -66Z','white')+circ(250,137,31,color)+shape('M237 124l26 26m0 -26 -26 26','none',5)}
 if(i===7){a=circ(180,104,75,color)+shape('M149 72l58 57 -29 25V53l29 25 -58 56','none',6)+shape('M84 67q-25 37 0 75 M68 54q-37 50 0 100 M276 67q25 37 0 75 M292 54q37 50 0 100','none',2)}
 return '<svg viewBox="0 0 360 205" aria-hidden="true"><defs><pattern id="grid'+i+'" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#111" opacity=".18"/></pattern></defs><rect width="360" height="205" fill="url(#grid'+i+')"/><g stroke-linejoin="round">'+a+'</g></svg>'
}
const cards=document.querySelector('#cards');
projects.forEach(([slug,title,group,tech,desc,bg,color],i)=>{
 const doc=slug==='bluetooth', file='files/'+slug+(doc?'.pdf':'.zip'),url=doc?file:git+slug;
 const card=document.createElement('article');
 card.className='card';card.dataset.group=group;
 const open='href="'+url+'" target="_blank" rel="noopener"';
 card.innerHTML='<a class="poster" aria-label="View '+title+'" style="background:'+bg+'" '+open+'>'+artwork(i,color)+'<span class="tech">'+tech+'</span></a><h3><a '+open+'>'+title+'</a></h3><p>'+desc+'</p><div class="cardlinks"><a '+open+'>'+icon(doc?'file':'gh')+(doc?'View PDF':'GitHub')+'</a><a href="'+file+'" download aria-label="Download '+title+'">'+icon(doc?'file':'zip')+(doc?'Download PDF':'Source ZIP')+'</a></div>';
 cards.append(card);
});
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 for(const card of cards.children)card.hidden=b.dataset.filter!=='All'&&card.dataset.group!==b.dataset.filter;
});
const nav=document.querySelector('nav'),menu=document.querySelector('.mobile');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const dialog=document.querySelector('dialog');
document.querySelector('#enlarge').onclick=()=>dialog.showModal();
document.querySelector('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
