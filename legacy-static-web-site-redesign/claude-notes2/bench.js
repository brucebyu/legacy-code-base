const fs=require('fs'),zlib=require('zlib');
const dir=process.argv[2];
const src=fs.readFileSync(dir+'/assets/js/search.js','utf8').split('\n');
const s=src.findIndex(l=>l.includes('---- matching')),e=src.findIndex(l=>l.includes('---- places'));
const norm=s2=>String(s2||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
const code=src.slice(s,e).join('\n')+';return {parse,hits,has};';
const M=new Function('norm',code)(norm);
global.window={};eval(fs.readFileSync(dir+'/assets/data/search-index.js','utf8'));const Y=window.YVL;
const base=Y.items;
for(const mult of [1,5,10,25,50,100]){
  const items=[];for(let i=0;i<mult;i++)for(const it of base)items.push(Object.assign({},it,{n:it.n+(i?' '+i:''),h:'orgs/x'+i+'.html'}));
  const json=JSON.stringify(items);
  let t=performance.now();const parsed=JSON.parse(json);const tParse=performance.now()-t;
  t=performance.now();const recs=parsed.map(it=>({it,name:' '+norm(it.n),all:' '+norm([it.n,it.k,it.m||'',(it.f||[]).join(' ')].join(' '))}));const tPrep=performance.now()-t;
  const qs=['oat milk','tofu','vancouver bakery','chocolate','cheese','b12','shoes','x'];
  t=performance.now();let n=0;for(const q of qs){const terms=M.parse(q);n+=recs.filter(r=>M.hits(r.all,terms)).length;}const tQ=(performance.now()-t)/qs.length;
  console.log(`${(items.length).toString().padStart(7)} items | raw ${(json.length/1e6).toFixed(1)} MB, brotli ${(zlib.brotliCompressSync(json,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}}).length/1e6).toFixed(2)} MB | parse ${tParse.toFixed(0)} ms | prepare ${tPrep.toFixed(0)} ms | one search ${tQ.toFixed(1)} ms`);
}
