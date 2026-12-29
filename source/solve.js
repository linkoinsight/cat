window.solve=(i,chunk=.18,beam=500)=>{const A=[[0,0,0],[1,0,0],[0,1,0],[1,0,1],[0,1,1],[0,0,1]];
 const l=L[i],sc=S=>{const c=S.cat;let left=0,d=1e9;l.fish.forEach((f,k)=>{if(!S.fish[k]){left++;d=Math.min(d,Math.abs(f[0]-c.x)+Math.abs(f[1]+60-c.y)*.8)}});if(l.big)return l.box-c.x-60*S.fish.filter(x=>x).length;if(!left)d=Math.abs(l.box-c.x);return left*3000+d};
 let B=[{S:fresh(i),p:null,a:0,s:0}];const n=Math.round(chunk*120);
 for(let k=0;k<900;k++){const M=new Map();for(const b of B)for(let a=0;a<6;a++){const S=JSON.parse(JSON.stringify(b.S)),I={l:A[a][0],r:A[a][1],j:A[a][2],d:0},ev=[];let bad=0;
   if(I.j&&S.cat.on)S.cat.held=0;
   for(let q=0;q<n;q++){step(S,I,1/120,ev);if(S.hearts<3){bad=1;break}if(S.mode=='win')break}
   if(bad)continue;const node={S,p:b,a,s:sc(S)};if(S.mode=='win'){let o=[],x=node;while(x.p){o.unshift(x.a);x=x.p}return{t:+S.t.toFixed(1),plan:o,fish:S.fish.filter(x=>x).length,of:l.fish.length}}
   const c=S.cat,key=[c.x/14|0,c.y/14|0,c.vx/110|0,c.vy/160|0,c.look,S.fish.join('')].join();const o=M.get(key);if(!o||o.s>node.s)M.set(key,node)}
  B=[...M.values()].sort((a,b)=>a.s-b.s);if(B.length>beam){const top=B.slice(0,beam*.6|0);const rest=B.slice(beam*.6|0);for(let z=0;z<beam*.4;z++)top.push(rest[Math.random()*rest.length|0]);B=top}
  if(!B.length)return{dead:k}}
 const b=B[0];return{fail:1,x:b.S.cat.x,y:b.S.cat.y,fish:b.S.fish.join('')}}
