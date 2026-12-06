(function(){
var root=document.documentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,NAME="Eman Shaban Elrhmany";
function $(i){return document.getElementById(i)}
/* theme */
try{var st=localStorage.getItem("theme")}catch(e){}
root.setAttribute("data-theme",st||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("theme").onclick=function(){var d=root.getAttribute("data-theme")==="dark"?"light":"dark";root.setAttribute("data-theme",d);try{localStorage.setItem("theme",d)}catch(e){}recolor()};
/* intro + typing */
var intro=$("intro"),pct=$("pct"),n=0,started=false;
function typeName(){if(started)return;started=true;var t=$("t");if(reduce){t.textContent=NAME;return}var i=0;(function s(){t.textContent=NAME.slice(0,++i);if(i<NAME.length)setTimeout(s,70+Math.random()*70)})()}
function endIntro(){intro.classList.add("hide");setTimeout(typeName,350)}
if(reduce){pct.textContent=100;endIntro()}else{var iv=setInterval(function(){n+=Math.ceil(Math.random()*7);if(n>=100){n=100;clearInterval(iv);setTimeout(endIntro,250)}pct.textContent=n},45)}
setTimeout(typeName,3600);
/* menu */
var mb=$("mb"),ov=$("ov");
function tog(o){ov.classList.toggle("open",o);mb.setAttribute("aria-expanded",o)}
mb.onclick=function(){tog(!ov.classList.contains("open"))};ov.onclick=function(e){if(e.target.tagName==="A")tog(false)};
/* progress */
var prog=$("prog");function sp(){var h=root.scrollHeight-innerHeight;prog.style.transform="scaleX("+(h>0?scrollY/h:0)+")"}addEventListener("scroll",sp,{passive:true});sp();
/* reveal + counters */
function count(el){var to=+el.dataset.to,k=0;(function s(){k+=Math.max(1,to/20);if(k>=to){el.textContent=to+"+";return}el.textContent=Math.floor(k);setTimeout(s,50)})()}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");var b=e.target.querySelector("b[data-to]");if(b){if(reduce)b.textContent=b.dataset.to+"+";else count(b)}io.unobserve(e.target)})},{threshold:.2});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
/* carousel */
var tr=$("track"),pb=$("pb");
function upd(){var m=tr.scrollWidth-tr.clientWidth;pb.style.width=(20+(m>0?tr.scrollLeft/m:0)*80)+"%"}
tr.addEventListener("scroll",upd,{passive:true});upd();
function go(d){tr.scrollBy({left:d*(tr.firstElementChild.offsetWidth+18),behavior:"smooth"})}
$("prev").onclick=function(){go(-1)};$("next").onclick=function(){go(1)};
/* form */
$("f").onsubmit=function(e){e.preventDefault();location.href="mailto:emanelrhmany@gmail.com?subject="+encodeURIComponent("Message from "+$("fn").value)+"&body="+encodeURIComponent($("fm").value+"\n\n"+$("fe").value)};
/* 3D */
var recolor=function(){};
try{
var ren=new THREE.WebGLRenderer({canvas:$("c"),alpha:true,antialias:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=8;
sc.add(new THREE.AmbientLight(0xffffff,.7));
var l1=new THREE.DirectionalLight(0xffc2dc,1.1);l1.position.set(4,5,6);sc.add(l1);
var l2=new THREE.DirectionalLight(0xc8b5f5,.9);l2.position.set(-5,-2,4);sc.add(l2);
var G=new THREE.Group();sc.add(G);
var km=new THREE.MeshStandardMaterial({roughness:.28,metalness:.35});
var knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.3,.4,200,28,2,3),km);G.add(knot);
var cols=[0xf2b8cf,0xdccdf0,0xf4e29a,0xbfe6c9,0xf2b8cf,0xdccdf0,0xf4e29a],orbs=[];
cols.forEach(function(c,i){var o=new THREE.Mesh(new THREE.SphereGeometry(.13+Math.random()*.15,24,24),new THREE.MeshStandardMaterial({color:c,roughness:.35}));o.userData={a:i/cols.length*6.283,r:2.5+Math.random()*.9,s:.3+Math.random()*.4,y:(Math.random()-.5)*2.4};G.add(o);orbs.push(o)});
recolor=function(){km.color.set(getComputedStyle(root).getPropertyValue("--acc").trim())};recolor();
function size(){var h=$("home");ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(h.clientWidth,h.clientHeight,false);cam.aspect=h.clientWidth/h.clientHeight;cam.updateProjectionMatrix();var w=innerWidth>760;G.position.set(w?3:0,w?0:-1.8,0);G.scale.setScalar(w?1:.8)}
size();addEventListener("resize",size);
var mx=0,my=0,tm=0;addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
(function loop(){requestAnimationFrame(loop);if(!reduce)tm+=.01;
knot.rotation.x=tm*.45+my*.6;knot.rotation.y=tm*.65+mx*.9;
orbs.forEach(function(o,i){var u=o.userData,a=u.a+tm*u.s;o.position.set(Math.cos(a)*u.r,u.y+Math.sin(tm*u.s*2+i)*.3,Math.sin(a)*u.r)});
G.position.y+=((innerWidth>760?Math.sin(tm)*.15:-1.8)-G.position.y)*.05;ren.render(sc,cam)})();
}catch(err){}
})();
