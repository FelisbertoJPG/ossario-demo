import{VERSAO_INTEIRA as b}from"./versao.js";const h="ossuarium-diario",A=160,E=45,w=12,N=new Set(["vento","balanca","acerto","som","sangra","ficha","cai","dor","corta","fala","recado","dispara","estala","ataca","acorda","avisa","ouro","corroi","semMana","negocio"]),r=[],s=[],f={},p={};let j=performance.now(),u=!1,m="";try{m=localStorage.getItem(h)??""}catch{}const g=()=>{const e=Math.floor((performance.now()-j)/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},i=(e,o="")=>{r.push(`${g()} ${e}${o===""?"":`: ${o}`}`),r.length>A&&r.shift()},c=(e,o)=>{f[e]!==o&&(f[e]=o,o!=null&&o!==""&&i(e,o))};function d(e,o){const t=performance.now();t-(p[e]??-1e9)<6e4||(p[e]=t,i("DEFEITO",`${e}, ${o}`),s.push({hora:g(),tipo:e,x:String(o).slice(0,700),antes:r.slice(-E)}),s.length>w&&s.splice(1,1),u=!0,v())}const S=()=>`Sessão de ${new Date(Date.now()-(performance.now()-j)).toLocaleString("pt-BR")}, ${g()} de jogo, versão ${b}

${s.length?s.map(e=>`[${e.hora}] ${e.tipo}
${e.x}
O que veio antes:
  ${e.antes.join(`
  `)}`).join(`

`):"Nenhum defeito percebido."}`;function v(){if(u){u=!1;try{localStorage.setItem(h,S().slice(0,6e4))}catch{}}}const $=e=>e?.base??"-";function I(e,o,t){const a=e.vista?.j;if(!a)return;const n=a.d.equip,l=a.acao;c("lugar",e.m.lugar),c("armas",`${$(n.arma)} e ${$(n.escudo)}`),c("roupa",[n.elmo,n.peito,n.luvas,n.botas].map($).join(", ")),c("gráficos",`${o.qualidade}${t.nomeQ&&t.nomeQ!==o.qualidade?` (${t.nomeQ})`:""}`),l&&l.n!==f.n&&(f.n=l.n,i("golpe",l.nome)),c("estado",a.morto?"morto":a.voo?"derrubado":a.gira?"girando":a.finaliza?`finaliza ${a.finaliza.tipo}`:"")}const L=(e,o)=>{N.has(e.t)||e.j&&!o||i(e.t,[e.tipo,e.nome,e.h,e.q,e.n].filter(t=>typeof t=="string"||typeof t=="number").join(" "))},O=()=>`${r.length?`${S()}

As últimas linhas:
  ${r.join(`
  `)}`:"Nada nesta sessão."}${m?`

==== A última sessão com defeito, guardada antes ====
${m}`:""}`;for(const e of["error","warn"]){const o=console[e].bind(console);console[e]=(...t)=>{try{const a=t.map(n=>n?.stack??n?.message??String(n)).join(" ").slice(0,500);/texture|figura|modelo|shader|program|webgl|GLTF|NaN/i.test(a)?d(/texture|figura/i.test(a)?"textura":"desenho",a):i(e==="error"?"erro":"aviso",a.slice(0,160))}catch{}o(...t)}}export const diario={nota:i,defeito:d,olha:I,evento:L,texto:O,get defeitos(){return s}};addEventListener("error",e=>{e.message&&!/ResizeObserver/.test(e.message)&&d("erro do jogo",e.error?.stack??e.message)}),addEventListener("unhandledrejection",e=>{/^(Abort|NotAllowed)Error$/.test(e.reason?.name)||d("erro do jogo",e.reason?.stack??e.reason)});
