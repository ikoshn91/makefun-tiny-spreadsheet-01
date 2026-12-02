import *as fs from'node:fs';
let D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},W={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},X=v=>v?.e!=null,m;
let yn=v=>typeof v=='number',ys=v=>typeof v=='string',yb=v=>typeof v=='boolean',Q=c=>String.fromCharCode(65+c),L=Math.floor,E0=[0,'',false];
function N(v){return v==null?0:yn(v)?v:yb(v)?v?1:0:X(v)?v:(m=/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%)?$/.exec(v.trim()))?parseFloat(m[1])*(m[4]?.01:1):V}
function T(v){return v==null?'':ys(v)?v:yb(v)?v?'TRUE':'FALSE':X(v)?v:String(+v.toPrecision(15))}
function B(v){return yb(v)?v:v==null?false:yn(v)?!!v:X(v)?v:(m=v.toLowerCase())=='true'?true:m=='false'?false:V}
function I(v){let n=N(v);return X(n)?n:Math.trunc(n)}
function rk(v){return yn(v)?0:ys(v)?1:2}
function Cp(a,b){if(a==null)a=E0[rk(b)];if(b==null)b=E0[rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==2)return a-b;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
let s='',i=0;
function sp(){while(s[i]==' ')i++}
function wd(){let a=i;while(i<s.length&&/[\w$]/.test(s[i]))i++;return s.slice(a,i)}
function RC(f){let c=f.charCodeAt(0)-65,r=+f.slice(1);return[c,r,c,r]}
function bn(o,l,r){return()=>{let a=l(),b=r();if(X(a))return a;if(X(b))return b;if(o=='&')return T(a)+T(b);let d=Cp(a,b);if(o[0]=='='||o[0]=='<'||o[0]=='>')return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];let x=N(a);if(X(x))return x;let y=N(b);if(X(y))return y;if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;let z=x**y;return isFinite(z)?z:U}if(o=='/'&&y==0)return D;let z={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o];return isFinite(z)?z:U}}
function un(o,x){return()=>{let v=N(x());return X(v)?v:o=='-'?-v:v/100}}
let OS=['&','+-','*/','^'];
function Lv(l){let x=l>3?Un():Lv(l+1);for(;;){sp();let o=l?(OS[l-1].includes(s[i])?s[i]:''):((m=/^(<>|[<>=]=?)/.exec(s.slice(i)))?m[0]:'');if(!o)break;i+=o.length;x=bn(o,x,l>3?Un():Lv(l+1))}return x}
function Un(){sp();let c=s[i];if(c=='-'||c=='+'){i++;let x=Un();return c=='-'?un('-',x):x}return Pf()}
function Pf(){let x=Pr();for(sp();s[i]=='%';sp()){i++;x=un('%',x)}return x}
function Pr(){sp();let c=s[i];if(c=='('){i++;let x=Lv(0);sp();i++;return x}if(c=='"'){i++;let m=/^((?:""|[^"])*)"/.exec(s.slice(i));i+=m[0].length;let v=m[1].replace(/""/g,'"');return()=>v}if(c>='0'&&c<='9'){let a=i;while(s[i]>='0'&&s[i]<='9'||s[i]=='.')i++;let v=+s.slice(a,i);return()=>v}if(c&&/[\w$]/.test(c)){let w=wd();if(w=='TRUE')return()=>true;if(w=='FALSE')return()=>false;w=w.replace(/\$/g,'');if(/^[A-Z]\d+$/.test(w)){let q=RC(w);sp();if(s[i]==':'){i++;sp();let b=RC(wd().replace(/\$/g,''));q[2]=b[0],q[3]=b[1];let f=()=>V;f.k=q;return f}let f=()=>G(w);f.k=q;return f}sp();if(s[i]=='('){i++;let g=[];sp();if(s[i]!=')'){for(;;){g.push(Lv(0));sp();if(s[i]!=',')break;i++}}sp();i++;return()=>F(w.toUpperCase(),g)}}return()=>W}
function RA(n){let k=n.k;if(!k)return null;let o=[];for(let r=k[1];r<=k[3];r++)for(let c=k[0];c<=k[2];c++)o.push(G(Q(c)+r));return o}
function VS(n){let c=RA(n);return c!==null?c:[n()]}
function LK(v,l,t){let z=-1;for(let i=0;i<l.length;i++){let u=l[i];if(u==null||X(u)||rk(u)!=rk(v))continue;let c=Cp(u,v);if(!c&&!t)return i;if(t){if(t==1?c>0:c<0)break;z=i}}return z}
function AGG(g,mo){if(!g.length)return V;let s=0,c=0,m=mo==2?Infinity:-Infinity;for(let n of g){let f=!!n.k;for(let v of VS(n)){if(X(v))return v;let x=f?v:N(v);if(X(x))return x;if(yn(x)){s+=x;c++;if(mo>1&&(mo==2?x<m:x>m))m=x}}}if(mo<2&&!isFinite(s))return U;if(mo==1)return c?s/c:D;if(mo>1)return c?m:0;return s}
function CNT(g){if(!g.length)return V;let c=0;for(let n of g){let f=!!n.k;for(let v of VS(n)){if(f){if(yn(v))c++}else{if(X(v))continue;if(yn(v)||yb(v))c++;else if(ys(v)&&N(v)!=V)c++}}}return c}
function CCT(g){if(!g.length)return V;let o='';for(let n of g)for(let v of VS(n)){if(X(v))return v;o+=T(v)}return o}
function YMD(g,k){if(g.length!=1)return V;let q=N(g[0]());if(X(q))return q;q=L(q);if(q<61||q>2958465)return U;let d=new Date((q-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function LR(g,left){if(g.length<1||g.length>2)return V;let q=T(g[0]());if(X(q))return q;let n=g.length>1?I(g[1]()):1;if(X(n))return n;if(n<0)return V;return left?q.slice(0,n):q.slice(q.length-n)}
const H={SUM:g=>AGG(g,0),AVERAGE:g=>AGG(g,1),MIN:g=>AGG(g,2),MAX:g=>AGG(g,3),COUNT:CNT,CONCAT:CCT,
IF:g=>{if(g.length<2||g.length>3)return V;let b=B(g[0]());if(X(b))return b;return b?g[1]():g.length>2?g[2]():false},
VLOOKUP:g=>{if(g.length<3||g.length>4)return V;let v=g[0]();if(X(v))return v;if(v==null)return A;let q=g[1].k;if(!q)return V;let col=I(g[2]());if(X(col))return col;let ap=g.length>3?B(g[3]()):true;if(X(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;let l=RA({k:[q[0],q[1],q[0],q[3]]});let p=LK(v,l,ap?1:0);if(p<0)return A;return G(Q(q[0]+col-1)+(q[1]+p))},
INDEX:g=>{if(g.length<2||g.length>3)return V;let q=g[0].k;if(!q)return V;let r=I(g[1]());if(X(r))return r;let c=g.length>2?I(g[2]()):0;if(X(c))return c;if(g.length==2)q[3]==q[1]&&q[2]>q[0]?(c=r,r=1):c=1;if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return G(Q(q[0]+c-1)+(q[1]+r-1))},
MATCH:g=>{if(g.length<2||g.length>3)return V;let v=g[0]();if(X(v))return v;if(v==null)return A;let q=g[1].k;if(!q)return V;let t=g.length>2?I(g[2]()):1;if(X(t))return t;t=t>0?1:t<0?-1:0;if(q[2]>q[0]&&q[3]>q[1])return A;let p=LK(v,RA(g[1]),t);return p<0?A:p+1},
LEFT:g=>LR(g,1),RIGHT:g=>LR(g,0),LEN:g=>{if(g.length!=1)return V;let q=T(g[0]());return X(q)?q:q.length},
DATE:g=>{if(g.length!=3)return V;let y=I(g[0]());if(X(y))return y;let m=I(g[1]());if(X(m))return m;let d=I(g[2]());if(X(d))return d;if(y<1900||y>9999)return U;let q=L(Date.UTC(y,m-1,d)/864e5)+25569;return q<61||q>2958465?U:q},
YEAR:g=>YMD(g,0),MONTH:g=>YMD(g,1),DAY:g=>YMD(g,2)};
function F(f,g){let h=H[f];return h?h(g):W}
let Fm={},Vm={},Mm={};
function G(ref){return Fm[ref]?Z(ref):ref in Vm?Vm[ref]:null}
function Z(ref){if(ref in Mm)return Mm[ref];Mm[ref]=C;return Mm[ref]=Fm[ref]()}
function fmt(v){return v==null?'0':yn(v)?v+'':ys(v)?JSON.stringify(v):yb(v)?v?'TRUE':'FALSE':v.e}
let{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OT='/output'}=process.env;
for(let id of fs.readdirSync(IN)){let lines=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n');Fm={};Vm={};Mm={};for(let l of lines){if(!l)continue;let[ref,ct]=l.split('\t');if(ct[0]=='='){s=ct.slice(1);i=0;Fm[ref]=Lv(0)}else Vm[ref]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}let o='';for(let ref in Fm)o+=ref+'\t'+fmt(Z(ref))+'\n';let p=OT+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',o)}
