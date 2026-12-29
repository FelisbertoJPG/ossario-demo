const h="ossuarium-diario",I=160,L=45,v=12,E=new Set(["vento","balanca","acerto","som","sangra","ficha","cai","dor","corta","fala","recado","dispara","estala","ataca","acorda","avisa","ouro","corroi","semMana","negocio"]),r=[],s=[],d={},p={};let S=performance.now(),u=!1,m="";try{m=localStorage.getItem(h)??""}catch{}const g=()=>{const e=Math.floor((performance.now()-S)/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},i=(e,o="")=>{r.push(`${g()} ${e}${o===""?"":`: ${o}`}`),r.length>160&&r.shift()},c=(e,o)=>{d[e]!==o&&(d[e]=o,o!=null&&o!==""&&i(e,o))};function f(e,o){const t=performance.now();t-(p[e]??-1e9)<6e4||(p[e]=t,i("DEFEITO",`${e}, ${o}`),s.push({hora:g(),tipo:e,x:String(o).slice(0,700),antes:r.slice(-45)}),s.length>12&&s.splice(1,1),u=!0,b())}const j=()=>`Sessão de ${new Date(Date.now()-(performance.now()-S)).toLocaleString("pt-BR")}, ${g()} de jogo

${s.length?s.map(e=>`[${e.hora}] ${e.tipo}
${e.x}
O que veio antes:
  ${e.antes.join(`
  `)}`).join(`

`):"Nenhum defeito percebido."}`;function b(){if(u){u=!1;try{localStorage.setItem(h,j().slice(0,6e4))}catch{}}}const $=e=>e?.base??"-";function A(e,o,t){const a=e.vista?.j;if(!a)return;const n=a.d.equip,l=a.acao;c("lugar",e.m.lugar),c("armas",`${$(n.arma)} e ${$(n.escudo)}`),c("roupa",[n.elmo,n.peito,n.luvas,n.botas].map($).join(", ")),c("gráficos",`${o.qualidade}${t.nomeQ&&t.nomeQ!==o.qualidade?` (${t.nomeQ})`:""}`),l&&l.n!==d.n&&(d.n=l.n,i("golpe",l.nome)),c("estado",a.morto?"morto":a.voo?"derrubado":a.gira?"girando":a.finaliza?`finaliza ${a.finaliza.tipo}`:"")}const w=(e,o)=>{E.has(e.t)||e.j&&!o||i(e.t,[e.tipo,e.nome,e.h,e.q,e.n].filter(t=>typeof t=="string"||typeof t=="number").join(" "))},N=()=>`${r.length?`${j()}

As últimas linhas:
  ${r.join(`
  `)}`:"Nada nesta sessão."}${m?`

==== A última sessão com defeito, guardada antes ====
${m}`:""}`;for(const e of["error","warn"]){const o=console[e].bind(console);console[e]=(...t)=>{try{const a=t.map(n=>n?.stack??n?.message??String(n)).join(" ").slice(0,500);/texture|figura|modelo|shader|program|webgl|GLTF|NaN/i.test(a)?f(/texture|figura/i.test(a)?"textura":"desenho",a):i(e==="error"?"erro":"aviso",a.slice(0,160))}catch{}o(...t)}}export const diario={nota:i,defeito:f,olha:A,evento:w,texto:N,get defeitos(){return s}};addEventListener("error",e=>{e.message&&!/ResizeObserver/.test(e.message)&&f("erro do jogo",e.error?.stack??e.message)}),addEventListener("unhandledrejection",e=>{/^(Abort|NotAllowed)Error$/.test(e.reason?.name)||f("erro do jogo",e.reason?.stack??e.reason)});
