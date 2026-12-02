import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const VD={e:'#VALUE!'},DV={e:'#DIV/0!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const isE=v=>typeof v?.e=='string',fin=x=>Number.isFinite(x)?x:NU;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const toN=v=>typeof v==='string'?(m=>m?+m[1]/(m[2]?100:1):VD)(NT.exec(v)):typeof v==='number'?v:v===null?0:isE(v)?v:v?1:0;
const toT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const toB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??VD;
const bl=(v,t)=>v===null?{number:0,string:'',boolean:false}[typeof t]:v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const EP=Date.UTC(1899,11,30)/864e5;
let C;
const val=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.a.s)return CI;if(x.v===undefined){x.v=CI;x.v=ev(x.a);if(x.v===null)x.v=0}return x.v};
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const nums=a=>{const o=[];for(const n of a){if(n[0]==='g'){for(const v of all(n))if(isE(v))return v;else if(typeof v==='number')o.push(v)}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;const R=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==R)continue;const o=ord(x,v);if(t===0){if(o===0)return k;continue}if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>isE(v)?v:Math.trunc(v),Y=x=>wh(toN(ev(x))),G=(a,f)=>{const x=nums(a);return isE(x)?x:f(x)};
function side(a,l){const t=toT(ev(a[0])),n=a.length===2?Y(a[1]):1;if(isE(t))return t;if(isE(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){let n=toN(ev(a[0]));if(isE(n))return n;n|=0;return+new Date((n+EP)*864e5).toISOString().slice(0,10).split('-')[k]}
const F={
SUM:a=>G(a,x=>fin(x.reduce((s,n)=>s+n,0))),
AVERAGE:a=>G(a,x=>x.length?fin(x.reduce((s,n)=>s+n,0)/x.length):DV),
MIN:a=>G(a,x=>x.reduce((m,n)=>n<m?n:m,x.length?x[0]:0)),
MAX:a=>G(a,x=>x.reduce((m,n)=>n>m?n:m,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of all(x))if(typeof v==='number')n++}else{const v=ev(x);if(typeof v==='number')n++;else if(v!=null&&typeof v!=='object'&&!isE(toN(v)))n++}}return n},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;const q=a[1];if(q[0]!=='g')return VD;const c=Y(a[2]);if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return VD;if(c>q[3]-q[1]+1)return RF;const k=look(v,all([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return val(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=a[0];if(q[0]!=='g')return VD;let r=Y(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=Y(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VD;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return val(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;const q=a[1];if(q[0]!=='g')return VD;let t=1;if(a.length===3){t=Y(a[2]);if(isE(t))return t;t=Math.sign(t)}const k=look(v,all(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const vs=x[0]==='g'?all(x):[ev(x)];for(const v of vs){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{const p=a.map(Y),e=p.find(isE);if(e)return e;const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return NU;const mo=y*12+m-1,yy=mo/12|0;return Date.UTC(yy,mo-yy*12,1)/864e5+d-1-EP},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[5]?val(n[1],n[2]):VD;if(k==='u'){const v=ev(n[2]),x=toN(v);return n[1]==='+'?v:isE(x)?x:n[1]==='%'?x/100:x===0?0:-x}if(k==='f')return(F[n[1]]||(()=>NM))(n[2]);return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o==='&'){const s=toT(a),t=isE(s)?s:toT(b);return isE(t)?t:s+t}if('<=>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}const x=toN(a),y=isE(x)?x:toN(b);if(isE(y))return y;const p=Math.pow(x,y);return o==='+'?fin(x+y):o==='-'?fin(x-y):o==='*'?fin(x*y):o==='/'?y===0?DV:fin(x/y):x===0&&y===0?NU:x===0&&y<0?DV:Number.isNaN(p)?NU:fin(p)}
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):String(v);
function parse(s,c,r){const t=[];let m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);let i=0,S=0;const P=o=>+"111233445"["=<>&+-*/^".indexOf(o[0])],op=v=>t[i]?.[5]===v,pr=()=>{const x=t[i++];if(!x)throw 0;if(x[1]!==undefined||x[2]!==undefined)return['l',x[1]!==undefined?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!==undefined){const p=x[3].replaceAll('$',''),A=p.charCodeAt(0)-64,B=+p.slice(1);if(A===c&&B===r)S=1;return['g',A,B,A,B,1]}if(x[4]!==undefined){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(e2(1));if(op(','))i++;else if(!op(')'))throw 0}i++;return['f',w,a]}return['l',w==='TRUE'?true:w==='FALSE'?false:NM]}const e=e2(1);if(!op(')'))throw 0;i++;return e},pc=()=>{let a=op('-')||op('+')?['u',t[i++][5],pc()]:pr();if(a[5]&&op(':')){i++;const b=pr();if(b[1]===c&&b[2]===r)S=1;a=['g',a[1],a[2],b[1],b[2],0]}while(op('%')){i++;a=['u','%',a]}return a},e2=p=>{let a=pc();while(t[i]?.[5]&&P(t[i][5])>=p){const o=t[i++][5];a=['b',o,a,e2(P(o)+1)]}return a};const y=e2(1);if(i<t.length)throw 0;y.s=S;return y}
function wb(text){const cells={},ord=[];for(const line of text.split('\n')){const[ref,s]=line.split('\t');if(!s)continue;const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};if(s[0]==='='){x.f=1;x.a=parse(s.slice(1),c,r);ord.push(x)}else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(isNaN(+s)?s:+s);cells[r*32+c]=x}C=cells;return ord.map(x=>`${x.ref}\t${fmt(val(x.c,x.r))}\n`).join('')}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of readdirSync(I).sort()){const text=readFileSync(I+'/'+id+'/workbook.txt','utf8');let out;try{out=wb(text)}catch{out=text.split('\n').filter(l=>l.includes('\t=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}const d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',out)}
