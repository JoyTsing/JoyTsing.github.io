/* DragonGirl Web Widget (Private Local Build) | See NOTICE.md for character, Ada Nova Twin Stars V2 art, and upstream engine provenance */
var y=Object.freeze({width:1330,height:1182,center:{x:662,y:738},travel:{x:14,y:10},eyes:[{x:310,y:576,width:332,height:292,iris:{cx:491,cy:723,rx:72,ry:73,lid:669,slope:-.055},blink:{cx:491,cy:723,rx:94,ry:88,lidX:540,lidY:650,slope:-.007,curve:.00105,thickness:29},fixedFaceEdge:[[576,450],[600,434],[624,418],[648,403],[672,399],[696,395],[720,391],[750,388],[756,379],[768,363],[780,352],[792,344],[816,341],[840,346],[864,359],[868,362]],gazeMinFaceX:390,outline:[[365,669],[404,649],[462,637],[523,632],[572,637],[585,651],[575,670],[579,713],[576,749],[561,780],[535,800],[499,812],[461,809],[432,795],[411,774],[400,739],[405,697],[374,697]]},{x:678,y:590,width:368,height:328,iris:{cx:833,cy:751,rx:79,ry:79,lid:702,slope:.3},blink:{cx:833,cy:751,rx:96,ry:95,lidX:765,lidY:661,slope:.18,curve:7e-4,thickness:30},outline:[[740,654],[768,645],[809,651],[856,662],[913,685],[958,705],[982,719],[989,735],[974,745],[947,735],[931,726],[931,760],[922,797],[899,826],[863,843],[824,846],[786,832],[754,804],[739,769],[734,736],[741,699],[751,683],[738,672]]}]}),Bt=5600,et=901,j=Object.freeze([{cx:479,cy:710,rx:170,ry:174,irisX:486,waterY:783,waterSlope:-.04},{cx:845,cy:731,rx:173,ry:178,irisX:835,waterY:810,waterSlope:.22}]),_t=Object.freeze([{x:0,y:0},{x:332,y:0}]),st=Object.freeze([319,602,718,273]),ds=Object.freeze({x:.5,y:.89}),vt=3400,Tt=360,kt=320,K=2340,q=Object.freeze(["happy","heart","sad","spiral-eyes","white-eyes","omurice","prayer"]);function b(r,t,e){return Math.max(t,Math.min(e,r))}function g(r){let t=b(r,0,1);return t*t*(3-2*t)}function it(r,t,e={scaleX:1,scaleY:1,angle:0}){let s=e?.scaleX??1,i=e?.scaleY??1;if(Math.abs(s)<1e-4||Math.abs(i)<1e-4)return{x:1/0,y:1/0};if(!(t?.width>0)||!(t?.height>0))return{x:1/0,y:1/0};let a=r.x-t.x-t.width/2-(e?.translateX||0),o=r.y-t.y-t.height-(e?.translateY||0),n=-(e?.angle||0)*Math.PI/180,h=Math.cos(n),l=Math.sin(n),d=(a*h-o*l)/s+t.width/2,c=(a*l+o*h)/i+t.height;return{x:d/t.width,y:c/t.height}}function Lt(r,t,e=24){if(!r||!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)||t.x<0||t.y<0||t.x>=1||t.y>=1)return!1;let s=Math.floor(t.x*r.width),i=Math.floor(t.y*r.height);return r.alpha[i*r.width+s]>e}function A(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function F(r){let t=new Image;try{let e=typeof window<"u"&&window.location?.href||"http://localhost/",s=new URL(r,e),i=new URL(e).origin;(s.protocol==="http:"||s.protocol==="https:")&&s.origin!==i&&(t.crossOrigin="anonymous")}catch{}return t.src=r,t}var Dt=636,Yt=298,Gt=480,Et=Gt/Dt,Ae=(y.width-Gt)/2,Pe=y.height-Yt*Et-10,Wt=[318,113],Ie=[[289,75,228,65,202,95],[165,139,246,172,319,195],[388,168,466,131,431,90],[403,62,345,73,...Wt]],Ot=32,at=220,rt=1950,Nt={x:84,y:312},Re=.83;function Fe(){let r=new Path2D,[t,e]=Wt,s=0,i=[{x:t,y:e,distance:s}];r.moveTo(t,e);for(let[a,o,n,h,l,d]of Ie){for(let c=1;c<=Ot;c+=1){let f=c/Ot,p=1-f,m=p**3*t+3*p**2*f*a+3*p*f**2*n+f**3*l,u=p**3*e+3*p**2*f*o+3*p*f**2*h+f**3*d,v=i[i.length-1];s+=Math.hypot(m-v.x,u-v.y),i.push({x:m,y:u,distance:s}),r.lineTo(m,u)}t=l,e=d}return r.closePath(),{path:r,points:i,length:s}}var Mt=null;function Ht(){return Mt||(Mt=Fe()),Mt}function Be(r){let{points:t,length:e}=Ht(),s=e*r,i=t.findIndex((l,d)=>d>0&&l.distance>=s);if(i<=0)return{x:t[0].x,y:t[0].y};let a=t[i-1],o=t[i],n=o.distance-a.distance||1,h=(s-a.distance)/n;return{x:a.x+(o.x-a.x)*h,y:a.y+(o.y-a.y)*h}}function _e(){let r=A(168,318),t=r.getContext("2d"),e=new Path2D("M27 18 C52 4 113 4 141 18 C155 24 161 37 158 60 L151 194 C149 216 138 231 117 239 L51 239 C31 231 19 216 17 193 L10 60 C8 38 12 25 27 18 Z"),s=new Path2D("M52 232 Q84 242 116 232 L112 265 Q84 278 56 265 Z"),i=new Path2D("M66 262 H102 L96 295 Q92 308 84 312 Q76 309 72 296 Z"),a=t.createLinearGradient(10,0,158,0);return a.addColorStop(0,"#d94756"),a.addColorStop(.28,"#fa7175"),a.addColorStop(.68,"#eb4c59"),a.addColorStop(1,"#b53950"),t.fillStyle=a,t.strokeStyle="#562840",t.lineWidth=6.5,t.lineJoin="round",t.fill(i),t.stroke(i),t.fill(e),t.save(),t.clip(e),t.fillStyle="#fff2df",t.fill(new Path2D("M10 101 Q84 116 158 101 L153 178 Q84 196 15 178 Z")),t.strokeStyle="#74a369",t.lineWidth=7,t.stroke(new Path2D("M11 112 Q84 126 157 112 M14 168 Q84 185 154 168")),t.fillStyle="#e85153",t.beginPath(),t.ellipse(84,149,24,16,0,0,Math.PI*2),t.fill(),t.fillStyle="#49724e",t.fill(new Path2D("M83 137 Q77 130 69 130 L74 136 L68 141 L79 140 L85 146 L90 140 L101 139 L92 135 L97 128 Q90 129 83 137 Z")),t.fillStyle="#ffaaa1",t.fill(new Path2D("M25 44 Q25 29 43 24 L70 20 Q79 21 74 28 L46 34 Q34 38 33 49 Q24 56 25 44 Z")),t.restore(),t.stroke(e),t.fillStyle=a,t.fill(s),t.stroke(s),t.strokeStyle="#ff9291",t.lineWidth=4.5,t.lineCap="round",t.stroke(new Path2D("M65 244 L66 262 M81 245 L81 264 M99 244 L98 262 M81 280 L83 297")),r}var ot=class{constructor(t){this.plateUrl=t,this.sprite=null,this.bottle=null,this.preparing=null}async prepare(){return this.sprite?!0:this.preparing?this.preparing:(this.preparing=(async()=>{try{let t=F(this.plateUrl);if(await t.decode(),t.naturalWidth!==Dt||t.naturalHeight!==Yt)throw new Error("Omurice plate dimensions mismatch");return this.bottle=_e(),this.sprite=t,!0}catch{return!1}finally{this.preparing=null}})(),this.preparing)}paint(t,e,s){if(!this.sprite)return;let i=b((e-at)/(rt-at),0,1);t.save(),t.globalAlpha=s,t.translate(Ae,Pe),t.scale(Et,Et),t.drawImage(this.sprite,0,0),i>0&&this.paintSauce(t,i),this.paintBottle(t,e,i),t.restore()}paintSauce(t,e){let{path:s,length:i}=Ht();t.save(),t.lineCap="round",t.lineJoin="round",e<1&&t.setLineDash([i*e,i]),t.strokeStyle="#aa2d23",t.lineWidth=27,t.stroke(s),t.translate(0,-2);let a=t.createLinearGradient(0,76,0,195);a.addColorStop(0,"#f65135"),a.addColorStop(1,"#d93b27"),t.strokeStyle=a,t.lineWidth=20,t.stroke(s),t.translate(0,-1.6),t.strokeStyle="#ff976a",t.lineWidth=4,t.stroke(s),t.restore()}paintBottle(t,e,s){if(e>=K||!this.bottle)return;let i=Be(s),a=g(e/at),o=g((e-rt)/(K-rt)),n=b(Math.min((e-at)/70,(rt-e)/80),0,1),h=54+.18*Math.max(0,i.y-110),l=i.x,d=i.y-h-18*(1-a)-48*o;if(t.save(),t.globalAlpha*=1-o,n>0){let c=new Path2D;c.moveTo(l,d),c.lineTo(l,i.y),t.lineCap="round",t.strokeStyle="#a92d24",t.lineWidth=15*n,t.stroke(c),t.strokeStyle="#eb4b36",t.lineWidth=10*n,t.stroke(c)}t.translate(l,d),t.scale(1-.06*n,Re),t.drawImage(this.bottle,-Nt.x,-Nt.y),t.restore()}};var[B,Y]=y.eyes,Le=Y.height,Oe={x:B.x,y:B.y,width:Y.x+Y.width-B.x,height:946-B.y},Ut={heart:0,"white-eyes":1,"spiral-eyes":2},St=Math.PI*2,Ne=[{x:492,y:735,size:49,angle:-.09},{x:838,y:761,size:53,angle:.09}],nt=null;function ht(){return nt||(nt={spirals:[{x:491,y:740,radius:95,clip:new Path2D("M408 641 Q437 618 512 628 Q518 651 554 677 Q572 691 579 725 C591 748 596 782 580 810 Q567 834 534 848 Q469 872 408 835 Q391 804 394 747 Q394 677 408 641 Z")},{x:836,y:756,radius:102,clip:new Path2D("M800 629 Q839 620 882 658 Q917 690 941 716 Q950 777 925 828 Q896 883 824 874 Q758 867 722 824 Q726 779 756 726 Q782 694 800 629 Z")}],omuriceSquint:new Path2D("M425 656 Q493 679 554 724 Q565 731 565 741 L563 752 Q561 760 551 764 L408 806 Q401 808 399 801 L391 773 Q389 767 396 765 L502 735 Q458 708 405 685 Q400 683 404 678 L418 659 Q421 654 425 656 Z M915 687 Q925 684 928 692 L938 714 Q941 722 933 726 Q870 741 807 768 Q846 799 900 830 Q908 834 904 840 L895 863 Q890 868 884 865 Q812 824 752 780 Q742 773 745 761 L748 749 Q749 742 761 736 C805 712 869 696 915 687 Z"),pupilHeart:new Path2D("M0 -.38 C-.36 -.85 -.95 -.64 -.97 -.15 C-1 .35 -.56 .77 0 1.04 C.55 .77 .99 .35 .97 -.15 C.94 -.64 .36 -.85 0 -.38 Z"),cheekClip:new Path2D("M388 764 C426 753 455 771 506 749 C536 739 555 741 573 719 C603 734 632 741 656 751 C688 761 720 765 742 771 C768 777 787 788 818 794 C860 796 890 796 925 785 C914 828 886 861 858 889 C801 920 728 942 653 943 C546 939 451 914 391 877 C352 853 346 810 365 784 Z")},nt)}function De(r){let t=new Path2D;t.moveTo(2,0);for(let e=1;e<=155;e+=1){let s=e/155,i=St*2.44*s,a=2+(r-2)*s;t.lineTo(Math.cos(i)*a,Math.sin(i)*a)}return t}function Xt(r,t,e=!1){let{cheekClip:s}=ht();r.save(),r.clip(s),r.globalAlpha=t;let i=e?[[636,816,282,69,.28],[460,816,124,77,.45],[844,843,117,72,.46]]:[[438,822,116,81,.26],[818,855,113,81,.24]];for(let[a,o,n,h,l]of i){r.save(),r.translate(a,o),r.scale(n,h);let d=r.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,`rgba(247,110,145,${l})`),d.addColorStop(.44,`rgba(251,138,164,${l*.68})`),d.addColorStop(1,"rgba(250,149,175,0)"),r.fillStyle=d,r.fillRect(-1,-1,2,2),r.restore()}r.restore()}var lt=class{constructor(t,{expressionsUrl:e,omuricePlateUrl:s}){this.canvas=t,this.expressionsUrl=e,this.omurice=new ot(s),this.atlas=null,this.atlasPromise=null,this.name=null,this.amount=0,this.time=0,this.spirals=null}async prepare(t){return!this.atlas&&(this.atlasPromise??(this.atlasPromise=(async()=>{try{let s=F(this.expressionsUrl);return await s.decode(),this.atlas=s,!0}catch{return!1}finally{this.atlasPromise=null}})()),!await this.atlasPromise)?!1:t==="omurice"?this.omurice.prepare():!0}ensureCanvases(){this.composite||(this.composite=A(y.width,y.height),this.compositeContext=this.composite.getContext("2d"),this.eyeCanvas=A(y.width,y.height),this.eyeContext=this.eyeCanvas.getContext("2d"),this.context=this.canvas.getContext("2d"))}paint(t,e,s,i,a,o){if(!this.atlas||i<=0){this.reset();return}this.ensureCanvases(),this.name=s,this.amount=i,this.time=a;let n=Math.max(2,typeof window<"u"&&window.devicePixelRatio||1),h=Math.min(y.width,Math.max(2,Math.round(o.width*n))),l=Math.min(y.height,Math.max(2,Math.round(o.height*n))),d=this.canvas.width!==h||this.canvas.height!==l,c=e&&!e.canvas.hidden?e.canvas:t,{composite:f,compositeContext:p,eyeCanvas:m,eyeContext:u,context:v}=this;p.clearRect(0,0,y.width,y.height),p.drawImage(c,0,0,y.width,y.height);let{x:w,y:T,width:E,height:x}=Oe;u.clearRect(w,T,E,x),s==="omurice"?this.paintOmuriceEyes(i):(this.paintEyeBase(Ut[s],i),s==="heart"&&this.paintHeart(a,i),s==="spiral-eyes"&&this.paintSpirals(a,i)),p.drawImage(m,w,T,E,x,w,T,E,x),s==="omurice"&&this.omurice.paint(p,a,i),d?(this.canvas.width=h,this.canvas.height=l,v.imageSmoothingQuality="high"):v.clearRect(0,0,h,l),v.drawImage(f,0,0,h,l),this.canvas.hidden=!1}paintOmuriceEyes(t){let e=this.eyeContext,{omuriceSquint:s}=ht();this.paintEyeBase(Ut["spiral-eyes"],t),Xt(e,t),e.save(),e.globalAlpha=t,e.fillStyle="#1a142d",e.fill(s),e.restore()}paintEyeBase(t,e){let s=this.eyeContext,i=t*Le;s.save(),s.globalAlpha=e,s.drawImage(this.atlas,0,i,B.width,B.height,B.x,B.y,B.width,B.height),s.drawImage(this.atlas,B.width,i,Y.width,Y.height,Y.x,Y.y,Y.width,Y.height),s.restore()}paintHeart(t,e){let s=this.eyeContext,{pupilHeart:i}=ht();Xt(s,e*(.91+Math.sin(t/580)*.09),!0),s.save(),s.globalAlpha=e,Ne.forEach(({x:a,y:o,size:n,angle:h},l)=>{let d=t/920*St-l*.09,c=1+.047*Math.sin(d)+.018*Math.sin(d*2);s.save(),s.translate(a,o+2.1*Math.sin(d)),s.rotate(h+.035*Math.sin(d)),s.scale(n*c,n*c*1.09);let f=s.createLinearGradient(-.18,-.69,.11,1.04);f.addColorStop(0,"#fff2f6"),f.addColorStop(.43,"#ffcee0"),f.addColorStop(1,"#f6a9c8"),s.fillStyle=f,s.fill(i),s.restore()}),s.restore()}paintSpirals(t,e){let s=this.eyeContext,{spirals:i}=ht();this.spirals??(this.spirals=i.map(a=>De(a.radius))),s.save(),s.globalAlpha=e,s.strokeStyle="#241b3b",s.lineCap="round",s.lineJoin="round",s.lineWidth=15.5,i.forEach(({x:a,y:o,clip:n},h)=>{s.save(),s.clip(n),s.translate(a,o),s.rotate(t/1410*St-.3+h*.28),s.stroke(this.spirals[h]),s.restore()}),s.restore()}updateMotion(t,e,s){!this.canvas.hidden&&this.name&&this.paint(t,e,this.name,this.amount,this.time,s)}reset(){this.canvas.hidden=!0,this.name=null,this.amount=0}};function Qt(r,t,e,s=y){if(!r||!Number.isFinite(r.x)||!Number.isFinite(r.y)||!(t?.width>0)||!(t?.height>0))return{x:0,y:0};let i=it(r,t,e);if(!Number.isFinite(i.x)||!Number.isFinite(i.y))return{x:0,y:0};let a=(i.x-s.center.x/s.width)/.65,o=(i.y-s.center.y/s.height)*t.height/t.width/.65,n=Math.max(1,Math.hypot(a,o));return{x:a/n,y:o/n}}function qt(r,t,e){let s=!1,i=1/0;for(let o=0,n=e.outline.length-1;o<e.outline.length;n=o++){let[h,l]=e.outline[n],[d,c]=e.outline[o];l>t!=c>t&&r<(d-h)*(t-l)/(c-l)+h&&(s=!s);let f=d-h,p=c-l,m=b(((r-h)*f+(t-l)*p)/(f*f+p*p),0,1);i=Math.min(i,(r-h-m*f)**2+(t-l-m*p)**2)}if(s||i<=18**2)return 1;let a=b((Math.sqrt(i)-18)/36,0,1);return 1-a*a*(3-2*a)}function zt(r,t,e=!1){let s=(r?.x||0)*(e?-1:1)||0,i=r?.y||0;return{translateX:s*t.width*.0025,translateY:i*t.height*.0025,angle:s*.45}}function Vt(r,t=!0,e=!1){if(!t||!r)return{rotateX:0,rotateY:0};let s=b((r.x||0)*(e?-1:1),-1,1),i=b(r.y||0,-1,1);return{rotateY:s*4,rotateX:-i*2.5}}function H(r,t,e,s=.075){let i=Number.isFinite(e)?Math.min(.064,Math.max(0,e)):0,a=1-Math.exp(-i/s),o=r.x+(t.x-r.x)*a,n=r.y+(t.y-r.y)*a,h=Math.hypot(t.x-o,t.y-n)<.002;return{x:h?t.x:o,y:h?t.y:n,settled:h}}function G(){return typeof document<"u"&&document.hidden===!0}function _(r){return typeof requestAnimationFrame=="function"?requestAnimationFrame(r):setTimeout(()=>r(performance.now()),16)}function L(r){r&&(typeof cancelAnimationFrame=="function"?cancelAnimationFrame(r):clearTimeout(r))}var Ye=[{x:0,y:605,width:190,height:240,vertical:!0,drive:0,weight:Qe},{x:1106,y:700,width:224,height:234,vertical:!0,drive:0,weight:qe},{x:558,y:0,width:376,height:224,drive:1,weight:ze},{x:0,y:858,width:148,height:182,drive:2,weight:Zt,left:!0,pivot:[105,914]},{x:1218,y:934,width:112,height:162,drive:3,weight:Zt,left:!1,pivot:[1254,1002]}],Ct=[{angle:.24,side:-1,frequency:10.2,damping:.78,delay:20,idle:.43,phase:-.4},{angle:.205,side:1,frequency:8.5,damping:.81,delay:92,idle:.4,phase:-.94}],O={x:0,y:0,settled:!0},At=3400,$t=950,jt=240,Kt=[34,28],Ge=43,We=2,He=22,Ue=[.01,.01,15e-5,15e-5];function Xe(r,t){let e=Math.floor(r/jt);if(e>=Kt.length)return 0;let s=r/jt-e;return t*(1-g(r/54))-Kt[e]*Math.sin(s*Math.PI*2)*Math.sin(s*Math.PI)**2}function Qe(r,t){let e=(181-r)/176,s=734-r*.04;return g(e)*(1-g((Math.abs(t-s)-35)/53))}function qe(r,t){let e=r-1110,s=b(e/215,0,1),i=750+e*.11;return s*g((t-i+45)/45)*g((934-t)/64)}function ze(r,t){return g((r-558)/86)*g((932-r)/100)*g((220-t)/118)}function Zt(r,t,e){if(e){let i=116-30*g((t-902)/45);return g((t-880)/61)*g((i-r)/22)*g((1035-t)/18)}let s=1238+31*g((t-955)/64);return g((t-945)/61)*g((r-s)/21)*g((1094-t)/15)}function Ve(r,t){let e=r.canvas.width/y.width,s=r.canvas.height/y.height,i=Math.round(t.x*e),a=Math.round(t.y*s),o=Math.max(1,Math.round((t.x+t.width)*e)-i),n=Math.max(1,Math.round((t.y+t.height)*s)-a),h=r.getImageData(i,a,o,n),l=r.createImageData(o,n),d=new Float32Array(o*n);for(let p=0;p<n;p+=1)for(let m=0;m<o;m+=1){let u=t.weight((i+m+.5)/e,(a+p+.5)/s,t.left);d[p*o+m]=u*(t.pivot?1:t.vertical?s:e)}let c=t.pivot&&[t.pivot[0]*e-i-.5,t.pivot[1]*s-a-.5],f=e/s;return{x:i,y:a,width:o,height:n,source:h,output:l,weights:d,pivot:c,aspect:f,vertical:t.vertical,drive:t.drive,shift:0}}function $e({width:r,height:t,source:e,output:s,weights:i,pivot:a,aspect:o},n){let h=e.data,l=s.data,d=r*4,c=Math.cos(n)-1,f=Math.sin(n);l.set(h);for(let p=0;p<i.length;p+=1){let m=i[p];if(m===0)continue;let u=p%r,v=Math.floor(p/r),w=u-a[0],T=v-a[1],E=b(u+(w*c+T*f*o)*m,0,r-1),x=b(v+(T*c-w*f/o)*m,0,t-1),S=Math.floor(E),R=Math.floor(x),P=E-S,C=x-R,k=R*d+S*4,N=k+(S<r-1?4:0),D=k+(R<t-1?d:0),X=N+D-k,W=h[k+3]*(1-P)*(1-C),z=h[N+3]*P*(1-C),Q=h[D+3]*(1-P)*C,V=h[X+3]*P*C,$=W+z+Q+V,M=p*4;if(l[M+3]=$,$!==0)for(let I=0;I<3;I+=1)l[M+I]=(h[k+I]*W+h[N+I]*z+h[D+I]*Q+h[X+I]*V)/$}}function je(r,t,e){let{x:s,y:i,width:a,height:o,source:n,output:h,weights:l}=t;if(e===0){r.putImageData(n,s,i);return}if(t.pivot){$e(t,e),r.putImageData(h,s,i);return}let d=n.data,c=h.data,f=t.vertical?a*4:4,p=(t.vertical?o:a)-1;c.set(d);for(let m=0;m<l.length;m+=1){if(l[m]===0)continue;let u=m*4,v=t.vertical?Math.floor(m/a):m%a,w=b(v-e*l[m],0,p),T=Math.floor(w),E=w-T,x=u+(T-v)*f,S=u+(Math.min(T+1,p)-v)*f,R=d[x+3]*(1-E),P=d[S+3]*E,C=R+P;if(c[u+3]=C,C!==0)for(let k=0;k<3;k+=1)c[u+k]=(d[x+k]*R+d[S+k]*P)/C}r.putImageData(h,s,i)}function Ke(r,t,e,{frequency:s,damping:i}){let a=r.x,o=r.velocity??0,n=b(e,0,.064),h=Math.max(1,Math.ceil(n*120)),l=n/h;for(let c=0;c<h;c+=1)o+=((t-a)*s**2-2*i*s*o)*l,a+=o*l;let d=Math.abs(t-a)<.0015&&Math.abs(o)<.012;return{x:d?t:a,velocity:d?0:o,settled:d}}var dt=class{constructor(t,e=()=>{}){this.canvas=t,this.onPose=e,this.frame=0,this.breathTimer=0,this.breathStarted=null,this.breathPausedAt=null,this.pokeStarted=null,this.pokeFrom=0,this.rebound=0,this.breath=0,this.hairDirection=0,this.earTapFrom=0,this.earTap=0,this.earTuck=0,this.shifts=[0,0,0,0],this.cowlick=O,this.hairFlow=O,this.locks=Ct.map(()=>O),this.direction=O,this.target=O,this.enabled=!1,this.paused=!1,this.image=null,this.surfaceImage=null,this.patches=null,this.width=0,this.height=0,this.previousTime=0}sync({enabled:t,image:e,width:s,height:i}){if(!t||!e||this.paused||G()){this.reset();return}this.enabled=!0;let a=typeof window<"u"&&window.devicePixelRatio||1,o=Math.min(Math.max(We,a),y.width/Math.max(1,s),y.height/Math.max(1,i)),n=Math.max(2,Math.round(s*o)),h=Math.max(2,Math.round(i*o));(this.image!==e||this.width!==n||this.height!==h)&&(this.image=e,this.width=n,this.height=h,this.canvas.hidden?this.releaseSurface():this.paint(this.shifts)),this.scheduleBreath()}setTarget(t,e=!1){let s=e?-t:t;!this.enabled||t===this.target.x&&s===this.hairDirection||(this.target={x:t,y:0,settled:!1},this.hairDirection=s,this.wake())}setEarTuck(t){let e=b(t||0,0,1);e!==this.earTuck&&(this.earTuck=e,this.enabled&&this.paint(this.shifts))}setBreathPaused(t){t&&this.breathStarted!==null&&this.breathPausedAt===null?this.breathPausedAt=performance.now():!t&&this.breathPausedAt!==null&&(this.breathStarted+=performance.now()-this.breathPausedAt,this.breathPausedAt=null,this.wake())}poke(){this.enabled&&(this.pokeStarted=performance.now(),this.pokeFrom=this.rebound,this.earTapFrom=this.earTap,this.wake())}scheduleBreath(){!this.enabled||this.paused||this.breathStarted!==null||this.breathTimer||(this.breathTimer=setTimeout(()=>{this.breathTimer=0,!(!this.enabled||this.paused)&&(this.breathStarted=performance.now(),this.wake())},1800+Math.random()*2400))}wake(){!this.enabled||this.paused||this.frame||(this.previousTime=performance.now(),this.frame=_(t=>this.animate(t)))}pause(){this.paused=!0,L(this.frame),this.frame=0,clearTimeout(this.breathTimer),this.breathTimer=0}resume(){this.paused&&(this.paused=!1,this.enabled&&(this.scheduleBreath(),this.wake()))}animate(t){if(!this.enabled||this.paused||G()){this.frame=0;return}let e=b((t-this.previousTime)/1e3,0,.064);this.previousTime=t;let s=0,i=0,a=0;if(this.breathStarted!==null&&this.breathPausedAt===null){let u=t-this.breathStarted;u>=At?(this.breathStarted=null,this.scheduleBreath()):(s=u/At*Math.PI*2,i=Math.sin(u/At*Math.PI),a=.0042*(.5-.5*Math.cos(s)))}let o=$t;if(this.pokeStarted!==null)if(o=t-this.pokeStarted,o>=$t)this.pokeStarted=null,this.rebound=0;else{let u=Math.exp(-o/260);this.rebound=this.pokeFrom*(1-g(o/90))+.85*u*Math.sin(o/145*Math.PI)}this.direction=H(this.direction,this.target,e,.16);let n=11.5*i*Math.sin(s)-6.5*this.direction.x;this.earTap=this.pokeStarted!==null?Xe(o,this.earTapFrom):0;let h=Math.min(1,(43.2-Math.abs(n))/24),l=n+b(this.earTap,-24,24)*h,d=b(.86*this.hairDirection+this.rebound+.45*i*Math.sin(s*2),-1,1);this.cowlick=H(this.cowlick,{x:d,y:0},e,.11),this.hairFlow=H(this.hairFlow,{x:this.hairDirection,y:0},e,.32);let c=this.hairDirection-this.hairFlow.x,f=Ct.map((u,v)=>{let w=this.pokeStarted!==null?Math.sin(Math.PI*b((o-u.delay)/460,0,1))**2:0,T=u.idle*i*(.5+.5*Math.sin(s*2+u.phase)),E=b(u.side*c*.86+.98*w+T,-.28,1),x=Ke(this.locks[v],E,e,u);return this.locks[v]=x,-u.side*u.angle*b(x.x,-.3,1)}),p=this.paint([l,this.cowlick.x*He,...f])||a!==this.breath;this.breath=a,p&&this.onPose();let m=this.direction.settled&&this.cowlick.settled&&this.hairFlow.settled&&this.locks.every(u=>u.settled)&&(this.breathStarted===null||this.breathPausedAt!==null)&&this.pokeStarted===null;this.frame=m?0:_(u=>this.animate(u))}prepareSurface(){let{canvas:t,image:e,width:s,height:i}=this;if(this.surfaceImage===e&&t.width===s&&t.height===i)return!1;let a=this.context??(this.context=t.getContext("2d",{willReadFrequently:!0}));return t.width=s,t.height=i,a.imageSmoothingQuality="high",a.drawImage(e,0,0,s,i),this.patches=Ye.map(o=>Ve(a,o)),this.surfaceImage=e,!0}releaseSurface(){this.surfaceImage&&(this.surfaceImage=null,this.patches=null,this.canvas.width=0)}paint(t){this.shifts=t;let s=[t[0]+(Ge-t[0])*this.earTuck,t[1],t[2],t[3]],i=!1;for(let o=0;o<s.length;o+=1)Math.abs(s[o])>=Ue[o]?i=!0:s[o]=0;if(!i){let o=!this.canvas.hidden;return o&&(this.canvas.hidden=!0),o}let a=this.prepareSurface()||this.canvas.hidden;for(let o of this.patches){let n=s[o.drive];n!==o.shift&&(je(this.context,o,n),o.shift=n,a=!0)}return this.canvas.hidden&&(this.canvas.hidden=!1),a}hit(t){if(this.canvas.hidden||!this.patches)return;let e=Math.floor(t.x*this.canvas.width),s=Math.floor(t.y*this.canvas.height);for(let i of this.patches){if(i.shift===0)continue;let a=e-i.x,o=s-i.y;if(a>=0&&a<i.width&&o>=0&&o<i.height)return i.output.data[(o*i.width+a)*4+3]>24}}reset(){L(this.frame),clearTimeout(this.breathTimer),this.frame=0,this.breathTimer=0,this.enabled=!1,this.breathStarted=null,this.breathPausedAt=null,this.pokeStarted=null,this.direction=O,this.target=O,this.image=null,this.releaseSurface(),this.rebound=0,this.breath=0,this.hairDirection=0,this.earTapFrom=0,this.earTap=0,this.earTuck=0,this.shifts=[0,0,0,0],this.cowlick=O,this.hairFlow=O,this.locks=Ct.map(()=>O),this.canvas.hidden=!0,this.onPose()}};var Z=260;function Jt(r){return r<0||r>=Z?0:r<90?g(r/90):r<115?1:1-g((r-115)/(Z-115))}function te(r=Math.random()){return 3200+Math.max(0,Math.min(1,r))*4e3}function ee(r,t){let e=t.blink,s=r-e.lidX,i=e.lidY+s*e.slope+s*s*e.curve,a=i-e.thickness/2-4,o=i+e.thickness/2,n=(r-e.cx)/e.rx,h=Math.max(o,e.cy+e.ry*Math.sqrt(Math.max(0,1-n*n))+6);return{upper:a-24,top:a,lashBottom:o,bottom:h,lower:h+24,reach:g((e.rx+12-Math.abs(r-e.cx))/12)}}function se(r,t,e,s=t,i=0){let a=e*(t.reach+(s.reach-t.reach)*i);if(a<=0)return r;let o=t.upper+(s.upper-t.upper)*i,n=t.lower+(s.lower-t.lower)*i;if(r<=o||r>=n)return r;let h=t.top+(s.top-t.top)*i,l=t.lashBottom+(s.lashBottom-t.lashBottom)*i,d=t.bottom+(s.bottom-t.bottom)*i,c=d-l,f=c*.45*a,p=h+f,m=l+f,u=m+c*(1-a);return r<p?Math.min(r,h):r<m?h+r-p:r<u?l+(r-m)/(1-a):Math.max(r,d)}function ie(r,t,e,s=t,i=0){let a=e*(t.reach+(s.reach-t.reach)*i);if(a<=0)return 0;let o=t.top+(s.top-t.top)*i,n=t.bottom-t.lashBottom+(s.bottom-s.lashBottom-t.bottom+t.lashBottom)*i,h=o+n*.45*a;if(r>o&&r<h)return Math.min(g((r-o)/2),g((h-r)/2));let l=t.bottom+(s.bottom-t.bottom)*i,d=l-n*.55*a;return r>d&&r<l?Math.min(g((r-d)/2),g((l-r)/2)):0}var ae=2e3,re=150,oe={heart:{duration:3500,fade:360},"white-eyes":{duration:2600,fade:200,holdAfter:re},"spiral-eyes":{duration:3200,fade:280},omurice:{duration:3600,fade:240,holdAfter:K}};function ct(r){return Object.hasOwn(oe,r)}function ne(r,t,e={amount:0,tuck:0}){let s=oe[r];if(!s||t>=s.duration)return{amount:0,hop:0,finished:!0};let i=Math.max(0,t),{duration:a,fade:o,holdAfter:n}=s,h=a-o,d={amount:i<h?(e.amount||0)+(1-(e.amount||0))*g(i/re):1-g((i-h)/o),hop:0,finished:!1};if(n!==void 0&&i>=n&&i<h&&(d.holdUntil=h),r!=="heart")return d;let c=e.tuck||0;return{...d,tuck:(c+(1-c)*g((i-140)/330))*(1-g((i-820)/680))}}function he(r,t={amount:0,hop:0}){if(r>=ae)return{amount:0,hop:0,finished:!0};let e=Math.max(0,r),s=g(e/180),i=e<1500?(t.amount||0)+(1-(t.amount||0))*s:1-g((e-1500)/(ae-1500)),a=e<560?Math.sin(Math.PI*e/560)**2:0,o=Math.min(1,(t.hop||0)*(1-s)+a*(1-(t.amount||0)*.65));return{amount:i,hop:o,finished:!1}}function le(r,t=0){let e=Math.max(0,r)/1700*Math.PI*2+t*.28;return[{kind:"star",x:.31+Math.cos(e)*.05,y:.04+Math.sin(e)*.045,radius:.47+Math.sin(e*1.2)*.02,angle:Math.sin(e*.7)*.08,alpha:.99+Math.cos(e*1.3)*.01},{kind:"star",x:-.5+Math.sin(e+1.1)*.04,y:.18+Math.cos(e*.9+1.1)*.06,radius:.23+Math.cos(e*1.4)*.015,angle:Math.cos(e)*.1,alpha:.97+Math.sin(e*1.1+1.4)*.03},{kind:"star",x:.52+Math.sin(e+2)*.03,y:.48+Math.cos(e+2)*.05,radius:.145+Math.sin(e*1.3)*.012,angle:Math.sin(e+.8)*.12,alpha:.94+Math.sin(e+.5)*.04},{kind:"dot",x:-.19+Math.cos(e*.8)*.05,y:.3+Math.sin(e*.8)*.04,radius:.028,angle:0,alpha:.8+Math.cos(e+2)*.1}]}function de(r,t={amount:0}){if(r>=Bt)return{amount:0,hop:0,finished:!0};let e=Math.max(0,r),s=g((e-450)/750);return{amount:e<4500?(t.amount||0)+(1-(t.amount||0))*s:1-g((e-4500)/1100),hop:0,finished:!1}}function pt(r,t,e){let s=j[e],i=Math.hypot((r-s.cx)/s.rx,(t-s.cy)/s.ry),a=1-g((i-.81)/.19);if(e===1){let o=Math.hypot((r-904)/18,(t-838)/16);a*=g((o-.55)/.45)}return a}function ce(r,t){let e=Math.max(0,r),s=b((e-2200)/1700,0,1);return{x:et+Math.sin(s*Math.PI)*2.5,y:821+g(s)*58,radius:9.8+Math.sin(s*Math.PI)*1.3,alpha:g((e-2050)/380)*(1-g((e-3650)/600))*t}}function pe(r,t,e,s=!1){return{translateY:e*.00237*t,angle:t*(-.004+Math.sin(r/1200)*65e-5)*180/Math.PI*(s?-1:1)}}function Pt(r){if(r>=vt)return{progress:0,energyOpacity:0,handsOffsetPct:32,finished:!0};let t=Math.max(0,r),e=vt-kt,s;return t<Tt?s=g(t/Tt):t<e?s=1:s=1-g((t-e)/kt),{progress:s,energyOpacity:g((s-.35)/.65),handsOffsetPct:(1-s)*26,finished:!1}}var J=class{constructor(t,e,s,i,a){Object.assign(this,{eye:t,width:e,height:s,index:i}),this.canvas=A(e,s),this.context=this.canvas.getContext("2d",{willReadFrequently:!0}),this.context.imageSmoothingQuality="high",this.texture=this.context.createImageData(e,s);let o=_t[i];this.context.drawImage(a,o.x,o.y,t.width,t.height,0,0,e,s),this.source=this.context.getImageData(0,0,e,s).data,this.pixels=[];let n=j[i];for(let h=0;h<s;h+=1)for(let l=0;l<e;l+=1){let d=t.x+(l+.5)*t.width/e,c=t.y+(h+.5)*t.height/s,f=b(Math.min(d-t.x,t.x+t.width-d,c-t.y,t.y+t.height-c)/10,0,1),p=pt(d,c,i)*f*f*(3-2*f);if(!p)continue;let m=n.waterY+(d-n.irisX)*n.waterSlope,u=b((Math.abs(d-n.irisX)-60)/32,0,1),v=Math.exp(-(((c-m)/13)**2))*(1-u*u*(3-2*u));this.pixels.push({x:l,y:h,ax:d,weight:p,wet:v,offset:(h*e+l)*4})}}paintShine(t,e){let s=this.context,i=j[this.index],a=t/1e3*2.2+(this.index===1?1.2:0),o=i.irisX+Math.sin(a)*49,n=i.waterY+(o-i.irisX)*i.waterSlope+Math.sin(a*1.7)*1.4;s.save(),s.translate(o,n),s.rotate(i.waterSlope),s.globalAlpha=e*(.45+Math.sin(a+.6)*.15),s.fillStyle="rgb(252, 247, 255)",s.beginPath(),s.ellipse(0,0,8.5,2.2,0,0,Math.PI*2),s.fill(),s.restore()}paintTear(t,e){if(this.index!==1)return;let{x:s,y:i,radius:a,alpha:o}=ce(t,e);if(o<=0)return;let n=this.context;n.save(),n.globalAlpha=o;let h=n.createLinearGradient(s-a,i-a,s+a,i+a);h.addColorStop(0,"rgba(251, 246, 255, 0.75)"),h.addColorStop(1,"rgba(176, 145, 220, 0.72)"),n.fillStyle=h,n.strokeStyle="rgba(143, 111, 181, 0.65)",n.lineWidth=1.35,n.beginPath(),n.moveTo(s,i-a*1.6),n.bezierCurveTo(s+a*.25,i-a*.6,s+a*1.25,i,s+a*.85,i+a*.7),n.bezierCurveTo(s+a*.35,i+a*1.5,s-a*1.2,i+a,s-a*.9,i),n.bezierCurveTo(s-a*.8,i-a*.7,s-a*.15,i-a,s,i-a*1.6),n.fill(),n.stroke(),n.fillStyle="rgba(255, 252, 255, 0.9)",n.beginPath(),n.ellipse(s-a*.3,i-a*.05,1.8,3.2,-.35,0,Math.PI*2),n.fill(),n.restore()}blendArtwork(t,e,s){let{width:i,height:a,eye:o,source:n,texture:h}=this,l=s/1e3*3.5+(this.index===1?.45:0);for(let d of this.pixels){let c=b(d.x+d.wet*Math.cos(l)*1.3*i/o.width,0,i-2),f=b(d.y+d.wet*Math.sin(l+d.ax/24)*2.4*a/o.height,0,a-2),p=Math.floor(c),m=Math.floor(f),u=c-p,v=f-m,w=(m*i+p)*4,T=w+i*4,E=d.weight*e;for(let x=0;x<3;x+=1){let S=(n[w+x]*(1-u)+n[w+4+x]*u)*(1-v)+(n[T+x]*(1-u)+n[T+4+x]*u)*v;h.data[d.offset+x]=t[d.offset+x]*(1-E)+S*E}}}illuminate(t,e,s){let{context:i,width:a,height:o,eye:n,texture:h}=this;return h.data.set(t),this.blendArtwork(t,e,s),i.setTransform(1,0,0,1,0,0),i.putImageData(h,0,0),i.save(),i.scale(a/n.width,o/n.height),i.translate(-n.x,-n.y),this.paintShine(s,e),this.paintTear(s,e),i.restore(),i.getImageData(0,0,a,o).data}};var ue=[{x:432,y:722,color:"#5c62be"},{x:876,y:748,color:"#5c62be"}],ut=class{constructor(t,e,s,i,{suppressStaticStar:a=!1}={}){Object.assign(this,{eye:t,width:e,height:s,index:i,suppressStaticStar:a}),this.canvas=A(e,s),this.context=this.canvas.getContext("2d",{willReadFrequently:!0}),this.output=new Uint8ClampedArray(e*s*4)}clipIris(){let t=this.context,e=this.eye.iris;t.beginPath(),t.ellipse(e.cx,e.cy,e.rx,e.ry,0,0,Math.PI*2),t.clip();let s=e.cx-e.rx-1,i=e.cx+e.rx+1;t.beginPath(),t.moveTo(s,e.lid+(s-e.cx)*e.slope),t.lineTo(i,e.lid+(i-e.cx)*e.slope),t.lineTo(i,e.cy+e.ry+1),t.lineTo(s,e.cy+e.ry+1),t.closePath(),t.clip()}star(t,e,s,i,a){let o=this.context;o.save(),o.translate(t,e),o.rotate(i);let n=o.createRadialGradient(0,0,s*.2,0,0,s*1.4);n.addColorStop(0,`rgba(218, 174, 255, ${a*.2})`),n.addColorStop(1,"rgba(218, 174, 255, 0)"),o.fillStyle=n,o.fillRect(-s*2,-s*2,s*4,s*4),o.beginPath(),o.moveTo(0,-s*1.12),o.quadraticCurveTo(s*.3,-s*.3,s,0),o.quadraticCurveTo(s*.3,s*.3,0,s*1.12),o.quadraticCurveTo(-s*.3,s*.3,-s,0),o.quadraticCurveTo(-s*.3,-s*.3,0,-s*1.12),o.strokeStyle=`rgba(137, 88, 184, ${a*.8})`,o.lineWidth=s*.14,o.stroke(),o.fillStyle=`rgba(255, 253, 255, ${a})`,o.fill(),o.restore()}illuminate(t,e,s){let i=this.context,{eye:a,width:o,height:n}=this,h=a.iris;if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,o,n),i.save(),i.scale(o/a.width,n/a.height),i.translate(-a.x,-a.y),this.clipIris(),this.suppressStaticStar&&ue[this.index]){let p=ue[this.index],m=i.createRadialGradient(p.x,p.y,4,p.x,p.y,19);m.addColorStop(0,`rgba(92, 98, 190, ${e*.96})`),m.addColorStop(.65,`rgba(92, 98, 190, ${e*.72})`),m.addColorStop(1,"rgba(92, 98, 190, 0)"),i.fillStyle=m,i.fillRect(p.x-22,p.y-22,44,44)}let l=i.createRadialGradient(h.cx,h.cy+h.ry*.45,2,h.cx,h.cy,h.ry*1.4);l.addColorStop(0,`rgba(221, 170, 255, ${e*.1})`),l.addColorStop(1,"rgba(221, 170, 255, 0)"),i.fillStyle=l,i.fillRect(h.cx-h.rx,h.cy-h.ry,h.rx*2,h.ry*2);let d=h.cx+h.rx*(-1.35+s%2e3/2e3*2.7),c=i.createLinearGradient(d-18,0,d+18,0);c.addColorStop(0,"rgba(255, 245, 255, 0)"),c.addColorStop(.5,`rgba(255, 245, 255, ${e*.08})`),c.addColorStop(1,"rgba(255, 245, 255, 0)"),i.fillStyle=c,i.fillRect(d-18,h.cy-h.ry,36,h.ry*2);for(let p of le(s,this.index)){let m=h.cx+p.x*h.rx,u=h.cy+p.y*h.ry,v=p.radius*Math.min(h.rx,h.ry),w=e*p.alpha;p.kind==="star"?this.star(m,u,v,p.angle,w):(i.beginPath(),i.arc(m,u,v,0,Math.PI*2),i.fillStyle=`rgba(255, 246, 255, ${w})`,i.fill())}i.restore();let f=i.getImageData(0,0,o,n).data;for(let p=0;p<t.length;p+=4){let m=f[p+3]/255;for(let u=0;u<3;u+=1)this.output[p+u]=t[p+u]*(1-m)+f[p+u]*m;this.output[p+3]=t[p+3]}return this.output}};function Ze(r,t){let e=1;for(;e<r.length-1&&t>r[e][0];)e+=1;let[s,i]=r[e-1],[a,o]=r[e];return i+(t-s)*(o-i)/(a-s)}function fe([r,t]){return r+Math.random()*Math.max(0,t-r)}function Je(){for(let r=0;r<8;r+=1){let t=(Math.random()*2-1)*.6,e=(Math.random()*2-1)*.32-.03;if(Math.hypot(t,e)>=.22)return{x:t,y:e}}return{x:-.42,y:-.15}}var ft=class{constructor(t,e=()=>{},s={}){this.character=t,this.onBodyPose=e,this.artwork=y,this.sadEyesUrl=s.sadEyesUrl||"",this.onFace=s.onFace||null,this.onNaturalBlinkEnd=s.onNaturalBlinkEnd||null,this.suppressStaticStar=s.suppressStaticStar===!0,this.idleGlanceEnabled=s.idleGlance!==!1,this.idleGlanceDelayMs=Array.isArray(s.idleGlanceDelayMs)?s.idleGlanceDelayMs:[5e3,9e3],this.idleGlanceHoldMs=Array.isArray(s.idleGlanceHoldMs)?s.idleGlanceHoldMs:[1400,2600],this.skinSample=[640,800,20,20],this.patches=[],this.point=null,this.current={x:0,y:0,settled:!0},this.target={x:0,y:0},this.body={x:0,y:0,settled:!0},this.rect={x:0,y:0,width:220,height:196},this.pose={scaleX:1,scaleY:1,angle:0,translateX:0,translateY:0},this.frame=0,this.enabled=!1,this.paused=!1,this.suppressed=!1,this.blinkingEnabled=!0,this.motionEnabled=!0,this.blink=0,this.blinkStarted=null,this.blinkTimer=0,this.idleGlanceTimer=0,this.idleGlanceHoldTimer=0,this.expression={amount:0,hop:0},this.expressionTime=0,this.expressionStarted=null,this.expressionTimer=0,this.expressionFrom={amount:0,hop:0},this.expressionName=null,this.dragonFace=!1,this.sadStrip=null,this.sadPromise=null,this.skin=null,this.resolution=0,this.patchImage=null,this.previousTime=0}async prepareSad(){return this.sadStrip?!0:this.sadEyesUrl?this.sadPromise?this.sadPromise:(this.sadPromise=(async()=>{try{let t=F(this.sadEyesUrl);await t.decode(),this.sadStrip=t;for(let e of this.patches)e.sad||(e.sad=new J(e.eye,e.width,e.height,e.index,t));return!0}catch{return!1}finally{this.sadPromise=null}})(),this.sadPromise):!1}sync({enabled:t,blinking:e=!0,motion:s=!0,image:i,rect:a,pose:o}){if(a&&(this.rect=a),o&&(this.pose&&this.pose.scaleX<0!=o.scaleX<0&&(this.body.x*=-1),this.pose=o),this.motionEnabled=s,this.blinkingEnabled=e&&t&&!this.paused,this.enabled=!!(t&&i&&!this.paused&&!G()),!this.enabled){this.reset();return}this.motionEnabled||(this.body={x:0,y:0,settled:!0});let n=typeof window<"u"&&window.devicePixelRatio||1,h=b(this.rect.width/this.artwork.width*n,.2,1);if(!this.patches.length||Math.abs(h-this.resolution)>.01||this.patchImage!==i){for(let{canvas:l}of this.patches)l.remove();this.resolution=h,this.patchImage=i,this.skin=null,this.patches=this.artwork.eyes.map((l,d)=>this.createPatch(i,l,d)),this.paint()}this.scheduleBlink(),this.motionEnabled&&this.idleGlanceEnabled?this.scheduleIdleGlance():this.cancelIdleGlance()}createPatch(t,e,s){if(!this.skin){let T=A(1,1).getContext("2d",{willReadFrequently:!0});T.drawImage(t,...this.skinSample,0,0,1,1),this.skin=T.getImageData(0,0,1,1).data}let i=Math.max(4,Math.ceil(e.width*this.resolution)),a=Math.max(4,Math.ceil(e.height*this.resolution)),o=A(i,a);o.className="dg-eye-layer",o.setAttribute("aria-hidden","true"),o.style.left=`${e.x/this.artwork.width*100}%`,o.style.top=`${e.y/this.artwork.height*100}%`,o.style.width=`${e.width/this.artwork.width*100}%`,o.style.height=`${e.height/this.artwork.height*100}%`;let n=o.getContext("2d",{willReadFrequently:!0});n.imageSmoothingQuality="high",n.drawImage(t,e.x,e.y,e.width,e.height,0,0,i,a);let h=n.getImageData(0,0,i,a).data,l=e.fixedFaceEdge?new Float32Array(i*a):null,d=n.createImageData(i,a),c=i/e.width,f=a/e.height,p=Array.from({length:i},(w,T)=>ee(e.x+(T+.5)/c,e)),m=[];for(let w=0;w<a;w+=1){let T=e.y+(w+.5)/f,E=e.fixedFaceEdge&&Ze(e.fixedFaceEdge,T);for(let x=0;x<i;x+=1){let S=e.x+(x+.5)/c,R=qt(S,T,e),P=w*i+x,C=P*4;e.fixedFaceEdge&&(l[P]=1-g((S-E-5)/5));let k=l?.[P]||0,N=e.fixedFaceEdge?R*g((S-Math.max(E,e.gazeMinFaceX)-6)/24):R;if(k>=1)continue;let D=s===1&&Math.abs(S-et)<=17&&T>=800&&T<=904;(R>0||pt(S,T,s)>0||D)&&m.push({x,y:w,index:C,gazeWeight:N,protection:k})}}n.clearRect(0,0,i,a),o.hidden=!0,this.character.appendChild(o);let u=new ut(e,i,a,s,{suppressStaticStar:this.suppressStaticStar}),v=this.sadStrip?new J(e,i,a,s,this.sadStrip):null;return{canvas:o,context:n,source:h,output:d,pixels:m,columns:p,eye:e,index:s,sparkles:u,sad:v,foreground:l,width:i,height:a,scaleX:c,scaleY:f}}setCursor(t,e,s){if(this.point=t,e&&(this.rect=e),s&&(this.pose=s),!this.enabled||this.paused)return;this.cancelIdleGlance(),this.target=Qt(t,this.rect,this.pose,this.artwork),this.scheduleIdleGlance();let i=this.motionEnabled?this.target:{x:0,y:0};this.frame||Math.hypot(this.target.x-this.current.x,this.target.y-this.current.y)<.002&&Math.hypot(i.x-this.body.x,i.y-this.body.y)<.002||this.wake()}scheduleIdleGlance(){!this.enabled||this.paused||!this.motionEnabled||!this.idleGlanceEnabled||this.suppressed||this.expressionStarted!==null||this.idleGlanceTimer||this.idleGlanceHoldTimer||(this.idleGlanceTimer=setTimeout(()=>{this.idleGlanceTimer=0,!(!this.enabled||this.paused||!this.motionEnabled||!this.idleGlanceEnabled||this.suppressed||this.expressionStarted!==null)&&(this.target=Je(),this.wake(),this.idleGlanceHoldTimer=setTimeout(()=>{this.idleGlanceHoldTimer=0,!(!this.enabled||this.paused)&&(this.target={x:0,y:0},this.wake(),this.scheduleIdleGlance())},fe(this.idleGlanceHoldMs)))},fe(this.idleGlanceDelayMs)))}cancelIdleGlance(){clearTimeout(this.idleGlanceTimer),this.idleGlanceTimer=0,clearTimeout(this.idleGlanceHoldTimer),this.idleGlanceHoldTimer=0}wake(){this.frame||!this.enabled||this.paused||(clearTimeout(this.expressionTimer),this.expressionTimer=0,this.previousTime=performance.now(),this.frame=_(t=>this.animate(t)))}scheduleBlink(){!this.enabled||this.paused||!this.blinkingEnabled||this.blinkTimer||this.blinkStarted!==null||this.expressionStarted!==null||(this.blinkTimer=setTimeout(()=>{this.blinkTimer=0,!(!this.enabled||this.paused||!this.blinkingEnabled)&&(this.blinkStarted=performance.now(),this.wake())},te()))}cancelBlink(){clearTimeout(this.blinkTimer),this.blinkTimer=0,this.blinkStarted=null,this.blink=0}playExpression(t){let e=ct(t);return!this.enabled||!e&&t!=="happy"&&t!=="sad"||t==="sad"&&!this.patches[0]?.sad||e&&!this.onFace?!1:(this.expressionName&&this.expressionName!==t&&(this.cancelExpression(),this.paint()),this.cancelIdleGlance(),this.expressionFrom={...this.expression,hop:0},e?this.cancelBlink():(clearTimeout(this.blinkTimer),this.blinkTimer=0),this.expressionTime=0,this.expressionStarted=performance.now(),this.expressionName=t,this.dragonFace=e,this.expression=this.expressionFrame(),this.paint(),this.wake(),!0)}expressionFrame(){let{expressionName:t,expressionTime:e,expressionFrom:s}=this;return this.dragonFace?ne(t,e,s):(t==="sad"?de:he)(e,s)}cancelExpression(){this.dragonFace&&this.onFace?.(null,0,0,{amount:0,hop:0,tuck:0}),clearTimeout(this.expressionTimer),this.expressionTimer=0,this.expressionStarted=null,this.expressionFrom={amount:0,hop:0},this.expression={amount:0,hop:0},this.expressionTime=0,this.expressionName=null,this.dragonFace=!1,this.character.dataset.expression&&this.character.dataset.expression!=="prayer"&&delete this.character.dataset.expression,this.enabled&&this.paint()}setSuppressed(t){let e=!!t;e!==this.suppressed&&(this.suppressed=e,e?this.cancelIdleGlance():this.scheduleIdleGlance(),this.enabled&&this.paint())}paintBody(){let t=(this.pose?.scaleX??1)<0,e=this.motionEnabled?zt(this.body,this.rect,t):{translateX:0,translateY:0,angle:0};if(this.motionEnabled&&(e.translateY-=this.rect.height*.018*(this.expression.hop||0),this.expressionName==="sad")){let s=pe(this.expressionTime,this.expression.amount,this.rect.height,t);e.translateY+=s.translateY,e.angle+=s.angle}this.onBodyPose(e,this.body,this.dragonFace&&this.expression.amount>0)}paint(){let t=this.blink,e=this.expression.amount,s=this.dragonFace&&e>0;this.onFace?.(s?this.expressionName:null,e,this.expressionTime,this.expression);for(let a of this.patches){let{canvas:o,context:n,output:h,pixels:l,columns:d,eye:c,width:f,height:p,scaleX:m,scaleY:u}=a;if(o.hidden=this.suppressed||s||Math.hypot(this.current.x,this.current.y)<.002&&t===0&&e===0,o.hidden)continue;let v=this.expressionName==="sad"?a.sad:a.sparkles,w=e>0&&v?v.illuminate(a.source,e,this.expressionTime):a.source;c.fixedFaceEdge&&h.data.fill(0);for(let{x:T,y:E,index:x,gazeWeight:S,protection:R}of l){if(c.fixedFaceEdge&&t===0&&S===0&&e===0)continue;let P=c.fixedFaceEdge?S*(1-t):S,C=b(T-this.current.x*this.artwork.travel.x*m*P,0,f-1),k=E-this.current.y*this.artwork.travel.y*u*P,N=0;if(t>0){let M=Math.min(f-2,Math.floor(C)),I=C-M,tt=c.y+(k+.5)/u;N=ie(tt,d[M],t,d[M+1],I),k=(se(tt,d[M],t,d[M+1],I)-c.y)*u-.5}C=b(C,0,f-1),k=b(k,0,p-1);let D=Math.min(f-2,Math.floor(C)),X=Math.min(p-2,Math.floor(k)),W=C-D,z=k-X,Q=(X*f+D)*4,V=Q+f*4,$=(a.foreground?.[X*f+D]||0)>=.5;for(let M=0;M<3;M+=1){let I=(w[Q+M]*(1-W)+w[Q+4+M]*W)*(1-z)+(w[V+M]*(1-W)+w[V+4+M]*W)*z;$&&(I=t>0?this.skin[M]:a.source[x+M]);let tt=I*(1-N)+this.skin[M]*N,Ft=a.source[x+M];h.data[x+M]=Ft+(tt-Ft)*(1-R)}h.data[x+3]=255}n.putImageData(h,0,0)}let i=e>0?this.expressionName:void 0;i?this.character.dataset.expression=i:this.character.dataset.expression&&this.character.dataset.expression!=="prayer"&&delete this.character.dataset.expression}animate(t){if(!this.enabled||this.paused||G()){this.frame=0;return}let e=b((t-this.previousTime)/1e3,0,.064);this.previousTime=t;let s=this.current.x,i=this.current.y,a=this.blink,o=this.expression.amount,n=this.expression.holdUntil;this.current=H(this.current,this.target,e),this.expressionStarted!==null&&(this.expressionTime=Math.max(0,t-this.expressionStarted),this.expression=this.expressionFrame(),this.expression.finished&&(this.expressionStarted=null,this.expressionName=null,this.dragonFace=!1,this.scheduleBlink(),this.scheduleIdleGlance())),this.body=H(this.body,this.motionEnabled?this.target:{x:0,y:0},e,.18);let h=!1;if(this.blinkStarted!==null){let c=t-this.blinkStarted;this.blink=Jt(c),c>=Z&&(this.blinkStarted=null,h=this.expressionStarted===null&&c<Z+180,this.scheduleBlink())}let{holdUntil:l}=this.expression;if((s!==this.current.x||i!==this.current.y||a!==this.blink||o!==this.expression.amount||n!==l||this.expressionStarted!==null&&l===void 0)&&this.paint(),this.paintBody(),l!==void 0&&this.current.settled&&this.body.settled&&this.blinkStarted===null){this.frame=0;let c=Math.max(16,this.expressionStarted+l-performance.now());this.expressionTimer=setTimeout(()=>{this.expressionTimer=0,this.wake()},c);return}let d=this.current.settled&&this.body.settled&&this.blinkStarted===null&&this.expressionStarted===null;this.frame=d?0:_(c=>this.animate(c)),h&&this.onNaturalBlinkEnd?.()}pause(){this.paused=!0,L(this.frame),this.frame=0,clearTimeout(this.blinkTimer),this.blinkTimer=0,clearTimeout(this.expressionTimer),this.expressionTimer=0,this.cancelIdleGlance()}resume(){this.paused&&(this.paused=!1,this.enabled&&(this.scheduleBlink(),this.scheduleIdleGlance(),this.wake()))}reset(){this.enabled=!1,this.cancelExpression(),this.cancelBlink(),this.cancelIdleGlance(),L(this.frame),this.frame=0,this.current={x:0,y:0,settled:!0},this.target={x:0,y:0},this.body={x:0,y:0,settled:!0},this.onBodyPose({translateX:0,translateY:0,angle:0},this.body,!1);for(let{canvas:t}of this.patches)t.hidden=!0}destroy(){this.reset();for(let{canvas:t}of this.patches)t.remove();this.patches=[]}};var ts=`<svg class="dg-prayer-energy" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <radialGradient id="dg-prayer-halo">
      <stop offset="0" stop-color="#f1d6ff" stop-opacity=".98"/>
      <stop offset=".25" stop-color="#c68bff" stop-opacity=".83"/>
      <stop offset=".56" stop-color="#9a54ed" stop-opacity=".53"/>
      <stop offset="1" stop-color="#7135ce" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g class="dg-prayer-streams" fill="none">
    <path pathLength="100" d="M-4 27 C9 38 16 66 34 78 Q43 84 50 89"/>
    <path pathLength="100" d="M104 36 C91 40 94 65 72 78 Q59 84 50 89"/>
    <path pathLength="100" d="M15 3 C15 22 32 40 25 56 S30 82 50 89"/>
    <path pathLength="100" d="M87 4 C84 29 68 40 76 56 S72 79 50 89"/>
    <path pathLength="100" d="M-6 83 C8 98 32 100 50 89"/>
    <path pathLength="100" d="M106 90 C87 103 67 99 50 89"/>
    <path pathLength="100" d="M47 -5 C42 19 53 40 55 61 S58 77 50 89"/>
    <path pathLength="100" d="M76 105 Q64 103 50 89"/>
  </g>
  <g class="dg-prayer-glow">
    <ellipse cx="50" cy="89" rx="21" ry="20" fill="url(#dg-prayer-halo)"/>
    <path fill="#efdaff" stroke="#a363f0" stroke-width=".38"
      d="M50 84.8 Q50.6 88.4 54.2 89 Q50.6 89.6 50 93.2 Q49.4 89.6 45.8 89 Q49.4 88.4 50 84.8Z"/>
  </g>
</svg>`,mt=class{constructor(t,{prayerEyesUrl:e,prayerHandsUrl:s}){this.container=t,this.prayerEyesUrl=e,this.prayerHandsUrl=s,this.ready=!1,this.preparing=null,this.halfCanvas=A(y.width,y.height),this.halfCanvas.className="dg-layer dg-prayer-half",this.halfCanvas.hidden=!0,this.closedCanvas=A(y.width,y.height),this.closedCanvas.className="dg-layer dg-prayer-closed",this.closedCanvas.hidden=!0,this.handsWrap=document.createElement("div"),this.handsWrap.className="dg-layer dg-prayer-hands",this.handsWrap.hidden=!0,this.energyWrap=document.createElement("div"),this.energyWrap.className="dg-layer dg-prayer-energy-wrap",this.energyWrap.innerHTML=ts,this.container.appendChild(this.halfCanvas),this.container.appendChild(this.closedCanvas),this.container.appendChild(this.handsWrap),this.container.appendChild(this.energyWrap)}async prepare(){return this.ready?!0:this.preparing?this.preparing:(this.preparing=(async()=>{try{let t=F(this.prayerEyesUrl),e=F(this.prayerHandsUrl);await Promise.all([t.decode(),e.decode()]);let[,,s,i]=st,a=this.closedCanvas.getContext("2d");a.clearRect(0,0,y.width,y.height),a.drawImage(t,0,0,s,i,...st);let o=this.halfCanvas.getContext("2d");return o.clearRect(0,0,y.width,y.height),o.drawImage(t,s,0,s,i,...st),e.alt="",e.draggable=!1,this.handsWrap.replaceChildren(e),this.ready=!0,!0}catch{return!1}finally{this.preparing=null}})(),this.preparing)}paint(t){if(!this.ready||!t||t.progress<=0){this.reset();return}let{progress:e,energyOpacity:s,handsOffsetPct:i}=t,a=e>=.48;this.halfCanvas.hidden=a,this.closedCanvas.hidden=!a,this.handsWrap.hidden=!1,this.container.dataset.expression="prayer",this.container.style.setProperty("--prayer-hands-offset",`${i.toFixed(2)}%`),this.container.style.setProperty("--prayer-energy-opacity",String(Number(s.toFixed(3))))}reset(){this.halfCanvas.hidden=!0,this.closedCanvas.hidden=!0,this.handsWrap.hidden=!0,this.container.dataset.expression==="prayer"&&delete this.container.dataset.expression,this.container.style.removeProperty("--prayer-hands-offset"),this.container.style.removeProperty("--prayer-energy-opacity")}};var me=y.height/y.width,ge=["happy","heart","omurice","prayer"];function es(r){let t=r.naturalWidth||y.width,e=r.naturalHeight||y.height,s=Math.max(1,Math.round(t/2)),i=Math.max(1,Math.round(e/2)),o=A(s,i).getContext("2d",{willReadFrequently:!0});o.drawImage(r,0,0,s,i);let n=o.getImageData(0,0,s,i).data,h=new Uint8Array(s*i);for(let l=0;l<h.length;l+=1)h[l]=n[l*4+3];return{width:s,height:i,alpha:h}}var gt=class{constructor(t,e={}){this.rootEl=t,this.skin=e.skin==="twin-stars"?"twin-stars":"classic";let s=this.skin==="twin-stars"?"./assets-twin-stars/":"./assets/",i=(e.assetBaseUrl||s).replace(/\/?$/,"/");this.assetBaseUrl=i,this.ornamentEnabled=e.ornament??this.skin==="twin-stars",this.width=e.width||220,this.height=Math.round(this.width*me),this.flip=!!e.flip,this.tiltEnabled=e.tilt!==!1,this.reducedMotion=!!e.reducedMotion,this.idleCycleEnabled=e.idleCycle!==!1,this.onExpressionStart=e.onExpressionStart||null,this.onReady=e.onReady||null,this.ready=!1,this.destroyed=!1,this.paused=!1,this.baseImage=null,this.alphaMask=null,this.expressionRequest=0,this.bodyPose={translateX:0,translateY:0,angle:0},this.gazeDir={x:0,y:0},this.pokeHop=0,this.pokeFrame=0,this.pokeStarted=null,this.prayerFrameId=0,this.prayerStarted=null,this.idleTimer=0,this.idleIndex=0,this.characterEl=document.createElement("div"),this.characterEl.className="dg-character",this.characterEl.toggleAttribute("data-motion",!this.reducedMotion),this.portraitSlot=document.createElement("div"),this.portraitSlot.className="dg-layer dg-portrait-slot",this.motionCanvas=document.createElement("canvas"),this.motionCanvas.className="dg-layer dg-motion",this.motionCanvas.setAttribute("aria-hidden","true"),this.motionCanvas.hidden=!0,this.expressionCanvas=document.createElement("canvas"),this.expressionCanvas.className="dg-layer dg-expression",this.expressionCanvas.setAttribute("aria-hidden","true"),this.expressionCanvas.hidden=!0,this.ornamentWrap=document.createElement("div"),this.ornamentWrap.className="dg-layer dg-ornament",this.ornamentWrap.setAttribute("aria-hidden","true"),this.ornamentWrap.hidden=!0,this.characterEl.appendChild(this.portraitSlot),this.characterEl.appendChild(this.motionCanvas),this.characterEl.appendChild(this.expressionCanvas),this.characterEl.appendChild(this.ornamentWrap),this.rootEl.appendChild(this.characterEl),this.motion=new dt(this.motionCanvas,()=>this.applyTransform()),this.faces=new lt(this.expressionCanvas,{expressionsUrl:`${this.assetBaseUrl}expressions.webp`,omuricePlateUrl:`${this.assetBaseUrl}omurice-plate.webp`}),this.prayer=new mt(this.characterEl,{prayerEyesUrl:`${this.assetBaseUrl}prayer-eyes.webp`,prayerHandsUrl:`${this.assetBaseUrl}prayer-hands.webp`}),this.eyes=new ft(this.characterEl,(a,o,n)=>this.onEyeBodyPose(a,o,n),{sadEyesUrl:`${this.assetBaseUrl}sad-eyes.webp`,onFace:(a,o,n,h)=>this.onFaceFrame(a,o,n,h),suppressStaticStar:this.skin==="twin-stars",idleGlance:e.idleGlance!==!1,idleGlanceDelayMs:e.idleGlanceDelayMs,idleGlanceHoldMs:e.idleGlanceHoldMs}),this.updateDimensions()}updateDimensions(){this.height=Math.round(this.width*me),this.characterEl.style.width=`${this.width}px`,this.characterEl.style.height=`${this.height}px`}getRect(){let t=this.characterEl.getBoundingClientRect();return t.width>0&&t.height>0?{x:t.left,y:t.top,width:t.width,height:t.height}:{x:0,y:0,width:this.width,height:this.height}}getRenderedPose(){let t=-this.height*(this.motion.breath||0),e=-this.height*.032*this.pokeHop;return{translateX:this.bodyPose.translateX||0,translateY:(this.bodyPose.translateY||0)+t+e,angle:this.bodyPose.angle||0,scaleX:this.flip?-1:1,scaleY:1}}applyTransform(){if(this.destroyed)return;this.baseImage&&!this.faces.canvas.hidden&&this.faces.updateMotion(this.baseImage,this.motion,{width:this.width,height:this.height});let t=this.getRenderedPose(),e=this.tiltEnabled&&!this.reducedMotion,s=Vt(this.gazeDir,e,this.flip),i=e?`perspective(900px) rotateX(${s.rotateX.toFixed(2)}deg) rotateY(${s.rotateY.toFixed(2)}deg) `:"";this.characterEl.style.transform=`${i}translate(${t.translateX.toFixed(2)}px, ${t.translateY.toFixed(2)}px) rotate(${t.angle.toFixed(2)}deg) scale(${t.scaleX}, ${t.scaleY})`}onEyeBodyPose(t,e,s){this.bodyPose=t,this.gazeDir=e||{x:0,y:0},this.motion.setBreathPaused(s),this.motion.setTarget(this.flip?-this.gazeDir.x:this.gazeDir.x,this.flip),this.applyTransform()}onFaceFrame(t,e,s,i){if(this.motion.setEarTuck(t==="heart"&&i?.tuck||0),!t||e<=0||!this.baseImage){this.faces.reset();return}this.faces.paint(this.baseImage,this.motion,t,e,s,{width:this.width,height:this.height})}async mount(){let t=F(`${this.assetBaseUrl}base.webp`);t.alt=this.skin==="twin-stars"?"Ada Nova \xB7 Twin Stars":"DragonGirl",t.draggable=!1,t.className="dg-base-img";try{await t.decode()}catch(e){throw this.ready=!1,this.characterEl.hidden=!0,e}this.destroyed||(this.baseImage=t,this.alphaMask=es(t),this.characterEl.hidden=!1,this.portraitSlot.replaceChildren(t),this.ready=!0,!(this.ornamentEnabled&&(await this.loadOrnament(),this.destroyed))&&(this.syncEngines(),this.applyTransform(),this.scheduleIdleCycle(),this.onReady?.()))}async loadOrnament(){try{let t=F(`${this.assetBaseUrl}ornament.webp`);if(t.alt="",t.draggable=!1,await t.decode(),this.destroyed)return;this.ornamentWrap.replaceChildren(t),this.ornamentWrap.hidden=!1}catch{this.ornamentWrap.hidden=!0}}syncEngines(){if(!this.ready||this.destroyed)return;let t=!this.paused&&!G(),e=t&&!this.reducedMotion;this.characterEl.toggleAttribute("data-motion",!this.reducedMotion),this.motion.sync({enabled:e,image:this.baseImage,width:this.width,height:this.height}),this.eyes.sync({enabled:t,blinking:t&&!this.reducedMotion,motion:e,image:this.baseImage,rect:this.getRect(),pose:this.getRenderedPose()})}setPointer(t,e){!this.ready||this.destroyed||this.paused||this.eyes.setCursor({x:t,y:e},this.getRect(),this.getRenderedPose())}isOpaqueAt(t,e){if(!this.ready||this.destroyed||!this.alphaMask)return!1;let s=this.getRect(),i=it({x:t,y:e},s,this.getRenderedPose());if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||i.x<0||i.y<0||i.x>=1||i.y>=1)return!1;let a=this.motion.hit(i);return a!==void 0?a:Lt(this.alphaMask,i,24)}poke(){!this.ready||this.destroyed||this.paused||(this.motion.poke(),!this.reducedMotion&&(this.pokeStarted=performance.now(),this.pokeFrame||(this.pokeFrame=_(t=>this.stepPoke(t)))))}stepPoke(t){if(this.destroyed||this.paused||this.pokeStarted===null){this.pokeFrame=0,this.pokeHop=0;return}let e=t-this.pokeStarted;if(e>=420){this.pokeStarted=null,this.pokeHop=0,this.pokeFrame=0,this.applyTransform();return}this.pokeHop=Math.sin(Math.PI*b(e/420,0,1))**2,this.applyTransform(),this.pokeFrame=_(s=>this.stepPoke(s))}stopPrayer(){L(this.prayerFrameId),this.prayerFrameId=0,this.prayerStarted=null,this.prayer.reset(),this.eyes.setSuppressed(!1)}async triggerExpression(t){if(!this.ready||this.destroyed||!q.includes(t))return!1;let e=++this.expressionRequest;if(this.stopPrayer(),t==="prayer"){if(this.eyes.cancelExpression(),this.faces.reset(),!await this.prayer.prepare()||e!==this.expressionRequest||this.destroyed||this.paused)return!1;this.eyes.setSuppressed(!0),this.prayerStarted=performance.now(),this.onExpressionStart?.(t);let a=o=>{if(this.destroyed||this.paused||this.prayerStarted===null){this.prayerFrameId=0;return}let n=Pt(o-this.prayerStarted);if(n.finished){this.stopPrayer();return}this.prayer.paint(n),this.prayerFrameId=_(a)};return this.prayer.paint(Pt(0)),this.prayerFrameId=_(a),!0}if(t==="sad"){if(!await this.eyes.prepareSad()||e!==this.expressionRequest||this.destroyed||this.paused)return!1}else if(ct(t)&&(!await this.faces.prepare(t)||e!==this.expressionRequest||this.destroyed||this.paused||t==="omurice"&&!this.faces.omurice.sprite))return!1;let s=this.eyes.playExpression(t);return s&&this.onExpressionStart?.(t),s}scheduleIdleCycle(){if(clearTimeout(this.idleTimer),this.idleTimer=0,!this.idleCycleEnabled||this.reducedMotion||this.paused||this.destroyed||!this.ready)return;let t=25e3+Math.random()*2e4;this.idleTimer=setTimeout(()=>{if(this.idleTimer=0,!this.idleCycleEnabled||this.reducedMotion||this.paused||this.destroyed||G())return;let e=ge[this.idleIndex%ge.length];this.idleIndex+=1,this.triggerExpression(e),this.scheduleIdleCycle()},t)}setPaused(t){let e=!!t;e!==this.paused&&(this.paused=e,e?(clearTimeout(this.idleTimer),this.idleTimer=0,L(this.pokeFrame),this.pokeFrame=0,this.pokeHop=0,this.stopPrayer(),this.motion.pause(),this.eyes.pause()):(this.motion.resume(),this.eyes.resume(),this.syncEngines(),this.scheduleIdleCycle()))}setSize(t){!(t>0)||t===this.width||(this.width=t,this.updateDimensions(),this.syncEngines(),this.applyTransform())}setReducedMotion(t){this.reducedMotion=!!t,this.reducedMotion&&(clearTimeout(this.idleTimer),this.idleTimer=0),this.syncEngines(),this.applyTransform(),this.reducedMotion||this.scheduleIdleCycle()}destroy(){this.destroyed=!0,this.expressionRequest+=1,clearTimeout(this.idleTimer),this.idleTimer=0,L(this.pokeFrame),this.pokeFrame=0,this.stopPrayer(),this.faces.reset(),this.motion.reset(),this.eyes.destroy(),this.characterEl.remove()}};var It=Object.freeze({welcome:["\u6B22\u8FCE\u6765\u5230\u8FD9\u91CC\u5440~","\u6162\u6162\u901B\uFF0C\u6211\u5C31\u5728\u89D2\u843D\u966A\u4F60\u770B\u6587\u7AE0\u3002","\u4ECA\u5929\u4E5F\u8981\u5F00\u5FC3\u8BFB\u70B9\u6709\u8DA3\u7684\u4E1C\u897F\u54E6\uFF01"],poke:["\u5514\u2026\u522B\u7A81\u7136\u6233\u8033\u6735\u5566\uFF01","\u5728\u5462\u5728\u5462\uFF0C\u6709\u4EC0\u4E48\u4E8B\u5417\uFF1F","\u8F7B\u8F7B\u6233\u4E00\u4E0B\u5C31\u597D\u5566~","\u4E13\u5FC3\u770B\u6587\u7AE0\u54E6\uFF0C\u4E0D\u8BB8\u6478\u9C7C\uFF01"],expressions:{happy:["\u597D\u8036\uFF01\u5FC3\u60C5\u4EAE\u6676\u6676\u7684~","\u7ED9\u4F60\u52A0\u4E00\u70B9\u597D\u8FD0\u661F\u5149\uFF01"],heart:["\u54C7\u2014\u2014\u559C\u6B22\u8FD9\u7BC7\u5185\u5BB9\u7684\u8BDD\u8BB0\u5F97\u6536\u85CF\u54E6\uFF01","\u88AB\u5938\u5956\u4E86\u5417\uFF1F\u597D\u5F00\u5FC3\uFF01"],sad:["\u545C\u2026\u522B\u4E00\u76F4\u6233\u6211\u561B\u2026","\u59D4\u5C48\u5C48\uFF0C\u9700\u8981\u5B89\u6170\u2026"],"spiral-eyes":["\u5514\u54C7\u2026\u8F6C\u6655\u4E86\u8F6C\u6655\u4E86\u2026","\u4FE1\u606F\u91CF\u592A\u5927\uFF0C\u8111\u888B\u6253\u7ED3\u5566\uFF01"],"white-eyes":["\u2026\u2026\uFF08\u653E\u7A7A\u4E2D\uFF09","\u601D\u8003\u4EBA\u751F\u4E2D\uFF0C\u8BF7\u52FF\u6253\u6270\u2026"],omurice:["\u8BF7\u4F60\u5403\u7231\u5FC3\u86CB\u5305\u996D\uFF01","\u6324\u4E00\u9897\u756A\u8304\u9171\u7231\u5FC3\u9001\u7ED9\u4F60~"],prayer:["\u8654\u8BDA\u7948\u7977\u4E2D\u2026\u613F\u4F60\u7684\u4EE3\u7801\u96F6 Bug\uFF01","\u6B63\u5728\u805A\u96C6\u7D2B\u8272\u80FD\u91CF\u2026"]}}),yt=class{constructor(t,{enabled:e=!0,messages:s=null}={}){this.el=t,this.enabled=e!==!1,this.messages={welcome:s?.welcome||It.welcome,poke:s?.poke||It.poke,expressions:{...It.expressions,...s?.expressions||{}}},this.timer=0}pick(t,e=null){let s=e?this.messages.expressions?.[e]||this.messages.poke:this.messages[t]||this.messages.poke;return!Array.isArray(s)||s.length===0?"":s[Math.floor(Math.random()*s.length)]}say(t,e=3600){!this.enabled||!t||(clearTimeout(this.timer),this.el.textContent=String(t),this.el.hidden=!1,this.el.dataset.visible="true",this.timer=setTimeout(()=>{this.hide()},e))}hide(){clearTimeout(this.timer),this.timer=0,delete this.el.dataset.visible,this.el.hidden=!0}destroy(){this.hide()}};var bt=class{constructor({muted:t=!0,sounds:e=null}={}){this.muted=t,this.sounds=e&&typeof e=="object"?{...e}:null,this.ctx=null,this.audioCache=new Map}setMuted(t){this.muted=!!t}getContext(){if(this.ctx)return this.ctx;let t=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext);if(!t)return null;try{return this.ctx=new t,this.ctx}catch{return null}}play(t="poke"){if(this.muted)return;let e=this.sounds?.[t]||this.sounds?.default;if(e&&typeof Audio<"u")try{let i=this.audioCache.get(e);i||(i=new Audio(e),i.preload="auto",this.audioCache.set(e,i)),i.currentTime=0,i.play()?.catch?.(()=>{});return}catch{}let s=this.getContext();if(s)try{s.state==="suspended"&&s.resume?.().catch?.(()=>{});let i=s.currentTime,a=s.createOscillator(),o=s.createGain();a.connect(o),o.connect(s.destination),t==="prayer"||t==="happy"||t==="heart"?(a.type="sine",a.frequency.setValueAtTime(660,i),a.frequency.exponentialRampToValueAtTime(990,i+.14),o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.05,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.22),a.start(i),a.stop(i+.23)):t==="sad"?(a.type="triangle",a.frequency.setValueAtTime(520,i),a.frequency.exponentialRampToValueAtTime(340,i+.18),o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.045,i+.02),o.gain.exponentialRampToValueAtTime(1e-4,i+.22),a.start(i),a.stop(i+.23)):(a.type="sine",a.frequency.setValueAtTime(520,i),a.frequency.exponentialRampToValueAtTime(780,i+.08),o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.055,i+.015),o.gain.exponentialRampToValueAtTime(1e-4,i+.11),a.start(i),a.stop(i+.12))}catch{}}destroy(){this.audioCache.clear(),this.ctx&&typeof this.ctx.close=="function"&&this.ctx.close().catch?.(()=>{}),this.ctx=null}};var ye=`
:host {
  all: initial;
  position: fixed;
  bottom: var(--dg-offset-y, 0px);
  z-index: var(--dg-z-index, 9999);
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  line-height: 1.4;
  color: #2f2647;
  user-select: none;
  -webkit-user-select: none;
}

:host([data-pos="right"]) {
  right: var(--dg-offset-x, 20px);
  left: auto;
}

:host([data-pos="left"]) {
  left: var(--dg-offset-x, 20px);
  right: auto;
}

:host([hidden]) {
  display: none !important;
}

.dg-root {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
}

.dg-bubble {
  position: absolute;
  bottom: calc(100% + 6px);
  max-width: min(230px, calc(100vw - 32px));
  min-width: 96px;
  padding: 8px 13px;
  border-radius: 16px;
  background: rgba(255, 253, 255, 0.94);
  border: 1px solid rgba(139, 114, 217, 0.34);
  box-shadow: 0 8px 24px rgba(59, 43, 102, 0.16), 0 1px 3px rgba(59, 43, 102, 0.08);
  color: #2f2647;
  font-size: 12.5px;
  font-weight: 500;
  text-align: center;
  word-break: break-word;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  pointer-events: none;
  opacity: 0;
  transform: translateY(6px) scale(0.96);
  transition: opacity 180ms ease, transform 180ms ease;
}

:host([data-pos="right"]) .dg-bubble {
  right: 4px;
}

:host([data-pos="left"]) .dg-bubble {
  left: 4px;
}

.dg-bubble[data-visible="true"] {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.dg-bubble[hidden] {
  display: none;
}

.dg-stage-wrap {
  position: relative;
  pointer-events: none;
  cursor: pointer;
  touch-action: manipulation;
}

.dg-stage-wrap[hidden] {
  display: none;
}

.dg-character {
  position: relative;
  transform-origin: 50% 100%;
  will-change: transform;
  pointer-events: none;
}

.dg-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dg-layer[hidden] {
  display: none;
}

.dg-base-img,
.dg-ornament img,
.dg-prayer-hands img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  -webkit-user-drag: none;
  pointer-events: none;
}

.dg-ornament {
  z-index: 1;
}

.dg-prayer-hands {
  overflow: hidden;
}

.dg-prayer-hands img {
  object-fit: fill;
  transform: translateY(var(--prayer-hands-offset, 0%));
}

.dg-eye-layer {
  position: absolute;
  pointer-events: none;
}

.dg-eye-layer[hidden] {
  display: none;
}

.dg-character:has(.dg-motion:not([hidden])) .dg-portrait-slot {
  opacity: 0;
}

.dg-character:has(.dg-expression:not([hidden])) .dg-portrait-slot,
.dg-character:has(.dg-expression:not([hidden])) .dg-motion {
  opacity: 0;
}

.dg-prayer-half,
.dg-prayer-closed,
.dg-prayer-hands {
  z-index: 1;
}

.dg-character[data-expression="prayer"] .dg-eye-layer {
  display: none;
}

.dg-prayer-energy-wrap {
  z-index: 2;
  overflow: visible;
}

.dg-prayer-energy {
  display: none;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  opacity: var(--prayer-energy-opacity, 0);
}

.dg-character[data-expression="prayer"] .dg-prayer-energy {
  display: block;
}

.dg-prayer-streams {
  visibility: hidden;
}

.dg-prayer-streams path {
  --flight: 2.1s;
  --phase: 0s;
  stroke: #ad7ce9;
  stroke-width: 1.22;
  stroke-linecap: round;
  stroke-dasharray: 4 110;
  opacity: 0;
}

.dg-prayer-streams path:nth-child(even) { stroke: #c59af4; stroke-width: .95; }
.dg-prayer-streams path:nth-child(2) { --flight: 1.9s; --phase: -.7s; }
.dg-prayer-streams path:nth-child(3) { --flight: 2.55s; --phase: -1.1s; }
.dg-prayer-streams path:nth-child(4) { --flight: 2.3s; --phase: -.4s; }
.dg-prayer-streams path:nth-child(5) { --flight: 1.8s; --phase: -.2s; }
.dg-prayer-streams path:nth-child(6) { --flight: 2.2s; --phase: -1.2s; }
.dg-prayer-streams path:nth-child(7) { --flight: 2.7s; --phase: -1.6s; stroke-width: .85; }
.dg-prayer-streams path:nth-child(8) { --flight: 1.65s; --phase: -.9s; }

.dg-prayer-glow {
  transform-box: fill-box;
  transform-origin: center;
  opacity: .66;
}

.dg-character[data-motion] .dg-prayer-streams {
  visibility: visible;
}

.dg-character[data-expression="prayer"][data-motion] .dg-prayer-streams path {
  animation: dg-prayer-inward var(--flight) var(--phase) linear infinite;
}

.dg-character[data-expression="prayer"][data-motion] .dg-prayer-glow {
  animation: dg-prayer-gather 2.4s ease-out both;
}

@keyframes dg-prayer-inward {
  0% { stroke-dashoffset: 5; opacity: 0; }
  15% { stroke-dashoffset: -6; opacity: .85; }
  57% { stroke-dashoffset: -38; opacity: .9; }
  92% { stroke-dashoffset: -91; opacity: .95; }
  100% { stroke-dashoffset: -104; opacity: 0; }
}

@keyframes dg-prayer-gather {
  0%, 12% { transform: scale(.48); opacity: 0; }
  65% { transform: scale(.84); opacity: .6; }
  100% { transform: scale(1); opacity: .95; }
}

/* Compact hover/tap mini toolbar */
.dg-toolbar {
  position: absolute;
  bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 5px;
  border-radius: 999px;
  background: rgba(255, 253, 255, 0.9);
  border: 1px solid rgba(139, 114, 217, 0.28);
  box-shadow: 0 6px 18px rgba(59, 43, 102, 0.16);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  opacity: 0;
  transform: translateY(4px);
  pointer-events: none;
  transition: opacity 160ms ease, transform 160ms ease;
  z-index: 4;
}

:host([data-pos="right"]) .dg-toolbar {
  left: -38px;
}

:host([data-pos="left"]) .dg-toolbar {
  right: -38px;
}

.dg-toolbar[hidden] {
  display: none;
}

.dg-toolbar:focus-within,
.dg-toolbar[data-open="true"] {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.dg-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #5b498c;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.dg-btn:hover,
.dg-btn:focus-visible {
  background: rgba(139, 114, 217, 0.16);
  color: #3f2d73;
  outline: none;
}

.dg-btn:active {
  transform: scale(0.92);
}

.dg-btn svg {
  width: 16px;
  height: 16px;
  display: block;
}

/* Expression picker popover */
.dg-popover {
  position: absolute;
  bottom: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(64px, auto));
  gap: 4px;
  padding: 7px;
  border-radius: 14px;
  background: rgba(255, 253, 255, 0.96);
  border: 1px solid rgba(139, 114, 217, 0.32);
  box-shadow: 0 10px 26px rgba(59, 43, 102, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  pointer-events: auto;
  z-index: 5;
}

:host([data-pos="right"]) .dg-popover {
  right: calc(100% + 44px);
}

:host([data-pos="left"]) .dg-popover {
  left: calc(100% + 44px);
}

@media (max-width: 479px) {
  :host([data-pos="right"]) .dg-popover {
    bottom: calc(100% + 6px);
    right: 0;
  }
  :host([data-pos="left"]) .dg-popover {
    bottom: calc(100% + 6px);
    left: 0;
  }
}

.dg-popover[hidden] {
  display: none;
}

.dg-exp-btn {
  border: 0;
  border-radius: 9px;
  padding: 5px 8px;
  background: rgba(139, 114, 217, 0.08);
  color: #3c2e63;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  text-align: center;
  transition: background-color 140ms ease, color 140ms ease;
}

.dg-exp-btn:hover,
.dg-exp-btn:focus-visible {
  background: #7c63c9;
  color: #ffffff;
  outline: none;
}

/* Collapsed corner pill */
.dg-pill {
  margin-bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid rgba(139, 114, 217, 0.36);
  background: rgba(255, 253, 255, 0.94);
  color: #463578;
  font-size: 12.5px;
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(59, 43, 102, 0.16);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  cursor: pointer;
  pointer-events: auto;
  transition: transform 140ms ease, box-shadow 140ms ease;
}

.dg-pill:hover,
.dg-pill:focus-visible {
  transform: translateY(-2px);
  box-shadow: 0 10px 22px rgba(59, 43, 102, 0.22);
  outline: none;
}

.dg-pill[hidden] {
  display: none;
}
`;var be="dragon-girl-widget:collapsed",xe="dragon-girl-widget:muted",ss=5e3,is={happy:"\u5F00\u5FC3\u661F\u5149",heart:"\u7231\u5FC3\u773C",omurice:"\u86CB\u5305\u996D",prayer:"\u7948\u7977",sad:"\u59D4\u5C48","spiral-eyes":"\u5708\u5708\u773C","white-eyes":"\u7FFB\u767D\u773C"},we=["happy","heart","omurice","prayer","happy","spiral-eyes","sad","white-eyes"],as='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8L12 3z"/></svg>',rs='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',os='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',ns='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>';function ve(r){try{return typeof localStorage<"u"?localStorage.getItem(r):null}catch{return null}}function Te(r,t){try{typeof localStorage<"u"&&localStorage.setItem(r,String(t))}catch{}}var xt=class{constructor(t={}){let e=t.skin==="twin-stars"?"twin-stars":"classic";this.options={skin:e,assetBaseUrl:t.assetBaseUrl||(e==="twin-stars"?"./assets-twin-stars/":"./assets/"),position:t.position==="left"?"left":"right",width:Number(t.width)>0?Number(t.width):220,offsetX:Number.isFinite(Number(t.offsetX))?Number(t.offsetX):20,offsetY:Number.isFinite(Number(t.offsetY))?Number(t.offsetY):0,flip:!!t.flip,tilt:t.tilt!==!1,bubble:t.bubble!==!1,messages:t.messages||null,sound:!!t.sound,sounds:t.sounds||null,idleCycle:t.idleCycle!==!1,idleGlance:t.idleGlance!==!1,hideOnMobile:t.hideOnMobile!==!1,mobileBreakpoint:Number(t.mobileBreakpoint)>0?Number(t.mobileBreakpoint):640,zIndex:Number.isFinite(Number(t.zIndex))?Number(t.zIndex):9999},this.destroyed=!1,this.collapsed=ve(be)==="true";let s=ve(xe);this.muted=s==="true"?!0:s==="false"?!1:!this.options.sound,this.hoveredOpaque=!1,this.toolbarHovered=!1,this.popoverOpen=!1,this.touchToolbarOpen=!1,this.touchToolbarTimer=0,this.hoverHideTimer=0,this.pokeIndex=0,this.lastTouchTapTime=0,this.mediaReduced=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1,addEventListener(){},removeEventListener(){}},this.buildDom(),this.sfx=new bt({muted:this.muted,sounds:this.options.sounds}),this.bubble=new yt(this.bubbleEl,{enabled:this.options.bubble,messages:this.options.messages}),this.stage=new gt(this.stageWrap,{skin:this.options.skin,assetBaseUrl:this.options.assetBaseUrl,width:this.effectiveWidth(),flip:this.options.flip,tilt:this.options.tilt,reducedMotion:!!this.mediaReduced.matches,idleCycle:this.options.idleCycle,idleGlance:this.options.idleGlance,onReady:()=>{!this.collapsed&&!this.host.hidden&&this.say(this.bubble.pick("welcome"),3800)}}),this.bindEvents(),this.applyCollapsedState(),this.updateSoundButton(),this.updateResponsiveVisibility(),this.readyPromise=this.stage.mount().catch(i=>{console.warn("[dragon-girl-widget] Failed to load base portrait:",i),this.stageWrap.hidden=!0,this.toolbar.hidden=!0,this.pill.hidden=!0})}effectiveWidth(){let t=typeof window<"u"?window.innerWidth:1280;return!this.options.hideOnMobile&&t<this.options.mobileBreakpoint?Math.min(this.options.width,150):this.options.width}buildDom(){this.host=document.createElement("div"),this.host.setAttribute("data-dragon-girl-widget",""),this.host.setAttribute("data-pos",this.options.position),this.host.style.setProperty("--dg-offset-x",`${this.options.offsetX}px`),this.host.style.setProperty("--dg-offset-y",`${this.options.offsetY}px`),this.host.style.setProperty("--dg-z-index",String(this.options.zIndex)),this.shadow=this.host.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=ye,this.shadow.appendChild(t),this.root=document.createElement("div"),this.root.className="dg-root",this.bubbleEl=document.createElement("div"),this.bubbleEl.className="dg-bubble",this.bubbleEl.setAttribute("role","status"),this.bubbleEl.setAttribute("aria-live","polite"),this.bubbleEl.hidden=!0,this.stageWrap=document.createElement("div"),this.stageWrap.className="dg-stage-wrap",this.stageWrap.style.pointerEvents="none",this.toolbar=document.createElement("div"),this.toolbar.className="dg-toolbar",this.toolbar.setAttribute("role","toolbar"),this.toolbar.setAttribute("aria-label","\u9F99\u5A18\u4E92\u52A8\u5DE5\u5177\u680F"),this.expToggleBtn=document.createElement("button"),this.expToggleBtn.type="button",this.expToggleBtn.className="dg-btn",this.expToggleBtn.setAttribute("aria-label","\u5207\u6362\u8868\u60C5"),this.expToggleBtn.setAttribute("title","\u5207\u6362\u8868\u60C5"),this.expToggleBtn.innerHTML=as,this.soundBtn=document.createElement("button"),this.soundBtn.type="button",this.soundBtn.className="dg-btn",this.hideBtn=document.createElement("button"),this.hideBtn.type="button",this.hideBtn.className="dg-btn",this.hideBtn.setAttribute("aria-label","\u6536\u8D77\u9F99\u5A18"),this.hideBtn.setAttribute("title","\u6536\u8D77\u9F99\u5A18"),this.hideBtn.innerHTML=ns,this.toolbar.appendChild(this.expToggleBtn),this.toolbar.appendChild(this.soundBtn),this.toolbar.appendChild(this.hideBtn),this.popover=document.createElement("div"),this.popover.className="dg-popover",this.popover.hidden=!0;for(let e of q){let s=document.createElement("button");s.type="button",s.className="dg-exp-btn",s.textContent=is[e]||e,s.dataset.expression=e,s.addEventListener("click",i=>{i.stopPropagation(),this.popoverOpen=!1,this.popover.hidden=!0,this.syncToolbarVisibility(),this.playWithFeedback(e,this.bubble.pick("expressions",e))}),this.popover.appendChild(s)}this.pill=document.createElement("button"),this.pill.type="button",this.pill.className="dg-pill",this.pill.setAttribute("aria-label","\u5C55\u5F00\u9F99\u5A18\u770B\u677F\u5A18"),this.pill.innerHTML="<span>\u2726</span><span>\u9F99\u5A18</span>",this.pill.hidden=!0,this.root.appendChild(this.bubbleEl),this.root.appendChild(this.stageWrap),this.root.appendChild(this.toolbar),this.root.appendChild(this.popover),this.root.appendChild(this.pill),this.shadow.appendChild(this.root),document.body.appendChild(this.host)}bindEvents(){this._onPointerMove=t=>{if(this.destroyed||this.collapsed||this.host.hidden||t.pointerType&&t.pointerType!=="mouse")return;this.stage.setPointer(t.clientX,t.clientY);let e=this.stage.isOpaqueAt(t.clientX,t.clientY);this.stageWrap.style.pointerEvents=e?"auto":"none",e!==this.hoveredOpaque&&(this.hoveredOpaque=e,this.syncToolbarVisibility())},this._onTouchPointerDown=t=>{if(this.destroyed||this.collapsed||this.host.hidden||(this.lastTouchTapTime=0,!t.pointerType||t.pointerType==="mouse"))return;if((typeof t.composedPath=="function"?t.composedPath():[t.target]).some(a=>a===this.toolbar||a===this.popover||a===this.pill)){this.bumpTouchToolbar();return}this.stage.isOpaqueAt(t.clientX,t.clientY)?(t.preventDefault(),t.stopPropagation(),this.lastTouchTapTime=performance.now(),this.handlePoke(),this.bumpTouchToolbar()):(this.touchToolbarOpen||this.popoverOpen)&&this.dismissTouchToolbar()},this._onTouchCancel=()=>{this.lastTouchTapTime=0},this._onTouchClickSuppress=t=>{if(t.detail===0&&!t.pointerType||this.destroyed||!this.lastTouchTapTime)return;if(performance.now()-this.lastTouchTapTime>500){this.lastTouchTapTime=0;return}(typeof t.composedPath=="function"?t.composedPath():[t.target]).some(i=>i===this.toolbar||i===this.popover||i===this.pill)||(this.lastTouchTapTime=0,t.preventDefault(),t.stopPropagation())},this._onStageClick=t=>{this.destroyed||this.collapsed||this.host.hidden||this.lastTouchTapTime&&performance.now()-this.lastTouchTapTime<450||this.stage.isOpaqueAt(t.clientX,t.clientY)&&(t.stopPropagation(),this.handlePoke())},this._onOutsideClick=t=>{if(!this.popoverOpen)return;let e=typeof t.composedPath=="function"?t.composedPath():[t.target];!e.includes(this.popover)&&!e.includes(this.expToggleBtn)&&(this.popoverOpen=!1,this.popover.hidden=!0,this.syncToolbarVisibility())},this._onResize=()=>{this.updateResponsiveVisibility(),this.stage.setSize(this.effectiveWidth())},this._onVisibilityChange=()=>{this.stage.setPaused(document.hidden||this.collapsed||this.host.hidden)},this._onReducedMotionChange=t=>{this.stage.setReducedMotion(!!t.matches)},this.stageWrap.addEventListener("click",this._onStageClick),this.toolbar.addEventListener("pointerenter",()=>{this.toolbarHovered=!0,clearTimeout(this.hoverHideTimer),this.syncToolbarVisibility()}),this.toolbar.addEventListener("pointerleave",()=>{this.toolbarHovered=!1,this.syncToolbarVisibility()}),this.expToggleBtn.addEventListener("click",t=>{t.stopPropagation(),this.popoverOpen=!this.popoverOpen,this.popover.hidden=!this.popoverOpen,this.popoverOpen&&this.bubble.hide(),this.syncToolbarVisibility()}),this.soundBtn.addEventListener("click",t=>{t.stopPropagation(),this.setMuted(!this.muted),this.muted||this.sfx.play("poke")}),this.hideBtn.addEventListener("click",t=>{t.stopPropagation(),this.setCollapsed(!0)}),this.pill.addEventListener("click",t=>{t.stopPropagation(),this.setCollapsed(!1)}),window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),window.addEventListener("pointercancel",this._onTouchCancel,{capture:!0}),window.addEventListener("pointerdown",this._onTouchPointerDown,{capture:!0}),window.addEventListener("click",this._onTouchClickSuppress,{capture:!0}),window.addEventListener("click",this._onOutsideClick),window.addEventListener("resize",this._onResize,{passive:!0}),document.addEventListener("visibilitychange",this._onVisibilityChange),this.mediaReduced.addEventListener?.("change",this._onReducedMotionChange)}handlePoke(){this.stage.poke();let t=we[this.pokeIndex%we.length];this.pokeIndex+=1;let e=Math.random()<.45?this.bubble.pick("poke"):this.bubble.pick("expressions",t);this.playWithFeedback(t,e)}async playWithFeedback(t,e){!await this.triggerExpression(t)||this.destroyed||this.collapsed||this.host.hidden||(this.sfx.play(t),this.say(e))}bumpTouchToolbar(){this.touchToolbarOpen=!0,clearTimeout(this.touchToolbarTimer),this.syncToolbarVisibility(),this.touchToolbarTimer=setTimeout(()=>{this.dismissTouchToolbar()},ss)}dismissTouchToolbar(){clearTimeout(this.touchToolbarTimer),this.touchToolbarTimer=0,this.touchToolbarOpen=!1,this.popoverOpen=!1,this.popover.hidden=!0,this.syncToolbarVisibility(!0)}syncToolbarVisibility(t=!1){let e=!this.collapsed&&(this.hoveredOpaque||this.toolbarHovered||this.popoverOpen||this.touchToolbarOpen);clearTimeout(this.hoverHideTimer),e?this.toolbar.dataset.open="true":t?delete this.toolbar.dataset.open:this.toolbar.dataset.open==="true"&&(this.hoverHideTimer=setTimeout(()=>{!this.hoveredOpaque&&!this.toolbarHovered&&!this.popoverOpen&&!this.touchToolbarOpen&&delete this.toolbar.dataset.open},220))}isToolbarVisible(){return this.toolbar.dataset.open==="true"}updateSoundButton(){this.soundBtn.innerHTML=this.muted?rs:os;let t=this.muted?"\u5F00\u542F\u63D0\u793A\u97F3":"\u9759\u97F3\u63D0\u793A\u97F3";this.soundBtn.setAttribute("aria-label",t),this.soundBtn.setAttribute("title",t)}updateResponsiveVisibility(){let t=typeof window<"u"?window.innerWidth:1280,e=this.options.hideOnMobile&&t<this.options.mobileBreakpoint;this.host.hidden=e,this.stage.setPaused(e||this.collapsed||document.hidden)}applyCollapsedState(){this.stageWrap.hidden=this.collapsed,this.toolbar.hidden=this.collapsed,this.pill.hidden=!this.collapsed,this.collapsed&&(this.stageWrap.style.pointerEvents="none",this.hoveredOpaque=!1,this.toolbarHovered=!1,this.lastTouchTapTime=0,this.bubble.hide(),this.dismissTouchToolbar(),delete this.toolbar.dataset.open),this.stage.setPaused(this.collapsed||this.host.hidden||document.hidden)}triggerExpression(t){return this.destroyed||this.collapsed?Promise.resolve(!1):this.stage.triggerExpression(t)}say(t,e){this.destroyed||this.collapsed||this.popoverOpen||this.bubble.say(t,e)}setCollapsed(t){this.collapsed=!!t,Te(be,this.collapsed),this.applyCollapsedState()}isCollapsed(){return this.collapsed}setMuted(t){this.muted=!!t,Te(xe,this.muted),this.sfx.setMuted(this.muted),this.updateSoundButton()}isMuted(){return this.muted}destroy(){if(this.destroyed)return;this.destroyed=!0;let t=Symbol.for("dragon-girl-widget.active");window[t]===this&&delete window[t],clearTimeout(this.touchToolbarTimer),clearTimeout(this.hoverHideTimer),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointercancel",this._onTouchCancel,{capture:!0}),window.removeEventListener("pointerdown",this._onTouchPointerDown,{capture:!0}),window.removeEventListener("click",this._onTouchClickSuppress,{capture:!0}),window.removeEventListener("click",this._onOutsideClick),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibilityChange),this.mediaReduced.removeEventListener?.("change",this._onReducedMotionChange),this.bubble.destroy(),this.sfx.destroy(),this.stage.destroy(),this.host.remove()}};var ke=Symbol.for("dragon-girl-widget.active"),hs={},Me=()=>typeof window>"u"?hs:window,wt=typeof document<"u"?document.currentScript:null;function Rt(r,t,e="classic"){let s=e==="twin-stars"?"assets-twin-stars/":"assets/";if(!r)return`./${s}`;let i=t||typeof window<"u"&&window.location?.href||"http://localhost/";try{let a=new URL(r,i);return a.search="",a.hash="",`${a.href.slice(0,a.href.lastIndexOf("/")+1)}${s}`}catch{return`./${s}`}}function Ee(r={}){Se();let t={...r},e=t.skin==="twin-stars"?"twin-stars":"classic";if(!t.assetBaseUrl){let i=wt?.getAttribute?.("src")||wt?.src||"";i&&(t.assetBaseUrl=Rt(i,void 0,e))}let s=new xt(t);return Me()[ke]=s,s}function Se(){Ce()?.destroy()}function Ce(){return Me()[ke]??null}function U(r,t,e){if(!r.hasAttribute(t))return e;let s=(r.getAttribute(t)||"").trim().toLowerCase();return!(s==="false"||s==="0"||s==="no")}function ls(r){if(!r||!r.hasAttribute?.("data-dragon-auto-init"))return;let t=r.getAttribute("data-skin")==="twin-stars"?"twin-stars":"classic",e={skin:t,assetBaseUrl:r.getAttribute("data-asset-base-url")||Rt(r.getAttribute("src")||r.src,void 0,t),position:r.getAttribute("data-position")||"right",width:r.hasAttribute("data-width")?Number(r.getAttribute("data-width")):220,offsetX:r.hasAttribute("data-offset-x")?Number(r.getAttribute("data-offset-x")):20,offsetY:r.hasAttribute("data-offset-y")?Number(r.getAttribute("data-offset-y")):0,flip:U(r,"data-flip",!1),tilt:U(r,"data-tilt",!0),bubble:U(r,"data-bubble",!0),sound:U(r,"data-sound",!1),idleCycle:U(r,"data-idle-cycle",!0),idleGlance:U(r,"data-idle-glance",!0),hideOnMobile:U(r,"data-hide-on-mobile",!0),mobileBreakpoint:r.hasAttribute("data-mobile-breakpoint")?Number(r.getAttribute("data-mobile-breakpoint")):640,zIndex:r.hasAttribute("data-z-index")?Number(r.getAttribute("data-z-index")):9999},s=()=>Ee(e);typeof document<"u"&&document.readyState==="loading"?document.addEventListener("DOMContentLoaded",s,{once:!0}):s()}wt&&ls(wt);var wi={init:Ee,destroy:Se,getInstance:Ce,resolveAssetBaseUrl:Rt,EXPRESSION_NAMES:q};export{q as EXPRESSION_NAMES,wi as default,Se as destroy,Ce as getInstance,Ee as init,Rt as resolveAssetBaseUrl};
