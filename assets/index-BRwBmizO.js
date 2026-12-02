var Eh=Object.defineProperty;var Th=(s,e,t)=>e in s?Eh(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var z=(s,e,t)=>Th(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const y={ink:"#1d2438",espresso:"#3a2824",seaMid:"#2d93c4",seaShallow:"#58c2d6",seaFoam:"#e8fbf8",grassHi:"#9ad66b",grassMid:"#6eb854",grassLo:"#4d9242",sandHi:"#f7e3ad",sandMid:"#e6c57e",stoneHi:"#ece3cf",stoneMid:"#cbbda0",stoneLo:"#998b73",cream:"#fff6e3",creamShade:"#e8d7b7",terracottaHi:"#e87856",terracotta:"#cf563f",terracottaLo:"#96392f",cobaltHi:"#5a9be0",cobalt:"#3b73b5",cobaltLo:"#274d82",mintHi:"#6ad1b3",mint:"#3ea88b",mintLo:"#287564",woodHi:"#c2834f",wood:"#945b34",woodLo:"#613821",goldHi:"#ffe77a",gold:"#f5b83d",goldLo:"#b8761f",sakuraHi:"#ffd1e0",sakuraMid:"#f28fae",sakuraLo:"#c75a80",pineHi:"#4fa169",pineMid:"#31754e",pineLo:"#1f4f38",flowerBlue:"#6bb4f2",flowerRed:"#eb5e6b",heartRed:"#e84a5f",cloud:"#f7fbff"};function Ts(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,t}class Cs{constructor(e){z(this,"ctx");this.canvas=e;const t=e.getContext("2d");if(!t)throw new Error("2D context unavailable");t.imageSmoothingEnabled=!1,this.ctx=t}px(e,t,n){this.ctx.fillStyle=n,this.ctx.fillRect(Math.floor(e),Math.floor(t),1,1)}rect(e,t,n,i,r){this.ctx.fillStyle=r,this.ctx.fillRect(Math.floor(e),Math.floor(t),Math.floor(n),Math.floor(i))}box(e,t,n,i,r,a=y.ink){this.rect(e,t,n,i,a),n>2&&i>2&&this.rect(e+1,t+1,n-2,i-2,r)}hline(e,t,n,i){this.rect(e,t,n,1,i)}vline(e,t,n,i){this.rect(e,t,1,n,i)}stamp(e,t,n,i){for(let r=0;r<n.length;r++){const a=n[r];for(let o=0;o<a.length;o++){const l=a[o],c=i[l];c&&this.px(e+o,t+r,c)}}}}function Oi(s,e,t,n,i){s.ctx.fillStyle="rgba(29, 36, 56, 0.28)",s.ctx.fillRect(e+1,t,n-2,i),s.ctx.fillRect(e,t+1,n,i-2)}function In(s,e,t,n,i,r,a,o){for(let l=0;l<i;l++){const c=Math.max(0,Math.floor((i-1-l)*.55)),h=n-c*2,d=e+c;if(s.hline(d,t+l,h,y.ink),h>2){const u=l<2?r:l<i-2?a:o;if(s.hline(d+1,t+l,h-2,u),l>=1&&l<i-1)for(let f=d+2+l%2;f<d+h-2;f+=3)s.px(f,t+l,l<2?a:o)}}s.hline(e,t+i,n,y.ink)}function Mi(s,e,t,n,i,r){s.hline(e,t,n,y.ink);for(let a=0;a<n;a++){const o=Math.floor(a/2)%2===0?i:r;s.rect(e+a,t+1,1,3,o),s.px(e+a,t+4,y.ink)}}function Xt(s,e,t,n=4,i=4,r=!0){s.box(e,t,n,i,r?y.goldHi:y.seaShallow,y.ink),n>=4&&i>=4&&(s.px(e+1,t+1,y.cloud),s.hline(e+1,t+i-2,n-2,r?y.gold:y.seaMid))}function mn(s,e,t,n){if(e>=2){const i=[y.terracottaHi,y.goldHi,y.mintHi,y.sakuraHi];for(let r=-8;r<=8;r+=2)s.px(t+r,n+13+(Math.abs(r)%4===0?0:1),i[Math.abs(r)%i.length])}e>=3&&(s.rect(t-1,n-2,3,3,y.ink),s.px(t,n-1,y.goldHi),s.px(t,n-3,y.gold))}function Nr(s,e){const t=Ts(32,36),n=new Cs(t);Oi(n,2,31,28,4);const i=e>=3?2:e===2?1:0;if(s==="cafe")n.box(4,15-i,24,17+i,y.cream,y.ink),n.rect(5,28,22,3,y.creamShade),In(n,3,7-i,26,8,y.cobaltHi,y.cobalt,y.cobaltLo),Mi(n,5,19,22,y.cobaltHi,y.cloud),n.box(13,24,6,8,y.wood,y.ink),n.px(17,28,y.goldHi),Xt(n,7,24,4,4,!0),Xt(n,21,24,4,4,!0),n.box(13,9-i,6,5,y.cream,y.ink),n.rect(14,10-i,4,3,y.espresso),n.px(15,7-i,y.cloud),n.px(16,6-i,y.cloud),e>=2&&(n.rect(25,29,4,3,y.wood),n.rect(24,27,6,2,y.terracottaHi)),mn(n,e,16,7-i);else if(s==="bakery")n.box(4,15-i,24,17+i,y.cream,y.ink),n.rect(5,28,22,3,y.sandMid),n.box(22,4-i,5,9,y.terracotta,y.ink),n.hline(21,4-i,7,y.ink),n.hline(22,5-i,5,y.terracottaHi),In(n,3,8-i,26,8,y.terracottaHi,y.terracotta,y.terracottaLo),Mi(n,6,19,20,y.goldHi,y.terracottaHi),n.box(13,24,6,8,y.woodHi,y.ink),Xt(n,6,24,5,4,!0),Xt(n,21,24,5,4,!0),n.rect(13,11-i,6,3,y.ink),n.rect(14,12-i,4,1,y.goldHi),mn(n,e,16,8-i);else if(s==="orchard"){n.box(3,18,26,14,y.grassMid,y.ink),n.rect(4,19,24,12,y.grassHi),n.box(4,13-i,14,14+i,y.woodHi,y.ink),In(n,3,8-i,16,6,y.mintHi,y.mint,y.mintLo),n.box(9,21,4,6,y.woodLo,y.ink),Xt(n,5,19,3,3,!0);const r=(a,o)=>{n.rect(a+2,o+6,2,4,y.woodLo),n.box(a,o,7,7,y.pineHi,y.ink),n.rect(a+1,o+1,5,3,y.grassHi),n.px(a+2,o+2,y.gold),n.px(a+4,o+4,y.terracottaHi),n.px(a+1,o+4,y.goldHi)};r(20,14-i),r(19,22),e>=2&&(n.box(12,26,5,5,y.gold,y.ink),n.hline(13,28,3,y.woodLo)),mn(n,e,11,8-i)}else if(s==="inn"){n.box(4,12-i,24,20+i,y.cream,y.ink),n.rect(5,29,22,2,y.stoneMid),In(n,2,5-i,28,8,y.terracottaHi,y.terracotta,y.terracottaLo),Xt(n,7,14-i,4,4,!0),Xt(n,14,14-i,4,4,!0),Xt(n,21,14-i,4,4,!0),n.rect(6,18-i,20,3,y.wood),n.hline(6,18-i,20,y.ink);for(let r=7;r<25;r+=2)n.px(r,19-i,y.woodHi);n.box(13,24,6,8,y.cobalt,y.ink),n.px(17,28,y.goldHi),n.rect(7,28,4,3,y.sakuraMid),n.rect(21,28,4,3,y.flowerBlue),mn(n,e,16,5-i)}else if(s==="fishery"){n.box(3,24,26,8,y.wood,y.ink);for(let r=5;r<28;r+=3)n.vline(r,25,6,y.woodLo);n.box(5,13-i,16,13+i,y.stoneHi,y.ink),In(n,4,7-i,18,7,y.cobaltHi,y.cobalt,y.cobaltLo),n.box(10,20,5,6,y.woodLo,y.ink),Xt(n,6,18,3,3,!0),n.vline(24,12,14,y.woodLo),n.hline(20,12,6,y.woodLo),n.vline(25,13,5,y.stoneHi),n.rect(24,18,3,2,y.seaShallow),n.px(25,19,y.cloud),mn(n,e,13,7-i)}else if(s==="bistro")n.box(4,14-i,24,18+i,y.woodHi,y.ink),n.rect(5,15-i,22,6,y.cream),In(n,2,7-i,28,8,y.espresso,y.terracottaLo,y.ink),n.hline(4,10-i,24,y.terracotta),Mi(n,5,18,22,y.terracotta,y.cream),n.box(7,23,18,6,y.gold,y.ink),n.rect(8,24,16,2,y.goldHi),n.rect(10,26,4,2,y.terracottaHi),n.rect(18,26,4,2,y.terracottaHi),n.rect(5,21,2,3,y.heartRed),n.rect(25,21,2,3,y.heartRed),mn(n,e,16,7-i);else if(s==="lighthouse")n.box(4,25,24,7,y.stoneMid,y.ink),n.box(10,10-i,12,18+i,y.cloud,y.ink),n.rect(11,14-i,10,4,y.terracotta),n.rect(11,22-i,10,4,y.terracotta),n.box(9,4-i,14,7,y.goldHi,y.ink),n.rect(11,5-i,10,5,y.cloud),n.rect(13,6-i,6,3,y.goldHi),In(n,9,1,14,4,y.terracottaHi,y.terracotta,y.terracottaLo),n.box(4,21,8,9,y.cream,y.ink),Xt(n,6,23,3,3,!0),n.box(14,26,4,6,y.cobalt,y.ink);else if(s==="arcade")n.box(4,17,24,15,y.cream,y.ink),n.box(8,3-i,16,15,y.seaShallow,y.ink),n.rect(9,4-i,14,13,"rgba(0,0,0,0)"),n.ctx.clearRect(10,5-i,12,11),n.vline(16,4-i,13,y.gold),n.hline(9,10-i,14,y.gold),n.rect(14,2-i,4,3,y.terracottaHi),n.rect(6,9-i,4,3,y.goldHi),n.rect(22,9-i,4,3,y.sakuraMid),n.rect(14,15-i,4,3,y.mintHi),Mi(n,4,17,24,y.sakuraMid,y.goldHi),n.box(12,23,8,9,y.cobalt,y.ink),n.rect(13,24,6,3,y.goldHi),Xt(n,6,24,4,4,!0),Xt(n,22,24,4,4,!0),mn(n,e,16,4-i);else if(s==="night_market"){n.box(3,26,26,6,y.stoneMid,y.ink),n.box(4,15,11,13,y.woodHi,y.ink),Mi(n,3,12,13,y.terracotta,y.goldHi),n.rect(6,18,7,4,y.goldHi),n.box(17,15,11,13,y.woodHi,y.ink),Mi(n,16,12,13,y.mint,y.cream),n.rect(19,18,7,4,y.goldHi),n.vline(4,6-i,8,y.woodLo),n.vline(27,6-i,8,y.woodLo),n.hline(4,7-i,24,y.ink);const r=[y.heartRed,y.goldHi,y.terracottaHi,y.goldHi,y.heartRed];for(let a=0;a<5;a++)n.box(6+a*4,8-i,3,4,r[a],y.ink);mn(n,e,16,6-i)}else if(s==="onsen")n.box(3,18,26,14,y.stoneMid,y.ink),n.box(6,21,20,9,y.seaShallow,y.stoneLo),n.hline(8,23,10,y.seaFoam),n.hline(14,26,8,y.seaFoam),n.box(5,10-i,22,11+i,y.woodHi,y.ink),In(n,3,5-i,26,6,y.pineHi,y.pineMid,y.pineLo),Xt(n,8,13-i,5,4,!0),Xt(n,19,13-i,5,4,!0),n.rect(14,13-i,4,5,y.cobalt),n.box(2,16,6,5,y.sakuraMid,y.ink),n.px(4,17,y.sakuraHi),mn(n,e,16,5-i);else if(s==="aquarium"){n.box(3,21,26,11,y.cream,y.ink);for(let r=0;r<14;r++){const a=Math.max(0,Math.floor((13-r)*.65)),o=26-a*2;if(n.hline(3+a,8-i+r,o,y.ink),o>2){const l=r<4?y.seaFoam:r<9?y.seaShallow:y.seaMid;n.hline(4+a,8-i+r,o-2,l)}}n.rect(11,14-i,4,2,y.goldHi),n.rect(18,16-i,3,2,y.terracottaHi),n.rect(14,18-i,3,2,y.sakuraHi),n.box(12,23,8,9,y.cobalt,y.ink),Xt(n,6,24,4,4,!1),Xt(n,22,24,4,4,!1),mn(n,e,16,6-i)}else if(s==="opera"){n.box(3,16-i,26,16+i,y.cloud,y.ink),n.rect(4,28,24,3,y.stoneHi),In(n,2,9-i,28,7,y.cloud,y.stoneHi,y.cobaltHi),n.box(10,4-i,12,7,y.gold,y.ink),n.rect(12,5-i,8,3,y.goldHi);for(let r=6;r<=22;r+=5)n.box(r,21,4,9,y.goldHi,y.ink),n.rect(r+1,22,2,5,y.cobaltLo);n.box(13,22,6,10,y.heartRed,y.ink),n.rect(14,23,4,3,y.goldHi),mn(n,e,16,4-i)}return t}function qo(s,e=0){const t=Ts(16,22),n=new Cs(t);if(s==="cobble_road"){n.rect(0,6,16,16,y.stoneMid);const i=[[1,7,6,4],[8,7,7,4],[0,12,4,4],[5,12,6,4],[12,12,4,4],[1,17,7,4],[9,17,6,4]];for(const[r,a,o,l]of i)n.rect(r,a,o,l,y.stoneHi),n.hline(r,a+l-1,o,y.stoneLo),n.vline(r+o-1,a,l,y.stoneLo)}else if(s==="sakura_tree"){Oi(n,3,18,10,3),n.box(6,12,4,8,y.wood,y.ink),n.vline(7,13,6,y.woodHi);const i=e%2===0?0:1;n.box(2+i,4,12,9,y.sakuraMid,y.ink),n.box(4+i,2,8,5,y.sakuraHi,y.ink),n.rect(3+i,5,10,6,y.sakuraMid),n.rect(4+i,3,7,4,y.sakuraHi),n.px(4+i,9,y.sakuraLo),n.px(10+i,10,y.sakuraLo),n.px(6+i,4,y.cloud)}else if(s==="pine_tree")Oi(n,3,18,10,3),n.box(6,14,4,6,y.woodLo,y.ink),n.box(2,10,12,6,y.pineLo,y.ink),n.rect(3,11,10,3,y.pineMid),n.box(3,6,10,5,y.pineMid,y.ink),n.rect(4,7,8,2,y.pineHi),n.box(5,2,6,5,y.pineHi,y.ink),n.rect(6,3,3,2,y.grassHi);else if(s==="flower_bed"){n.box(1,11,14,9,y.wood,y.ink),n.rect(2,12,12,7,y.grassLo),n.rect(3,13,10,5,y.grassMid);const i=[[3,13,y.flowerBlue],[6,14,y.sakuraHi],[10,13,y.flowerRed],[4,16,y.goldHi],[8,16,y.flowerBlue],[11,16,y.sakuraMid]];for(const[r,a,o]of i)n.rect(r,a,2,2,o),n.px(r,a,y.cloud)}else if(s==="fountain"){Oi(n,1,18,14,3),n.box(1,11,14,9,y.stoneHi,y.ink),n.box(3,13,10,5,y.seaShallow,y.stoneLo),n.box(6,8,4,7,y.stoneHi,y.ink);const i=e%2===0?4:5;n.rect(7,8-i,2,i,y.seaFoam),n.px(5,9-e%2,y.seaFoam),n.px(10,9-(e+1)%2,y.seaFoam),n.hline(4,15+e%2,8,y.seaFoam)}else s==="harbor_lamp"?(Oi(n,5,18,6,3),n.box(6,15,4,5,y.stoneHi,y.ink),n.vline(7,7,9,y.pineLo),n.vline(8,7,9,y.pineMid),n.box(5,3,6,5,y.goldHi,y.ink),n.hline(5,2,6,y.pineLo)):s==="sea_fence"&&(Oi(n,2,18,12,3),n.box(2,10,4,9,y.stoneHi,y.ink),n.box(10,10,4,9,y.stoneHi,y.ink),n.box(4,11,8,3,y.woodHi,y.ink),n.box(5,14,6,4,y.cream,y.stoneLo));return t}function Ns(s,e,t,n,i){const r=Ts(16,22),a=new Cs(r);a.ctx.fillStyle="rgba(29, 36, 56, 0.34)",a.ctx.fillRect(4,19,8,2),a.ctx.fillRect(5,18,6,4);const o=t%2===1?-1:0;return t%2===0?(a.rect(5,16,2,4,y.ink),a.rect(9,16,2,3,y.ink),a.px(5,19,y.woodLo)):(a.rect(5,16,2,3,y.ink),a.rect(9,16,2,4,y.ink),a.px(9,19,y.woodLo)),a.box(4,10+o,8,7,s,y.ink),a.vline(5,11+o,4,y.cloud),a.rect(3,11+o+t%2,1,4,y.ink),a.rect(12,11+o+(t+1)%2,1,4,y.ink),i==="foodies"?a.rect(6,12+o,4,4,y.cloud):i==="vips"?a.hline(5,15+o,6,y.goldHi):i==="locals"&&a.hline(5,13+o,6,y.woodHi),a.box(4,4+o,8,7,"#ffe0bd",y.ink),a.px(5,8+o,"#f28fae"),a.px(10,8+o,"#f28fae"),a.px(6,7+o,y.ink),a.px(9,7+o,y.ink),i==="foodies"?(a.box(4,1+o,8,4,y.cloud,y.ink),a.hline(5,4+o,6,y.stoneMid)):i==="vips"?(a.hline(2,4+o,12,y.ink),a.hline(3,3+o,10,y.goldHi),a.box(4,1+o,8,3,y.gold,y.ink),a.hline(5,3+o,6,y.heartRed)):(a.rect(4,3+o,8,3,y.ink),a.rect(5,3+o,6,2,e),a.px(5,4+o,e),a.px(10,4+o,e)),n&&(a.vline(12,2+o,10,y.woodLo),a.box(2,0,12,4,y.terracottaHi,y.ink),a.hline(4,1,8,y.goldHi)),r}function Yo(s){const e=Ts(s?28:22,s?22:16),t=new Cs(e);return s?(t.box(3,14,22,7,y.wood,y.ink),t.hline(5,18,18,y.woodLo),t.hline(4,15,20,y.gold),t.vline(13,2,13,y.woodLo),t.box(7,3,12,10,y.cloud,y.ink),t.rect(8,7,10,2,y.cobaltHi),t.rect(14,1,4,2,y.terracottaHi)):(t.box(3,9,16,6,y.woodHi,y.ink),t.hline(4,13,14,y.woodLo),t.box(7,6,8,4,y.cream,y.ink),t.rect(9,7,4,2,y.seaShallow),t.vline(15,2,5,y.ink),t.rect(16,2,3,2,y.terracottaHi)),e}const hs=["cafe","bakery","orchard","inn","fishery","bistro","lighthouse","arcade","night_market","onsen","aquarium","opera","sakura_tree","pine_tree","flower_bed","fountain","harbor_lamp","sea_fence","ferry","clipper","rowboat","pier_gate","villager_locals","villager_foodies","villager_seniors","villager_families","villager_vips","villager_captain","villager_kid","umbrella"],Zo={locals:'<circle cx="20" cy="20" r="18" fill="#172638" stroke="#d9b878" stroke-width="1.3"/><path d="M20 9V28M15 14H25M12 22C12 27 16 30 20 30C24 30 28 27 28 22" stroke="#e6d6b3" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="20" cy="9" r="2.2" stroke="#d9b878" stroke-width="1.4" fill="none"/>',foodies:'<circle cx="20" cy="20" r="18" fill="#291d1d" stroke="#d9a478" stroke-width="1.3"/><path d="M13 13H27L25 22C24.5 24.5 22.5 26 20 26C17.5 26 15.5 24.5 15 22L13 13Z" stroke="#f0d7a0" stroke-width="1.5" fill="rgba(217,164,120,0.16)" stroke-linejoin="round"/><path d="M20 26V31M16 31H24" stroke="#d9a478" stroke-width="1.5" stroke-linecap="round"/>',seniors:'<circle cx="20" cy="20" r="18" fill="#182824" stroke="#87be9e" stroke-width="1.3"/><path d="M20 9L26 24H14Z" stroke="#b8e0c9" stroke-width="1.5" fill="rgba(135,190,158,0.18)" stroke-linejoin="round"/><path d="M20 24V30M11 29C14 27 17 31 20 29C23 27 26 31 29 29" stroke="#87be9e" stroke-width="1.4" stroke-linecap="round" fill="none"/>',families:'<circle cx="20" cy="20" r="18" fill="#1a2634" stroke="#7fb3cc" stroke-width="1.3"/><path d="M20 8L28 24H20Z" fill="rgba(240,234,220,0.22)" stroke="#e8e2d2" stroke-width="1.4" stroke-linejoin="round"/><path d="M19 12L12 24H19Z" stroke="#d9b878" stroke-width="1.3" stroke-linejoin="round" fill="none"/><path d="M10 27H30L27.5 31H12.5Z" stroke="#7fb3cc" stroke-width="1.4" stroke-linejoin="round" fill="none"/>',vips:'<circle cx="20" cy="20" r="18" fill="#231d2d" stroke="#e2c07d" stroke-width="1.4"/><path d="M20 8L23 16L31 17L25 22L27 30L20 25.5L13 30L15 22L9 17L17 16Z" stroke="#f0d7a0" stroke-width="1.4" fill="rgba(226,192,125,0.22)" stroke-linejoin="round"/>'};function Ko(s,e=0){const t=Zo[s]??Zo.locals;return"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">${t}</svg>`)}const lc={};let Jo=!1;function cc(){let s=0;for(const e of hs)lc[e]&&(s+=1);return{loaded:s,total:hs.length,allReady:s===hs.length}}function Ch(s){if(typeof Image>"u")return;if(Jo){cc().allReady&&(s==null||s());return}Jo=!0;let e=0;const t=()=>{e+=1,e>=hs.length&&(s==null||s())},n=(i,r)=>{const a=new Image;a.decoding="async",a.onload=()=>{lc[i]=!0,t()},a.onerror=()=>{r<3?window.setTimeout(()=>n(i,r+1),220*r):t()},a.src=r===1?`./sprites/${i}.png`:`./sprites/${i}.png?r=${r}`};for(const i of hs)n(i,1)}const Ah={coin:{rows:["..kkkk..",".kGGGGk.","kGHGGDGk","kGHGGDGk","kGHGGDGk","kGGGGDGk",".kDDDDk.","..kkkk.."],map:{k:y.ink,G:y.gold,H:y.goldHi,D:y.goldLo}},heart:{rows:[".kk..kk.","kRRkkRRk","kHRRRRRk","kRRRRRRk",".kRRRRk.","..kRRk..","...kk...","........"],map:{k:y.ink,R:y.heartRed,H:y.sakuraHi}},permit:{rows:[".kkkkkk.","kPPPPPPk","kPBBBBPk","kPPPPPPk","kPBBPPPk","kPPPGGPk","kPPPPPPk",".kkkkkk."],map:{k:y.ink,P:y.cream,B:y.cobalt,G:y.terracotta}},mood:{rows:["..kkkk..",".kGGGGk.","kGkGGkGk","kGGGGGGk","kGkGGkGk","kGGkkGGk",".kGGGGk.","..kkkk.."],map:{k:y.ink,G:y.goldHi}},shield:{rows:[".kkkkkk.","kBBBBBBk","kBHBBBBk","kBHHBBBk","kBBBBBBk",".kBBBBk.","..kBBk..","...kk..."],map:{k:y.ink,B:y.cobalt,H:y.seaShallow}},build:{rows:["...kk...","..kRRk..",".kRRRRk.","kRRRRRRk",".kCCCCk.",".kCWWCk.",".kCWWCk.",".kkkkkk."],map:{k:y.ink,R:y.terracotta,C:y.cream,W:y.wood}},decor:{rows:["..kkkk..",".kPPPPk.","kPHPPPPk","kPPPPPPk",".kkWWkk.","...WW...","..kWWk..","..kkkk.."],map:{k:y.ink,P:y.sakuraMid,H:y.sakuraHi,W:y.wood}},reclaim:{rows:["........","..kkkk..",".kGGGGk.","kGSSSSGk","kSSSSSSk","BBBBBBBB","BFFFFFFB","BBBBBBBB"],map:{k:y.ink,G:y.grassHi,S:y.sandHi,B:y.seaMid,F:y.seaFoam}},hall:{rows:["...kk...",".kkGGkk.","kBBBBBBk",".kCkCkC.",".kCkCkC.",".kCkCkC.","kCCCCCCk","kkkkkkkk"],map:{k:y.ink,G:y.gold,B:y.cobalt,C:y.cream}},codex:{rows:[".kkkkkk.","kRRRRRRk","kRPGGPRk","kRPPPPRk","kRPPPPRk","kRRRRRRk","kCCCCCCk",".kkkkkk."],map:{k:y.ink,R:y.terracotta,P:y.cream,G:y.goldHi,C:y.stoneMid}},lock:{rows:["..kkkk..",".k....k.",".k....k.","kkkkkkkk","kGGGGGGk","kGGkkGGk","kGGGGGGk","kkkkkkkk"],map:{k:y.ink,G:y.stoneMid}},star:{rows:["...kk...","..kGGk..","kkHGGGkk",".kGGGGk.","..kGGk..",".kGkkGk.",".kk..kk.","........"],map:{k:y.ink,G:y.gold,H:y.goldHi}},trophy:{rows:["kkkkkkkk","kHGGGGGk","kGGGGGGk",".kGGGGk.","..kGGk..","...kk...",".kGGGGk.",".kkkkkk."],map:{k:y.ink,G:y.gold,H:y.goldHi}},chat:{rows:[".kkkkkk.","kCCCCCCk","kCBBBBCk","kCBBCCCk","kCCCCCCk",".kkCCkk.",".kCkk...",".kk....."],map:{k:y.ink,C:y.cloud,B:y.cobalt}},ship:{rows:["...k....","...kCC..","...kCCC.","...kCC..","kWWWWWWk",".kWWWWk.","BBBBBBBB","........"],map:{k:y.ink,C:y.cloud,W:y.woodHi,B:y.seaMid}},storm:{rows:["..kkkk..",".kCCCCk.","kCCCCCCk",".kkkkkk.","..kGGk..",".kGGk...","..kGk...","........"],map:{k:y.ink,C:y.stoneMid,G:y.goldHi}},sound:{rows:["....k...","..kkWk..","kkWWk.k.","kWWWk..k","kWWWk..k","kkWWk.k.","..kkWk..","....k..."],map:{k:y.ink,W:y.goldHi}},mute:{rows:["....k...","..kkWk.R","kkWWk.R.","kWWWkR..","kWWWkR..","kkWWk.R.","..kkWk.R","....k..."],map:{k:y.ink,W:y.stoneMid,R:y.heartRed}}};let Ds=null;function Is(){if(Ds)return Ds;const s=["cafe","bakery","orchard","inn","fishery","bistro","lighthouse","arcade","night_market","onsen","aquarium","opera"],e=u=>"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">${u}</svg>`),t={cafe:e('<polygon points="24,38 8,30 8,19 24,27" fill="#d9ceb8"/><polygon points="24,38 40,30 40,19 24,27" fill="#bcae96"/><polygon points="24,27 8,19 24,11 40,19" fill="#ece4d3"/><polygon points="24,27 40,19 44,23 28,31" fill="#3b638a"/><polygon points="29,24.5 34,22 38,26 33,28.5" fill="#f4efe2"/><rect x="13" y="25" width="7" height="6" rx="1" fill="#ffb852" opacity="0.9"/>'),bakery:e('<polygon points="24,39 9,31 9,20 24,28" fill="#e6dcc8"/><polygon points="24,39 39,31 39,20 24,28" fill="#c7b9a0"/><polygon points="24,11 7,20 24,28" fill="#c46b4b"/><polygon points="24,11 41,20 24,28" fill="#a8563a"/><rect x="29" y="10" width="4.5" height="9" rx="1" fill="#b0a38e"/><rect x="14" y="26" width="6" height="6" rx="1" fill="#ffb852"/>'),orchard:e('<polygon points="20,37 8,31 8,22 20,28" fill="#e5dbc7"/><polygon points="20,37 30,32 30,23 20,28" fill="#c7b99f"/><polygon points="19,15 7,22 20,28 31,22" fill="#6c8c75"/><circle cx="34" cy="24" r="7.5" fill="#496c52"/><circle cx="32" cy="22" r="1.4" fill="#e69e3d"/><circle cx="36" cy="25" r="1.4" fill="#e69e3d"/><circle cx="31" cy="27" r="1.3" fill="#e69e3d"/>'),inn:e('<polygon points="24,40 9,32 9,17 24,25" fill="#e8dfd0"/><polygon points="24,40 39,32 39,17 24,25" fill="#c7b9a2"/><polygon points="24,9 7,17 24,25" fill="#b67261"/><polygon points="24,9 41,17 24,25" fill="#9a5d4e"/><rect x="14" y="22" width="5" height="5" fill="#ffb852"/><rect x="14" y="29" width="5" height="5" fill="#ffb852"/><rect x="29" y="25" width="5" height="5" fill="#ffb852"/>'),fishery:e('<polygon points="24,39 7,31 24,23 41,31" fill="#855e40"/><polygon points="24,35 12,29 12,19 24,25" fill="#d9ceb7"/><polygon points="24,35 36,29 36,19 24,25" fill="#bcae94"/><polygon points="24,11 10,19 24,25 38,19" fill="#4b5f73"/><rect x="16" y="24" width="5" height="5" fill="#ffb852"/>'),bistro:e('<polygon points="24,39 8,31 8,19 24,27" fill="#dfd3bc"/><polygon points="24,39 40,31 40,19 24,27" fill="#bfb097"/><polygon points="24,10 6,19 24,27" fill="#7b4046"/><polygon points="24,10 42,19 24,27" fill="#613036"/><rect x="13" y="25" width="7" height="6" fill="#ffb852"/><rect x="28" y="25" width="7" height="6" fill="#ffb852"/>'),lighthouse:e('<polygon points="24,41 13,36 24,31 35,36" fill="#c7b9a0"/><polygon points="18,35 20,14 28,14 30,35" fill="#ece4d3"/><polygon points="19.2,23 19.6,18 28.4,18 28.8,23" fill="#b8463e"/><rect x="19" y="12" width="10" height="2.4" fill="#2c343d"/><rect x="20.5" y="8" width="7" height="4.5" fill="#ffd278"/><polygon points="24,4 19,8 29,8" fill="#589187"/><polygon points="27.5,9 44,5 44,15 27.5,11" fill="#ffd782" opacity="0.38"/>'),arcade:e('<polygon points="24,39 10,32 10,21 24,28" fill="#e8dfd0"/><polygon points="24,39 38,32 38,21 24,28" fill="#c9bba4"/><polygon points="24,8 8,21 24,28 40,21" fill="#589187"/><circle cx="24" cy="7.5" r="2.2" fill="#d6b46c"/><rect x="14" y="26" width="18" height="5" rx="1" fill="#ffb852" opacity="0.85"/>'),night_market:e('<polygon points="24,39 8,31 24,23 40,31" fill="#855e40"/><polygon points="24,12 7,21 24,28 41,21" fill="#b8463e"/><polygon points="24,12 18,24 24,28 30,24" fill="#f4efe2"/><circle cx="14" cy="26" r="2" fill="#ffd278"/><circle cx="20" cy="29" r="2" fill="#ffd278"/><circle cx="28" cy="29" r="2" fill="#ffd278"/><circle cx="34" cy="26" r="2" fill="#ffd278"/>'),onsen:e('<polygon points="24,40 8,32 24,24 40,32" fill="#b0a38e"/><polygon points="24,37 13,32 24,27 35,32" fill="#57b9c4"/><polygon points="24,27 10,20 10,14 24,21" fill="#e2d7c3"/><polygon points="24,27 38,20 38,14 24,21" fill="#c2b49d"/><polygon points="24,8 8,15 24,22 40,15" fill="#4b5f73"/>'),aquarium:e('<polygon points="24,40 8,32 8,23 24,31" fill="#e8dfd0"/><polygon points="24,40 40,32 40,23 24,31" fill="#c7b9a2"/><path d="M10,24 A14,14 0 0,1 38,24 Z" fill="#5eb2be" opacity="0.88"/><path d="M24,10 A6,14 0 0,1 24,28" stroke="#ece4d3" stroke-width="1.3"/><path d="M12,24 Q24,30 36,24" stroke="#ece4d3" stroke-width="1.3"/>'),opera:e('<polygon points="24,40 8,32 8,21 24,29" fill="#ece4d3"/><polygon points="24,40 40,32 40,21 24,29" fill="#cbc0aa"/><path d="M14,22 A10,10 0 0,1 34,22 Z" fill="#589187"/><polygon points="24,6 22,12 26,12" fill="#d6b46c"/><rect x="13" y="27" width="4" height="7" fill="#ffb852"/><rect x="19" y="29" width="4" height="7" fill="#ffb852"/><rect x="28" y="28" width="5" height="7" fill="#ffb852"/>')},n={cobble_road:e('<polygon points="24,11 42,20 24,29 6,20" fill="#d6cab3" stroke="#9e917d" stroke-width="1.4"/><polygon points="24,14 33,18.5 24,23 15,18.5" fill="#ece4d3"/><polygon points="6,20 24,29 24,34 6,25" fill="#9e917d"/><polygon points="42,20 24,29 24,34 42,25" fill="#7d7261"/>'),sakura_tree:e('<rect x="22" y="27" width="4" height="12" rx="1" fill="#5c4232"/><circle cx="24" cy="18" r="10" fill="#e6b5be"/><circle cx="17" cy="22" r="6.5" fill="#d9a1ac"/><circle cx="31" cy="22" r="6.5" fill="#eed0d6"/>'),pine_tree:e('<rect x="22.5" y="33" width="3" height="7" fill="#4b3627"/><polygon points="24,7 14,34 34,34" fill="#496c52"/><polygon points="15,17 9,35 21,35" fill="#36523e"/><polygon points="33,19 27,35 39,35" fill="#537a5d"/>'),flower_bed:e('<polygon points="24,36 10,29 10,23 24,30" fill="#d9cdb6"/><polygon points="24,36 38,29 38,23 24,30" fill="#b8aa95"/><polygon points="24,30 10,23 24,16 38,23" fill="#496c52"/><circle cx="20" cy="22" r="2.2" fill="#e6b5be"/><circle cx="27" cy="21" r="2.2" fill="#e29236"/><circle cx="24" cy="25" r="2.2" fill="#f4efe2"/>'),fountain:e('<polygon points="24,37 9,29 9,23 24,31" fill="#e2d9c6"/><polygon points="24,37 39,29 39,23 24,31" fill="#c2b6a0"/><polygon points="24,29 12,23 24,17 36,23" fill="#57b9c4"/><rect x="22" y="13" width="4" height="10" rx="1" fill="#ece4d3"/><circle cx="24" cy="11" r="3" fill="#c7eef2"/>'),harbor_lamp:e('<rect x="19" y="34" width="10" height="7" rx="1" fill="#d9cdb6"/><rect x="22.8" y="17" width="2.4" height="18" fill="#2c343d"/><circle cx="24" cy="13" r="8.5" fill="#ffd278" opacity="0.28"/><rect x="20.5" y="10" width="7" height="7" rx="1.5" fill="#ffd278"/><polygon points="24,6 19,10 29,10" fill="#2c343d"/>'),sea_fence:e('<polygon points="10,20 17,23.5 17,37 10,33.5" fill="#e8dfd0"/><polygon points="31,12 38,15.5 38,29 31,25.5" fill="#d9cdb6"/><polygon points="16,22 33,14 33,18 16,26" fill="#855e40"/><polygon points="16,31 33,23 33,27 16,35" fill="#c7b9a0"/>')},i={},r={};for(const u of s){const f=Nr(u,1),m=Nr(u,2),x=Nr(u,3);i[u]=[f,m,x],r[u]=t[u]}const a=["cobble_road","sakura_tree","pine_tree","flower_bed","fountain","harbor_lamp","sea_fence"],o={},l={};for(const u of a){const f=qo(u,0),m=qo(u,1);o[u]=[f,m],l[u]=n[u]}const c={locals:{shirt:"#3b73b5",hair:"#3a2824"},foodies:{shirt:"#e87856",hair:"#613821"},seniors:{shirt:"#3ea88b",hair:"#ece3cf"},families:{shirt:"#f5b83d",hair:"#945b34"},vips:{shirt:"#f28fae",hair:"#ffe77a"}},h={};for(const[u,f]of Object.entries(c))h[u]={normal:[Ns(f.shirt,f.hair,0,!1,u),Ns(f.shirt,f.hair,1,!1,u)],rain:[Ns(f.shirt,f.hair,0,!0,u),Ns(f.shirt,f.hair,1,!0,u)]};const d={};for(const[u,f]of Object.entries(Ah)){const m=Ts(8,8);new Cs(m).stamp(0,0,f.rows,f.map),d[u]=m.toDataURL()}return Ds={buildings:i,decors:o,villagers:h,ferry:Yo(!1),clipper:Yo(!0),buildingDataUrls:r,decorDataUrls:l,iconDataUrls:d},Ds}const Rh={coin:'<circle cx="10" cy="10" r="7.2" stroke="#e2c07d" stroke-width="1.45" fill="rgba(226,192,125,0.14)"/><circle cx="10" cy="10" r="4.2" stroke="#e2c07d" stroke-width="1.1"/><path d="M10 7.4V12.6" stroke="#f0dfb8" stroke-width="1.35" stroke-linecap="round"/>',heart:'<path d="M10 16.4C10 16.4 3.4 12.2 3.4 7.7C3.4 5.4 5.2 3.8 7.3 3.8C8.6 3.8 9.5 4.5 10 5.4C10.5 4.5 11.4 3.8 12.7 3.8C14.8 3.8 16.6 5.4 16.6 7.7C16.6 12.2 10 16.4 10 16.4Z" stroke="#d98982" stroke-width="1.45" fill="rgba(217,137,130,0.15)" stroke-linejoin="round"/>',permit:'<rect x="3.5" y="3.2" width="13" height="13.6" rx="1.8" stroke="#d8be8c" stroke-width="1.4" fill="rgba(216,190,140,0.1)"/><path d="M6.5 7.4H13.5M6.5 10.4H11.5" stroke="#d8be8c" stroke-width="1.25" stroke-linecap="round"/><circle cx="12.8" cy="13.2" r="1.9" fill="#d48c6a"/>',mood:'<circle cx="10" cy="10" r="7.2" stroke="#9ac9b4" stroke-width="1.4" fill="rgba(154,201,180,0.12)"/><circle cx="7.4" cy="8.6" r="1" fill="#d9efe4"/><circle cx="12.6" cy="8.6" r="1" fill="#d9efe4"/><path d="M7.2 12.2C8.1 13.6 11.9 13.6 12.8 12.2" stroke="#d9efe4" stroke-width="1.3" stroke-linecap="round"/>',shield:'<path d="M10 2.8L16.2 5V10C16.2 13.7 13.5 16.3 10 17.5C6.5 16.3 3.8 13.7 3.8 10V5L10 2.8Z" stroke="#8ebcd4" stroke-width="1.45" fill="rgba(142,188,212,0.14)" stroke-linejoin="round"/>',build:'<path d="M3 9.8L10 3.6L17 9.8" stroke="#e2c07d" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 9.2V16.4H15V9.2" stroke="#e6dfd0" stroke-width="1.4" stroke-linejoin="round"/><path d="M8.6 16.4V12H11.4V16.4" stroke="#e2c07d" stroke-width="1.3"/>',decor:'<path d="M10 16.6V10.6" stroke="#c8ad85" stroke-width="1.5" stroke-linecap="round"/><path d="M10 3.4L14.5 11.2H5.5Z" stroke="#9ac9b4" stroke-width="1.4" fill="rgba(154,201,180,0.16)" stroke-linejoin="round"/>',reclaim:'<path d="M2.8 14.2C5.2 12.8 7.5 12.8 10 14.2C12.5 15.6 14.8 15.6 17.2 14.2" stroke="#8ebcd4" stroke-width="1.45" stroke-linecap="round"/><path d="M4.8 12.4L10 6.8L15.2 12.4" stroke="#e2c07d" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="4.4" r="1.2" fill="#e2c07d"/>',hall:'<path d="M3.2 8.2L10 3.4L16.8 8.2H3.2Z" stroke="#e2c07d" stroke-width="1.4" stroke-linejoin="round"/><path d="M5.4 8.2V15.4M10 8.2V15.4M14.6 8.2V15.4M3.2 16H16.8" stroke="#e6dfd0" stroke-width="1.4" stroke-linecap="round"/>',codex:'<rect x="4" y="3.2" width="12" height="13.6" rx="1.6" stroke="#e2c07d" stroke-width="1.4" fill="rgba(226,192,125,0.1)"/><path d="M7.2 3.4V16.6M9.6 7.4H13.6M9.6 10.4H12.8" stroke="#e6dfd0" stroke-width="1.25" stroke-linecap="round"/>',lock:'<path d="M6.8 9V6.8C6.8 5 8.2 3.8 10 3.8C11.8 3.8 13.2 5 13.2 6.8V9" stroke="#9bb0c4" stroke-width="1.5" stroke-linecap="round"/><rect x="4.8" y="8.8" width="10.4" height="7.6" rx="1.6" stroke="#9bb0c4" stroke-width="1.4" fill="rgba(155,176,196,0.12)"/>',star:'<path d="M10 3.2L11.8 7.5L16.4 8L12.9 11L13.9 15.6L10 13.2L6.1 15.6L7.1 11L3.6 8L8.2 7.5Z" stroke="#e2c07d" stroke-width="1.35" fill="rgba(226,192,125,0.22)" stroke-linejoin="round"/>',trophy:'<path d="M5.8 4H14.2V8.6C14.2 11 12.4 12.8 10 12.8C7.6 12.8 5.8 11 5.8 8.6Z" stroke="#e2c07d" stroke-width="1.4" fill="rgba(226,192,125,0.14)" stroke-linejoin="round"/><path d="M10 12.8V15.8M6.8 16.2H13.2" stroke="#e2c07d" stroke-width="1.45" stroke-linecap="round"/>',chat:'<path d="M3.6 4.8C3.6 3.9 4.3 3.2 5.2 3.2H14.8C15.7 3.2 16.4 3.9 16.4 4.8V11.6C16.4 12.5 15.7 13.2 14.8 13.2H9L5.4 16.2V13.2H5.2C4.3 13.2 3.6 12.5 3.6 11.6Z" stroke="#d8be8c" stroke-width="1.4" stroke-linejoin="round"/>',ship:'<path d="M10 3.5L15 10.6H10Z" stroke="#f0eadc" stroke-width="1.3" fill="rgba(240,234,220,0.16)" stroke-linejoin="round"/><path d="M9.5 5.6L5.8 10.6H9.5Z" stroke="#e2c07d" stroke-width="1.25" stroke-linejoin="round"/><path d="M3.4 12.4H16.6L14.8 15.6H5.2Z" stroke="#e2c07d" stroke-width="1.35" stroke-linejoin="round"/>',storm:'<path d="M5.4 11C3.9 11 3 9.9 3 8.6C3 7.3 3.9 6.3 5.2 6.2C5.8 4.3 7.6 3.2 9.7 3.2C12 3.2 13.8 4.6 14.2 6.5C15.7 6.7 16.8 7.7 16.8 9C16.8 10.2 15.7 11 14.2 11Z" stroke="#9bb8d0" stroke-width="1.35" stroke-linejoin="round"/><path d="M10.4 11.4L8.6 14.4H10.6L9.4 17.2" stroke="#e2c07d" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>',sound:'<path d="M3.8 8.2H6.8L10.8 4.8V15.2L6.8 11.8H3.8Z" stroke="#e2c07d" stroke-width="1.35" stroke-linejoin="round"/><path d="M13.5 7.5C14.7 8.7 14.7 11.3 13.5 12.5" stroke="#e6dfd0" stroke-width="1.35" stroke-linecap="round"/>',mute:'<path d="M3.8 8.2H6.8L10.8 4.8V15.2L6.8 11.8H3.8Z" stroke="#8597a8" stroke-width="1.35" stroke-linejoin="round"/><path d="M13.4 7.6L16.8 12.4M16.8 7.6L13.4 12.4" stroke="#d98982" stroke-width="1.5" stroke-linecap="round"/>'};function lt(s,e=15){const t=Math.max(14,e+1),n=Rh[s]??"";return`<svg class="px-ico coastal-ico" width="${t}" height="${t}" viewBox="0 0 20 20" fill="none" aria-hidden="true">${n}</svg>`}class Ph{constructor(){z(this,"ctx",null);z(this,"muted",!1);if(typeof window<"u")try{this.muted=window.localStorage.getItem("sea_haven_mute_v1")==="1"}catch{this.muted=!1}}isMuted(){return this.muted}toggleMute(){if(this.muted=!this.muted,typeof window<"u")try{window.localStorage.setItem("sea_haven_mute_v1",this.muted?"1":"0")}catch{}return this.muted||this.playClick(),this.muted}ensureCtx(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone(e,t,n="triangle",i=.08,r=0,a){const o=this.ensureCtx();if(!o)return;const l=o.currentTime+r,c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(e,l),a!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(40,a),l+t),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(i,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+t+.02)}playClick(){this.tone(540,.055,"triangle",.055,0,680)}playBuild(){this.tone(240,.08,"square",.045,0,320),this.tone(392,.11,"triangle",.08,.045,523)}playPlant(){this.tone(420,.07,"triangle",.065,0,620),this.tone(660,.08,"sine",.05,.04,780)}playSplash(){this.tone(290,.12,"sine",.075,0,170),this.tone(460,.14,"triangle",.06,.05,620)}playCoin(){this.tone(880,.07,"square",.038,0),this.tone(1318,.14,"triangle",.065,.055)}playFanfare(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.tone(t,.16,"triangle",.075,n*.075)})}playWarn(){this.tone(280,.12,"sawtooth",.035,0,210),this.tone(210,.16,"triangle",.045,.09,165)}}const qe=new Ph,on=20,ln=18,hc=[0,0,40,100],Qn=[{id:"cafe",name:{zh:"海风咖啡馆",en:"Seaside Cafe"},shortName:{zh:"咖啡馆",en:"Cafe"},desc:{zh:"海景露台手冲，常客最爱聚集地",en:"Breezy terrace coffee loved by regulars"},category:"food",starter:!0,unlockHint:{zh:"初始蓝图",en:"Starter"},cost:120,upgradeCosts:[0,180,320],baseIncome:68,upkeep:12,heartsPerSeason:2,consumes:["citrus","honey"],signatureName:{zh:"海盐晴樱拿铁",en:"Sea-Salt Sakura Latte"},idealPair:["sea_salt","sakura"],tasteClue:{zh:"微咸海风与淡雅樱花最配拿铁奶泡",en:"Crisp sea salt & delicate sakura pair best with espresso"},craftCostCoins:60,craftCostHearts:4},{id:"bakery",name:{zh:"海盐烘焙屋",en:"Salt Bakery"},shortName:{zh:"烘焙屋",en:"Bakery"},desc:{zh:"清晨飘香的手工面包与果挞小店",en:"Warm artisan loaves & fruit tarts at dawn"},category:"food",starter:!0,unlockHint:{zh:"初始蓝图",en:"Starter"},cost:140,upgradeCosts:[0,200,350],baseIncome:76,upkeep:14,heartsPerSeason:2,consumes:["citrus","honey"],signatureName:{zh:"蜜橘流心果挞",en:"Citrus Honey Tart"},idealPair:["citrus","honey"],tasteClue:{zh:"清甜柑橘配温润花蜜最出酥香流心",en:"Bright citrus & warm honey make the golden filling"},craftCostCoins:65,craftCostHearts:4},{id:"orchard",name:{zh:"晴风柑橘园",en:"Citrus Orchard"},shortName:{zh:"柑橘园",en:"Orchard"},desc:{zh:"春采花蜜、夏育青果、秋冬点击采收金橘！旁栽花坛可授粉增产",en:"Spring Honey, Summer growth, Autumn/Winter Citrus harvest! Flowers add +1 crate"},category:"eco",starter:!0,unlockHint:{zh:"初始蓝图",en:"Starter"},cost:150,upgradeCosts:[0,210,360],baseIncome:62,upkeep:10,heartsPerSeason:2,produces:["citrus","honey"],signatureName:{zh:"晴樱蜜橘果酱",en:"Sakura Citrus Jam"},idealPair:["citrus","sakura"],tasteClue:{zh:"鲜采柑橘添一点樱花瓣，果酱清香扑鼻",en:"Fresh citrus simmered with sakura petals shines"},craftCostCoins:70,craftCostHearts:4},{id:"inn",name:{zh:"海景民宿",en:"Cottage Inn"},shortName:{zh:"民宿",en:"Inn"},desc:{zh:"红瓦白墙静谧旅宿，需远离喧闹设施",en:"Cozy tiled seaside stay; dislikes loud neighbors"},category:"stay",starter:!0,unlockHint:{zh:"初始蓝图",en:"Starter"},cost:180,upgradeCosts:[0,250,420],baseIncome:92,upkeep:18,heartsPerSeason:3,needsQuiet:!0,consumes:["seafood","citrus"],signatureName:{zh:"海景漂浮早膳",en:"Floating Sea Breakfast"},idealPair:["citrus","seafood"],tasteClue:{zh:"现榨柑橘汁搭鲜美海味是度假早餐绝配",en:"Fresh citrus juice & morning catch delight guests"},craftCostCoins:80,craftCostHearts:5},{id:"fishery",name:{zh:"生态渔坊",en:"Harbor Fishery"},shortName:{zh:"渔坊",en:"Fishery"},desc:{zh:"随潮汐成熟可点击收网鲜渔，夏冬双倍丰收，直供食堂与海贸",en:"Nets fill seasonally for live Seafood harvest (2× in Summer & Winter!)"},category:"eco",starter:!1,unlockHint:{zh:"建成 2 座营业建筑解锁",en:"Build 2 shops to unlock"},cost:170,upgradeCosts:[0,230,390],baseIncome:74,upkeep:14,heartsPerSeason:2,produces:["seafood"],signatureName:{zh:"鲜橘冰镇海味",en:"Citrus Ceviche Plate"},idealPair:["seafood","citrus"],tasteClue:{zh:"刚上岸的鲜渔挤几滴酸甜柑橘汁最鲜",en:"Fresh catch kissed with zesty citrus wins hearts"},craftCostCoins:75,craftCostHearts:5},{id:"bistro",name:{zh:"炭烤鲜鱼馆",en:"Grill Bistro"},shortName:{zh:"鲜鱼馆",en:"Bistro"},desc:{zh:"渔港人气食堂，有鲜渔直供营收暴涨",en:"Lively seafood grill boosted by Fishery supply"},category:"food",starter:!1,unlockHint:{zh:"点亮任意 1 处风情街区组合解锁",en:"Discover any 1 Street Combo"},cost:210,upgradeCosts:[0,290,480],baseIncome:112,upkeep:20,heartsPerSeason:3,consumes:["seafood"],signatureName:{zh:"粗盐炭烤海鲈",en:"Sea-Salt Grilled Bass"},idealPair:["seafood","sea_salt"],tasteClue:{zh:"炭烤鲜鱼只需要日晒粗海盐提鲜",en:"Charred fresh catch needs pure coarse sea salt"},craftCostCoins:85,craftCostHearts:5},{id:"lighthouse",name:{zh:"防波灯塔",en:"Stone Lighthouse"},shortName:{zh:"灯塔",en:"Lighthouse"},desc:{zh:"提供 +28 全城风暴护盾，提升海贸收益 +15%",en:"+28 Storm Shield & +15% Maritime Trade payout"},category:"eco",starter:!1,unlockHint:{zh:"进入第 2 季（或升级防浪堤）解锁",en:"Reach Season 2 or upgrade Seawall"},cost:220,upgradeCosts:[0,300,490],baseIncome:70,upkeep:14,heartsPerSeason:3,shieldBonus:28,signatureName:{zh:"守塔水手鲜鱼汤",en:"Keeper Fish Chowder"},idealPair:["sea_salt","seafood"],tasteClue:{zh:"海风寒夜里最暖胃的是海盐鲜渔浓汤",en:"Salty sea broth with fresh fish warms every sailor"},craftCostCoins:80,craftCostHearts:5},{id:"arcade",name:{zh:"海滨游乐场",en:"Boardwalk Arcade"},shortName:{zh:"游乐场",en:"Arcade"},desc:{zh:"亲子人气王！但有噪音，需与民宿/温泉隔开",en:"Family favorite! Noisy—keep away from quiet stays"},category:"play",starter:!1,unlockHint:{zh:"赢下「下午茶评比」铜奖（或 22 口碑心）",en:"Win Morning Tea Bronze (or 22 Hearts)"},cost:260,upgradeCosts:[0,350,560],baseIncome:136,upkeep:26,heartsPerSeason:4,isNoisy:!0,signatureName:{zh:"樱花花蜜棉花糖",en:"Sakura Honey Floss"},idealPair:["honey","sakura"],tasteClue:{zh:"游乐场限定棉花糖主打花蜜与晴樱甜香",en:"Sweet honey spun with sakura pink delights kids"},craftCostCoins:90,craftCostHearts:6},{id:"night_market",name:{zh:"星光夜市",en:"Night Market"},shortName:{zh:"夜市",en:"Market"},desc:{zh:"灯笼烟火高收益摊群，有噪音请动静分区",en:"Bustling lantern stalls; high income but noisy"},category:"food",starter:!1,unlockHint:{zh:"赢下「渔港美食赏」铜奖（或完成 3 次海贸）",en:"Win Gourmet Bronze (or 3 Trades)"},cost:280,upgradeCosts:[0,380,600],baseIncome:148,upkeep:28,heartsPerSeason:3,isNoisy:!0,consumes:["seafood","honey"],signatureName:{zh:"蜜汁烤海鲜串",en:"Honey Glazed Skewers"},idealPair:["seafood","honey"],tasteClue:{zh:"夜市排长队的爆款是花蜜刷鲜烤海味",en:"Sticky honey glaze over sizzling seafood rules night"},craftCostCoins:95,craftCostHearts:6},{id:"onsen",name:{zh:"海崖温泉屋",en:"Cliff Onsen"},shortName:{zh:"温泉屋",en:"Onsen"},desc:{zh:"极度偏爱静谧与花树，零噪音时收益翻倍",en:"Serene sea-view bathhouse; thrives in quiet gardens"},category:"stay",starter:!1,unlockHint:{zh:"赢下「治愈花园赏」铜奖（或舒适度≥78）",en:"Win Garden Bronze (or Avg Comfort 78+)"},cost:320,upgradeCosts:[0,440,700],baseIncome:162,upkeep:28,heartsPerSeason:5,needsQuiet:!0,signatureName:{zh:"落樱花蜜芳疗汤",en:"Sakura Honey Bath"},idealPair:["honey","sakura"],tasteClue:{zh:"海崖私汤最偏爱花蜜滋养与落樱浮香",en:"Warm honey & floating sakura petals soothe the soul"},craftCostCoins:110,craftCostHearts:7},{id:"aquarium",name:{zh:"镜海海洋馆",en:"Coral Aquarium"},shortName:{zh:"海洋馆",en:"Aquarium"},desc:{zh:"蓝顶海底穹顶，亲子与吃货共同地标",en:"Glass coral dome loved by families & travelers"},category:"play",starter:!1,unlockHint:{zh:"赢下「文旅名城赏」铜奖（或 48 口碑心）",en:"Win Resort Bronze (or 48 Hearts)"},cost:360,upgradeCosts:[0,490,760],baseIncome:178,upkeep:32,heartsPerSeason:5,signatureName:{zh:"星海海盐蜜饮",en:"Starlight Salt Fizz"},idealPair:["sea_salt","honey"],tasteClue:{zh:"海洋馆夜游特调是微咸海盐融温润花蜜",en:"Sea-salt blue soda sweetened with golden honey"},craftCostCoins:120,craftCostHearts:7},{id:"opera",name:{zh:"海上音乐厅",en:"Opera Pavilion"},shortName:{zh:"音乐厅",en:"Opera"},desc:{zh:"浮城艺术明珠，需静谧花园烘托顶奢格调",en:"Crown jewel of the harbor; shines in quiet gardens"},category:"play",starter:!1,unlockHint:{zh:"赢下「安心示范港」铜奖（或点亮 4 个街区）",en:"Win Safe Harbor Bronze (or 4 Combos)"},cost:440,upgradeCosts:[0,580,900],baseIncome:215,upkeep:38,heartsPerSeason:6,needsQuiet:!0,signatureName:{zh:"海盐焦糖花蜜糕",en:"Salted Honey Petit Four"},idealPair:["honey","sea_salt"],tasteClue:{zh:"中场茶歇偏爱海盐焦糖与花蜜的丝滑回甘",en:"Salted caramel & flower honey elevate intermission"},craftCostCoins:140,craftCostHearts:8}],bt=Object.fromEntries(Qn.map(s=>[s.id,s])),fa=[{id:"cobble_road",name:{zh:"石板步道",en:"Cobble Road"},shortName:{zh:"石板路",en:"Road"},cost:8,comfortBonus:4,isRoad:!0,desc:{zh:"通行命脉！必须从码头连通到各店，岛民才能沿路走到（可按住拖铺）",en:"Essential walkway! Link Pier to shops so villagers can walk there (drag to pave)"}},{id:"sakura_tree",name:{zh:"晴风樱花树",en:"Sakura Tree"},shortName:{zh:"樱花树",en:"Sakura"},cost:25,comfortBonus:9,blocksNoise:!0,desc:{zh:"高颜值樱花，2 株隔绝噪音；路过岛民赏花 +口碑心（舒适 +9）",en:"2 trees block noise; strolling villagers admire blossoms (+9 Comfort)"}},{id:"pine_tree",name:{zh:"防风青柏",en:"Harbor Pine"},shortName:{zh:"防风柏",en:"Pine"},cost:22,comfortBonus:7,blocksNoise:!0,shieldBonus:4,desc:{zh:"既能隔音又增 +4 全城风暴护盾（舒适 +7）",en:"Noise buffer & +4 Town Storm Shield (+7 Comfort)"}},{id:"flower_bed",name:{zh:"绣球花坛",en:"Hydrangea Bed"},shortName:{zh:"花坛",en:"Flowers"},cost:18,comfortBonus:7,desc:{zh:"装点花园（舒适 +7），种在柑橘园旁可授粉增产 +1 筐特产！",en:"Garden bloom (+7 Comfort); pollinates nearby Orchards (+1 harvest crate!)"}},{id:"fountain",name:{zh:"石雕喷泉",en:"Plaza Fountain"},shortName:{zh:"喷泉",en:"Fountain"},cost:55,comfortBonus:14,desc:{zh:"社交广场（舒适 +14），可连通步道并吸引岛民投币许愿 +金币/心",en:"Social hub (+14 Comfort); bridges roads & draws wishing-coin villagers"}},{id:"harbor_lamp",name:{zh:"海港暖光路灯",en:"Harbor Lantern"},shortName:{zh:"暖光灯",en:"Lantern"},cost:16,comfortBonus:6,desc:{zh:"沿步道与海岸点亮温暖光晕，秋冬夜色尤美（舒适 +6）",en:"Casts a cozy golden lantern glow along coastal paths (+6 Comfort)"}},{id:"sea_fence",name:{zh:"海滨石栏",en:"Sea Balustrade"},shortName:{zh:"海滨栏",en:"Balustrade"},cost:14,comfortBonus:5,shieldBonus:2,desc:{zh:"白石木扶手海堤栏杆，打造海滨长廊并增 +2 护盾（舒适 +5）",en:"Limestone & cedar seawall railing (+5 Comfort, +2 Storm Shield)"}}],hi=Object.fromEntries(fa.map(s=>[s.id,s])),dc=[{id:"citrus",name:{zh:"晴风柑橘",en:"Sun Citrus"},shortName:{zh:"柑橘",en:"Citrus"},color:"#f59b2c",isSpecialty:!0},{id:"seafood",name:{zh:"镜海鲜渔",en:"Sea Catch"},shortName:{zh:"鲜渔",en:"Fish"},color:"#2d93c4",isSpecialty:!0},{id:"honey",name:{zh:"樱花花蜜",en:"Blossom Honey"},shortName:{zh:"花蜜",en:"Honey"},color:"#e6b83c",isSpecialty:!0},{id:"sea_salt",name:{zh:"日晒海盐",en:"Sea Salt"},shortName:{zh:"海盐",en:"Salt"},color:"#6ea4c4",isSpecialty:!1},{id:"sakura",name:{zh:"晴樱花瓣",en:"Sakura Petal"},shortName:{zh:"晴樱",en:"Sakura"},color:"#f28fae",isSpecialty:!1}],kt=Object.fromEntries(dc.map(s=>[s.id,s])),gi=[{id:"morning_tea",name:{zh:"海风早茶巷",en:"Morning Tea Lane"},requires:["cafe","bakery"],bonusPct:.2,desc:{zh:"咖啡馆 + 烘焙屋相邻，收益 +20%",en:"Cafe + Bakery nearby (+20% income)"}},{id:"citrus_pastry",name:{zh:"蜜橘果香街",en:"Citrus Pastry Walk"},requires:["orchard","bakery"],bonusPct:.18,desc:{zh:"柑橘园 + 烘焙屋相邻，收益 +18%",en:"Orchard + Bakery nearby (+18% income)"}},{id:"fresh_catch",name:{zh:"渔港烟火街",en:"Fresh Catch Alley"},requires:["fishery","bistro"],bonusPct:.24,desc:{zh:"渔坊 + 鲜鱼馆相邻，收益 +24%",en:"Fishery + Bistro nearby (+24% income)"}},{id:"harbor_beacon",name:{zh:"白帆守望港",en:"Harbor Beacon Row"},requires:["lighthouse","fishery"],bonusPct:.2,desc:{zh:"灯塔 + 渔坊相邻，收益 +20%",en:"Lighthouse + Fishery nearby (+20% income)"}},{id:"starlight_pier",name:{zh:"星光欢乐码头",en:"Starlight Pier"},requires:["arcade","night_market"],bonusPct:.26,desc:{zh:"游乐场 + 夜市相邻，收益 +26%",en:"Arcade + Night Market nearby (+26% income)"}},{id:"healing_spring",name:{zh:"海崖治愈秘境",en:"Healing Cliff Haven"},requires:["inn","onsen"],bonusPct:.25,desc:{zh:"民宿 + 温泉屋相邻，收益 +25%",en:"Inn + Onsen nearby (+25% income)"}},{id:"culture_coast",name:{zh:"碧海艺文海岸",en:"Culture Coast"},requires:["aquarium","opera"],bonusPct:.28,desc:{zh:"海洋馆 + 音乐厅相邻，收益 +28%",en:"Aquarium + Opera nearby (+28% income)"}},{id:"grand_boulevard",name:{zh:"晴风慢生活大道",en:"Slow-Life Boulevard"},requires:["cafe","inn"],bonusPct:.18,desc:{zh:"咖啡馆 + 民宿相邻，收益 +18%",en:"Cafe + Inn nearby (+18% income)"}}],uc=[{id:"contest_tea",name:{zh:"海风下午茶评比",en:"Morning Tea Cup"},subtitle:{zh:"第 1 场 · 咖啡烘焙与花景初考",en:"Tier 1 · Cafe, Bakery & Blooms"},entryFee:50,thresholds:{bronze:54,silver:72,gold:88},judges:[{zh:"甜品主编",en:"Pastry Critic"},{zh:"园艺评委",en:"Garden Judge"},{zh:"街坊代表",en:"Local Elder"}],unlocksNote:{zh:"铜奖解锁【游乐场】+1 拓海批文；银奖 +1 批文；金奖 +2 批文",en:"Bronze unlocks Arcade +1 Permit; Silver +1; Gold +2"},rewards:{bronze:{coins:120,hearts:8,permits:1},silver:{coins:200,hearts:14,permits:1},gold:{coins:340,hearts:22,permits:2}}},{id:"contest_gourmet",name:{zh:"渔港烟火美食赏",en:"Harbor Gourmet Award"},subtitle:{zh:"第 2 场 · 鲜材供应链与金奖招牌",en:"Tier 2 · Fresh Supply & Gold Dishes"},entryFee:80,thresholds:{bronze:58,silver:75,gold:90},judges:[{zh:"海味大厨",en:"Head Chef"},{zh:"商埠行长",en:"Port Buyer"},{zh:"吃货博主",en:"Foodie Star"}],unlocksNote:{zh:"铜奖解锁【星光夜市】+1 拓海批文；银奖 +1；金奖 +2",en:"Bronze unlocks Night Market +1 Permit; Silver +1; Gold +2"},rewards:{bronze:{coins:170,hearts:10,permits:1},silver:{coins:280,hearts:18,permits:1},gold:{coins:460,hearts:28,permits:2}}},{id:"contest_garden",name:{zh:"治愈花园风情赏",en:"Quiet Garden Prize"},subtitle:{zh:"第 3 场 · 动静分区与无噪大考（有噪扣 -18）",en:"Tier 3 · Serenity & Zero Noise (-18 penalty if noisy)"},entryFee:100,thresholds:{bronze:60,silver:78,gold:91},judges:[{zh:"造园大师",en:"Botanist"},{zh:"康养长辈",en:"Senior Rep"},{zh:"旅拍摄影",en:"Photo Editor"}],unlocksNote:{zh:"铜奖解锁【海崖温泉屋】+1 拓海批文；银奖 +1；金奖 +2",en:"Bronze unlocks Cliff Onsen +1 Permit; Silver +1; Gold +2"},rewards:{bronze:{coins:210,hearts:12,permits:1},silver:{coins:340,hearts:20,permits:1},gold:{coins:540,hearts:32,permits:2}}},{id:"contest_resort",name:{zh:"碧海文旅名城赏",en:"Vibrant Resort Expo"},subtitle:{zh:"第 4 场 · 多元地标与住客口碑",en:"Tier 4 · Diverse Attractions & Mood"},entryFee:130,thresholds:{bronze:62,silver:80,gold:92},judges:[{zh:"文旅代表",en:"Tourism Dir."},{zh:"亲子达人",en:"Family Host"},{zh:"规划顾问",en:"Town Planner"}],unlocksNote:{zh:"铜奖解锁【镜海海洋馆】+1 拓海批文；银奖 +1；金奖 +2",en:"Bronze unlocks Aquarium +1 Permit; Silver +1; Gold +2"},rewards:{bronze:{coins:260,hearts:16,permits:1},silver:{coins:420,hearts:24,permits:1},gold:{coins:660,hearts:36,permits:2}}},{id:"contest_harbor",name:{zh:"安心抗风示范港",en:"Safe Harbor Citation"},subtitle:{zh:"第 5 场 · 风暴护盾、灯塔与远洋贸易",en:"Tier 5 · Storm Shield, Beacons & Trade"},entryFee:150,thresholds:{bronze:64,silver:82,gold:93},judges:[{zh:"气象台长",en:"Weather Chief"},{zh:"远洋船长",en:"Sea Captain"},{zh:"商会会长",en:"Guild Master"}],unlocksNote:{zh:"铜奖解锁【海上音乐厅】+1 拓海批文；银奖 +1；金奖 +2",en:"Bronze unlocks Opera Pavilion +1 Permit; Silver +1; Gold +2"},rewards:{bronze:{coins:300,hearts:18,permits:1},silver:{coins:480,hearts:28,permits:1},gold:{coins:740,hearts:42,permits:2}}},{id:"contest_grand",name:{zh:"镜海梦境浮城总评",en:"Grand Sea Haven Crown"},subtitle:{zh:"第 6 场 · 终极像素浮城殿堂大考",en:"Tier 6 · Ultimate Harbor Masterpiece"},entryFee:200,thresholds:{bronze:68,silver:84,gold:95},judges:[{zh:"总评主席",en:"Grand Chair"},{zh:"图鉴编委",en:"Archivist"},{zh:"荣誉岛民",en:"Town Mayor"}],unlocksNote:{zh:"冲击 95+ 满分金奖加冕「梦境海上浮城」！",en:"Score 95+ Gold to crown your Dream Floating Town!"},rewards:{bronze:{coins:400,hearts:24,permits:1},silver:{coins:650,hearts:36,permits:2},gold:{coins:1e3,hearts:55,permits:3}}}],Qo=Object.fromEntries(uc.map(s=>[s.id,s])),di={none:0,bronze:1,silver:2,gold:3},Lh=[{id:"spring",name:{zh:"晴樱春",en:"Spring"},boosted:["cafe","orchard","bakery"],tagline:{zh:"樱花飘香，咖啡烘焙与果园营收 +20%",en:"Blossoms bloom! Cafe, Bakery & Orchard +20%"}},{id:"summer",name:{zh:"碧浪夏",en:"Summer"},boosted:["fishery","arcade","aquarium"],tagline:{zh:"旺季浪花，渔坊、游乐场与海洋馆 +20%",en:"Peak waves! Fishery, Arcade & Aquarium +20%"}},{id:"autumn",name:{zh:"金枫秋",en:"Autumn"},boosted:["bistro","night_market","opera"],tagline:{zh:"秋风肥美，鲜鱼馆、夜市与音乐厅 +20%",en:"Harvest breeze! Bistro, Market & Opera +20%"}},{id:"winter",name:{zh:"暖灯冬",en:"Winter"},boosted:["inn","onsen","lighthouse"],tagline:{zh:"冬日暖汤，民宿、温泉屋与灯塔 +20%",en:"Cozy lanterns! Inn, Onsen & Lighthouse +20%"}}],ds=[{level:0,name:{zh:"原生木桩堤",en:"Timber Pilings"},cost:0,shield:10},{level:1,name:{zh:"条石防浪堤",en:"Stone Breakwater"},cost:140,shield:32},{level:2,name:{zh:"珊瑚礁固堤",en:"Coral Reef Wall"},cost:260,shield:58},{level:3,name:{zh:"拱桥护海长堤",en:"Arched Sea Rampart"},cost:420,shield:88},{level:4,name:{zh:"永固镜海壁垒",en:"Grand Harbor Bastion"},cost:650,shield:125}],Nh=[{severity:1,name:{zh:"季风骤雨",en:"Coastal Squall"},power:36},{severity:2,name:{zh:"白浪强风",en:"Harbor Gale"},power:68},{severity:3,name:{zh:"镜海大台风",en:"Grand Typhoon"},power:105}],fc=[{id:"route_coral",portName:{zh:"珊瑚星港",en:"Coral Port"},costCoins:70,reqSpec:{id:"citrus",qty:1},rewardCoins:155,rewardHearts:5,safeShield:25,baseRisk:.14},{id:"route_mistbell",portName:{zh:"雾铃商埠",en:"Mistbell Wharf"},costCoins:120,reqSpec:{id:"seafood",qty:1},rewardCoins:260,rewardHearts:9,safeShield:50,baseRisk:.22},{id:"route_startide",portName:{zh:"星潮远洋城",en:"Startide Bay"},costCoins:180,reqSpec:{id:"honey",qty:1},rewardCoins:400,rewardHearts:14,rewardPermit:!0,safeShield:80,baseRisk:.3}],Dh=[{id:"locals",name:{zh:"晴风原住民街坊",en:"Harbor Locals"},speaker:{zh:"林大叔",en:"Uncle Lin"},roleTag:{zh:"日常烟火",en:"Daily Life"},unlockText:{zh:"初始岛民",en:"Starter"},shirtColor:"#3b73b5",hairColor:"#3a2824"},{id:"foodies",name:{zh:"寻味吃货探店团",en:"Foodie Crew"},speaker:{zh:"阿哲",en:"Chef Kai"},roleTag:{zh:"招牌美食",en:"Foodies"},unlockText:{zh:"建成 2 座店后登岛",en:"Arrives at 2 shops"},shirtColor:"#e87856",hairColor:"#613821"},{id:"seniors",name:{zh:"海湾康养长辈会",en:"Bay Seniors"},speaker:{zh:"王阿婆",en:"Granny Mei"},roleTag:{zh:"静谧花园",en:"Quiet Gardens"},unlockText:{zh:"第 2 季或 3 店登岛",en:"Season 2 or 3 shops"},shirtColor:"#3ea88b",hairColor:"#ece3cf"},{id:"families",name:{zh:"周末亲子家庭团",en:"Weekend Families"},speaker:{zh:"苏妈妈",en:"Mom Sue"},roleTag:{zh:"亲子玩乐",en:"Family Fun"},unlockText:{zh:"4 店或 6 处造景登岛",en:"4 shops or 6 decors"},shirtColor:"#f5b83d",hairColor:"#945b34"},{id:"vips",name:{zh:"慢生活旅居名客",en:"Resort VIPs"},speaker:{zh:"米兰小姐",en:"Lady Milan"},roleTag:{zh:"高定度假",en:"Luxury Stays"},unlockText:{zh:"建成温泉/音乐厅或 6 店",en:"Onsen/Opera or 6 shops"},shirtColor:"#f28fae",hairColor:"#ffe77a"}],jo=45,pc="sea_haven_lang_v1";function Ih(){var s;if(typeof window<"u"){try{const n=(s=new URLSearchParams(window.location.search).get("lang"))==null?void 0:s.toLowerCase();if(n==="zh"||n==="en")return n;const i=window.localStorage.getItem(pc);if(i==="zh"||i==="en")return i}catch{}const e=[];Array.isArray(navigator.languages)&&e.push(...navigator.languages),navigator.language&&e.push(navigator.language);for(const t of e)if(t.toLowerCase().startsWith("zh"))return"zh";if(e.length>0)return"en"}return"zh"}let vi=Ih();const pa=new Set;function mr(){return vi}function ma(s,e=!0){if(vi!==s){if(vi=s,e&&typeof window<"u")try{window.localStorage.setItem(pc,s)}catch{}typeof document<"u"&&(document.documentElement.lang=s==="zh"?"zh-CN":"en",document.title=s==="zh"?"海上浮城 · Sea Haven":"Sea Haven · Floating Pixel Town");for(const t of pa)t(s)}}function kh(){const s=vi==="zh"?"en":"zh";return ma(s,!0),s}function Uh(s){return pa.add(s),()=>pa.delete(s)}function ee(s,e=vi){return e==="zh"?s.zh:s.en}function re(s,e,t=vi){return t==="zh"?s:e}function Fh(s,e=vi){const t=s<0?"-":"",n=Math.abs(Math.round(s));return e==="zh"?`${t}${n.toLocaleString("zh-CN")}G`:`${t}${n.toLocaleString("en-US")}G`}const Fe={gameTitle:{zh:"海上浮城",en:"Sea Haven"},yearSeason:{zh:"第{y}年 · {s}",en:"Yr {y} · {s}"},coins:{zh:"金币",en:"Coins"},hearts:{zh:"口碑心",en:"Hearts"},permits:{zh:"批文",en:"Permits"},satisfaction:{zh:"满意度",en:"Mood"},nextSeason:{zh:"结账下季",en:"Next"},dockBuild:{zh:"建造",en:"Build"},dockDecor:{zh:"造景铺路",en:"Decor"},dockReclaim:{zh:"填海扩岛",en:"Reclaim"},dockHall:{zh:"市政厅",en:"Town Hall"},dockCodex:{zh:"风物图鉴",en:"Codex"},tabChat:{zh:"茶话群",en:"Town Chat"},tabContest:{zh:"评比大赛",en:"Contests"},tabTrade:{zh:"海贸",en:"Trade"},tabStorm:{zh:"防风",en:"Storms"},close:{zh:"关闭",en:"Close"},cancel:{zh:"取消",en:"Cancel"},locked:{zh:"未解锁",en:"Locked"},soundOn:{zh:"音效开",en:"SFX On"},soundOff:{zh:"静音",en:"Muted"},newGame:{zh:"重开新局",en:"Reset"},placeHint:{zh:"点绿地落座（2×2格，建筑间留1格庭院）· 拖动平移",en:"Tap grass (2×2, leave 1-tile path between shops) · Drag to pan"},decorHint:{zh:"点选或拖动陆地格铺石板路/种树（须从码头连通各店！）",en:"Tap or drag on land to pave roads (link Pier to shops!) & plant decor"},reclaimHint:{zh:"点选紧邻陆地的浅海格填海造陆！外环深海需 1 张拓海批文",en:"Tap sea tiles bordering land! Deep sea costs 1 Permit"},moveHint:{zh:"点选新位置搬迁此建筑（免费调整动静分区）",en:"Tap new open land to relocate (free)"},upgrade:{zh:"扩建升级",en:"Upgrade"},maxLevel:{zh:"已满级",en:"Max Level"},moveBtn:{zh:"搬迁",en:"Move"},demolishBtn:{zh:"拆除",en:"Remove"},patronXp:{zh:"熟客口碑",en:"Patron XP"},comfort:{zh:"舒适度",en:"Comfort"},incomeSeason:{zh:"预计季收",en:"Est./Season"},recipeTitle:{zh:"招牌试制（任选 2 味原料）",en:"Signature Craft (Pick 2)"},craftBtn:{zh:"上炉试制",en:"Cook!"},recraftBtn:{zh:"改良冲金奖",en:"Refine Gold"},goldSigBadge:{zh:"金奖完美招牌 +30%",en:"Gold Signature +30%"},normalSigBadge:{zh:"良品招牌 +18%",en:"Good Signature +18%"},enterContest:{zh:"报名参赛",en:"Enter"},seawallUpgrade:{zh:"加固防浪堤",en:"Upgrade Seawall"},dispatchShip:{zh:"派船出海",en:"Sail!"},sellCargo:{zh:"交付货单",en:"Ship Order"},combosTab:{zh:"风情街区",en:"Combos"},buildingsTab:{zh:"建筑图鉴",en:"Buildings"},recipesTab:{zh:"金奖配方",en:"Signatures"}},Dr="sea_haven_pixel_save_v2",zh={locals:[{zh:"林大叔",en:"Uncle Lin"},{zh:"阿花姐",en:"Aunt Hana"},{zh:"小海",en:"Tide"},{zh:"陈木匠",en:"Wren"}],foodies:[{zh:"阿哲",en:"Chef Kai"},{zh:"柚子妹",en:"Yuzu"},{zh:"面包君",en:"Brioche"}],seniors:[{zh:"王阿婆",en:"Granny Mei"},{zh:"周爷爷",en:"Grandpa Joe"},{zh:"琴奶奶",en:"Nana Lin"}],families:[{zh:"苏妈妈",en:"Mom Sue"},{zh:"小宝",en:"Pip"},{zh:"乐爸",en:"Dad Leo"}],vips:[{zh:"米兰小姐",en:"Lady Milan"},{zh:"船长白帆",en:"Capt. Vale"},{zh:"画家晴空",en:"Sora"}]};class Oh{constructor(e=!0){z(this,"land",[]);z(this,"decors",{});z(this,"buildings",[]);z(this,"villagers",[]);z(this,"seasonIndex",1);z(this,"seasonElapsed",0);z(this,"simSpeed",1);z(this,"coins",420);z(this,"hearts",10);z(this,"totalHeartsEarned",10);z(this,"seaPermits",0);z(this,"reclaimedCount",0);z(this,"specialties",{citrus:2,seafood:1,honey:1});z(this,"unlockedBlueprints",new Set);z(this,"discoveredCombos",new Set);z(this,"discoveredBuildings",new Set);z(this,"discoveredGoldSigs",new Set);z(this,"claimedGoals",new Set);z(this,"contestMedals",{});z(this,"contestBest",{});z(this,"lastContestResult",null);z(this,"seawallLevel",0);z(this,"emergencyBarrier",!1);z(this,"upcomingStorm",null);z(this,"activeStorm",null);z(this,"lastStormReport",null);z(this,"stormsSurvived",0);z(this,"tradeOrders",[]);z(this,"tradesCompleted",0);z(this,"harvestsCompleted",0);z(this,"voyageDoneSeason",-1);z(this,"ferryProgress",0);z(this,"clipperAnimTimer",0);z(this,"timeOfDay",.74);z(this,"timeMode","auto");z(this,"harborLog",[]);z(this,"seq",1);z(this,"rngState",20261201);z(this,"listeners",new Set);z(this,"syncing",!1);z(this,"saveCooldown",0);this.initNewWorld(),e&&this.tryLoadLocal()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}getDayPhase(){const e=(this.timeOfDay%1+1)%1;return e>=.21&&e<.31?"dawn":e>=.31&&e<.69?"day":e>=.69&&e<.82?"dusk":"night"}getClockString(){const e=(this.timeOfDay%1+1)%1,t=Math.floor(e*24*60),n=String(Math.floor(t/60)).padStart(2,"0"),i=String(Math.floor(t%60/5)*5).padStart(2,"0");return`${n}:${i}`}cycleTimeMode(){const e=["auto","day","dusk","night"],t=(e.indexOf(this.timeMode)+1)%e.length;return this.timeMode=e[t],this.timeMode==="day"?this.timeOfDay=.48:this.timeMode==="dusk"?this.timeOfDay=.75:this.timeMode==="night"&&(this.timeOfDay=.91),this.emit({type:"state"}),this.timeMode}pushHarborLog(e,t="info"){this.harborLog.unshift({text:e,tone:t}),this.harborLog.length>8&&(this.harborLog.length=8)}emit(e){if(e.type==="toast"?this.pushHarborLog(e.text,e.tone==="loss"?"warn":e.tone):e.type==="fanfare"&&this.pushHarborLog(e.text,"good"),e.type==="state"&&!this.syncing){this.syncing=!0;try{this.syncUnlocksAndCombos(!0),this.ensureVillagerPopulation()}finally{this.syncing=!1}}for(const t of this.listeners)t(e)}rand(){let e=this.rngState+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}initNewWorld(){this.land=Array.from({length:ln},()=>Array(on).fill(!1));for(let e=4;e<=11;e++)for(let t=5;t<=13;t++)(t===5||t===13?1:0)+(e===4||e===11?1:0)===2||t===5&&e===5||t===13&&e===4||t===13&&e===10||(this.land[e][t]=!0);this.decors={"8,11":"cobble_road","9,11":"cobble_road","8,10":"cobble_road","8,9":"cobble_road","8,8":"cobble_road","8,7":"cobble_road","8,6":"cobble_road","6,5":"sakura_tree","12,6":"sakura_tree","7,10":"flower_bed","10,10":"flower_bed","7,11":"harbor_lamp","10,11":"harbor_lamp","6,11":"sea_fence","11,11":"sea_fence"},this.buildings=[],this.villagers=[],this.seasonIndex=1,this.seasonElapsed=0,this.simSpeed=1,this.timeOfDay=.74,this.timeMode="auto",this.harborLog=[{text:{zh:"渡船「白鸥号」靠泊南码头，新港筹建启程。",en:'Ferry "Albatross" moored at South Pier. Port charter open.'},tone:"info"},{text:{zh:"潮汐平稳，可在石板路沿线兴建首批临海工坊。",en:"Calm tide along the quay. Ready to erect first coastal structures."},tone:"good"}],this.coins=460,this.hearts=10,this.totalHeartsEarned=10,this.seaPermits=0,this.reclaimedCount=0,this.specialties={citrus:2,seafood:1,honey:1},this.unlockedBlueprints=new Set(Qn.filter(e=>e.starter).map(e=>e.id)),this.discoveredCombos.clear(),this.discoveredBuildings.clear(),this.discoveredGoldSigs.clear(),this.claimedGoals.clear(),this.contestMedals={},this.contestBest={},this.lastContestResult=null,this.seawallLevel=0,this.emergencyBarrier=!1,this.upcomingStorm=null,this.activeStorm=null,this.lastStormReport=null,this.stormsSurvived=0,this.tradesCompleted=0,this.harvestsCompleted=0,this.voyageDoneSeason=-1,this.seq=1,this.refreshTradeOrders(),this.ensureVillagerPopulation()}resetGame(){if(typeof window<"u")try{window.localStorage.removeItem(Dr)}catch{}this.initNewWorld(),this.emit({type:"toast",text:{zh:"已开启全新海上浮城！",en:"Started a fresh Sea Haven island!"},tone:"good"}),this.emit({type:"state"})}getYear(){return Math.floor((this.seasonIndex-1)/4)+1}getSeason(){return Lh[(this.seasonIndex-1)%4]}getSeasonProgress(){return Math.min(1,Math.max(0,this.seasonElapsed/jo))}tileKey(e,t){return`${e},${t}`}isInside(e,t){return e>=0&&e<on&&t>=0&&t<ln}isLand(e,t){return this.isInside(e,t)&&this.land[t][e]}isOuterDeepSea(e,t){return e<3||e>15||t<2||t>13}getOpenWaterMooringSpots(){const e=(a,o)=>{const l=Math.floor(a),c=Math.floor(o);return!this.isLand(l,c)&&!this.isLand(l-1,c)&&!this.isLand(l,c-1)&&!this.isLand(l+1,c)&&!this.isLand(l,c+1)};let t=14.05;for(;t<ln+1.5&&!e(8.8,t);)t+=.65;const n=[];for(let a=7;a<=ln-1;a++)for(let o=11;o<=on-1;o++)e(o,a)&&(this.isLand(o-2,a)||this.isLand(o,a-2)||this.isLand(o-2,a-1)||this.isLand(o-1,a-2))&&n.push({x:o+.55,y:a+.55});let i={x:on-.6,y:13};n.length>0&&(n.sort((a,o)=>Math.hypot(a.x-14.5,a.y-12.2)-Math.hypot(o.x-14.5,o.y-12.2)),i=n[0]);let r=11;for(let a=0;a<ln;a++)for(let o=0;o<on;o++)this.land[a][o]&&a>r&&(r=a);return{ferry:{x:8.8,y:t},rowboat:i,clipperStart:{x:10.4,y:Math.max(15,r+2.6)}}}getBuildingAt(e,t){return this.buildings.find(n=>e>=n.gx&&e<=n.gx+1&&t>=n.gy&&t<=n.gy+1)}isTileOccupiedByBuilding(e,t,n){return this.buildings.some(i=>i.id!==n&&e>=i.gx&&e<=i.gx+1&&t>=i.gy&&t<=i.gy+1)}canPlaceBuilding(e,t,n){for(let i=0;i<2;i++)for(let r=0;r<2;r++){const a=e+r,o=t+i;if(!this.isLand(a,o))return{ok:!1,reason:{zh:"需要 2×2 完整绿地（可先填海扩岛）",en:"Needs a 2×2 open grass area (reclaim more sea!)"}};if(this.isTileOccupiedByBuilding(a,o,n))return{ok:!1,reason:{zh:"此处已有建筑，请另选空地",en:"Blocked by another building"}}}for(const i of this.buildings){if(i.id===n)continue;const r=Math.max(i.gx-(e+1),e-(i.gx+1)),a=Math.max(i.gy-(t+1),t-(i.gy+1));if(r<=1&&a<=1)return{ok:!1,reason:{zh:"为了美观透气，建筑之间请至少留 1 格步道或花树绿地！",en:"Leave at least 1 tile of path or garden between buildings!"}}}return{ok:!0}}previewBuildCombos(e,t,n,i){const r=[];for(const a of gi){if(!a.requires.includes(e))continue;const o=a.requires.find(c=>c!==e);if(!o)continue;this.buildings.some(c=>c.id!==i&&c.type===o&&Math.hypot(c.gx-t,c.gy-n)<=5.2)&&r.push({name:a.name,bonusPct:a.bonusPct})}return r}canReclaim(e,t){if(!this.isInside(e,t))return{ok:!1,cost:0,permits:0,reason:{zh:"超出海域边界",en:"Out of harbor bounds"}};if(e===0||e===on-1||t===0||t===ln-1)return{ok:!1,cost:0,permits:0,reason:{zh:"外海航道不可填海",en:"Outer shipping lane"}};if(e>=7&&e<=10&&t>=12)return{ok:!1,cost:0,permits:0,reason:{zh:"渡轮进港主航道需直通外海，不可填海围堵！",en:"Open harbor fairway must stay clear to the sea!"}};if(this.land[t][e])return{ok:!1,cost:0,permits:0,reason:{zh:"此处已是陆地",en:"Already land"}};if(!(this.isLand(e-1,t)||this.isLand(e+1,t)||this.isLand(e,t-1)||this.isLand(e,t+1)))return{ok:!1,cost:0,permits:0,reason:{zh:"只能填海紧邻陆地的海面",en:"Must border existing land"}};const i=this.isOuterDeepSea(e,t);return{ok:!0,cost:i?Math.round((110+this.reclaimedCount*18)/5)*5:Math.round((70+this.reclaimedCount*14)/5)*5,permits:i?1:0}}reclaimTile(e,t){const n=this.canReclaim(e,t);if(!n.ok)return e>=7&&e<=10&&t>=12&&n.reason&&this.emit({type:"toast",text:n.reason,tone:"info"}),{ok:!1,message:n.reason??{zh:"无法填海",en:"Cannot reclaim"}};if(n.permits>0&&this.seaPermits<n.permits){const i={zh:"外环深海需 1 张「拓海批文」！参加评比大赛、完美抗风或星潮远洋即可获得",en:"Deep sea needs 1 Sea Permit! Earn Permits from Contests, Perfect Storm Defense, or Startide Voyages"};return this.emit({type:"toast",text:i,tone:"warn"}),{ok:!1,message:i}}if(this.coins<n.cost){const i={zh:`金币不足，填海需 ${n.cost}G`,en:`Need ${n.cost}G to reclaim this sea tile`};return this.emit({type:"toast",text:i,tone:"warn"}),{ok:!1,message:i}}return this.coins-=n.cost,this.seaPermits-=n.permits,this.land[t][e]=!0,this.reclaimedCount+=1,this.emit({type:"reclaimed",gx:e,gy:t}),this.emit({type:"toast",text:n.permits>0?{zh:"深海拓土成功！海岸线大幅延伸！",en:"Deep sea reclaimed! Coastline expanded!"}:{zh:"填海造陆成功！又多出一块海景地！",en:"Land reclaimed! Ready for building!"},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"填海成功",en:"Reclaimed"}}}getRoadNetwork(){const e=new Set,t=[],n=[[8,11],[9,11]];for(const[a,o]of n)if(this.isLand(a,o)){const l=this.tileKey(a,o);e.has(l)||(e.add(l),t.push([a,o]))}const i=[[1,0],[-1,0],[0,1],[0,-1]];let r=0;for(;r<t.length;){const[a,o]=t[r++];for(const[l,c]of i){const h=a+l,d=o+c;if(!this.isLand(h,d))continue;const u=this.tileKey(h,d);if(e.has(u))continue;const f=this.decors[u];(f==="cobble_road"||f==="fountain")&&(e.add(u),t.push([h,d]))}}return e}getBuildingRoadAccessTiles(e,t=this.getRoadNetwork()){return[[e.gx,e.gy+2],[e.gx+1,e.gy+2],[e.gx-1,e.gy],[e.gx-1,e.gy+1],[e.gx+2,e.gy],[e.gx+2,e.gy+1],[e.gx,e.gy-1],[e.gx+1,e.gy-1]].filter(([i,r])=>t.has(this.tileKey(i,r)))}isBuildingRoadConnected(e,t=this.getRoadNetwork()){return this.getBuildingRoadAccessTiles(e,t).length>0}findRoadPath(e,t,n,i,r=this.getRoadNetwork()){const a=this.tileKey(e,t),o=this.tileKey(n,i);if(a===o)return[[n+.5,i+.5]];if(!r.has(a)||!r.has(o))return[];const l=new Map,c=[[e,t]];l.set(a,"");const h=[[1,0],[-1,0],[0,1],[0,-1]];let d=0,u=!1;for(;d<c.length;){const[x,p]=c[d++],g=this.tileKey(x,p);if(g===o){u=!0;break}for(const[_,E]of h){const S=x+_,C=p+E,T=this.tileKey(S,C);!r.has(T)||l.has(T)||(l.set(T,g),c.push([S,C]))}}if(!u)return[];const f=[];let m=o;for(;m&&m!==a;){const[x,p]=m.split(",");f.push([Number(x)+.5,Number(p)+.5]),m=l.get(m)??""}return f.reverse(),f}countOrchardFlowers(e){if(e.type!=="orchard")return 0;const t=e.gx+1,n=e.gy+1;let i=0;for(const[r,a]of Object.entries(this.decors)){if(a!=="flower_bed")continue;const[o,l]=r.split(",");Math.hypot(t-(Number(o)+.5),n-(Number(l)+.5))<=3.5&&(i+=1)}return Math.min(2,i)}getSeasonalProduceSpec(e,t=this.getSeason().id){if(e.type==="orchard"){const n=this.countOrchardFlowers(e),i=e.signatureGrade==="gold"?1:0;return t==="autumn"?{item:"citrus",qty:2+e.level+n+i,coins:46*e.level,seasonId:t,label:{zh:"秋日金橘丰收",en:"Autumn Citrus Harvest"}}:t==="winter"?{item:"citrus",qty:1+e.level+n+i,coins:36*e.level,seasonId:t,label:{zh:"冬日甜橘采收",en:"Winter Sweet Citrus"}}:t==="spring"?{item:"honey",qty:1+e.level+n+i,coins:28*e.level,seasonId:t,label:{zh:"春花酿蜜采收",en:"Spring Blossom Honey"}}:{item:"honey",qty:1+n+i,coins:24*e.level,seasonId:t,label:{zh:"夏日育果花蜜",en:"Summer Orchard Honey"}}}if(e.type==="fishery"){const n=t==="summer"||t==="winter",i=e.signatureGrade==="gold"?1:0;return{item:"seafood",qty:(n?2:1)+e.level+i,coins:(n?40:28)*e.level,seasonId:t,label:n?{zh:"旺季大渔潮收网",en:"Peak Tide Catch"}:{zh:"近海鲜渔收网",en:"Coastal Net Catch"}}}return null}placeBuilding(e,t,n){const i=bt[e];if(!this.unlockedBlueprints.has(e)){const c={zh:`【${i.name.zh}】未解锁：${i.unlockHint.zh}`,en:`${i.name.en} is locked: ${i.unlockHint.en}`};return this.emit({type:"toast",text:c,tone:"warn"}),{ok:!1,message:c}}const r=this.canPlaceBuilding(t,n);if(!r.ok){const c=r.reason??{zh:"此处无法建造",en:"Cannot build here"};return this.emit({type:"toast",text:c,tone:"warn"}),{ok:!1,message:c}}if(this.coins<i.cost){const c={zh:`金币不足，建造【${i.shortName.zh}】需 ${i.cost}G`,en:`Need ${i.cost}G to build ${i.shortName.en}`};return this.emit({type:"toast",text:c,tone:"warn"}),{ok:!1,message:c}}this.coins-=i.cost;for(let c=0;c<2;c++)for(let h=0;h<2;h++)delete this.decors[this.tileKey(t+h,n+c)];const a=e==="orchard"||e==="fishery",o={id:`b-${this.seq++}`,type:e,gx:t,gy:n,level:1,patronXp:0,signatureGrade:"none",bubbleCoins:0,harvestProgress:a?.55:0,placedAtMs:Date.now()};this.buildings.push(o),this.discoveredBuildings.add(e);const l=this.isBuildingRoadConnected(o);return this.emit({type:"built",gx:t+1,gy:n+1,isBig:!0}),this.emit({type:"toast",text:l?{zh:`落成【${i.name.zh}】！已连通石板路，岛民正沿路赶来～`,en:`Built ${i.name.en}! Linked by road—villagers are walking over!`}:{zh:`落成【${i.name.zh}】！但未连码头石板路，快用「造景铺路」连上道路才能客似云来！`,en:`Built ${i.name.en}! Pave a Cobble Road from the pier so villagers can reach it!`},tone:l?"good":"warn"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"建造成功",en:"Built!"}}}moveBuilding(e,t,n){const i=this.buildings.find(a=>a.id===e);if(!i)return{ok:!1,message:{zh:"找不到该建筑",en:"Building not found"}};const r=this.canPlaceBuilding(t,n,e);if(!r.ok){const a=r.reason??{zh:"此处无法搬迁",en:"Cannot move here"};return this.emit({type:"toast",text:a,tone:"warn"}),{ok:!1,message:a}}for(let a=0;a<2;a++)for(let o=0;o<2;o++)delete this.decors[this.tileKey(t+o,n+a)];return i.gx=t,i.gy=n,i.placedAtMs=Date.now(),this.emit({type:"built",gx:t+1,gy:n+1,isBig:!0}),this.emit({type:"toast",text:{zh:`已将【${bt[i.type].shortName.zh}】搬迁至新位置！`,en:`Relocated ${bt[i.type].shortName.en}!`},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"已搬迁",en:"Moved"}}}demolishBuilding(e){const t=this.buildings.findIndex(r=>r.id===e);if(t===-1)return{ok:!1,message:{zh:"找不到该建筑",en:"Not found"}};const n=this.buildings[t],i=Math.round(bt[n.type].cost*.5);return this.buildings.splice(t,1),this.coins+=i,this.emit({type:"toast",text:{zh:`已拆除【${bt[n.type].shortName.zh}】，回收建材 +${i}G`,en:`Removed ${bt[n.type].shortName.en} (+${i}G salvaged)`},tone:"info"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"已拆除",en:"Removed"}}}upgradeBuilding(e){const t=this.buildings.find(a=>a.id===e);if(!t)return{ok:!1,message:{zh:"找不到该建筑",en:"Not found"}};if(t.level>=3)return{ok:!1,message:{zh:"已升至满级 Lv.3！",en:"Already Max Level Lv.3!"}};const n=t.level+1,i=hc[n];if(t.patronXp<i){const a={zh:`熟客口碑不足（${t.patronXp}/${i}），等岛民光顾或点气泡 (+12) 积累口碑！`,en:`Needs ${i} Patron XP (${t.patronXp}/${i}). Serve visitors & tap bubbles (+12)!`};return this.emit({type:"toast",text:a,tone:"warn"}),{ok:!1,message:a}}const r=bt[t.type].upgradeCosts[n-1];if(this.coins<r){const a={zh:`金币不足，扩建至 Lv.${n} 需 ${r}G`,en:`Need ${r}G to upgrade to Lv.${n}`};return this.emit({type:"toast",text:a,tone:"warn"}),{ok:!1,message:a}}return this.coins-=r,t.level=n,t.placedAtMs=Date.now(),this.emit({type:"built",gx:t.gx+1,gy:t.gy+1,isBig:!0}),this.emit({type:"toast",text:{zh:`【${bt[t.type].name.zh}】扩建至 Lv.${n}，气派更上一层楼！`,en:`${bt[t.type].name.en} upgraded to Lv.${n}!`},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:`升级至 Lv.${n}`,en:`Upgraded to Lv.${n}`}}}paintDecor(e,t,n){if(!this.isLand(t,n))return{ok:!1,message:{zh:"只能在陆地格上造景或铺路",en:"Place decor on land tiles only"}};if(this.isTileOccupiedByBuilding(t,n))return{ok:!1,message:{zh:"此处有建筑占用",en:"Occupied by building"}};const i=this.tileKey(t,n);if(e==="erase"){if(i==="8,11"||i==="9,11"){const l={zh:"码头主入口石板不可拆除",en:"Pier entrance walkway cannot be removed"};return this.emit({type:"toast",text:l,tone:"info"}),{ok:!1,message:l}}return this.decors[i]?(delete this.decors[i],this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"已清除造景",en:"Cleared"}}):{ok:!1,message:{zh:"该格没有造景",en:"Nothing to clear"}}}if(this.decors[i]===e)return{ok:!1,message:{zh:"已是该造景",en:"Already placed"}};const r=hi[e];if(this.coins<r.cost){const l={zh:`金币不足，摆放【${r.shortName.zh}】需 ${r.cost}G`,en:`Need ${r.cost}G for ${r.shortName.en}`};return this.emit({type:"toast",text:l,tone:"warn"}),{ok:!1,message:l}}const a=e==="cobble_road"||e==="fountain"?this.getRoadNetwork():null,o=a?this.buildings.filter(l=>!this.isBuildingRoadConnected(l,a)).map(l=>l.id):[];if(this.coins-=r.cost,this.decors[i]=e,this.emit({type:"built",gx:t+.5,gy:n+.5,isBig:!1}),o.length>0){const l=this.getRoadNetwork(),c=this.buildings.filter(h=>o.includes(h.id)&&this.isBuildingRoadConnected(h,l));if(c.length>0){const h=c.map(u=>bt[u.type].shortName.zh).join("、"),d=c.map(u=>bt[u.type].shortName.en).join(", ");this.emit({type:"toast",text:{zh:`石板路已贯通至【${h}】！岛民们正沿步道赶来光顾～`,en:`Road linked to ${d}! Villagers are strolling right over!`},tone:"good"})}}return this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:`已布置 ${r.shortName.zh}`,en:`Placed ${r.shortName.en}`}}}harvestBubble(e){const t=this.buildings.find(i=>i.id===e);if(!t||t.bubbleCoins<=0)return{ok:!1,coins:0};const n=t.bubbleCoins;return t.bubbleCoins=0,this.coins+=n,this.hearts+=1,this.totalHeartsEarned+=1,t.patronXp=Math.min(150,t.patronXp+12),this.emit({type:"bubble",gx:t.gx+1,gy:t.gy,coins:n}),this.emit({type:"state"}),{ok:!0,coins:n}}harvestProduce(e){const t=this.buildings.find(r=>r.id===e);if(!t||!t.harvestReady)return{ok:!1,qty:0,coins:0};const n=t.harvestReady;t.harvestReady=void 0,t.harvestProgress=0,this.specialties[n.item]=Math.min(99,(this.specialties[n.item]??0)+n.qty),this.coins+=n.coins,this.hearts+=2,this.totalHeartsEarned+=2,t.patronXp=Math.min(150,t.patronXp+15),this.harvestsCompleted+=1;const i=kt[n.item];return this.emit({type:"harvest",gx:t.gx+1,gy:t.gy,item:n.item,qty:n.qty,coins:n.coins}),this.emit({type:"toast",text:{zh:`采收成功！【${i.name.zh}】×${n.qty}、+${n.coins}G、+2心！`,en:`Harvested ${i.name.en} ×${n.qty}, +${n.coins}G, +2 Hearts!`},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,item:n.item,qty:n.qty,coins:n.coins}}craftSignature(e,t,n){const i=this.buildings.find(f=>f.id===e);if(!i)return{ok:!1,message:{zh:"未找到建筑",en:"Shop not found"}};if(i.signatureGrade==="gold")return{ok:!1,message:{zh:"已拥有金奖完美招牌！",en:"Already Gold Signature!"}};if(t===n){const f={zh:"请选择 2 种不同的原料试制",en:"Pick 2 different ingredients"};return this.emit({type:"toast",text:f,tone:"warn"}),{ok:!1,message:f}}const r=bt[i.type],a=i.signatureGrade==="normal",o=a?Math.round(r.craftCostCoins*.5):r.craftCostCoins,l=a?Math.max(2,Math.round(r.craftCostHearts*.5)):r.craftCostHearts;if(this.coins<o){const f={zh:`金币不足（试制需 ${o}G）`,en:`Need ${o}G to craft`};return this.emit({type:"toast",text:f,tone:"warn"}),{ok:!1,message:f}}if(this.hearts<l){const f={zh:`口碑心不足（试制需 ${l} 心）`,en:`Need ${l} Hearts to craft`};return this.emit({type:"toast",text:f,tone:"warn"}),{ok:!1,message:f}}for(const f of[t,n]){const m=kt[f];if(m.isSpecialty){const x=f;if((this.specialties[x]??0)<1){const p={zh:`${m.name.zh}库存不足（需 1 份，建${x==="seafood"?"生态渔坊":"柑橘园"}产出，或改选免费海盐/晴樱）`,en:`No ${m.name.en} in stock (build ${x==="seafood"?"Fishery":"Orchard"}, or use free Salt/Sakura)`};return this.emit({type:"toast",text:p,tone:"warn"}),{ok:!1,message:p}}}}this.coins-=o,this.hearts-=l;for(const f of[t,n])if(kt[f].isSpecialty){const m=f;this.specialties[m]=Math.max(0,this.specialties[m]-1)}const c=new Set(r.idealPair),h=(c.has(t)?1:0)+(c.has(n)?1:0),d=`${kt[t].shortName.zh}+${kt[n].shortName.zh}`,u=`${kt[t].shortName.en}+${kt[n].shortName.en}`;return h===2?(i.signatureGrade="gold",i.signatureTip={zh:`完美绝配（${d}）！金奖招牌单店收益 +30%、每季 +3 口碑心！`,en:`Perfect pair (${u})! Gold Signature: +30% income & +3 Hearts/season!`},this.discoveredGoldSigs.add(i.type),this.emit({type:"fanfare",text:{zh:`金奖招牌出炉！【${r.signatureName.zh}】收益 +30%！`,en:`Gold Signature! ${r.signatureName.en} (+30% income)!`}}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,grade:"gold",hits:2,message:i.signatureTip}):h===1?(i.signatureGrade="normal",i.signatureTip={zh:`「${d}」猜中 1 味！试吃笔记：${r.tasteClue.zh}`,en:`1 of 2 matched (${u})! Clue: ${r.tasteClue.en}`},this.emit({type:"toast",text:{zh:`良品招牌诞生（+18%）！「${d}」命中 1 味，半价改良可冲金奖！`,en:"Good Signature (+18%)! 1 ingredient right—refine at 50% off for Gold!"},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,grade:"normal",hits:1,message:i.signatureTip}):(i.signatureTip={zh:`「${d}」暂不太搭。试吃笔记：${r.tasteClue.zh}`,en:`Didn't quite click (${u}). Clue: ${r.tasteClue.en}`},this.emit({type:"toast",text:{zh:"试制未命中，看看试吃笔记换原料再试试！",en:"Not a match—check the chef's clue and try again!"},tone:"warn"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,grade:"none",hits:0,message:i.signatureTip})}hasFreshSupply(e){const t=bt[e];if(!t.consumes||t.consumes.length===0)return!1;for(const n of t.consumes)if(this.buildings.some(r=>{var a;return(a=bt[r.type].produces)==null?void 0:a.includes(n)})||(this.specialties[n]??0)>=2)return!0;return!1}getActiveCombos(){const e=[];for(const t of gi){const[n,i]=t.requires,r=this.buildings.filter(l=>l.type===n),a=this.buildings.filter(l=>l.type===i),o=new Set;for(const l of r)for(const c of a){if(l.id===c.id)continue;Math.hypot(l.gx-c.gx,l.gy-c.gy)<=5.2&&(o.add(l.id),o.add(c.id))}o.size>=2&&e.push({id:t.id,involvedIds:o})}return e}getTownShield(){var r;const e=ds[Math.min(ds.length-1,this.seawallLevel)].shield;let t=0;for(const a of this.buildings){const o=bt[a.type];o.shieldBonus&&(t+=o.shieldBonus+(a.level-1)*12+(a.signatureGrade==="gold"?10:0))}let n=0;for(const a of Object.values(this.decors))(r=hi[a])!=null&&r.shieldBonus&&(n+=hi[a].shieldBonus);const i=this.emergencyBarrier?28:0;return{total:e+t+n+i,seawall:e,lighthouses:t,pines:n,emergency:i}}evaluateBuilding(e,t=this.getActiveCombos(),n=this.getRoadNetwork()){const i=bt[e.type],r=e.gx+1,a=e.gy+1;let o=56,l=0;const c=this.isBuildingRoadConnected(e,n),h=this.countOrchardFlowers(e);for(const[b,L]of Object.entries(this.decors)){const[R,I]=b.split(","),F=Number(R)+.5,$=Number(I)+.5;if(Math.hypot(r-F,a-$)<=3.5){const V=hi[L];o+=V.comfortBonus,V.blocksNoise&&(l+=1)}}c?o+=6:o-=10;let d=!1,u=!1;i.needsQuiet&&this.buildings.some(L=>L.id!==e.id&&bt[L.type].isNoisy&&Math.hypot(L.gx-e.gx,L.gy-e.gy)<=5)&&(l>=2?u=!0:(d=!0,o-=28)),o=Math.max(20,Math.min(100,Math.round(o)));const f=d?"noisy":o>=86?"paradise":o>=72?"garden":o>=58?"cozy":"plain",m=f==="paradise"?1.55:f==="garden"?1.32:f==="cozy"?1.12:f==="plain"?1:.74,x=[];let p=0;for(const b of t)if(b.involvedIds.has(e.id)){x.push(b.id);const L=gi.find(R=>R.id===b.id);L&&(p+=L.bonusPct)}p=Math.min(.55,p);const g=this.hasFreshSupply(e.type),_=e.signatureGrade==="gold"?.3:e.signatureGrade==="normal"?.18:0,E=this.getSeason().boosted.includes(e.type)?.2:0,S=e.level===3?1.85:e.level===2?1.4:1,C=c?1:.35,T=i.baseIncome*S*m*C*(1+p+(g?.25:0)+_+E),v=Math.round(T-i.upkeep*(1+(e.level-1)*.35));return{comfort:o,comfortTier:f,comfortMult:m,roadConnected:c,flowerPollinators:h,hasNoiseConflict:d,noiseBuffered:u,freshSupplied:g,comboIds:x,comboBonusPct:p,netIncome:v}}getTownStats(){var p;const e=this.getActiveCombos(),t=this.getRoadNetwork();let n=0,i=0,r=0,a=0;for(const g of this.buildings){const _=this.evaluateBuilding(g,e,t);n+=_.comfort,_.hasNoiseConflict&&(i+=1),_.roadConnected||(r+=1),a+=_.netIncome}const o=this.buildings.length>0?Math.round(n/this.buildings.length):60;let l=0,c=0;for(const g of Object.values(this.decors))(p=hi[g])!=null&&p.isRoad?l+=1:c+=1;let h=0;for(let g=0;g<ln;g++)for(let _=0;_<on;_++)this.land[g][_]&&(h+=1);const d=this.buildings.length*4,u=h>0?Math.max(0,Math.round((h-d)/h*100)):100,f=this.buildings.length>0&&u>=62&&c>=Math.ceil(this.buildings.length*1.2)?.18:u<45?-.12:0,m=this.getAvgSatisfaction(),x=(m>=80?1.1:m<50?.9:1)*(1+f);return{avgComfort:o,noisyCount:i,disconnectedCount:r,roadCount:l,decorCount:c,estSeasonNet:Math.round(a*x),activeComboCount:e.length,avgSatisfaction:m,shield:this.getTownShield().total,landCount:h,greeneryPct:u,gardenBonusPct:f}}syncUnlocksAndCombos(e){const t=this.getActiveCombos();for(const l of t)if(!this.discoveredCombos.has(l.id)){this.discoveredCombos.add(l.id);const c=gi.find(h=>h.id===l.id);e&&c&&(this.coins+=40,this.hearts+=5,this.totalHeartsEarned+=5,this.emit({type:"fanfare",text:{zh:`发现风情街区【${c.name.zh}】！首创奖 +40G +5心`,en:`Street Combo! ${c.name.en} (+40G, +5 Hearts)`}}))}const n=this.getRoadNetwork(),i=this.buildings.length>0?Math.round(this.buildings.reduce((l,c)=>l+this.evaluateBuilding(c,t,n).comfort,0)/this.buildings.length):60,r=(l,c="bronze")=>di[this.contestMedals[l]??"none"]>=di[c],a=[["fishery",this.buildings.length>=2],["bistro",this.discoveredCombos.size>=1],["lighthouse",this.seasonIndex>=2||this.seawallLevel>=1],["arcade",r("contest_tea")||this.totalHeartsEarned>=22],["night_market",r("contest_gourmet")||this.tradesCompleted>=3],["onsen",r("contest_garden")||i>=78],["aquarium",r("contest_resort")||this.totalHeartsEarned>=48],["opera",r("contest_harbor")||this.discoveredCombos.size>=4]],o=[];for(const[l,c]of a)c&&!this.unlockedBlueprints.has(l)&&(this.unlockedBlueprints.add(l),o.push(l));if(o.length>0&&e){const l=o.map(h=>bt[h].name.zh).join("、"),c=o.map(h=>bt[h].name.en).join(", ");this.emit({type:"toast",text:{zh:`蓝图解锁！现已可建造【${l}】`,en:`Blueprint Unlocked! You can now build ${c}!`},tone:"good"})}}getResidentGroupStatuses(){var m;const e=this.getActiveCombos(),t=this.getRoadNetwork();let n=0,i=0,r=0;for(const x of this.buildings){const p=this.evaluateBuilding(x,e,t);r+=p.comfort,p.hasNoiseConflict&&(n+=1),p.roadConnected||(i+=1)}const a=this.buildings.length>0?Math.round(r/this.buildings.length):60;let o=0,l=0;for(const x of Object.values(this.decors))(m=hi[x])!=null&&m.isRoad?o+=1:l+=1;const c=this.getTownShield().total,h=x=>this.buildings.some(p=>x.includes(p.type)),d=x=>this.buildings.filter(p=>x.includes(p.type)).length,u=this.buildings.some(x=>x.signatureGrade!=="none"),f=this.buildings.some(x=>x.signatureGrade==="gold");return Dh.map(x=>{let p=!0,g=[],_,E;if(x.id==="locals"){p=!0;const b=h(["cafe","bakery","bistro"]),L=o>=4&&i===0,R=n===0;g=[{label:{zh:"建成咖啡馆/烘焙屋/鲜鱼馆",en:"Build Cafe, Bakery, or Bistro"},met:b},{label:{zh:"所有建筑均连通码头石板路",en:"Connect every shop to Pier Road"},met:L},{label:{zh:"全岛无噪音冲突",en:"Zero noise conflicts on island"},met:R}],_={zh:"从南码头沿着石板路一路走过来，咖啡香混着海风与柑橘气息，街巷尺度恰到好处。",en:"Stone lanes link the south quay to every storefront—coffee, salt air, and citrus along the promenade."},E=i>0?{zh:`尚有 ${i} 处建筑未与码头石板路连通，货流与行人无法抵达。`,en:`${i} structure(s) lack a stone walkway link from South Pier.`}:R?b?{zh:"可将石板通道自码头进一步向岛心延伸，串联更多地块。",en:"Extend stone causeways inward from the pier to connect future lots."}:{zh:"码头初成，港民正期盼第一处临海咖啡馆或烘焙坊亮起灯火。",en:"The quay stands ready; townsfolk await the first lit café or hearth bakery."}:{zh:"旅舍临近喧闹街区，夜潮时分难得安宁，建议调整动静分区或以青柏隔音。",en:"Night noise carries toward the coastal stays. Separate lively venues or buffer with pines."}}else if(x.id==="foodies"){p=this.buildings.length>=2;const b=d(["cafe","bakery","bistro","orchard","fishery"])>=2,L=u,R=e.length>=1;g=[{label:{zh:"拥有至少 2 座餐饮/产坊",en:"Own 2+ Food or Farm shops"},met:b},{label:{zh:"试制出至少 1 道招牌菜品",en:"Craft at least 1 Signature Dish"},met:L},{label:{zh:"点亮任意 1 处风情街区组合",en:"Activate any 1 Street Combo"},met:R}],_={zh:"沿港风情街的限定风味已在本岛航线传开，不少远航旅人专为那道招牌停靠一晚。",en:"Word of the harbor street signature fare has reached passing ships—travelers now berth overnight."},E=L?R?{zh:"再添一处餐饮或产坊，本港食录便更具层次。",en:"One additional culinary house or farm will round out the harbor table."}:{zh:"将咖啡馆与烘焙坊相邻落址，即可形成风味互补的临海街区。",en:"Pair the Cafe and Bakery across a shared lane to establish a signature district."}:{zh:"过往船客正打听本港特色风味，可点选商铺以两味原料试制招牌。",en:"Visiting crews ask after local specialties. Select a shop to craft a signature pairing."}}else if(x.id==="seniors"){p=this.seasonIndex>=2||this.buildings.length>=3;const b=l>=5,L=a>=70,R=n===0;g=[{label:{zh:"种植至少 5 处花树/喷泉造景",en:"Plant 5+ Trees, Flowers, or Fountains"},met:b},{label:{zh:"全岛平均舒适度 ≥ 70",en:"Average Town Comfort ≥ 70"},met:L},{label:{zh:"保持静谧无噪康养环境",en:"Keep quiet stays noise-free"},met:R}],_={zh:"暮色时分在树影与石栏间听潮散步，静谧克制，确是一处值得长居的孤岛港湾。",en:"Quiet twilight walks along the balustrade and cypress shade—a harbor worth staying in."},E=R?b?{zh:"在街角增设喷泉、路灯或花坛，将全岛舒适度稳步提升至 70 以上。",en:"Place a fountain, harbor lamps, or planters to raise Comfort above 70."}:{zh:"石阶尚显空旷，添置樱花、青柏或海滨石栏会让岛屿更具呼吸感。",en:"The terrace feels bare—add trees, planters, or coastal balustrades."}:{zh:"夜间喧哗侵扰静谧居所，建议以青柏林带隔离或迁移热闹设施。",en:"Evening clamor disturbs quiet quarters. Buffer with coastal pines or rezone."}}else if(x.id==="families"){p=this.buildings.length>=4||l>=6;const b=h(["arcade","aquarium"]),L=c>=35,R=this.reclaimedCount>=2;g=[{label:{zh:"建成游乐场或镜海海洋馆",en:"Build Pavilion or Ocean Conservatory"},met:b},{label:{zh:"全城风暴护盾 ≥ 35",en:"Town Storm Shield ≥ 35"},met:L},{label:{zh:"填海扩建至少 2 格新陆地",en:"Reclaim at least 2 sea tiles"},met:R}],_={zh:"稳固的海堤、开阔的长廊与玻璃穹馆，让这片群岛成为跨海旅人安心停驻的港湾。",en:"Solid seawalls, open stone promenades, and the glass dome make this a trusted anchorage."},E=b?L?{zh:"岸线空间偏窄，可于填海模式向外扩展至少 2 处石砌台地。",en:"Coastal space is tight—reclaim at least 2 shoreline terraces."}:{zh:"外海风浪渐起，请加固防浪堤、建灯塔或布置石栏青柏，使护盾 ≥ 35。",en:"Swells are rising offshore—fortify the seawall or build defenses to reach Shield ≥ 35."}:{zh:"港内尚缺公共文化展馆，通过港务评议可解锁展亭或镜海海洋馆。",en:"The port lacks a civic landmark—pass a Harbor Charter to unlock the Pavilion or Conservatory."}}else{p=this.buildings.length>=6||h(["onsen","opera"]);const b=h(["onsen","opera"]),L=f,R=a>=78&&n===0;g=[{label:{zh:"拥有海崖温泉屋或海上音乐厅",en:"Build Cliff Onsen or Concert Hall"},met:b},{label:{zh:"试制出至少 1 道金奖完美招牌",en:"Craft at least 1 Gold Signature"},met:L},{label:{zh:"全岛舒适度 ≥ 78 且零噪音",en:"Avg Comfort ≥ 78 & zero noise"},met:R}],_={zh:"海崖汤泉、青铜穹顶与金奖手艺在此汇合，这座暮色浮城已成群岛航线上的明珠。",en:"Cliffside springs, bronze domes, and master craft—this twilight port now anchors the archipelago."},E=b?L?{zh:"请保持零噪音并把花园舒适度提升到 78+，名客定会慷慨消费！",en:"Raise island Comfort to 78+ with zero noise for luxury stays!"}:{zh:"名客专程为「金奖完美招牌」而来，配对 2 味完美原料试制吧！",en:"Craft a Gold Signature Dish (2/2 ideal pair) to impress VIP guests!"}:{zh:"还缺少海崖温泉屋或海上音乐厅这样的顶奢慢生活地标哦！",en:"We await a serene Cliff Onsen or Opera Pavilion!"}}const S=g.filter(b=>b.met).length,C=p?Math.max(18,Math.min(100,38+S*20+(S===3&&a>=82?2:0)-(n>0?14:0))):0,T=C>=78?"pos":C>=55?"warn":"neg",v=p?C>=80?{zh:"超满意",en:"Delighted"}:C>=60?{zh:"较舒心",en:"Content"}:{zh:"吐槽中",en:"Grumpy"}:{zh:"未登岛",en:"Not Arrived"};return{...x,unlocked:p,satisfaction:C,moodTone:T,moodLabel:v,needs:g,chatLine:p?S===3&&n===0?_:E:{zh:`暂未登岛（${x.unlockText.zh}）`,en:`Locked (${x.unlockText.en})`}}})}getAvgSatisfaction(){const e=this.getResidentGroupStatuses().filter(t=>t.unlocked);return e.length===0?60:Math.round(e.reduce((t,n)=>t+n.satisfaction,0)/e.length)}evaluateContest(e){const t=Qo[e],n=this.getActiveCombos(),i=new Set(n.map(p=>p.id)),r=this.getTownStats(),a=this.buildings.filter(p=>p.signatureGrade==="gold").length,o=this.buildings.filter(p=>p.signatureGrade!=="none").length,l=new Set(this.buildings.map(p=>p.type)).size,c=(p,g)=>Math.max(0,Math.min(g,Math.round(p))),h=[],d=[];if(e==="contest_tea"){const p=this.buildings.filter(C=>["cafe","bakery","orchard"].includes(C.type)),g=i.has("morning_tea")||i.has("citrus_pastry"),_=c((g?20:0)+Math.min(12,p.reduce((C,T)=>C+4+(T.level-1)*3,0))+Math.min(8,a*8+o*4),40),E=c((r.avgComfort-44)*.55+Math.min(14,r.decorCount*2.8),35),S=c(Math.min(15,p.reduce((C,T)=>C+T.patronXp*.16,0))+Math.min(10,(r.avgSatisfaction-38)*.2),25);h.push({judgeName:t.judges[0],category:{zh:"早茶街区与招牌",en:"Tea Combo & Dish"},score:_,maxScore:40,comment:g?{zh:"早茶巷氛围绝佳！",en:"Charming tea lane!"}:{zh:"缺「咖啡+烘焙」街区组合。",en:"Needs Cafe + Bakery combo."}},{judgeName:t.judges[1],category:{zh:"花景舒适度",en:"Garden Comfort"},score:E,maxScore:35,comment:E>=24?{zh:"繁花映店，惬意满分！",en:"Lovely garden ambiance!"}:{zh:"多在店周种樱花和花坛。",en:"Plant more sakura & flowers."}},{judgeName:t.judges[2],category:{zh:"常客口碑",en:"Patron Loyalty"},score:S,maxScore:25,comment:S>=16?{zh:"街坊常客赞不绝口！",en:"Beloved by locals!"}:{zh:"多点气泡或营业攒口碑。",en:"Serve guests to build XP."}}),g||d.push({zh:"把「咖啡馆 + 烘焙屋」相邻建造点亮【海风早茶巷】（+20分）",en:"Place Cafe & Bakery nearby for Morning Tea Lane (+20 pts)"}),o===0&&d.push({zh:"点开店铺试制 1 道招牌风味（金奖 +8分）",en:"Craft a Signature Dish inside any shop (+8 pts for Gold)"}),r.decorCount<4&&d.push({zh:"在店铺周围多种樱花树或花坛拉高花景分！",en:"Plant 4+ Sakura trees or Flower Beds around shops!"})}else if(e==="contest_gourmet"){const p=i.has("fresh_catch")||i.has("morning_tea")||i.has("citrus_pastry"),g=this.buildings.filter(C=>this.hasFreshSupply(C.type)).length,_=c((p?18:0)+Math.min(22,g*7+this.buildings.length*2),40),E=c(Math.min(35,a*14+o*8),35),S=c(Math.min(15,this.tradesCompleted*4)+Math.min(10,(r.avgSatisfaction-40)*.2),25);h.push({judgeName:t.judges[0],category:{zh:"鲜材供应链",en:"Fresh Supply"},score:_,maxScore:40,comment:g>=2?{zh:"食材新鲜直供！",en:"Ultra-fresh local supply!"}:{zh:"建果园/渔坊直供餐饮！",en:"Build Orchard/Fishery!"}},{judgeName:t.judges[1],category:{zh:"金奖招牌数量",en:"Gold Signatures"},score:E,maxScore:35,comment:a>=2?{zh:"金奖佳肴满席！",en:"Stellar Gold dishes!"}:{zh:"试制更多金奖招牌！",en:"Craft 2+ Gold Signatures!"}},{judgeName:t.judges[2],category:{zh:"海贸与吃货口碑",en:"Trade & Buzz"},score:S,maxScore:25,comment:S>=16?{zh:"跨海闻名！",en:"Famous across the sea!"}:{zh:"多交付几笔海上贸易！",en:"Ship more trade orders!"}}),p||d.push({zh:"凑出「渔坊 + 鲜鱼馆」或「咖啡 + 烘焙」美食街区！",en:"Build a food combo like Fishery + Bistro!"}),a<2&&d.push({zh:"为 2 家店试制出【金奖完美招牌】大幅加分！",en:"Craft 2 Gold Signature Dishes for big points!"})}else if(e==="contest_garden"){const p=new Set(Object.values(this.decors).filter(C=>!hi[C].isRoad)).size,g=r.noisyCount>0?18:0,_=c((r.avgComfort-35)*.72,40),E=c(Math.min(20,r.decorCount*2)+Math.min(15,p*4),35),S=c((r.noisyCount===0?25:6)-g,25);h.push({judgeName:t.judges[0],category:{zh:"全岛舒适度",en:"Island Comfort"},score:_,maxScore:40,comment:r.avgComfort>=76?{zh:"一步一景！",en:"Breathtaking garden!"}:{zh:"多种树与喷泉提舒适！",en:"Add trees & fountains!"}},{judgeName:t.judges[1],category:{zh:"造景多样性",en:"Decor Variety"},score:E,maxScore:35,comment:p>=4?{zh:"花树喷泉层次分明！",en:"Rich botanical variety!"}:{zh:"搭配樱花/青柏/花坛/喷泉！",en:"Mix all 4 decor types!"}},{judgeName:t.judges[2],category:{zh:"静谧无噪分区",en:"Zero Noise"},score:S,maxScore:25,comment:r.noisyCount===0?{zh:"零噪音静谧天堂！",en:"Peaceful & quiet!"}:{zh:`有 ${r.noisyCount} 处噪音重扣 -18！`,en:`${r.noisyCount} noisy spots (-18)!`}}),r.noisyCount>0&&d.push({zh:"发现噪音冲突扣 -18 分！挪开吵闹设施或种 2 棵树隔音！",en:"Noise penalty (-18)! Move noisy shops or plant 2 buffer trees!"}),p<4&&d.push({zh:"摆放齐樱花树、防风柏、绣球花坛、石雕喷泉 4 种造景！",en:"Place Sakura, Pine, Flowers, and Fountain!"})}else if(e==="contest_resort"){const p=c(Math.min(24,l*4)+Math.min(16,this.buildings.length*2.5),40),g=c(Math.min(25,n.length*8)+Math.min(10,this.reclaimedCount*1.5),35),_=c(Math.min(25,(r.avgSatisfaction-30)*.4),25);h.push({judgeName:t.judges[0],category:{zh:"业态丰富度",en:"Town Diversity"},score:p,maxScore:40,comment:l>=6?{zh:"吃喝玩乐一应俱全！",en:"Rich variety of attractions!"}:{zh:"多建不同品类建筑！",en:"Build more unique shops!"}},{judgeName:t.judges[1],category:{zh:"街区与版图",en:"Combos & Land"},score:g,maxScore:35,comment:n.length>=3?{zh:"街区联动出彩！",en:"Amazing street combos!"}:{zh:"多凑街区并填海扩岛！",en:"Activate 3+ Street Combos!"}},{judgeName:t.judges[2],category:{zh:"岛民满意度",en:"Resident Mood"},score:_,maxScore:25,comment:r.avgSatisfaction>=78?{zh:"茶话群一致好评！",en:"Town Chat loves it!"}:{zh:"查看茶话群满足住客需求！",en:"Check Town Chat needs!"}}),n.length<3&&d.push({zh:"在浮城凑齐至少 3 个风情街区组合！",en:"Activate at least 3 Street Combos!"}),l<6&&d.push({zh:"建成至少 6 种不同类型的建筑！",en:"Build at least 6 different shop types!"})}else if(e==="contest_harbor"){const p=this.getTownShield(),g=c(p.total*.45,40),_=c(Math.min(20,this.tradesCompleted*3)+Math.min(15,p.lighthouses*.35),35),E=c(Math.min(15,this.stormsSurvived*7)+Math.min(10,this.seawallLevel*3),25);h.push({judgeName:t.judges[0],category:{zh:"全城风暴护盾",en:"Storm Shield"},score:g,maxScore:40,comment:p.total>=80?{zh:"铜墙铁壁安心港！",en:"Rock-solid defenses!"}:{zh:"升级防浪堤/建灯塔！",en:"Raise Shield to 80+!"}},{judgeName:t.judges[1],category:{zh:"远洋商贸",en:"Maritime Trade"},score:_,maxScore:35,comment:this.tradesCompleted>=5?{zh:"商船络绎不绝！",en:"Thriving sea port!"}:{zh:"多做海贸与远洋航线！",en:"Complete 5+ sea trades!"}},{judgeName:t.judges[2],category:{zh:"抗风实绩",en:"Storm Record"},score:E,maxScore:25,comment:this.stormsSurvived>=2?{zh:"久经风浪考验！",en:"Battle-tested harbor!"}:{zh:"平安扛过更多风暴！",en:"Survive more storms!"}}),p.total<75&&d.push({zh:"升级防浪堤、建防波灯塔或种防风青柏，把护盾堆上 75+！",en:"Boost Town Shield to 75+ via Seawall, Lighthouse & Pines!"}),this.tradesCompleted<5&&d.push({zh:"累计完成 5 笔以上海运订单或远洋出航！",en:"Complete 5+ sea trade orders or voyages!"})}else{const p=c(Math.min(20,this.discoveredBuildings.size*2)+Math.min(20,a*4),40),g=c(Math.min(20,this.discoveredCombos.size*3.5)+Math.min(15,this.buildings.filter(E=>E.level>=3).length*4),35),_=c(Math.min(15,(r.avgComfort-40)*.3)+Math.min(10,(r.avgSatisfaction-40)*.2),25);h.push({judgeName:t.judges[0],category:{zh:"图鉴与金奖招牌",en:"Codex & Gold Dishes"},score:p,maxScore:40,comment:a>=4?{zh:"名店云集！",en:"Culinary legend!"}:{zh:"点亮更多建筑与金奖招牌！",en:"Collect more Gold dishes!"}},{judgeName:t.judges[1],category:{zh:"街区与满级地标",en:"Combos & Lv.3 Shops"},score:g,maxScore:35,comment:g>=26?{zh:"规划巧夺天工！",en:"Masterpiece layout!"}:{zh:"多升 Lv.3 老店并凑满街区！",en:"Upgrade more Lv.3 shops!"}},{judgeName:t.judges[2],category:{zh:"舒适与岛民口碑",en:"Comfort & Mood"},score:_,maxScore:25,comment:r.avgSatisfaction>=82?{zh:"公认梦境浮城！",en:"True Dream Haven!"}:{zh:"拉满舒适度与 5 类住客口碑！",en:"Delight all 5 resident groups!"}}),a<4&&d.push({zh:"试制至少 4 道金奖招牌并解锁更多图鉴建筑！",en:"Craft 4+ Gold Signatures and unlock more buildings!"}),this.discoveredCombos.size<5&&d.push({zh:"在浮城点亮 5 个以上风情街区组合！",en:"Discover 5+ Street Combos!"})}const u=Math.max(0,Math.min(100,h.reduce((p,g)=>p+g.score,0))),f=u>=t.thresholds.gold?"gold":u>=t.thresholds.silver?"silver":u>=t.thresholds.bronze?"bronze":"none",m=this.contestMedals[e]??"none",x=di[f]>di[m];return d.length===0&&f!=="gold"&&d.push({zh:`距金奖（${t.thresholds.gold} 分）一步之遥，补强造景、金奖招牌与街区即可登顶！`,en:`Almost Gold (${t.thresholds.gold} pts)! Boost gardens, combos & Gold dishes!`}),{contestId:e,contestName:t.name,totalScore:u,medal:f,passed:f!=="none",isNewBest:x,judges:h,diagnosis:d,rewardCoins:0,rewardHearts:0,rewardPermits:0}}enterContest(e){const t=Qo[e];if(this.coins<t.entryFee){const d={zh:`报名费不足（需 ${t.entryFee}G）`,en:`Need ${t.entryFee}G entry fee`};return this.emit({type:"toast",text:d,tone:"warn"}),{ok:!1,message:d}}this.coins-=t.entryFee;const n=this.evaluateContest(e);n.totalScore>(this.contestBest[e]??0)&&(this.contestBest[e]=n.totalScore);const i=di[this.contestMedals[e]??"none"],r=di[n.medal];let a=0,o=0,l=0;if(r>i){this.contestMedals[e]=n.medal;const d=["bronze","silver","gold"];for(let u=i+1;u<=r;u++){const f=t.rewards[d[u-1]];a+=f.coins,o+=f.hearts,l+=f.permits}this.coins+=a,this.hearts+=o,this.totalHeartsEarned+=o,this.seaPermits+=l}else n.passed&&(a=Math.round(t.entryFee*.6),o=2,this.coins+=a,this.hearts+=o,this.totalHeartsEarned+=o);n.rewardCoins=a,n.rewardHearts=o,n.rewardPermits=l,this.lastContestResult=n;const c={none:"落选",bronze:"铜奖",silver:"银奖",gold:"金奖"},h={none:"Missed",bronze:"Bronze",silver:"Silver",gold:"Gold"};return n.passed&&r>i?this.emit({type:"fanfare",text:{zh:`【${t.name.zh}】斩获${c[n.medal]}（${n.totalScore}分）！+${a}G +${o}心 +${l}批文`,en:`${t.name.en}: ${h[n.medal]} (${n.totalScore} pts)! +${a}G, +${o} Hearts, +${l} Permit`}}):n.passed?this.emit({type:"toast",text:{zh:`【${t.name.zh}】获评${c[n.medal]}（${n.totalScore}分），获纪念奖 +${a}G`,en:`${t.name.en}: ${h[n.medal]} (${n.totalScore} pts), encore prize +${a}G`},tone:"good"}):this.emit({type:"toast",text:{zh:`【${t.name.zh}】总分 ${n.totalScore} 分未达铜奖线（${t.thresholds.bronze}分），快看评委诊断改进！`,en:`${t.name.en}: ${n.totalScore}/${t.thresholds.bronze} pts—check judge feedback!`},tone:"warn"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"评比完成",en:"Contest finished"},result:n}}refreshTradeOrders(){const e=[{zh:"珊瑚星港",en:"Coral Port"},{zh:"雾铃商埠",en:"Mistbell Wharf"},{zh:"星潮远洋城",en:"Startide Bay"}],t=["citrus","seafood","honey"];this.tradeOrders=t.map((n,i)=>{const r=this.rand()>.55?2:1,a=n==="honey"?95:n==="seafood"?85:75;return{id:`ord-${this.seasonIndex}-${i}`,portName:e[i],specialty:n,qty:r,rewardCoins:Math.round(r*a*(.95+this.rand()*.25)/5)*5,rewardHearts:r*3+2,fulfilled:!1}})}getTradeBonusMult(){const e=this.buildings.filter(t=>t.type==="lighthouse").length;return Number((1+e*.15).toFixed(2))}fulfillTradeOrder(e){const t=this.tradeOrders.find(i=>i.id===e);if(!t||t.fulfilled)return{ok:!1,message:{zh:"订单已交付",en:"Order already shipped"}};if((this.specialties[t.specialty]??0)<t.qty){const i=kt[t.specialty],r={zh:`${i.name.zh}不足（需 ${t.qty} 份，建${t.specialty==="seafood"?"生态渔坊":"柑橘园"}每季产出）`,en:`Need ${t.qty} ${i.name.en} (build ${t.specialty==="seafood"?"Fishery":"Orchard"})`};return this.emit({type:"toast",text:r,tone:"warn"}),{ok:!1,message:r}}this.specialties[t.specialty]-=t.qty,t.fulfilled=!0,this.tradesCompleted+=1;const n=Math.round(t.rewardCoins*this.getTradeBonusMult());return this.coins+=n,this.hearts+=t.rewardHearts,this.totalHeartsEarned+=t.rewardHearts,this.clipperAnimTimer=4.5,this.emit({type:"toast",text:{zh:`商船驶向${t.portName.zh}！结款 +${n}G、+${t.rewardHearts}心`,en:`Shipped to ${t.portName.en}! +${n}G, +${t.rewardHearts} Hearts`},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"交付成功",en:"Shipped!"}}}dispatchVoyage(e){const t=fc.find(a=>a.id===e);if(!t)return{ok:!1,message:{zh:"航线不存在",en:"Route not found"}};if(this.voyageDoneSeason===this.seasonIndex){const a={zh:"本季商船已出航归来，下季再出发！",en:"Fleet already sailed this season!"};return this.emit({type:"toast",text:a,tone:"warn"}),{ok:!1,message:a}}if(this.coins<t.costCoins){const a={zh:`本金不足（需 ${t.costCoins}G）`,en:`Need ${t.costCoins}G`};return this.emit({type:"toast",text:a,tone:"warn"}),{ok:!1,message:a}}if(t.reqSpec&&(this.specialties[t.reqSpec.id]??0)<t.reqSpec.qty){const a=kt[t.reqSpec.id].shortName,o={zh:`随船特产不足（需 ${t.reqSpec.qty} 份${a.zh}）`,en:`Need ${t.reqSpec.qty} ${a.en} cargo`};return this.emit({type:"toast",text:o,tone:"warn"}),{ok:!1,message:o}}this.coins-=t.costCoins,t.reqSpec&&(this.specialties[t.reqSpec.id]-=t.reqSpec.qty),this.voyageDoneSeason=this.seasonIndex,this.tradesCompleted+=1,this.clipperAnimTimer=5.5;const n=this.getTownShield().total,i=n>=t.safeShield?.85:n/Math.max(1,t.safeShield)*.6,r=Math.max(.02,t.baseRisk*(1-i));if(this.rand()<r){const a=Math.round(t.costCoins*.85+20);this.coins+=a,this.emit({type:"toast",text:{zh:`远航遇浪平安返港，收回 ${a}G（建防波灯塔可大幅降风险）`,en:`Rough swell! Returned safely with ${a}G (Lighthouses cut risk)`},tone:"warn"})}else{const a=Math.round(t.rewardCoins*this.getTradeBonusMult());this.coins+=a,this.hearts+=t.rewardHearts,this.totalHeartsEarned+=t.rewardHearts,t.rewardPermit&&(this.seaPermits+=1),this.emit({type:t.rewardPermit?"fanfare":"toast",text:{zh:`远航大捷！【${t.portName.zh}】满载而归 +${a}G +${t.rewardHearts}心${t.rewardPermit?" +1拓海批文":""}！`,en:`Voyage triumph from ${t.portName.en}! +${a}G, +${t.rewardHearts} Hearts${t.rewardPermit?", +1 Permit":""}!`},tone:"good"})}return this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"出航完成",en:"Voyage done"}}}upgradeSeawall(){const e=ds[this.seawallLevel+1];if(!e)return{ok:!1,message:{zh:"防浪堤已满级！",en:"Seawall at Max Level!"}};if(this.coins<e.cost){const t={zh:`金币不足（升级需 ${e.cost}G）`,en:`Need ${e.cost}G`};return this.emit({type:"toast",text:t,tone:"warn"}),{ok:!1,message:t}}return this.coins-=e.cost,this.seawallLevel+=1,this.emit({type:"toast",text:{zh:`防浪堤升级为【${e.name.zh}】！全城护盾 ${this.getTownShield().total}`,en:`Built ${e.name.en}! Town Shield is now ${this.getTownShield().total}`},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:e.name}}activateEmergencyBarrier(){if(this.emergencyBarrier)return{ok:!1,message:{zh:"已启动应急沙袋！",en:"Sandbags already deployed!"}};if(this.coins<45){const e={zh:"金币不足（应急沙袋需 45G）",en:"Need 45G for sandbags"};return this.emit({type:"toast",text:e,tone:"warn"}),{ok:!1,message:e}}return this.coins-=45,this.emergencyBarrier=!0,this.emit({type:"toast",text:{zh:"应急防风沙袋就位！临时护盾 +28",en:"Emergency sandbags deployed! +28 Shield"},tone:"good"}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"已启动",en:"Active"}}}advanceSeason(){const e=this.getActiveCombos(),t=this.getRoadNetwork(),n=this.getTownStats(),i=n.avgSatisfaction,r=(i>=80?1.1:i<50?.9:1)*(1+n.gardenBonusPct);let a=0,o=(i>=80?3:0)+(n.gardenBonusPct>0?2:0);for(const d of this.buildings){const u=this.evaluateBuilding(d,e,t),f=bt[d.type];if(a+=Math.round(u.netIncome*r),d.harvestReady){const g=Math.max(1,Math.floor(d.harvestReady.qty*.5));this.specialties[d.harvestReady.item]=Math.min(99,(this.specialties[d.harvestReady.item]??0)+g),d.harvestReady=void 0}let m=u.roadConnected?f.heartsPerSeason:Math.max(1,Math.floor(f.heartsPerSeason*.5));u.comfort>=75&&(m+=1),d.signatureGrade==="gold"?m+=3:d.signatureGrade==="normal"&&(m+=1),o+=m;const p=(u.roadConnected?24:8)+(u.comfort>=72?10:0)+(u.comboIds.length>0?12:0)+(u.freshSupplied?8:0);d.patronXp=Math.min(150,d.patronXp+p)}this.coins=Math.max(40,this.coins+a),this.hearts+=o,this.totalHeartsEarned+=o,this.seasonIndex+=1,this.seasonElapsed=0,this.refreshTradeOrders();const l=this.getSeason();let c=0;for(const d of this.buildings)if(d.type==="orchard"||d.type==="fishery"){const u=this.getSeasonalProduceSpec(d,l.id);u&&(this.isBuildingRoadConnected(d,t)?(d.harvestProgress=1,d.harvestReady=u,d.type==="orchard"&&l.id==="autumn"&&(c+=1)):(d.harvestProgress=.65,d.harvestReady=void 0))}let h=null;if(this.upcomingStorm&&this.upcomingStorm.arrivalSeason<=this.seasonIndex){const d=this.upcomingStorm;this.upcomingStorm=null,this.activeStorm=d;const u=this.getTownShield().total;if(this.emergencyBarrier=!1,u>=d.power){const f=80+d.severity*50,m=6+d.severity*4;this.coins+=f,this.hearts+=m,this.totalHeartsEarned+=m,this.seaPermits+=1,this.stormsSurvived+=1;const x={zh:`完美抗风！护盾 ${u} ≥ ${d.power}，获嘉奖 +${f}G、+${m}心、+1 拓海批文！`,en:`Perfect Defense (${u} ≥ ${d.power})! +${f}G, +${m} Hearts, +1 Sea Permit!`};this.lastStormReport={stormName:d.name,outcome:"perfect",shield:u,power:d.power,coinsDelta:f,heartsDelta:m,permitEarned:!0,summary:x},h={text:x,tone:"good"}}else if(u>=Math.round(d.power*.55)){const f=Math.min(35+d.severity*20,Math.max(0,this.coins-60));this.coins-=f,this.stormsSurvived+=1;const m={zh:`平稳度过【${d.name.zh}】（护盾 ${u}/${d.power}），修缮堤岸 -${f}G`,en:`Weathered ${d.name.en} (${u}/${d.power}). Minor repairs: -${f}G`};this.lastStormReport={stormName:d.name,outcome:"minor",shield:u,power:d.power,coinsDelta:-f,heartsDelta:2,permitEarned:!1,summary:m},h={text:m,tone:"warn"}}else{const f=Math.min(60+d.severity*35,Math.max(0,this.coins-60));this.coins-=f;const m={zh:`防线告急（护盾 ${u} < ${d.power}）！抢修花费 -${f}G，快建防波灯塔或升级防浪堤！`,en:`Storm breached (${u} < ${d.power})! Repairs -${f}G—upgrade Seawall or Lighthouse!`};this.lastStormReport={stormName:d.name,outcome:"breached",shield:u,power:d.power,coinsDelta:-f,heartsDelta:0,permitEarned:!1,summary:m},h={text:m,tone:"loss"}}}else if(this.activeStorm=null,!this.upcomingStorm&&this.seasonIndex>=3&&(this.seasonIndex===3||(this.seasonIndex-3)%4===0)){const d=this.seasonIndex<=4?0:this.seasonIndex<=9?1:2,u=Nh[d];this.upcomingStorm={name:u.name,severity:u.severity,power:u.power,arrivalSeason:this.seasonIndex+1},h={text:{zh:`气象预警：下季将迎来【${u.name.zh}】（风力 ${u.power}），请提前加固防线！`,en:`Storm Warning: ${u.name.en} (Power ${u.power}) arrives next season!`},tone:"warn"}}h?this.emit({type:"toast",text:h.text,tone:h.tone}):c>0?this.emit({type:"toast",text:{zh:`进入第${this.getYear()}年·金枫秋！柑橘园满树金橘成熟啦，快点击采收！（本季 ${a>=0?"+":""}${a}G）`,en:`Year ${this.getYear()} Autumn! Golden Oranges are ripe—tap your Orchard to harvest! (${a>=0?"+":""}${a}G)`},tone:"good"}):this.emit({type:"toast",text:{zh:`进入第${this.getYear()}年·${l.name.zh}！本季结账 ${a>=0?"+":""}${a}G、+${o}心`,en:`Year ${this.getYear()} ${l.name.en}! Settled ${a>=0?"+":""}${a}G, +${o} Hearts`},tone:a>=0?"good":"warn"}),this.emit({type:"state"}),this.saveLocal()}tick(e){const t=Math.min(.1,Math.max(0,e));this.ferryProgress=(this.ferryProgress+t*.08)%1,this.clipperAnimTimer>0&&(this.clipperAnimTimer=Math.max(0,this.clipperAnimTimer-t)),this.timeMode==="auto"&&this.simSpeed>0&&(this.timeOfDay=(this.timeOfDay+t*(this.simSpeed===2?1.5:1)/75)%1);const n=this.getRoadNetwork();if(this.simSpeed>0){const a=t*this.simSpeed,o=this.getSeason().id;for(const l of this.buildings){if(l.type!=="orchard"&&l.type!=="fishery"||l.harvestReady)continue;const h=this.isBuildingRoadConnected(l,n)?1/11:1/24;if(l.harvestProgress=Math.min(1,(l.harvestProgress??0)+a*h),l.harvestProgress>=1){const d=this.getSeasonalProduceSpec(l,o);d&&(l.harvestReady=d)}}}const i=this.simSpeed===0?.35:this.simSpeed===2?1.65:1,r=t*i;for(const a of this.villagers){if(a.emoteTimer>0&&(a.emoteTimer=Math.max(0,a.emoteTimer-t),a.emoteTimer<=0&&(a.emote=void 0)),a.waitSec>0){a.waitSec-=r;continue}Array.isArray(a.path)||(a.path=[]);const o=a.targetX-a.x,l=a.targetY-a.y,c=Math.hypot(o,l),h=1.62*r;if(c<=h+.05)if(a.x=a.targetX,a.y=a.targetY,a.path.length>0){const d=a.path.shift();a.targetX=d[0],a.targetY=d[1]}else a.waitSec=.75+this.rand()*1.25,this.onVillagerArrived(a,n),this.assignNextVillagerTarget(a,n);else a.x+=o/c*h,a.y+=l/c*h,a.frameTimer+=r,a.frameTimer>=.22&&(a.frameTimer=0,a.frame=a.frame===0?1:0)}for(let a=0;a<this.villagers.length;a++){const o=this.villagers[a];for(let l=a+1;l<this.villagers.length;l++){const c=this.villagers[l],h=c.x-o.x,d=c.y-o.y,u=Math.hypot(h,d);if(u>.001&&u<.42){const f=(.42-u)*.22*Math.min(1,t*8),m=h/u*f,x=d/u*f;this.isLand(Math.floor(o.x-m),Math.floor(o.y-x))&&(o.x-=m,o.y-=x),this.isLand(Math.floor(c.x+m),Math.floor(c.y+x))&&(c.x+=m,c.y+=x)}}}this.simSpeed>0&&(this.seasonElapsed+=t*this.simSpeed,this.seasonElapsed>=jo&&this.advanceSeason()),this.saveCooldown+=t,this.saveCooldown>=15&&(this.saveCooldown=0,this.saveLocal())}ensureVillagerPopulation(){const e=this.getResidentGroupStatuses().filter(i=>i.unlocked),t=Math.min(22,3+this.buildings.length*2),n=this.getRoadNetwork();for(;this.villagers.length<t&&e.length>0;){const i=e[this.villagers.length%e.length],r=zh[i.id],a=r[this.villagers.length%r.length],o=this.villagers.length%2===0?8.5:9.5,l={id:`v-${this.seq++}`,groupId:i.id,variant:this.villagers.length%2,name:a,x:o,y:11.5,targetX:o,targetY:11.5,path:[],waitSec:this.rand()*.7,frameTimer:0,frame:0,emoteTimer:0,thought:i.chatLine};this.assignNextVillagerTarget(l,n),this.villagers.push(l)}}getTotalBubbleCoins(){let e=0,t=0,n=0,i=0;for(const r of this.buildings)r.bubbleCoins>0&&(e+=1,t+=r.bubbleCoins),r.harvestReady&&(n+=1,i+=r.harvestReady.qty,t+=r.harvestReady.coins);return{count:e+n,coins:t,produceCount:n,produceCrates:i}}collectAllBubbles(){let e=0,t=0,n=0,i=0,r=0;for(const o of this.buildings){if(o.bubbleCoins>0){const l=o.bubbleCoins;o.bubbleCoins=0,this.coins+=l,this.hearts+=1,this.totalHeartsEarned+=1,o.patronXp=Math.min(150,o.patronXp+12),this.emit({type:"bubble",gx:o.gx+1,gy:o.gy,coins:l}),e+=1,i+=l,r+=1}if(o.harvestReady){const l=o.harvestReady;o.harvestReady=void 0,o.harvestProgress=0,this.specialties[l.item]=Math.min(99,(this.specialties[l.item]??0)+l.qty),this.coins+=l.coins,this.hearts+=2,this.totalHeartsEarned+=2,o.patronXp=Math.min(150,o.patronXp+15),this.harvestsCompleted+=1,this.emit({type:"harvest",gx:o.gx+1,gy:o.gy,item:l.item,qty:l.qty,coins:l.coins}),t+=1,n+=l.qty,i+=l.coins,r+=2}}const a=e+t;if(a>0){const o=n>0?`、采收 ${n} 筐特产`:"",l=n>0?`, harvested ${n} crates`:"";this.emit({type:"toast",text:{zh:`一键收取完成！+${i}G、+${r}心${o}！`,en:`Collected all! +${i}G, +${r} Hearts${l}!`},tone:"good"}),this.emit({type:"state"}),this.saveLocal()}return{count:a,coins:i,produceCrates:n}}getActiveGoal(){const e=this.getTownStats(),t=this.buildings.some(a=>a.signatureGrade!=="none"),n=di[this.contestMedals.contest_tea??"none"]>=1,i=[{id:"g_tea_combo",title:{zh:"建咖啡馆 + 烘焙屋点亮「海风早茶巷」",en:"Build Cafe & Bakery for Morning Tea Lane"},rewardCoins:65,rewardHearts:4,rewardPermits:0,done:this.discoveredCombos.has("morning_tea")},{id:"g_garden",title:{zh:"铺路连通店铺，并种 3 处樱花/花坛",en:"Link shops by Road & plant 3 Trees/Flowers"},rewardCoins:70,rewardHearts:4,rewardPermits:0,done:e.roadCount>=4&&e.disconnectedCount===0&&e.decorCount>=3},{id:"g_recipe",title:{zh:"点开店铺试制 1 道招牌风味",en:"Tap a shop & craft 1 Signature Dish"},rewardCoins:85,rewardHearts:5,rewardPermits:0,done:t},{id:"g_contest",title:{zh:"在市政厅赢下「下午茶评比」拿批文",en:"Win Morning Tea Cup in Town Hall"},rewardCoins:110,rewardHearts:5,rewardPermits:1,done:n},{id:"g_reclaim",title:{zh:"用「填海扩岛」开拓 3 格新陆地",en:"Reclaim 3 new sea tiles"},rewardCoins:130,rewardHearts:6,rewardPermits:0,done:this.reclaimedCount>=3},{id:"g_shield",title:{zh:"全城风暴护盾达到 35 以上",en:"Raise Town Storm Shield to 35+"},rewardCoins:160,rewardHearts:8,rewardPermits:1,done:e.shield>=35}],r=i.length;for(let a=0;a<i.length;a++){const o=i[a];if(!this.claimedGoals.has(o.id)&&o.done)return{id:o.id,step:a+1,totalSteps:r,title:o.title,rewardCoins:o.rewardCoins,rewardHearts:o.rewardHearts,rewardPermits:o.rewardPermits,completed:!0}}for(let a=0;a<i.length;a++){const o=i[a];if(!this.claimedGoals.has(o.id))return{id:o.id,step:a+1,totalSteps:r,title:o.title,rewardCoins:o.rewardCoins,rewardHearts:o.rewardHearts,rewardPermits:o.rewardPermits,completed:!1}}return null}claimGoalReward(){const e=this.getActiveGoal();return!e||!e.completed?{ok:!1,message:{zh:"当前目标尚未达成",en:"Goal not yet completed"}}:(this.claimedGoals.add(e.id),this.coins+=e.rewardCoins,this.hearts+=e.rewardHearts,this.totalHeartsEarned+=e.rewardHearts,this.seaPermits+=e.rewardPermits,this.emit({type:"fanfare",text:{zh:`目标达成！领奖 +${e.rewardCoins}G、+${e.rewardHearts}心${e.rewardPermits>0?`、+${e.rewardPermits}批文`:""}！`,en:`Goal Complete! +${e.rewardCoins}G, +${e.rewardHearts} Hearts${e.rewardPermits>0?`, +${e.rewardPermits} Permit`:""}!`}}),this.emit({type:"state"}),this.saveLocal(),{ok:!0,message:{zh:"已领奖",en:"Claimed!"}})}assignNextVillagerTarget(e,t=this.getRoadNetwork()){let n=Math.floor(e.x),i=Math.floor(e.y);if(!t.has(this.tileKey(n,i))){let c=1/0,h=[8,11];for(const d of t){const[u,f]=d.split(",").map(Number),m=Math.hypot(u+.5-e.x,f+.5-e.y);m<c&&(c=m,h=[u,f])}n=h[0],i=h[1],e.targetBuildingId=void 0,e.targetFountainKey=void 0,e.path=[],e.targetX=n+.5,e.targetY=i+.5;return}const r=(c,h)=>{const d=this.findRoadPath(n,i,c,h,t);if(d.length>0){const u=d.shift();e.targetX=u[0]+(this.rand()-.5)*.2,e.targetY=u[1]+(this.rand()-.5)*.2,e.path=d}else e.path=[],e.targetX=n+.5,e.targetY=i+.5},a=this.buildings.filter(c=>this.isBuildingRoadConnected(c,t));if(a.length>0&&this.rand()<.68){const c=a[Math.floor(this.rand()*a.length)],h=this.getBuildingRoadAccessTiles(c,t);if(h.length>0){const[d,u]=h[Math.floor(this.rand()*h.length)];e.targetBuildingId=c.id,e.targetFountainKey=void 0,r(d,u);return}}const o=[];for(const[c,h]of Object.entries(this.decors))if(h==="fountain"&&t.has(c)){const[d,u]=c.split(",").map(Number);o.push([d,u,c])}if(o.length>0&&this.rand()<.55){const[c,h,d]=o[Math.floor(this.rand()*o.length)];e.targetBuildingId=void 0,e.targetFountainKey=d,r(c,h);return}e.targetBuildingId=void 0,e.targetFountainKey=void 0;const l=Array.from(t);if(l.length>0){const c=l[Math.floor(this.rand()*l.length)],[h,d]=c.split(",").map(Number);r(h,d)}}onVillagerArrived(e,t=this.getRoadNetwork()){const i=this.getResidentGroupStatuses().find(l=>l.id===e.groupId);if(i&&(e.thought=i.chatLine),e.targetBuildingId){const l=this.buildings.find(c=>c.id===e.targetBuildingId);if(l&&this.isBuildingRoadConnected(l,t)){const c=this.evaluateBuilding(l,this.getActiveCombos(),t);if(c.hasNoiseConflict)e.emote="anger",e.emoteTimer=2.6,e.thought={zh:"这里太吵啦，快把游乐场/夜市挪远点或种两棵树隔音吧！",en:"Way too noisy here! Move the noisy shop or plant 2 trees!"};else{const h=Math.max(8,Math.round(c.netIncome*.16));l.bubbleCoins=Math.min(h*3,l.bubbleCoins+h),l.patronXp=Math.min(150,l.patronXp+4),e.emote=this.rand()>.45?"coin":"heart",e.emoteTimer=2,e.thought=l.type==="orchard"&&l.harvestReady?{zh:"柑橘园果子熟透啦！满园橘香，快帮老板采收吧！",en:"The orchard is bursting with ripe fruit—time to harvest!"}:{zh:`顺着石板路逛到【${bt[l.type].shortName.zh}】，太惬意了！`,en:`Strolled right down the cobble lane to ${bt[l.type].shortName.en}!`}}return}}if(e.targetFountainKey&&this.decors[e.targetFountainKey]==="fountain"){if(e.emote="coin",e.emoteTimer=2.2,this.rand()<.4){this.coins+=10,this.hearts+=1,this.totalHeartsEarned+=1;const[l,c]=e.targetFountainKey.split(",").map(Number);this.emit({type:"bubble",gx:l+.5,gy:c+.2,coins:10})}e.thought={zh:"在街心石雕喷泉许了个愿，浮城越来越像梦中海岛了！",en:"Tossed a wishing coin into the Plaza Fountain—such a lively spot!"};return}const r=Math.floor(e.x),a=Math.floor(e.y);[[r+1,a],[r-1,a],[r,a+1],[r,a-1]].some(([l,c])=>{const h=this.decors[this.tileKey(l,c)];return h==="sakura_tree"||h==="flower_bed"})&&(e.emote="heart",e.emoteTimer=2,e.thought={zh:"步道两旁的樱花和绣球花太治愈了，拍张照发群里！",en:"Blossoms lining the cobble path are so peaceful—snapping a photo!"})}toJSON(){return JSON.stringify({v:2,land:this.land,decors:this.decors,buildings:this.buildings,seasonIndex:this.seasonIndex,seasonElapsed:this.seasonElapsed,coins:this.coins,hearts:this.hearts,totalHeartsEarned:this.totalHeartsEarned,seaPermits:this.seaPermits,reclaimedCount:this.reclaimedCount,specialties:this.specialties,unlockedBlueprints:Array.from(this.unlockedBlueprints),discoveredCombos:Array.from(this.discoveredCombos),discoveredBuildings:Array.from(this.discoveredBuildings),discoveredGoldSigs:Array.from(this.discoveredGoldSigs),claimedGoals:Array.from(this.claimedGoals),contestMedals:this.contestMedals,contestBest:this.contestBest,seawallLevel:this.seawallLevel,emergencyBarrier:this.emergencyBarrier,upcomingStorm:this.upcomingStorm,stormsSurvived:this.stormsSurvived,tradeOrders:this.tradeOrders,tradesCompleted:this.tradesCompleted,harvestsCompleted:this.harvestsCompleted,voyageDoneSeason:this.voyageDoneSeason,seq:this.seq})}fromJSON(e){try{const t=JSON.parse(e);return!t||t.v!==1&&t.v!==2||!Array.isArray(t.land)||t.land.length!==ln||!t.land.every(n=>Array.isArray(n)&&n.length===on)?!1:(this.land=t.land,this.decors=t.decors??{},this.buildings=Array.isArray(t.buildings)?t.buildings:[],this.seasonIndex=Math.max(1,t.seasonIndex??1),this.seasonElapsed=t.seasonElapsed??0,this.coins=typeof t.coins=="number"?t.coins:460,this.hearts=typeof t.hearts=="number"?t.hearts:10,this.totalHeartsEarned=typeof t.totalHeartsEarned=="number"?t.totalHeartsEarned:this.hearts,this.seaPermits=typeof t.seaPermits=="number"?t.seaPermits:0,this.reclaimedCount=typeof t.reclaimedCount=="number"?t.reclaimedCount:0,this.specialties=t.specialties??{citrus:2,seafood:1,honey:1},this.unlockedBlueprints=new Set([...Qn.filter(n=>n.starter).map(n=>n.id),...t.unlockedBlueprints??[]]),this.discoveredCombos=new Set(t.discoveredCombos??[]),this.discoveredBuildings=new Set(t.discoveredBuildings??[]),this.discoveredGoldSigs=new Set(t.discoveredGoldSigs??[]),this.claimedGoals=new Set(t.claimedGoals??[]),this.contestMedals=t.contestMedals??{},this.contestBest=t.contestBest??{},this.seawallLevel=t.seawallLevel??0,this.emergencyBarrier=!!t.emergencyBarrier,this.upcomingStorm=t.upcomingStorm??null,this.stormsSurvived=t.stormsSurvived??0,this.tradeOrders=Array.isArray(t.tradeOrders)&&t.tradeOrders.length>0?t.tradeOrders:[],this.tradeOrders.length===0&&this.refreshTradeOrders(),this.tradesCompleted=t.tradesCompleted??0,this.harvestsCompleted=t.harvestsCompleted??0,this.voyageDoneSeason=t.voyageDoneSeason??-1,this.seq=Math.max(10,t.seq??10),this.villagers=[],this.syncUnlocksAndCombos(!1),this.ensureVillagerPopulation(),!0)}catch{return!1}}saveLocal(){if(!(typeof window>"u"))try{window.localStorage.setItem(Dr,this.toJSON())}catch{}}tryLoadLocal(){if(typeof window>"u")return!1;try{const e=window.localStorage.getItem(Dr);return e?this.fromJSON(e):!1}catch{return!1}}format(e){return ee(e,mr())}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ho="187",Bh=0,el=1,Gh=2,lr=1,mc=2,os=3,_i=0,tn=1,un=2,Hi=0,us=1,fs=2,tl=3,nl=4,Hh=5,Bi=100,Vh=101,Wh=102,$h=103,Xh=104,qh=200,Yh=201,Zh=202,Kh=203,gc=204,vc=205,Jh=206,Qh=207,jh=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,ga=0,va=1,_a=2,vs=3,xa=4,Sa=5,ya=6,Ma=7,_c=0,ad=1,od=2,Hn=0,xc=1,Sc=2,yc=3,uo=4,Mc=5,bc=6,wc=7,Ec=300,Wi=301,_s=302,Ir=303,kr=304,ba=1e3,Bn=1001,wa=1002,Vt=1003,ld=1004,ks=1005,sn=1006,Ur=1007,ei=1008,cn=1009,Tc=1010,Cc=1011,xs=1012,fo=1013,Pn=1014,Cn=1015,Ln=1016,po=1017,mo=1018,$i=1020,Ac=35902,Rc=35899,Pc=1021,Lc=1022,An=1023,ii=1026,ti=1027,Nc=1028,go=1029,xi=1030,vo=1031,_o=1033,cr=33776,hr=33777,dr=33778,ur=33779,Ea=35840,Ta=35841,Ca=35842,Aa=35843,Ra=36196,Pa=37492,La=37496,Na=37488,Da=37489,gr=37490,Ia=37491,ka=37808,Ua=37809,Fa=37810,za=37811,Oa=37812,Ba=37813,Ga=37814,Ha=37815,Va=37816,Wa=37817,$a=37818,Xa=37819,qa=37820,Ya=37821,Za=36492,Ka=36494,Ja=36495,Qa=36283,ja=36284,vr=36285,eo=36286,cd=3200,to=0,hd=1,jn="",Zt="srgb",_r="srgb-linear",xr="linear",_t="srgb",Fr=7680,dd=519,ud=512,fd=513,pd=514,Dc=515,md=516,gd=517,Ic=518,kc=519,Uc=35044,il="300 es",xn=2e3,Ss=2001;function vd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _d(){const s=Sr("canvas");return s.style.display="block",s}const sl={};function yr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Fc(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xe(...s){s=Fc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ht(...s){s=Fc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function fr(...s){const e=s.join(" ");e in sl||(sl[e]=!0,Xe(...s))}function xd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Sd={[ga]:ga,[_a]:ya,[xa]:xa,[vs]:Sa,[va]:va,[ya]:_a,[Ma]:Ma,[Sa]:vs};class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,no=180/Math.PI;function ai(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function yd(s,e){return(s%e+e)%e}function Or(s,e,t){return(1-t)*s+t*e}function Md(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zc(s,e){if(e.constructor===Float32Array)return s;const t=Cr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Oc(s,e){if(e.constructor===Float32Array)return s;const t=Cr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const No=class No{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};No.prototype.isVector2=!0;let ce=No;class Zi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const _=Math.acos(p),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o;const _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Do=class Do{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Br.copy(this).projectOnVector(e),this.sub(Br)}reflect(e){return this.sub(Br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Do.prototype.isVector3=!0;let U=Do;const Br=new U,rl=new Zi,Io=class Io{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],_=i[1],E=i[4],S=i[7],C=i[2],T=i[5],v=i[8];return r[0]=a*x+o*_+l*C,r[3]=a*p+o*E+l*T,r[6]=a*g+o*S+l*v,r[1]=c*x+h*_+d*C,r[4]=c*p+h*E+d*T,r[7]=c*g+h*S+d*v,r[2]=u*x+f*_+m*C,r[5]=u*p+f*E+m*T,r[8]=u*g+f*S+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Io.prototype.isMatrix3=!0;let Ye=Io;const Gr=new Ye,al=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){const s={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?xr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_r]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),s}const ct=bd();function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bi;class wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=Sr("canvas")),bi.width=e.width,bi.height=e.height;const i=bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ed=0;class xo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Hr(i[a].image)):r.push(Hr(i[a]))}else r=Hr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Td=0;const Vr=new U;class Kt extends yi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=Bn,i=Bn,r=sn,a=ei,o=An,l=cn,c=Kt.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ai(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vr).x}get height(){return this.source.getSize(Vr).y}get depth(){return this.source.getSize(Vr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Ec;Kt.DEFAULT_ANISOTROPY=1;const ko=class ko{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(f+1)/2,C=(g+1)/2,T=(h+u)/4,v=(d+x)/4,b=(m+p)/4;return E>S&&E>C?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=T/n,r=v/n):S>C?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=b/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=v/r,i=b/r),this.set(n,i,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ko.prototype.isVector4=!0;let Ct=ko;class Cd extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Cd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bc extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Tr=class Tr{constructor(e,t,n,i,r,a,o,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,f,m,x,p)}set(e,t,n,i,r,a,o,l,c,h,d,u,f,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rd,e,Pd)}lookAt(e,t,n){const i=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Xn.crossVectors(n,rn),Xn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Xn.crossVectors(n,rn)),Xn.normalize(),Us.crossVectors(rn,Xn),i[0]=Xn.x,i[4]=Us.x,i[8]=rn.x,i[1]=Xn.y,i[5]=Us.y,i[9]=rn.y,i[2]=Xn.z,i[6]=Us.z,i[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],E=n[7],S=n[11],C=n[15],T=i[0],v=i[4],b=i[8],L=i[12],R=i[1],I=i[5],F=i[9],$=i[13],N=i[2],V=i[6],Z=i[10],B=i[14],ae=i[3],X=i[7],ne=i[11],se=i[15];return r[0]=a*T+o*R+l*N+c*ae,r[4]=a*v+o*I+l*V+c*X,r[8]=a*b+o*F+l*Z+c*ne,r[12]=a*L+o*$+l*B+c*se,r[1]=h*T+d*R+u*N+f*ae,r[5]=h*v+d*I+u*V+f*X,r[9]=h*b+d*F+u*Z+f*ne,r[13]=h*L+d*$+u*B+f*se,r[2]=m*T+x*R+p*N+g*ae,r[6]=m*v+x*I+p*V+g*X,r[10]=m*b+x*F+p*Z+g*ne,r[14]=m*L+x*$+p*B+g*se,r[3]=_*T+E*R+S*N+C*ae,r[7]=_*v+E*I+S*V+C*X,r[11]=_*b+E*F+S*Z+C*ne,r[15]=_*L+E*$+S*B+C*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],_=l*f-c*u,E=o*f-c*d,S=o*u-l*d,C=a*f-c*h,T=a*u-l*h,v=a*d-o*h;return t*(x*_-p*E+g*S)-n*(m*_-p*C+g*T)+i*(m*E-x*C+g*v)-r*(m*S-x*T+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],_=t*o-n*a,E=t*l-i*a,S=t*c-r*a,C=n*l-i*o,T=n*c-r*o,v=i*c-r*l,b=h*x-d*m,L=h*p-u*m,R=h*g-f*m,I=d*p-u*x,F=d*g-f*x,$=u*g-f*p,N=_*$-E*F+S*I+C*R-T*L+v*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return e[0]=(o*$-l*F+c*I)*V,e[1]=(i*F-n*$-r*I)*V,e[2]=(x*v-p*T+g*C)*V,e[3]=(u*T-d*v-f*C)*V,e[4]=(l*R-a*$-c*L)*V,e[5]=(t*$-i*R+r*L)*V,e[6]=(p*S-m*v-g*E)*V,e[7]=(h*v-u*S+f*E)*V,e[8]=(a*F-o*R+c*b)*V,e[9]=(n*R-t*F-r*b)*V,e[10]=(m*T-x*S+g*_)*V,e[11]=(d*S-h*T-f*_)*V,e[12]=(o*L-a*I-l*b)*V,e[13]=(t*I-n*L+i*b)*V,e[14]=(x*E-m*C-p*_)*V,e[15]=(h*C-d*E+u*_)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,p=a*d,g=o*d,_=l*c,E=l*h,S=l*d,C=n.x,T=n.y,v=n.z;return i[0]=(1-(x+g))*C,i[1]=(f+S)*C,i[2]=(m-E)*C,i[3]=0,i[4]=(f-S)*T,i[5]=(1-(u+g))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(m+E)*v,i[9]=(p-_)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wi.set(i[0],i[1],i[2]).length();const o=wi.set(i[4],i[5],i[6]).length(),l=wi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gn.copy(this);const c=1/a,h=1/o,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=xn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===xn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ss)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=xn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===xn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ss)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tr.prototype.isMatrix4=!0;let wt=Tr;const wi=new U,gn=new wt,Rd=new U(0,0,0),Pd=new U(1,1,1),Xn=new U,Us=new U,rn=new U,ll=new wt,cl=new Zi;class si{constructor(e=0,t=0,n=0,i=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class So{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ld=0;const hl=new U,Ei=new Zi,kn=new wt,Fs=new U,ji=new U,Nd=new U,Dd=new Zi,dl=new U(1,0,0),ul=new U(0,1,0),fl=new U(0,0,1),pl={type:"added"},Id={type:"removed"},Ti={type:"childadded",child:null},Wr={type:"childremoved",child:null};class Gt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new U,t=new si,n=new Zi,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ye}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return hl.copy(e).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fs.copy(e):Fs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ji,Fs,this.up):kn.lookAt(Fs,ji,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(kn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Id),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Gt.DEFAULT_UP=new U(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kd={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Xr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class de{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ct.workingColorSpace){if(e=yd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xr(a,r,e+1/3),this.g=Xr(a,r,e),this.b=Xr(a,r,e-1/3)}return ct.colorSpaceToWorking(this,i),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ct.workingToColorSpace(Yt.copy(this),e),Math.round(st(Yt.r*255,0,255))*65536+Math.round(st(Yt.g*255,0,255))*256+Math.round(st(Yt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Yt.copy(this),t);const n=Yt.r,i=Yt.g,r=Yt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Zt){ct.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,i=Yt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(zs);const n=Or(qn.h,zs.h,t),i=Or(qn.s,zs.s,t),r=Or(qn.l,zs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new de;de.NAMES=Gc;class Mr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=t}clone(){return new Mr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hc extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vn=new U,Un=new U,qr=new U,Fn=new U,Ci=new U,Ai=new U,ml=new U,Yr=new U,Zr=new U,Kr=new U,Jr=new Ct,Qr=new Ct,jr=new Ct;class fn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vn.subVectors(i,t),Un.subVectors(n,t),qr.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(Un),l=vn.dot(qr),c=Un.dot(Un),h=Un.dot(qr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Jr.setScalar(0),Qr.setScalar(0),jr.setScalar(0),Jr.fromBufferAttribute(e,t),Qr.fromBufferAttribute(e,n),jr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Jr,r.x),a.addScaledVector(Qr,r.y),a.addScaledVector(jr,r.z),a}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),Un.subVectors(e,t),vn.cross(Un).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),vn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Ci.subVectors(i,n),Ai.subVectors(r,n),Yr.subVectors(e,n);const l=Ci.dot(Yr),c=Ai.dot(Yr);if(l<=0&&c<=0)return t.copy(n);Zr.subVectors(e,i);const h=Ci.dot(Zr),d=Ai.dot(Zr);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ci,a);Kr.subVectors(e,r);const f=Ci.dot(Kr),m=Ai.dot(Kr);if(m>=0&&f<=m)return t.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ai,o);const p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return ml.subVectors(r,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(ml,o);const g=1/(p+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class As{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Bs.subVectors(this.max,es),Ri.subVectors(e.a,es),Pi.subVectors(e.b,es),Li.subVectors(e.c,es),Yn.subVectors(Pi,Ri),Zn.subVectors(Li,Pi),ui.subVectors(Ri,Li);let t=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-ui.z,ui.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,ui.z,0,-ui.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-ui.y,ui.x,0];return!ea(t,Ri,Pi,Li,Bs)||(t=[1,0,0,0,1,0,0,0,1],!ea(t,Ri,Pi,Li,Bs))?!1:(Gs.crossVectors(Yn,Zn),t=[Gs.x,Gs.y,Gs.z],ea(t,Ri,Pi,Li,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zn=[new U,new U,new U,new U,new U,new U,new U,new U],_n=new U,Os=new As,Ri=new U,Pi=new U,Li=new U,Yn=new U,Zn=new U,ui=new U,es=new U,Bs=new U,Gs=new U,fi=new U;function ea(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){fi.fromArray(s,r);const o=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Nt=new U,Hs=new ce;let Ud=0;class ni extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Cr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hs.fromBufferAttribute(this,t),Hs.applyMatrix3(e),this.setXY(t,Hs.x,Hs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oc(e,this.array)}}class Vc extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wc extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Fd=new As,ts=new U,ta=new U;class yo{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(ta)),this.expandByPoint(ts.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zd=0;const hn=new wt,na=new Gt,Ni=new U,an=new As,ns=new As,Bt=new U;class nn extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Wc:Vc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return na.lookAt(e),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(an.min,ns.min),an.expandByPoint(Bt),Bt.addVectors(an.max,ns.max),an.expandByPoint(Bt)):(an.expandByPoint(ns.min),an.expandByPoint(ns.max))}an.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(e,c),Bt.add(Ni)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;const h=new U,d=new U,u=new U,f=new ce,m=new ce,x=new ce,p=new U,g=new U;function _(L,R,I){c[L]=c[R]=c[I]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),m.sub(f),x.sub(f);const F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(F),o[L].add(p),o[R].add(p),o[I].add(p),l[L].add(g),l[R].add(g),l[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){const I=E[L],F=I.start,$=I.count;for(let N=F,V=F+$;N<V;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const S=new U,C=new U,T=new U,v=new U;function b(L){T.fromBufferAttribute(i,L),v.copy(T);const R=o[L];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),C.crossVectors(v,R);const F=C.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,F)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new ni(u,h,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Od{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function gl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ai()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Qt=new U;class br{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Cr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oc(e,this.data.array)}}const ia=new U,Bd=new U,Gd=new Ye;class wn{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ia.subVectors(n,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(ia),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gd.getNormalMatrix(e),i=this.coplanarPoint(ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Hd=0;class Ki extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=us,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=vc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new de().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class io extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Di;const is=new U,Ii=new U,ki=new U,Ui=new ce,ss=new ce,$c=new wt,Vs=new U,rs=new U,Ws=new U,vl=new ce,sa=new ce,_l=new ce;class xl extends Gt{constructor(e=new io){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Od(t,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new br(n,3,0,!1)),Di.setAttribute("uv",new br(n,2,3,!1))}this.geometry=Di,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),$c.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-ki.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;$s(Vs.set(-.5,-.5,0),ki,a,Ii,i,r),$s(rs.set(.5,-.5,0),ki,a,Ii,i,r),$s(Ws.set(.5,.5,0),ki,a,Ii,i,r),vl.set(0,0),sa.set(1,0),_l.set(1,1);let o=e.ray.intersectTriangle(Vs,rs,Ws,!1,is);if(o===null&&($s(rs.set(-.5,.5,0),ki,a,Ii,i,r),sa.set(0,1),o=e.ray.intersectTriangle(Vs,Ws,rs,!1,is),o===null))return;const l=e.ray.origin.distanceTo(is);l<e.near||l>e.far||t.push({distance:l,point:is.clone(),uv:fn.getInterpolation(is,Vs,rs,Ws,vl,sa,_l,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function $s(s,e,t,n,i,r){Ui.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ss.x=r*Ui.x-i*Ui.y,ss.y=i*Ui.x+r*Ui.y):ss.copy(Ui),s.copy(e),s.x+=ss.x,s.y+=ss.y,s.applyMatrix4($c)}const On=new U,ra=new U,Xs=new U,qs=new U;class Xc{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ra.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),qs.copy(this.origin).sub(ra);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=qs.dot(this.direction),l=-qs.dot(Xs),c=qs.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ra).addScaledVector(Xs,u),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=n.x-a.x,_=n.y-a.y,E=n.z-a.z,S=Math.abs(l),C=Math.abs(c),T=Math.abs(h);let v,b,L,R,I,F,$,N,V,Z,B,ae;if(S>=C&&S>=T?(L=l,F=d,V=m,ae=g,l>=0?(v=c,b=h,R=u,I=f,$=x,N=p,Z=_,B=E):(v=h,b=c,R=f,I=u,$=p,N=x,Z=E,B=_)):C>=T?(L=c,F=u,V=x,ae=_,c>=0?(v=h,b=l,R=f,I=d,$=p,N=m,Z=E,B=g):(v=l,b=h,R=d,I=f,$=m,N=p,Z=g,B=E)):(L=h,F=f,V=p,ae=E,h>=0?(v=l,b=c,R=d,I=u,$=m,N=x,Z=g,B=_):(v=c,b=l,R=u,I=d,$=x,N=m,Z=_,B=g)),L===0)return null;const X=v/L,ne=b/L,se=1/L,Re=R-X*F,Ve=I-ne*F,K=$-X*V,be=N-ne*V,Pe=Z-X*ae,Be=B-ne*ae,we=Pe*be-Be*K,Ge=Re*Be-Ve*Pe,Et=K*Ve-be*Re;if(i){if(we<0||Ge<0||Et<0)return null}else if((we<0||Ge<0||Et<0)&&(we>0||Ge>0||Et>0))return null;const We=we+Ge+Et;if(We===0)return null;const et=se*(we*F+Ge*V+Et*ae);return(We>0?et<0:et>0)?null:this.at(et/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mn extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sl=new wt,pi=new Xc,Ys=new yo,yl=new U,Zs=new U,Ks=new U,Js=new U,aa=new U,Qs=new U,Ml=new U,js=new U;class q extends Gt{constructor(e=new nn,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(aa.fromBufferAttribute(d,e),a?Qs.addScaledVector(aa,h):Qs.addScaledVector(aa.sub(t),h))}t.add(Qs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(Ys.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Ys,yl)===null||pi.origin.distanceToSquared(yl)>(e.far-e.near)**2))&&(Sl.copy(r).invert(),pi.copy(e.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,C=E;S<C;S+=3){const T=o.getX(S),v=o.getX(S+1),b=o.getX(S+2);i=er(this,g,e,n,c,h,d,T,v,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const _=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);i=er(this,a,e,n,c,h,d,_,E,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,C=E;S<C;S+=3){const T=S,v=S+1,b=S+2;i=er(this,g,e,n,c,h,d,T,v,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const _=p,E=p+1,S=p+2;i=er(this,a,e,n,c,h,d,_,E,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Vd(s,e,t,n,i,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===_i,o),l===null)return null;js.copy(o),js.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(js);return c<t.near||c>t.far?null:{distance:c,point:js.clone(),object:s}}function er(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Zs),s.getVertexPosition(l,Ks),s.getVertexPosition(c,Js);const h=Vd(s,e,t,n,Zs,Ks,Js,Ml);if(h){const d=new U;fn.getBarycoord(Ml,Zs,Ks,Js,d),i&&(h.uv=fn.getInterpolatedAttribute(i,o,l,c,d,new ce)),r&&(h.uv1=fn.getInterpolatedAttribute(r,o,l,c,d,new ce)),a&&(h.normal=fn.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};fn.getNormal(Zs,Ks,Js,u.normal),h.face=u,h.barycoord=d}return h}class Wd extends Kt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Vt,h=Vt,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mi=new yo,$d=new ce(.5,.5),tr=new U;class ys{constructor(e=new wn,t=new wn,n=new wn,i=new wn,r=new wn,a=new wn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],E=r[13],S=r[14],C=r[15];if(i[0].setComponents(c-a,f-h,g-m,C-_).normalize(),i[1].setComponents(c+a,f+h,g+m,C+_).normalize(),i[2].setComponents(c+o,f+d,g+x,C+E).normalize(),i[3].setComponents(c-o,f-d,g-x,C-E).normalize(),n)i[4].setComponents(l,u,p,S).normalize(),i[5].setComponents(c-l,f-u,g-p,C-S).normalize();else if(i[4].setComponents(c-l,f-u,g-p,C-S).normalize(),t===xn)i[5].setComponents(c+l,f+u,g+p,C+S).normalize();else if(t===Ss)i[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);const t=$d.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(tr.x=i.normal.x>0?e.max.x:e.min.x,tr.y=i.normal.y>0?e.max.y:e.min.y,tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bl=new wt;class Mo{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ys),n[i].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ys),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Mo().copy(this)}}class qc extends Kt{constructor(e=[],t=Wi,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bo extends Kt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xi extends Kt{constructor(e,t,n=Pn,i,r,a,o=Vt,l=Vt,c,h=ii,d=1){if(h!==ii&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Yc extends Xi{constructor(e,t=Pn,n=Wi,i,r,a=Vt,o=Vt,l,c=ii){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zc extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ze extends nn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function m(x,p,g,_,E,S,C,T,v,b,L){const R=S/v,I=C/b,F=S/2,$=C/2,N=T/2,V=v+1,Z=b+1;let B=0,ae=0;const X=new U;for(let ne=0;ne<Z;ne++){const se=ne*I-$;for(let Re=0;Re<V;Re++){const Ve=Re*R-F;X[x]=Ve*_,X[p]=se*E,X[g]=N,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(Re/v),d.push(1-ne/b),B+=1}}for(let ne=0;ne<b;ne++)for(let se=0;se<v;se++){const Re=u+se+V*ne,Ve=u+se+V*(ne+1),K=u+(se+1)+V*(ne+1),be=u+(se+1)+V*ne;l.push(Re,Ve,be),l.push(Ve,K,be),ae+=6}o.addGroup(f,ae,L),f+=ae,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mt extends nn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const x=[],p=n/2;let g=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(f,2));function _(){const S=new U,C=new U;let T=0;const v=(t-e)/n;for(let b=0;b<=r;b++){const L=[],R=b/r,I=R*(t-e)+e;for(let F=0;F<=i;F++){const $=F/i,N=$*l+o,V=Math.sin(N),Z=Math.cos(N);C.x=I*V,C.y=-R*n+p,C.z=I*Z,d.push(C.x,C.y,C.z),S.set(V,v,Z).normalize(),u.push(S.x,S.y,S.z),f.push($,1-R),L.push(m++)}x.push(L)}for(let b=0;b<i;b++)for(let L=0;L<r;L++){const R=x[L][b],I=x[L+1][b],F=x[L+1][b+1],$=x[L][b+1];(e>0||L!==0)&&(h.push(R,I,$),T+=3),(t>0||L!==r-1)&&(h.push(I,F,$),T+=3)}c.addGroup(g,T,0),g+=T}function E(S){const C=m,T=new ce,v=new U;let b=0;const L=S===!0?e:t,R=S===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;const I=m;for(let F=0;F<=i;F++){const N=F/i*l+o,V=Math.cos(N),Z=Math.sin(N);v.x=L*Z,v.y=p*R,v.z=L*V,d.push(v.x,v.y,v.z),u.push(0,R,0),T.x=V*.5+.5,T.y=Z*.5*R+.5,f.push(T.x,T.y),m++}for(let F=0;F<i;F++){const $=C+F,N=I+F;S===!0?h.push(N,N+1,$):h.push(N+1,N,$),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn extends mt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wo extends nn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new U,S=new U,C=new U;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],S),f(t[T+2],C),l(E,S,C,_)}function l(_,E,S,C){const T=C+1,v=[];for(let b=0;b<=T;b++){v[b]=[];const L=_.clone().lerp(S,b/T),R=E.clone().lerp(S,b/T),I=T-b;for(let F=0;F<=I;F++)F===0&&b===T?v[b][F]=L:v[b][F]=L.clone().lerp(R,F/I)}for(let b=0;b<T;b++)for(let L=0;L<2*(T-b)-1;L++){const R=Math.floor(L/2);L%2===0?(u(v[b][R+1]),u(v[b+1][R]),u(v[b][R])):(u(v[b][R+1]),u(v[b+1][R+1]),u(v[b+1][R]))}}function c(_){const E=new U;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(_),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){const _=new U;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const S=p(_)/2/Math.PI+.5,C=g(_)/Math.PI+.5;a.push(S,1-C)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){const E=a[_+0],S=a[_+2],C=a[_+4],T=Math.max(E,S,C),v=Math.min(E,S,C);T>.9&&v<.1&&(E<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,E){const S=_*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function m(){const _=new U,E=new U,S=new U,C=new U,T=new ce,v=new ce,b=new ce;for(let L=0,R=0;L<r.length;L+=9,R+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),C.copy(_).add(E).add(S).divideScalar(3);const I=p(C);x(T,R+0,_,I),x(v,R+2,E,I),x(b,R+4,S,I)}}function x(_,E,S,C){C<0&&_.x===1&&(a[E]=_.x-1),S.x===0&&S.z===0&&(a[E]=C/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.vertices,e.indices,e.radius,e.detail)}}class ps extends wo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ps(e.radius,e.detail)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,i=[],r=[],a=[],o=new U,l=new wt;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(st(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Eo extends Nn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xd extends Eo{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function To(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const wl=new U,El=new U,oa=new To,la=new To,ca=new To;class qd extends Nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(El.subVectors(i[0],i[1]).add(i[0]),c=El);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(wl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=wl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),oa.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,p),la.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,p),ca.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),la.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ca.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(oa.calc(l),la.calc(l),ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tl(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Yd(s,e){const t=1-s;return t*t*e}function Zd(s,e){return 2*(1-s)*s*e}function Kd(s,e){return s*s*e}function ms(s,e,t,n){return Yd(s,e)+Zd(s,t)+Kd(s,n)}function Jd(s,e){const t=1-s;return t*t*t*e}function Qd(s,e){const t=1-s;return 3*t*t*s*e}function jd(s,e){return 3*(1-s)*s*s*e}function eu(s,e){return s*s*s*e}function gs(s,e,t,n,i){return Jd(s,e)+Qd(s,t)+jd(s,n)+eu(s,i)}class Kc extends Nn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gs(e,i.x,r.x,a.x,o.x),gs(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tu extends Nn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gs(e,i.x,r.x,a.x,o.x),gs(e,i.y,r.y,a.y,o.y),gs(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jc extends Nn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends Nn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qc extends Nn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ms(e,i.x,r.x,a.x),ms(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends Nn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ms(e,i.x,r.x,a.x),ms(e,i.y,r.y,a.y),ms(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jc extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Tl(o,l.x,c.x,h.x,d.x),Tl(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ce().fromArray(i))}return this}}var so=Object.freeze({__proto__:null,ArcCurve:Xd,CatmullRomCurve3:qd,CubicBezierCurve:Kc,CubicBezierCurve3:tu,EllipseCurve:Eo,LineCurve:Jc,LineCurve3:nu,QuadraticBezierCurve:Qc,QuadraticBezierCurve3:iu,SplineCurve:jc});class su extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new so[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Cl extends su{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jc(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Qc(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Kc(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new jc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new Eo(e,t,n,i,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wr extends Cl{constructor(e){super(e),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Cl().fromJSON(i))}return this}}function ru(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=eh(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hu(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let u=t;u<i;u+=t){const f=s[u],m=s[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ms(r,a,t,o,l,c,0),a}function eh(s,e,t,n,i){let r;if(i===yu(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Al(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Al(a/n|0,s[a],s[a+1],r);return r&&qi(r,r.next)&&(ws(r),r=r.next),r}function Si(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(qi(t,t.next)||At(t.prev,t,t.next)===0)){if(ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ms(s,e,t,n,i,r,a){if(!s)return;!a&&r&&mu(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?ou(s,n,i,r):au(s)){e.push(l.i,s.i,c.i),ws(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=lu(Si(s),e),Ms(s,e,t,n,i,r,2)):a===2&&cu(s,e,t,n,i,r):Ms(Si(s),e,t,n,i,r,1);break}}}function au(s){const e=s.prev,t=s,n=s.next;if(At(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),u=Math.max(i,r,a),f=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ls(i,o,r,l,a,c,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ou(s,e,t,n){const i=s.prev,r=s,a=s.next;if(At(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),g=ro(f,m,e,t,n),_=ro(x,p,e,t,n);let E=s.prevZ,S=s.nextZ;for(;E&&E.z>=g&&S&&S.z<=_;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==a&&ls(o,h,l,d,c,u,E.x,E.y)&&At(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=x&&S.y>=m&&S.y<=p&&S!==i&&S!==a&&ls(o,h,l,d,c,u,S.x,S.y)&&At(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==i&&E!==a&&ls(o,h,l,d,c,u,E.x,E.y)&&At(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=_;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=p&&S!==i&&S!==a&&ls(o,h,l,d,c,u,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function lu(s,e){let t=s;do{const n=t.prev,i=t.next.next;!qi(n,i)&&nh(n,t,t.next,i)&&bs(n,i)&&bs(i,n)&&(e.push(n.i,t.i,i.i),ws(t),ws(t.next),t=s=i),t=t.next}while(t!==s);return Si(t)}function cu(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_u(a,o)){let l=ih(a,o);a=Si(a,a.next),l=Si(l,l.next),Ms(a,e,t,n,i,r,0),Ms(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function hu(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=eh(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(vu(c))}i.sort(du);for(let r=0;r<i.length;r++)t=uu(i[r],t);return t}function du(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function uu(s,e){const t=fu(s,e);if(!t)return e;const n=ih(t,s);return Si(n,n.next),Si(t,t.next)}function fu(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(qi(s,t))return t;do{if(qi(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&th(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);bs(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&pu(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function pu(s,e){return At(s.prev,s,e.prev)<0&&At(e.next,s,s.next)<0}function mu(s,e,t,n){let i=s;do i.z===0&&(i.z=ro(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gu(i)}function gu(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ro(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function vu(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function th(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ls(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&th(s,e,t,n,i,r,a,o)}function _u(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!xu(s,e)&&(bs(s,e)&&bs(e,s)&&Su(s,e)&&(At(s.prev,s,e.prev)||At(s,e.prev,e))||qi(s,e)&&At(s.prev,s,s.next)>0&&At(e.prev,e,e.next)>0)}function At(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function qi(s,e){return s.x===e.x&&s.y===e.y}function nh(s,e,t,n){const i=ir(At(s,e,t)),r=ir(At(s,e,n)),a=ir(At(t,n,s)),o=ir(At(t,n,e));return!!(i!==r&&a!==o||i===0&&nr(s,t,e)||r===0&&nr(s,n,e)||a===0&&nr(t,s,n)||o===0&&nr(t,e,n))}function nr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ir(s){return s>0?1:s<0?-1:0}function xu(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&nh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function bs(s,e){return At(s.prev,s,s.next)<0?At(s,e,s.next)>=0&&At(s,s.prev,e)>=0:At(s,e,s.prev)<0||At(s,s.next,e)<0}function Su(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function ih(s,e){const t=ao(s.i,s.x,s.y),n=ao(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Al(s,e,t,n){const i=ao(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ws(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ao(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yu(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Mu{static triangulate(e,t,n=2){return ru(e,t,n)}}class Gn{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Gn.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Rl(e),Pl(n,e);let a=e.length;t.forEach(Rl);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Pl(n,t[l]);const o=Mu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Rl(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Pl(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Co extends nn{constructor(e=new wr([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new xt(i,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:bu;let E,S=!1,C,T,v,b;if(g){E=g.getSpacedPoints(h),S=!0,u=!1;const ie=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,ie),T=new U,v=new U,b=new U}u||(p=0,f=0,m=0,x=0);const L=o.extractPoints(c);let R=L.shape;const I=L.holes;if(!Gn.isClockWise(R)){R=R.reverse();for(let ie=0,me=I.length;ie<me;ie++){const ue=I[ie];Gn.isClockWise(ue)&&(I[ie]=ue.reverse())}}function $(ie){const ue=10000000000000001e-36;let Ae=ie[0];for(let Me=1;Me<=ie.length;Me++){const Ke=Me%ie.length,ke=ie[Ke],it=ke.x-Ae.x,rt=ke.y-Ae.y,ft=it*it+rt*rt,k=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ae.x),Math.abs(Ae.y)),Pt=ue*k*k;if(ft<=Pt){ie.splice(Ke,1),Me--;continue}Ae=ke}}$(R),I.forEach($);const N=I.length,V=R;for(let ie=0;ie<N;ie++){const me=I[ie];R=R.concat(me)}function Z(ie,me,ue){return me||ht("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(me,ue)}const B=R.length;function ae(ie,me,ue){let Ae,Me,Ke;const ke=ie.x-me.x,it=ie.y-me.y,rt=ue.x-ie.x,ft=ue.y-ie.y,k=ke*ke+it*it,Pt=ke*ft-it*rt;if(Math.abs(Pt)>Number.EPSILON){const tt=Math.sqrt(k),St=Math.sqrt(rt*rt+ft*ft),xe=me.x-it/tt,Rt=me.y+ke/tt,He=ue.x-ft/St,$e=ue.y+rt/St,A=((He-xe)*ft-($e-Rt)*rt)/(ke*ft-it*rt);Ae=xe+ke*A-ie.x,Me=Rt+it*A-ie.y;const M=Ae*Ae+Me*Me;if(M<=2)return new ce(Ae,Me);Ke=Math.sqrt(M/2)}else{let tt=!1;ke>Number.EPSILON?rt>Number.EPSILON&&(tt=!0):ke<-Number.EPSILON?rt<-Number.EPSILON&&(tt=!0):Math.sign(it)===Math.sign(ft)&&(tt=!0),tt?(Ae=-it,Me=ke,Ke=Math.sqrt(k)):(Ae=ke,Me=it,Ke=Math.sqrt(k/2))}return new ce(Ae/Ke,Me/Ke)}const X=[];for(let ie=0,me=V.length,ue=me-1,Ae=ie+1;ie<me;ie++,ue++,Ae++)ue===me&&(ue=0),Ae===me&&(Ae=0),X[ie]=ae(V[ie],V[ue],V[Ae]);const ne=[];let se,Re=X.concat();for(let ie=0,me=N;ie<me;ie++){const ue=I[ie];se=[];for(let Ae=0,Me=ue.length,Ke=Me-1,ke=Ae+1;Ae<Me;Ae++,Ke++,ke++)Ke===Me&&(Ke=0),ke===Me&&(ke=0),se[Ae]=ae(ue[Ae],ue[Ke],ue[ke]);ne.push(se),Re=Re.concat(se)}let Ve;if(p===0)Ve=Gn.triangulateShape(V,I);else{const ie=[],me=[];for(let ue=0;ue<p;ue++){const Ae=ue/p,Me=f*Math.cos(Ae*Math.PI/2),Ke=m*Math.sin(Ae*Math.PI/2)+x;for(let ke=0,it=V.length;ke<it;ke++){const rt=Z(V[ke],X[ke],Ke);Ge(rt.x,rt.y,-Me),Ae===0&&ie.push(rt)}for(let ke=0,it=N;ke<it;ke++){const rt=I[ke];se=ne[ke];const ft=[];for(let k=0,Pt=rt.length;k<Pt;k++){const tt=Z(rt[k],se[k],Ke);Ge(tt.x,tt.y,-Me),Ae===0&&ft.push(tt)}Ae===0&&me.push(ft)}}Ve=Gn.triangulateShape(ie,me)}const K=Ve.length,be=m+x;for(let ie=0;ie<B;ie++){const me=u?Z(R[ie],Re[ie],be):R[ie];S?(v.copy(C.normals[0]).multiplyScalar(me.x),T.copy(C.binormals[0]).multiplyScalar(me.y),b.copy(E[0]).add(v).add(T),Ge(b.x,b.y,b.z)):Ge(me.x,me.y,0)}for(let ie=1;ie<=h;ie++)for(let me=0;me<B;me++){const ue=u?Z(R[me],Re[me],be):R[me];S?(v.copy(C.normals[ie]).multiplyScalar(ue.x),T.copy(C.binormals[ie]).multiplyScalar(ue.y),b.copy(E[ie]).add(v).add(T),Ge(b.x,b.y,b.z)):Ge(ue.x,ue.y,d/h*ie)}for(let ie=p-1;ie>=0;ie--){const me=ie/p,ue=f*Math.cos(me*Math.PI/2),Ae=m*Math.sin(me*Math.PI/2)+x;for(let Me=0,Ke=V.length;Me<Ke;Me++){const ke=Z(V[Me],X[Me],Ae);Ge(ke.x,ke.y,d+ue)}for(let Me=0,Ke=I.length;Me<Ke;Me++){const ke=I[Me];se=ne[Me];for(let it=0,rt=ke.length;it<rt;it++){const ft=Z(ke[it],se[it],Ae);S?Ge(ft.x,ft.y+E[h-1].y,E[h-1].x+ue):Ge(ft.x,ft.y,d+ue)}}}Pe(),Be();function Pe(){const ie=i.length/3;if(u){let me=0,ue=B*me;for(let Ae=0;Ae<K;Ae++){const Me=Ve[Ae];Et(Me[2]+ue,Me[1]+ue,Me[0]+ue)}me=h+p*2,ue=B*me;for(let Ae=0;Ae<K;Ae++){const Me=Ve[Ae];Et(Me[0]+ue,Me[1]+ue,Me[2]+ue)}}else{for(let me=0;me<K;me++){const ue=Ve[me];Et(ue[2],ue[1],ue[0])}for(let me=0;me<K;me++){const ue=Ve[me];Et(ue[0]+B*h,ue[1]+B*h,ue[2]+B*h)}}n.addGroup(ie,i.length/3-ie,0)}function Be(){const ie=i.length/3;let me=0;we(V,me),me+=V.length;for(let ue=0,Ae=I.length;ue<Ae;ue++){const Me=I[ue];we(Me,me),me+=Me.length}n.addGroup(ie,i.length/3-ie,1)}function we(ie,me){let ue=ie.length;for(;--ue>=0;){const Ae=ue;let Me=ue-1;Me<0&&(Me=ie.length-1);for(let Ke=0,ke=h+p*2;Ke<ke;Ke++){const it=B*Ke,rt=B*(Ke+1),ft=me+Ae+it,k=me+Me+it,Pt=me+Me+rt,tt=me+Ae+rt;We(ft,k,Pt,tt)}}}function Ge(ie,me,ue){l.push(ie),l.push(me),l.push(ue)}function Et(ie,me,ue){et(ie),et(me),et(ue);const Ae=i.length/3,Me=_.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);nt(Me[0]),nt(Me[1]),nt(Me[2])}function We(ie,me,ue,Ae){et(ie),et(me),et(Ae),et(me),et(ue),et(Ae);const Me=i.length/3,Ke=_.generateSideWallUV(n,i,Me-6,Me-3,Me-2,Me-1);nt(Ke[0]),nt(Ke[1]),nt(Ke[3]),nt(Ke[1]),nt(Ke[2]),nt(Ke[3])}function et(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function nt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return wu(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new so[i.type]().fromJSON(i)),new Co(n,e.options)}}const bu={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(u,1-m),new ce(x,1-g)]:[new ce(o,1-l),new ce(h,1-d),new ce(f,1-m),new ce(p,1-g)]}};function wu(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class dn extends nn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const _=g*u-a;for(let E=0;E<c;E++){const S=E*d-r;m.push(S,-_,0),x.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const E=_+c*g,S=_+c*(g+1),C=_+1+c*(g+1),T=_+1+c*g;f.push(E,S,T),f.push(S,C,T)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gi extends nn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new U,m=new ce;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){const p=x*(n+1);for(let g=0;g<n;g++){const _=g+p,E=_,S=_+n+1,C=_+n+2,T=_+1;o.push(E,S,T),o.push(S,C,T)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends nn{constructor(e=new wr([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(i,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(a,2));function c(h){const d=i.length/3,u=h.extractPoints(t);let f=u.shape;const m=u.holes;Gn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const _=m[p];Gn.isClockWise(_)===!0&&(m[p]=_.reverse())}const x=Gn.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const _=m[p];f=f.concat(_)}for(let p=0,g=f.length;p<g;p++){const _=f[p];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){const _=x[p],E=_[0]+d,S=_[1]+d,C=_[2]+d;n.push(E,S,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Eu(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const a=t[e.shapes[i]];n.push(a)}return new Ao(n,e.curveSegments)}}function Eu(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class en extends nn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const _=[],E=g/n,S=a+E*o,C=e*Math.cos(S),T=Math.sqrt(e*e-C*C);let v=0;g===0&&a===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const L=b/t,R=i+L*r;d.x=-T*Math.cos(R),d.y=C,d.z=T*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(L+v,1-E),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const E=h[g][_+1],S=h[g][_],C=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&f.push(E,S,T),(g!==n-1||l<Math.PI)&&f.push(S,C,T)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ro extends nn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new U,f=new U,m=new U;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let g=0;g<=i;g++){const _=g/i*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){const g=(i+1)*x+p-1,_=(i+1)*(x-1)+p-1,E=(i+1)*(x-1)+p,S=(i+1)*x+p;l.push(g,_,S),l.push(_,E,S)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Yi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Ll(i))i.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ll(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function jt(s){const e={};for(let t=0;t<s.length;t++){const n=Yi(s[t]);for(const i in n)e[i]=n[i]}return e}function Ll(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Tu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function sh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Cu={clone:Yi,merge:jt};var Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Pu extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pt extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lu extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nu extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rh extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Du extends rh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ha=new wt,Nl=new U,Dl=new U;class Iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Nl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nl),Dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ha,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sr=new U,rr=new Zi,Sn=new U;class ah extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sr,rr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sr,rr,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sr,rr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sr,rr,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new U,Il=new ce,kl=new ce;class En extends ah{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Il,kl),t.subVectors(kl,Il)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Po extends ah{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ku extends Iu{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ul extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Fi=-90,zi=1;class oo extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new En(Fi,zi,e,t);i.layers=this.layers,this.add(i);const r=new En(Fi,zi,e,t);r.layers=this.layers,this.add(r);const a=new En(Fi,zi,e,t);a.layers=this.layers,this.add(a);const o=new En(Fi,zi,e,t);o.layers=this.layers,this.add(o);const l=new En(Fi,zi,e,t);l.layers=this.layers,this.add(l);const c=new En(Fi,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Uu extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Fl=new wt;class Fu{constructor(e,t,n=0,i=1/0){this.ray=new Xc(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(e,t=!0,n=[]){return lo(e,this,n,t),n.sort(zl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)lo(e[i],this,n,t);return n.sort(zl),n}}function zl(s,e){return s.distance-e.distance}function lo(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)lo(r[a],e,t,!0)}}function Ol(s,e,t,n){const i=zu(n);switch(t){case Pc:return s*e;case Nc:return s*e/i.components*i.byteLength;case go:return s*e/i.components*i.byteLength;case xi:return s*e*2/i.components*i.byteLength;case vo:return s*e*2/i.components*i.byteLength;case Lc:return s*e*3/i.components*i.byteLength;case An:return s*e*4/i.components*i.byteLength;case _o:return s*e*4/i.components*i.byteLength;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dr:case ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Aa:return Math.max(s,16)*Math.max(e,8)/4;case Ea:case Ca:return Math.max(s,8)*Math.max(e,8)/2;case Ra:case Pa:case Na:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case La:case gr:case Ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Za:case Ka:case Ja:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Qa:case ja:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vr:case eo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zu(s){switch(s){case cn:case Tc:return{byteLength:1,components:1};case xs:case Cc:case Ln:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Pn:case fo:case Cn:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ho}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ho);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oh(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ou(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ju=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ef=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,df=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Nf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Of=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,om=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Bu,alphahash_pars_fragment:Gu,alphamap_fragment:Hu,alphamap_pars_fragment:Vu,alphatest_fragment:Wu,alphatest_pars_fragment:$u,aomap_fragment:Xu,aomap_pars_fragment:qu,batching_pars_vertex:Yu,batching_vertex:Zu,begin_vertex:Ku,beginnormal_vertex:Ju,bsdfs:Qu,iridescence_fragment:ju,bumpmap_pars_fragment:ef,clipping_planes_fragment:tf,clipping_planes_pars_fragment:nf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:rf,color_fragment:af,color_pars_fragment:of,color_pars_vertex:lf,color_vertex:cf,common:hf,defaultnormal_vertex:df,displacementmap_pars_vertex:uf,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:vf,envmap_fragment:_f,envmap_common_pars_fragment:xf,envmap_pars_fragment:Sf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Nf,envmap_vertex:Mf,fog_vertex:bf,fog_pars_vertex:wf,fog_fragment:Ef,fog_pars_fragment:Tf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Af,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Pf,lights_pars_begin:Lf,lights_toon_fragment:Df,lights_toon_pars_fragment:If,lights_phong_fragment:kf,lights_phong_pars_fragment:Uf,lights_physical_fragment:Ff,lights_physical_pars_fragment:zf,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:Gf,lightprobes_pars_fragment:Hf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:Zf,map_particle_pars_fragment:Kf,metalnessmap_fragment:Jf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:jf,morphcolor_vertex:ep,morphnormal_vertex:tp,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:up,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:vp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:bp,shadowmap_vertex:wp,shadowmask_pars_fragment:Ep,skinbase_vertex:Tp,skinning_pars_vertex:Cp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Pp,specularmap_pars_fragment:Lp,tonemapping_fragment:Np,tonemapping_pars_fragment:Dp,transmission_fragment:Ip,transmission_pars_fragment:kp,uv_pars_fragment:Up,uv_pars_vertex:Fp,uv_vertex:zp,worldpos_vertex:Op,background_vert:Bp,background_frag:Gp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Wp,cube_frag:$p,depth_vert:Xp,depth_frag:qp,distance_vert:Yp,distance_frag:Zp,equirect_vert:Kp,equirect_frag:Jp,linedashed_vert:Qp,linedashed_frag:jp,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:am,meshnormal_frag:om,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:hm,meshphysical_frag:dm,meshtoon_vert:um,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:vm,sprite_vert:_m,sprite_frag:xm},Te={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Tn={basic:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new de(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:jt([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:jt([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:jt([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:jt([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:jt([Te.lights,Te.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Tn.physical={uniforms:jt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ar={r:0,b:0,g:0},Sm=new wt,lh=new Ye;lh.set(-1,0,0,0,1,0,0,0,1);function ym(s,e,t,n,i,r){const a=new de(0);let o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){const S=_.backgroundBlurriness>0;E=e.get(E,S)}return E}function m(_){let E=!1;const S=f(_);S===null?p(a,o):S&&S.isColor&&(p(S,1),E=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,E){const S=f(E);S&&S.isCubeTexture?(c===void 0&&(c=new q(new ze(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Yi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lh),c.material.toneMapped=ct.getTransfer(S.colorSpace)!==_t,(h!==S||d!==S.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new q(new dn(2,2),new ri({name:"BackgroundMaterial",uniforms:Yi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ct.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,E){_.getRGB(ar,sh(s)),t.buffers.color.setClear(ar.r,ar.g,ar.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function Mm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(I,F,$,N,V){let Z=!1;const B=d(I,N,$,F);r!==B&&(r=B,c(r.object)),Z=f(I,N,$,V),Z&&m(I,N,$,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(I,F,$,N),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,F,$,N){const V=N.wireframe===!0;let Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);const B=I.isInstancedMesh===!0?I.id:0;let ae=Z[B];ae===void 0&&(ae={},Z[B]=ae);let X=ae[$.id];X===void 0&&(X={},ae[$.id]=X);let ne=X[V];return ne===void 0&&(ne=u(l()),X[V]=ne),ne}function u(I){const F=[],$=[],N=[];for(let V=0;V<t;V++)F[V]=0,$[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:$,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,F,$,N){const V=r.attributes,Z=F.attributes;let B=0;const ae=$.getAttributes();for(const X in ae)if(ae[X].location>=0){const se=V[X];let Re=Z[X];if(Re===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Re=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Re=I.instanceColor)),se===void 0||se.attribute!==Re||Re&&se.data!==Re.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function m(I,F,$,N){const V={},Z=F.attributes;let B=0;const ae=$.getAttributes();for(const X in ae)if(ae[X].location>=0){let se=Z[X];se===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));const Re={};Re.attribute=se,se&&se.data&&(Re.data=se.data),V[X]=Re,B++}r.attributes=V,r.attributesNum=B,r.index=N}function x(){const I=r.newAttributes;for(let F=0,$=I.length;F<$;F++)I[F]=0}function p(I){g(I,0)}function g(I,F){const $=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;$[I]=1,N[I]===0&&(s.enableVertexAttribArray(I),N[I]=1),V[I]!==F&&(s.vertexAttribDivisor(I,F),V[I]=F)}function _(){const I=r.newAttributes,F=r.enabledAttributes;for(let $=0,N=F.length;$<N;$++)F[$]!==I[$]&&(s.disableVertexAttribArray($),F[$]=0)}function E(I,F,$,N,V,Z,B){B===!0?s.vertexAttribIPointer(I,F,$,V,Z):s.vertexAttribPointer(I,F,$,N,V,Z)}function S(I,F,$,N){x();const V=N.attributes,Z=$.getAttributes(),B=F.defaultAttributeValues;for(const ae in Z){const X=Z[ae];if(X.location>=0){let ne=V[ae];if(ne===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),ne!==void 0){const se=ne.normalized,Re=ne.itemSize,Ve=e.get(ne);if(Ve===void 0)continue;const K=Ve.buffer,be=Ve.type,Pe=Ve.bytesPerElement,Be=be===s.INT||be===s.UNSIGNED_INT||ne.gpuType===fo;if(ne.isInterleavedBufferAttribute){const we=ne.data,Ge=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Et=ne.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let We=0;We<X.locationSize;We++)g(X.location+We,we.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let We=0;We<X.locationSize;We++)p(X.location+We);s.bindBuffer(s.ARRAY_BUFFER,K);for(let We=0;We<X.locationSize;We++)E(X.location+We,Re/X.locationSize,be,se,Ge*Pe,(Et+Re/X.locationSize*We)*Pe,Be)}else{if(ne.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)g(X.location+we,ne.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<X.locationSize;we++)p(X.location+we);s.bindBuffer(s.ARRAY_BUFFER,K);for(let we=0;we<X.locationSize;we++)E(X.location+we,Re/X.locationSize,be,se,Re*Pe,Re/X.locationSize*we*Pe,Be)}}else if(B!==void 0){const se=B[ae];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(X.location,se);break;case 3:s.vertexAttrib3fv(X.location,se);break;case 4:s.vertexAttrib4fv(X.location,se);break;default:s.vertexAttrib1fv(X.location,se)}}}}_()}function C(){L();for(const I in n){const F=n[I];for(const $ in F){const N=F[$];for(const V in N){const Z=N[V];for(const B in Z)h(Z[B].object),delete Z[B];delete N[V]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;const F=n[I.id];for(const $ in F){const N=F[$];for(const V in N){const Z=N[V];for(const B in Z)h(Z[B].object),delete Z[B];delete N[V]}}delete n[I.id]}function v(I){for(const F in n){const $=n[F];for(const N in $){const V=$[N];if(V[I.id]===void 0)continue;const Z=V[I.id];for(const B in Z)h(Z[B].object),delete Z[B];delete V[I.id]}}}function b(I){for(const F in n){const $=n[F],N=I.isInstancedMesh===!0?I.id:0,V=$[N];if(V!==void 0){for(const Z in V){const B=V[Z];for(const ae in B)h(B[ae].object),delete B[ae];delete V[Z]}delete $[N],Object.keys($).length===0&&delete n[F]}}}function L(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function bm(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==An&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const b=v===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==cn&&v!==Cn&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:S,maxSamples:C,samples:T}}function Em(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new wn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,E=_*4;let S=g.clippingState||null;l.value=S,S=h(m,u,E,f);for(let C=0;C!==E;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,S=f;E!==x;++E,S+=4)a.copy(d[E]).applyMatrix4(_,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class Lo extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ze(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Hi});r.uniforms.tEquirect.value=t;const a=new q(i,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=sn),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Bl=256,Tm=3,Cm=20,ch=256,hh=16,Am=3,Rm=new U,Pm=new de;class Es{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oo(1,10,null),this._boxMesh=new q(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Rm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Pm));const p=new oo(n,i,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bl,Md(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===_s?this._setSize(e.image.length===0?Bl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Gl(e,!1,!1),n=Math.log2(e)-Tm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Nm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hh);for(let a=0;a<=n;a++){const o=Es.lodToRoughness(a,n);if(a>n-Am)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ch*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dm());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function Gl(s,e,t){return new Lo(s,{minFilter:ei,generateMipmaps:e,type:Ln,colorSpace:_r,depthBuffer:t})}function Rs(s,e,t){return new ri({name:s,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:tn,blending:Hi,depthTest:!1,depthWrite:!1})}function Lm(){return Rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ch}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nm(){return Rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dm(){return Rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hl(){return Rs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vl(){return Rs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Im(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ir||f===kr)if(e.has(u)){const m=e.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const x=new Lo(m.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,m=f===Ir||f===kr,x=f===Wi||f===_s;if(m||x){let p=t.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Es(s)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Es(s)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Ir?u.mapping=Wi:f===kr&&(u.mapping=_s),u}function l(u){let f=0;const m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){const f=u.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function km(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&fr("WebGLRenderer: "+n+" extension not supported."),i}}}function Um(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)e.update(x[p],s.ARRAY_BUFFER)}function d(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const _=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?Wc:Vc,S=new E(Math.ceil(_/3)*6,1),C=S.array;if(x!==null){const v=x.array;g=x.version;for(let b=0,L=0;b<_;b+=3){const R=v[b+0],I=v[b+1],F=v[b+2];C[L++]=R,C[L++]=I,C[L++]=I,C[L++]=F,C[L++]=F,C[L++]=R}}else{g=p.version;for(let v=0,b=0;v<_;v+=3){const L=v+0,R=v+1,I=v+2;C[b++]=L,C[b++]=R,C[b++]=R,C[b++]=I,C[b++]=I,C[b++]=L}}S.version=g;const T=r.get(m);T&&e.remove(T),r.set(m,S)}function u(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(const m in i){const x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Fm(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Om(s,e,t){const n=new WeakMap,i=new Ct;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),x===!0&&(S=2),p===!0&&(S=3);let C=o.attributes.position.count*S,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const v=new Float32Array(C*T*4*d),b=new Bc(v,C,T,d);b.type=Cn,b.needsUpdate=!0;const L=S*4;for(let I=0;I<d;I++){const F=g[I],$=_[I],N=E[I],V=C*T*4*I;for(let Z=0;Z<F.count;Z++){const B=Z*L;m===!0&&(i.fromBufferAttribute(F,Z),v[V+B+0]=i.x,v[V+B+1]=i.y,v[V+B+2]=i.z,v[V+B+3]=0),x===!0&&(i.fromBufferAttribute($,Z),v[V+B+4]=i.x,v[V+B+5]=i.y,v[V+B+6]=i.z,v[V+B+7]=0),p===!0&&(i.fromBufferAttribute(N,Z),v[V+B+8]=i.x,v[V+B+9]=i.y,v[V+B+10]=i.z,v[V+B+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:b,size:new ce(C,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Bm(s,e,t,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Gm={[xc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function Hm(s,e,t,n,i,r){const a=new Rn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new nn;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));const d=new Pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new q(h,d),f=new Po(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,_=null,E=[],S=!1;this.setSize=function(C,T){a.setSize(C,T),o!==null&&o.setSize(C,T),l!==null&&l.setSize(C,T);for(let v=0;v<E.length;v++){const b=E[v];b.setSize&&b.setSize(C,T)}},this.setEffects=function(C){E=C,S=E.length>0&&E[0].isRenderPass===!0;const T=a.width,v=a.height;E.length>0&&o===null&&(o=new Rn(T,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(T,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&E.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Xi(T,v),r===!0&&(c.format=ti,c.type=$i)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<E.length;L++){const R=E[L];R.setSize&&R.setSize(T,v),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(C,T){if(p||C.toneMapping===Hn&&E.length===0)return!1;if(_=T,T!==null){const v=T.width,b=T.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return S===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Hn,!0},this.hasRenderPass=function(){return S},this.end=function(C,T){C.toneMapping=g,p=!0;let v=a,b=o;for(let L=0;L<E.length;L++){const R=E[L];R.enabled!==!1&&(R.render(C,b,v,T),R.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(m!==C.outputColorSpace||x!==C.toneMapping){m=C.outputColorSpace,x=C.toneMapping,d.defines={},ct.getTransfer(m)===_t&&(d.defines.SRGB_TRANSFER="");const L=Gm[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(_),C.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const dh=new Kt,uh=new Xi(1,1),fh=new Yc(1),ph=new Bc,mh=new Ad,gh=new qc,Wl=[],$l=[],Xl=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);function Ji(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Wl[i];if(r===void 0&&(r=new Float32Array(i),Wl[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ar(s,e){let t=$l[e];t===void 0&&(t=new Int32Array(e),$l[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Vm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Wm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function $m(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function Xm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function qm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Yl.set(n),s.uniformMatrix2fv(this.addr,!1,Yl),Ft(t,n)}}function Ym(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;ql.set(n),s.uniformMatrix3fv(this.addr,!1,ql),Ft(t,n)}}function Zm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Xl.set(n),s.uniformMatrix4fv(this.addr,!1,Xl),Ft(t,n)}}function Km(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Jm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function Qm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function jm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function eg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function ng(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function ig(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function Rr(s){return s.version===0&&(s.compareFunction=kc,s.needsUpdate=!0),s}function sg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Rr(uh):r=dh,t.setTexture2D(e||r,i)}function rg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||mh,i)}function ag(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Rr(fh):r=gh,t.setTextureCube(e||r,i)}function og(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ph,i)}function lg(s){switch(s){case 5126:return Vm;case 35664:return Wm;case 35665:return $m;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Km;case 35667:case 35671:return Jm;case 35668:case 35672:return Qm;case 35669:case 35673:return jm;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}function cg(s,e){s.uniform1fv(this.addr,e)}function hg(s,e){const t=Ji(e,this.size,2);s.uniform2fv(this.addr,t)}function dg(s,e){const t=Ji(e,this.size,3);s.uniform3fv(this.addr,t)}function ug(s,e){const t=Ji(e,this.size,4);s.uniform4fv(this.addr,t)}function fg(s,e){const t=Ji(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function pg(s,e){const t=Ji(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function mg(s,e){const t=Ji(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function gg(s,e){s.uniform1iv(this.addr,e)}function vg(s,e){s.uniform2iv(this.addr,e)}function _g(s,e){s.uniform3iv(this.addr,e)}function xg(s,e){s.uniform4iv(this.addr,e)}function Sg(s,e){s.uniform1uiv(this.addr,e)}function yg(s,e){s.uniform2uiv(this.addr,e)}function Mg(s,e){s.uniform3uiv(this.addr,e)}function bg(s,e){s.uniform4uiv(this.addr,e)}function wg(s,e,t){const n=this.cache,i=e.length,r=Ar(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Rr(uh):a=dh;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Eg(s,e,t){const n=this.cache,i=e.length,r=Ar(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||mh,r[a])}function Tg(s,e,t){const n=this.cache,i=e.length,r=Ar(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Rr(fh):a=gh;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Cg(s,e,t){const n=this.cache,i=e.length,r=Ar(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ph,r[a])}function Ag(s){switch(s){case 5126:return cg;case 35664:return hg;case 35665:return dg;case 35666:return ug;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return yg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lg(t.type)}}class Pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}}class Lg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const da=/(\w+)(\])?(\[|\.)?/g;function Zl(s,e){s.seq.push(e),s.map[e.id]=e}function Ng(s,e,t){const n=s.name,i=n.length;for(da.lastIndex=0;;){const r=da.exec(n),a=da.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Zl(t,c===void 0?new Rg(o,s,e):new Pg(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Lg(o),Zl(t,d)),t=d}}}class pr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ng(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Kl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Dg=37297;let Ig=0;function kg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Jl=new Ye;function Ug(s){ct._getMatrix(Jl,ct.workingColorSpace,s);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(s)){case xr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ql(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kg(s.getShaderSource(e),o)}else return r}function Fg(s,e){const t=Ug(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zg={[xc]:"Linear",[Sc]:"Reinhard",[yc]:"Cineon",[uo]:"ACESFilmic",[bc]:"AgX",[wc]:"Neutral",[Mc]:"Custom"};function Og(s,e){const t=zg[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const or=new U;function Bg(){ct.getLuminanceCoefficients(or);const s=or.x.toFixed(4),e=or.y.toFixed(4),t=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function Hg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function cs(s){return s!==""}function jl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ec(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(s){return s.replace(Wg,$g)}function $g(s,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return co(t)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(s){return s.replace(Xg,qg)}function qg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Yg={[lr]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Zg(s){return Yg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kg={[_s]:"ENVMAP_MODE_REFRACTION"};function Jg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qg={[_c]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function jg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[s.combine]||"ENVMAP_BLENDING_NONE"}function e0(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Zg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jg(t),d=jg(t),u=Gg(t),f=Hg(r),m=i.createProgram();let x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(cs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(x=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?je.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),Bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=co(a),a=jl(a,t),a=ec(a,t),o=co(o),o=jl(o,t),o=ec(o,t),a=tc(a),o=tc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=g+x+a,E=g+p+o,S=Kl(i,i.VERTEX_SHADER,_),C=Kl(i,i.FRAGMENT_SHADER,E);i.attachShader(m,S),i.attachShader(m,C),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(R){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(S)||"",$=i.getShaderInfoLog(C)||"",N=I.trim(),V=F.trim(),Z=$.trim();let B=!0,ae=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,C);else{const X=Ql(i,S,"vertex"),ne=Ql(i,C,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+X+`
`+ne)}else N!==""?Xe("WebGLProgram: Program Info Log:",N):(V===""||Z==="")&&(ae=!1);ae&&(R.diagnostics={runnable:B,programLog:N,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(S),i.deleteShader(C),v=new pr(i,m),b=Vg(i,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(m,Dg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ig++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=C,this}let t0=0;class n0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new i0(e),t.set(e,n)),n}}class i0{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}}function s0(s){return s===xi||s===gr||s===vr}function r0(s,e,t,n,i,r){const a=new So,o=new n0,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,R,I,F){const $=R.fog,N=I.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||V,Z),ae=u[v.type];let X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Xe("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=ne!==void 0?ne.length:0;let Re=0;N.morphAttributes.position!==void 0&&(Re=1),N.morphAttributes.normal!==void 0&&(Re=2),N.morphAttributes.color!==void 0&&(Re=3);let Ve,K,be,Pe;if(ae){const Ee=Tn[ae];Ve=Ee.vertexShader,K=Ee.fragmentShader}else{Ve=v.vertexShader,K=v.fragmentShader;const Ee=o.getVertexShaderStage(v),vt=o.getFragmentShaderStage(v);o.update(v,Ee,vt),be=Ee.id,Pe=vt.id}const Be=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Ge=I.isInstancedMesh===!0,Et=I.isBatchedMesh===!0,We=!!v.map,et=!!v.matcap,nt=!!B,ie=nt&&B.isPMREMTexture===!0,me=!!v.aoMap,ue=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,Ke=!!v.displacementMap,ke=!!v.emissiveMap,it=!!v.metalnessMap,rt=!!v.roughnessMap,ft=v.anisotropy>0,k=v.clearcoat>0,Pt=v.diffuseRoughness>0,tt=v.dispersion>0,St=v.retroreflectivity>0,xe=v.iridescence>0,Rt=v.sheen>0,He=v.transmission>0,$e=ft&&!!v.anisotropyMap,A=k&&!!v.clearcoatMap,M=k&&!!v.clearcoatNormalMap,G=k&&!!v.clearcoatRoughnessMap,oe=Pt&&!!v.diffuseRoughnessMap,te=xe&&!!v.iridescenceMap,fe=xe&&!!v.iridescenceThicknessMap,Se=Rt&&!!v.sheenColorMap,J=Rt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ge=!!v.specularColorMap,P=!!v.specularIntensityMap,j=He&&!!v.transmissionMap,Y=He&&!!v.thicknessMap,ve=!!v.gradientMap,he=!!v.alphaMap,pe=v.alphaTest>0,Ue=!!v.alphaHash,Qe=!!v.extensions;let le=Hn;v.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(le=s.toneMapping);const Oe=ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Je={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:Ve,fragmentShader:K,defines:v.defines,customVertexShaderID:be,customFragmentShaderID:Pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Et,batchingColor:Et&&I._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&I.instanceColor!==null,instancingMorph:Ge&&I.morphTexture!==null,outputColorSpace:Be===null?s.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:We,matcap:et,envMap:nt,envMapMode:nt&&B.mapping,envMapPMREM:ie,envMapMaxLod:ie?Oe.length-1:null,envMapSize:ie?Oe[0].width:null,aoMap:me,lightMap:ue,bumpMap:Ae,normalMap:Me,displacementMap:Ke,emissiveMap:ke,normalMapObjectSpace:Me&&v.normalMapType===hd,normalMapTangentSpace:Me&&v.normalMapType===to,packedNormalMap:Me&&v.normalMapType===to&&s0(v.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:ft,anisotropyMap:$e,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Pt,diffuseRoughnessMap:oe,dispersion:tt,retroreflection:St,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:Rt,sheenColorMap:Se,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ge,specularIntensityMap:P,transmission:He,transmissionMap:j,thicknessMap:Y,gradientMap:ve,opaque:v.transparent===!1&&v.blending===us&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Ue,combine:v.combine,mapUv:We&&f(v.map.channel),aoMapUv:me&&f(v.aoMap.channel),lightMapUv:ue&&f(v.lightMap.channel),bumpMapUv:Ae&&f(v.bumpMap.channel),normalMapUv:Me&&f(v.normalMap.channel),displacementMapUv:Ke&&f(v.displacementMap.channel),emissiveMapUv:ke&&f(v.emissiveMap.channel),metalnessMapUv:it&&f(v.metalnessMap.channel),roughnessMapUv:rt&&f(v.roughnessMap.channel),anisotropyMapUv:$e&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:ge&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:he&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||ft),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(We||he),fog:!!$,useFog:v.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:We&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:ke&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&v.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function x(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const b=u[v.type];let L;if(b){const R=Tn[b];L=Cu.clone(R.uniforms)}else L=v.uniforms;return L}function E(v,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new e0(s,b,v,i),c.push(L),h.set(b,L)),L}function S(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:T}}function a0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function o0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ic(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,p,g){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=g),e++,_}function l(u,f,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);const E=o(u,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):t.push(E)}function c(u,f,m,x,p,g){const _=o(u,f,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||o0),n.length>1&&n.sort(f||ic),i.length>1&&i.sort(f||ic)}function d(){for(let u=e,f=s.length;u<f;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function l0(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new sc,s.set(n,[a])):i>=r.length?(a=new sc,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function c0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new de};break;case"SpotLight":t={position:new U,direction:new U,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function h0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let d0=0;function u0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function f0(s){const e=new c0,t=h0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new wt,a=new wt;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,_=0,E=0,S=0,C=0,T=0,v=0,b=0,L=0,R=0;c.sort(u0);for(let F=0,$=c.length;F<$;F++){const N=c[F],V=N.color,Z=N.intensity,B=N.distance;let ae=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xi?ae=N.shadow.map.texture:ae=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*Z,d+=V.g*Z,u+=V.b*Z;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],Z);R++}else if(N.isSunLight){const X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ne=N.shadow,se=t.get(N);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[m]=se,n.sunShadowMap[m]=ae;const Re=ne.getViewportCount();for(let Ve=0;Ve<Re;Ve++)n.sunShadowMatrix[x+Ve]=ne.getMatrix(Ve),n.sunShadowCascade[x+Ve]=ne._cascadeData[Ve];x+=Re,m++}n.sun[f]=X,f++}else if(N.isDirectionalLight){const X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ne=N.shadow,se=t.get(N);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[p]=se,n.directionalShadowMap[p]=ae,n.directionalShadowMatrix[p]=N.shadow.matrix,C++}n.directional[p]=X,p++}else if(N.isSpotLight){const X=e.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(V).multiplyScalar(Z),X.distance=B,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[_]=X;const ne=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,ne.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[_]=ne.matrix,N.castShadow){const se=t.get(N);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=ae,v++}_++}else if(N.isRectAreaLight){const X=e.get(N);X.color.copy(V).multiplyScalar(Z),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=X,E++}else if(N.isPointLight){const X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){const ne=N.shadow,se=t.get(N);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=ae,n.pointShadowMatrix[g]=N.shadow.matrix,T++}n.point[g]=X,g++}else if(N.isHemisphereLight){const X=e.get(N);X.skyColor.copy(N.color).multiplyScalar(Z),X.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[S]=X,S++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==E||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==v||I.numSpotMaps!==b||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=E,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=v,I.numSpotMaps=b,I.numLightProbes=R,n.version=d0++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){const S=c[_];if(S.isSunLight){const C=n.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),d++}else if(S.isDirectionalLight){const C=n.directional[u];C.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),u++}else if(S.isSpotLight){const C=n.spot[m];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const C=n.rectArea[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const C=n.hemi[p];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function rc(s){const e=new f0(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p0(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new rc(s),e.set(i,[o])):r>=a.length?(o=new rc(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ac=new wt,as=new U,ua=new U;function x0(s,e,t){let n=new ys;const i=new ce,r=new ce,a=new Ct,o=new Lu,l=new Nu,c={},h=t.maxTextureSize,d={[_i]:tn,[tn]:_i,[un]:un},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:m0,fragmentShader:g0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new nn;m.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new q(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(T,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===mc&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);const L=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Hi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const $=g!==this.type;$&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=T.length;N<V;N++){const Z=T[N],B=Z.shadow;if(B===void 0){Xe("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const ae=B.getFrameExtents();i.multiply(ae),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ae.x),i.x=r.x*ae.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ae.y),i.y=r.y*ae.y,B.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||$===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===os){if(Z.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Rn(i.x,i.y,{format:xi,type:Ln,minFilter:sn,magFilter:sn,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new Xi(i.x,i.y,Cn),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Vt,B.map.depthTexture.magFilter=Vt}else Z.isPointLight?(B.map=new Lo(i.x),B.map.depthTexture=new Yc(i.x,Pn)):(B.map=new Rn(i.x,i.y),B.map.depthTexture=new Xi(i.x,i.y,Pn)),B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=ii,this.type===lr?(B.map.depthTexture.compareFunction=X?Ic:Dc,B.map.depthTexture.minFilter=sn,B.map.depthTexture.magFilter=sn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Vt,B.map.depthTexture.magFilter=Vt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const ne=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Z.isPointLight!==!0&&B.updateMatrices(Z,b);const se=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Re=0;Re<ne;Re++){const Ve=B.getCamera(Re);if(Z.isPointLight){const K=B.camera,be=B.matrix,Pe=Z.distance||K.far;Pe!==K.far&&(K.far=Pe,K.updateProjectionMatrix()),as.setFromMatrixPosition(Z.matrixWorld),K.position.copy(as),ua.copy(K.position),ua.add(v0[Re]),K.up.copy(_0[Re]),K.lookAt(ua),K.updateMatrixWorld(),be.makeTranslation(-as.x,-as.y,-as.z),ac.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ac,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Re),s.clear();else{Re===0&&(s.setRenderTarget(B.map),s.clear());const K=B.getViewport(Re);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=B.getFrustum(Re),S(v,b,Ve,Z,se,this.type)}B.isPointLightShadow!==!0&&this.type===os&&_(B,b),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(L,R,I)};function _(T,v){const b=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Rn(i.x,i.y,{format:xi,type:Ln}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,b,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,b,f,x,null)}function E(T,v,b,L){let R=null;const I=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=R.uuid,$=v.uuid;let N=c[F];N===void 0&&(N={},c[F]=N);let V=N[$];V===void 0&&(V=R.clone(),N[$]=V,v.addEventListener("dispose",C)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,L===os?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=b}return R}function S(T,v,b,L,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===os)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const N=e.update(T),V=T.material;if(Array.isArray(V)){const Z=N.groups;for(let B=0,ae=Z.length;B<ae;B++){const X=Z[B],ne=V[X.materialIndex];if(ne&&ne.visible){const se=E(T,ne,L,I);T.onBeforeShadow(s,T,v,b,N,se,X),s.renderBufferDirect(b,null,N,se,T,X),T.onAfterShadow(s,T,v,b,N,se,X)}}}else if(V.visible){const Z=E(T,V,L,I);T.onBeforeShadow(s,T,v,b,N,Z,null),s.renderBufferDirect(b,null,N,Z,T,null),T.onAfterShadow(s,T,v,b,N,Z,null)}}const $=T.children;for(let N=0,V=$.length;N<V;N++)S($[N],v,b,L,R,I)}function C(T){T.target.removeEventListener("dispose",C);for(const b in c){const L=c[b],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function S0(s,e){function t(){let P=!1;const j=new Ct;let Y=null;const ve=new Ct(0,0,0,0);return{setMask:function(he){Y!==he&&!P&&(s.colorMask(he,he,he,he),Y=he)},setLocked:function(he){P=he},setClear:function(he,pe,Ue,Qe,le){le===!0&&(he*=Qe,pe*=Qe,Ue*=Qe),j.set(he,pe,Ue,Qe),ve.equals(j)===!1&&(s.clearColor(he,pe,Ue,Qe),ve.copy(j))},reset:function(){P=!1,Y=null,ve.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,Y=null,ve=null,he=null;return{setReversed:function(pe){if(j!==pe){const Ue=e.get("EXT_clip_control");pe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),j=pe;const Qe=he;he=null,this.setClear(Qe)}},getReversed:function(){return j},setTest:function(pe){pe?we(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(pe){Y!==pe&&!P&&(s.depthMask(pe),Y=pe)},setFunc:function(pe){if(j&&(pe=Sd[pe]),ve!==pe){switch(pe){case ga:s.depthFunc(s.NEVER);break;case va:s.depthFunc(s.ALWAYS);break;case _a:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case xa:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case ya:s.depthFunc(s.GREATER);break;case Ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=pe}},setLocked:function(pe){P=pe},setClear:function(pe){he!==pe&&(he=pe,j&&(pe=1-pe),s.clearDepth(pe))},reset:function(){P=!1,Y=null,ve=null,he=null,j=!1}}}function i(){let P=!1,j=null,Y=null,ve=null,he=null,pe=null,Ue=null,Qe=null,le=null;return{setTest:function(Oe){P||(Oe?we(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(Oe){j!==Oe&&!P&&(s.stencilMask(Oe),j=Oe)},setFunc:function(Oe,Je,Ee){(Y!==Oe||ve!==Je||he!==Ee)&&(s.stencilFunc(Oe,Je,Ee),Y=Oe,ve=Je,he=Ee)},setOp:function(Oe,Je,Ee){(pe!==Oe||Ue!==Je||Qe!==Ee)&&(s.stencilOp(Oe,Je,Ee),pe=Oe,Ue=Je,Qe=Ee)},setLocked:function(Oe){P=Oe},setClear:function(Oe){le!==Oe&&(s.clearStencil(Oe),le=Oe)},reset:function(){P=!1,j=null,Y=null,ve=null,he=null,pe=null,Ue=null,Qe=null,le=null}}}const r=new t,a=new n,o=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,E=null,S=null,C=null,T=null,v=null,b=new de(0,0,0),L=0,R=!1,I=null,F=null,$=null,N=null,V=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,ae=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=ae>=1):X.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=ae>=2);let ne=null,se={};const Re=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),K=new Ct().fromArray(Re),be=new Ct().fromArray(Ve);function Pe(P,j,Y,ve){const he=new Uint8Array(4),pe=s.createTexture();s.bindTexture(P,pe),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<Y;Ue++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(j+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return pe}const Be={};Be[s.TEXTURE_2D]=Pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Be[s.TEXTURE_CUBE_MAP]=Pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[s.TEXTURE_2D_ARRAY]=Pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Be[s.TEXTURE_3D]=Pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(s.DEPTH_TEST),a.setFunc(vs),Ae(!1),Me(el),we(s.CULL_FACE),me(Hi);function we(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Et(P,j){return u[P]!==j?(s.bindFramebuffer(P,j),u[P]=j,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=j),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=j),!0):!1}function We(P,j){let Y=m,ve=!1;if(P){Y=f.get(j),Y===void 0&&(Y=[],f.set(j,Y));const he=P.textures;if(Y.length!==he.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Ue=he.length;pe<Ue;pe++)Y[pe]=s.COLOR_ATTACHMENT0+pe;Y.length=he.length,ve=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ve=!0);ve&&s.drawBuffers(Y)}function et(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const nt={[Bi]:s.FUNC_ADD,[Vh]:s.FUNC_SUBTRACT,[Wh]:s.FUNC_REVERSE_SUBTRACT};nt[$h]=s.MIN,nt[Xh]=s.MAX;const ie={[qh]:s.ZERO,[Yh]:s.ONE,[Zh]:s.SRC_COLOR,[gc]:s.SRC_ALPHA,[td]:s.SRC_ALPHA_SATURATE,[jh]:s.DST_COLOR,[Jh]:s.DST_ALPHA,[Kh]:s.ONE_MINUS_SRC_COLOR,[vc]:s.ONE_MINUS_SRC_ALPHA,[ed]:s.ONE_MINUS_DST_COLOR,[Qh]:s.ONE_MINUS_DST_ALPHA,[nd]:s.CONSTANT_COLOR,[id]:s.ONE_MINUS_CONSTANT_COLOR,[sd]:s.CONSTANT_ALPHA,[rd]:s.ONE_MINUS_CONSTANT_ALPHA};function me(P,j,Y,ve,he,pe,Ue,Qe,le,Oe){if(P===Hi){p===!0&&(Ge(s.BLEND),p=!1);return}if(p===!1&&(we(s.BLEND),p=!0),P!==Hh){if(P!==g||Oe!==R){if((_!==Bi||C!==Bi)&&(s.blendEquation(s.FUNC_ADD),_=Bi,C=Bi),Oe)switch(P){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFunc(s.ONE,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ht("WebGLState: Invalid blending: ",P);break}else switch(P){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tl:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",P);break}E=null,S=null,T=null,v=null,b.set(0,0,0),L=0,g=P,R=Oe}return}he=he||j,pe=pe||Y,Ue=Ue||ve,(j!==_||he!==C)&&(s.blendEquationSeparate(nt[j],nt[he]),_=j,C=he),(Y!==E||ve!==S||pe!==T||Ue!==v)&&(s.blendFuncSeparate(ie[Y],ie[ve],ie[pe],ie[Ue]),E=Y,S=ve,T=pe,v=Ue),(Qe.equals(b)===!1||le!==L)&&(s.blendColor(Qe.r,Qe.g,Qe.b,le),b.copy(Qe),L=le),g=P,R=!1}function ue(P,j){P.side===un?Ge(s.CULL_FACE):we(s.CULL_FACE);let Y=P.side===tn;j&&(Y=!Y),Ae(Y),P.blending===us&&P.transparent===!1?me(Hi):me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ve=P.stencilWrite;o.setTest(ve),ve&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function Me(P){P!==Bh?(we(s.CULL_FACE),P!==F&&(P===el?s.cullFace(s.BACK):P===Gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),F=P}function Ke(P){P!==$&&(B&&s.lineWidth(P),$=P)}function ke(P,j,Y){P?(we(s.POLYGON_OFFSET_FILL),(N!==j||V!==Y)&&(N=j,V=Y,a.getReversed()&&(j=-j,Y=-Y),s.polygonOffset(j,Y))):Ge(s.POLYGON_OFFSET_FILL)}function it(P){P?we(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function rt(P){P===void 0&&(P=s.TEXTURE0+Z-1),ne!==P&&(s.activeTexture(P),ne=P)}function ft(P,j,Y){Y===void 0&&(ne===null?Y=s.TEXTURE0+Z-1:Y=ne);let ve=se[Y];ve===void 0&&(ve={type:void 0,texture:void 0},se[Y]=ve),(ve.type!==P||ve.texture!==j)&&(ne!==Y&&(s.activeTexture(Y),ne=Y),s.bindTexture(P,j||Be[P]),ve.type=P,ve.texture=j)}function k(){const P=se[ne];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function St(){try{s.texSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function xe(){try{s.texSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Rt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function $e(){try{s.texStorage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function M(){try{s.texImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function G(){try{s.texImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function oe(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function te(P,j){d[P]!==j&&(s.pixelStorei(P,j),d[P]=j)}function fe(P){K.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function Se(P){be.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),be.copy(P))}function J(P,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let ve=Y.get(P);ve===void 0&&(ve=s.getUniformBlockIndex(j,P.name),s.uniformBlockBinding(j,ve,ve),Y.set(P,ve))}function Q(P,j,Y){const he=c.get(j).get(P);l[he]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,Y),l[he]=Y)}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},ne=null,se={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,E=null,S=null,C=null,T=null,v=null,b=new de(0,0,0),L=0,R=!1,I=null,F=null,$=null,N=null,V=null,K.set(0,0,s.canvas.width,s.canvas.height),be.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Ge,bindFramebuffer:Et,drawBuffers:We,useProgram:et,setBlending:me,setMaterial:ue,setFlipSided:Ae,setCullFace:Me,setLineWidth:Ke,setPolygonOffset:ke,setScissorTest:it,activeTexture:rt,bindTexture:ft,unbindTexture:k,compressedTexImage2D:Pt,compressedTexImage3D:tt,texImage2D:M,texImage3D:G,pixelStorei:te,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:$e,texStorage3D:A,texSubImage2D:St,texSubImage3D:xe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:He,scissor:fe,viewport:Se,reset:ge}}function y0(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set;let u;const f=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Sr("canvas")}function _(A,M,G){let oe=1;const te=$e(A);if((te.width>G||te.height>G)&&(oe=G/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const fe=Math.floor(oe*te.width),Se=Math.floor(oe*te.height);u===void 0&&(u=g(fe,Se));const J=M?g(fe,Se):u;return J.width=fe,J.height=Se,J.getContext("2d").drawImage(A,0,0,fe,Se),Xe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+Se+")."),J}else return"data"in A&&Xe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function E(A){return A.generateMipmaps}function S(A){s.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,M,G,oe,te,fe=!1){if(A!==null){if(s[A]!==void 0)return s[A];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Se;oe&&(Se=e.get("EXT_texture_norm16"),Se||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8),G===s.UNSIGNED_SHORT&&Se&&(J=Se.R16_EXT),G===s.SHORT&&Se&&(J=Se.R16_SNORM_EXT)),M===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),M===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8),G===s.UNSIGNED_SHORT&&Se&&(J=Se.RG16_EXT),G===s.SHORT&&Se&&(J=Se.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),M===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),M===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),M===s.RGB&&(G===s.UNSIGNED_SHORT&&Se&&(J=Se.RGB16_EXT),G===s.SHORT&&Se&&(J=Se.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),M===s.RGBA){const Q=fe?xr:ct.getTransfer(te);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Q===_t?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&Se&&(J=Se.RGBA16_EXT),G===s.SHORT&&Se&&(J=Se.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(A,M){let G;return A?M===null||M===Pn||M===$i?G=s.DEPTH24_STENCIL8:M===Cn?G=s.DEPTH32F_STENCIL8:M===xs&&(G=s.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pn||M===$i?G=s.DEPTH_COMPONENT24:M===Cn?G=s.DEPTH_COMPONENT32F:M===xs&&(G=s.DEPTH_COMPONENT16),G}function b(A,M){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Vt&&A.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){const M=new WeakRef(A);n.get(A).__ref=M,m.add(M),x.register(A,M,M)}function R(A){const M=n.get(A).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function I(A){$(A.target)}function F(A){N(A.target)}function $(A){A.removeEventListener("dispose",I),R(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function N(A){A.removeEventListener("dispose",F),R(A),ae(A)}function V(){for(const A of m){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):$(M))}m.clear(),d.clear()}function Z(A){const M=n.get(A);if(M.__webglInit===void 0)return;const G=A.source,oe=f.get(G);if(oe){const te=oe[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(A),Object.keys(oe).length===0&&f.delete(G)}n.remove(A)}function B(A){const M=n.get(A);s.deleteTexture(M.__webglTexture);const G=A.source,oe=f.get(G);delete oe[M.__cacheKey],a.memory.textures--}function ae(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&$(G),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let fe=0;fe<M.__webglFramebuffer[te].length;fe++)s.deleteFramebuffer(M.__webglFramebuffer[te][fe]);else s.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)s.deleteFramebuffer(M.__webglFramebuffer[te]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const oe=A.textures;for(let te=0,fe=oe.length;te<fe;te++){const Se=n.get(oe[te]);Se.__webglTexture&&(s.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(oe[te])}n.remove(A)}let X=0;function ne(){X=0}function se(){return X}function Re(A){X=A}function Ve(){const A=X;return A>=i.maxTextures&&Xe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,A}function K(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function be(A,M){const G=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const oe=A.image;if(oe===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(G,A,M);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+M)}function Pe(A,M){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ue(G,A,M);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+M)}function Be(A,M){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ue(G,A,M);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+M)}function we(A,M){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Ae(G,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+M)}const Ge={[ba]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[wa]:s.MIRRORED_REPEAT},Et={[Vt]:s.NEAREST,[ld]:s.NEAREST_MIPMAP_NEAREST,[ks]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Ur]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},We={[ud]:s.NEVER,[kc]:s.ALWAYS,[fd]:s.LESS,[Dc]:s.LEQUAL,[pd]:s.EQUAL,[Ic]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function et(A,M){if(M.type===Cn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===Ur||M.magFilter===ks||M.magFilter===ei||M.minFilter===sn||M.minFilter===Ur||M.minFilter===ks||M.minFilter===ei)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Ge[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Ge[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Ge[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Et[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Et[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vt||M.minFilter!==ks&&M.minFilter!==ei||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function nt(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",I),L(M));const oe=M.source;let te=f.get(oe);te===void 0&&(te={},f.set(oe,te));const fe=K(M);if(fe!==A.__cacheKey){te[fe]===void 0&&(te[fe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[fe].usedTimes++;const Se=te[A.__cacheKey];Se!==void 0&&(te[A.__cacheKey].usedTimes--,Se.usedTimes===0&&B(M)),A.__cacheKey=fe,A.__webglTexture=te[fe].texture}return G}function ie(A,M,G){return Math.floor(Math.floor(A/G)/M)}function me(A,M,G,oe){const fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,G,oe,M.data);else{fe.sort((P,j)=>P.start-j.start);let Se=0;for(let P=1;P<fe.length;P++){const j=fe[Se],Y=fe[P],ve=j.start+j.count,he=ie(Y.start,M.width,4),pe=ie(j.start,M.width,4);Y.start<=ve+1&&he===pe&&ie(Y.start+Y.count-1,M.width,4)===he?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++Se,fe[Se]=Y)}fe.length=Se+1;const J=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),ge=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let P=0,j=fe.length;P<j;P++){const Y=fe[P],ve=Math.floor(Y.start/4),he=Math.ceil(Y.count/4),pe=ve%M.width,Ue=Math.floor(ve/M.width),Qe=he,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,pe,Ue,Qe,le,G,oe,M.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function ue(A,M,G){let oe=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=s.TEXTURE_3D);const te=nt(A,M),fe=M.source;t.bindTexture(oe,A.__webglTexture,s.TEXTURE0+G);const Se=n.get(fe);if(fe.version!==Se.__version||te===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const le=ct.getPrimaries(ct.workingColorSpace),Oe=M.colorSpace===jn?null:ct.getPrimaries(M.colorSpace),Je=M.colorSpace===jn||le===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=_(M.image,!1,i.maxTextureSize);Q=He(M,Q);const ge=r.convert(M.format,M.colorSpace),P=r.convert(M.type);let j=T(M.internalFormat,ge,P,M.normalized,M.colorSpace,M.isVideoTexture);et(oe,M);let Y;const ve=M.mipmaps,he=M.isVideoTexture!==!0,pe=Se.__version===void 0||te===!0,Ue=fe.dataReady,Qe=b(M,Q);if(M.isDepthTexture)j=v(M.format===ti,M.type),pe&&(he?t.texStorage2D(s.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,ge,P,null));else if(M.isDataTexture)if(ve.length>0){he&&pe&&t.texStorage2D(s.TEXTURE_2D,Qe,j,ve[0].width,ve[0].height);for(let le=0,Oe=ve.length;le<Oe;le++)Y=ve[le],he?Ue&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Y.width,Y.height,ge,P,Y.data):t.texImage2D(s.TEXTURE_2D,le,j,Y.width,Y.height,0,ge,P,Y.data);M.generateMipmaps=!1}else he?(pe&&t.texStorage2D(s.TEXTURE_2D,Qe,j,Q.width,Q.height),Ue&&me(M,Q,ge,P)):t.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,ge,P,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,j,ve[0].width,ve[0].height,Q.depth);for(let le=0,Oe=ve.length;le<Oe;le++)if(Y=ve[le],M.format!==An)if(ge!==null)if(he){if(Ue)if(M.layerUpdates.size>0){const Je=Ol(Y.width,Y.height,M.format,M.type);for(const Ee of M.layerUpdates){const vt=Y.data.subarray(Ee*Je/Y.data.BYTES_PER_ELEMENT,(Ee+1)*Je/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Ee,Y.width,Y.height,1,ge,vt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,Q.depth,ge,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,j,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,Q.depth,ge,P,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,j,Y.width,Y.height,Q.depth,0,ge,P,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(s.TEXTURE_2D,Qe,j,ve[0].width,ve[0].height);for(let le=0,Oe=ve.length;le<Oe;le++)Y=ve[le],M.format!==An?ge!==null?he?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,Y.width,Y.height,ge,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,le,j,Y.width,Y.height,0,Y.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ue&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Y.width,Y.height,ge,P,Y.data):t.texImage2D(s.TEXTURE_2D,le,j,Y.width,Y.height,0,ge,P,Y.data)}else if(M.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,j,Q.width,Q.height,Q.depth),Ue)if(M.layerUpdates.size>0){const le=Ol(Q.width,Q.height,M.format,M.type);for(const Oe of M.layerUpdates){const Je=Q.data.subarray(Oe*le/Q.data.BYTES_PER_ELEMENT,(Oe+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Oe,Q.width,Q.height,1,ge,P,Je)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isData3DTexture)he?(pe&&t.texStorage3D(s.TEXTURE_3D,Qe,j,Q.width,Q.height,Q.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)):t.texImage3D(s.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isFramebufferTexture){if(pe)if(he)t.texStorage2D(s.TEXTURE_2D,Qe,j,Q.width,Q.height);else{let le=Q.width,Oe=Q.height;for(let Je=0;Je<Qe;Je++)t.texImage2D(s.TEXTURE_2D,Je,j,le,Oe,0,ge,P,null),le>>=1,Oe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Q.parentNode!==le){le.appendChild(Q),d.add(M),le.onpaint=Oe=>{const Je=Oe.changedElements;for(const Ee of d)Je.includes(Ee.image)&&(Ee.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{const Je=s.RGBA,Ee=s.RGBA,vt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Je,Ee,vt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(he&&pe){const le=$e(ve[0]);t.texStorage2D(s.TEXTURE_2D,Qe,j,le.width,le.height)}for(let le=0,Oe=ve.length;le<Oe;le++)Y=ve[le],he?Ue&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,ge,P,Y):t.texImage2D(s.TEXTURE_2D,le,j,ge,P,Y);M.generateMipmaps=!1}else if(he){if(pe){const le=$e(Q);t.texStorage2D(s.TEXTURE_2D,Qe,j,le.width,le.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,P,Q)}else t.texImage2D(s.TEXTURE_2D,0,j,ge,P,Q);E(M)&&M.mipmapsAutoUpdate===!0&&S(oe),Se.__version=fe.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ae(A,M,G){if(M.image.length!==6)return;const oe=nt(A,M),te=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);const fe=n.get(te);if(te.version!==fe.__version||oe===!0){t.activeTexture(s.TEXTURE0+G);const Se=ct.getPrimaries(ct.workingColorSpace),J=M.colorSpace===jn?null:ct.getPrimaries(M.colorSpace),Q=M.colorSpace===jn||Se===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ge=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,j=[];for(let Ee=0;Ee<6;Ee++)!ge&&!P?j[Ee]=_(M.image[Ee],!0,i.maxCubemapSize):j[Ee]=P?M.image[Ee].image:M.image[Ee],j[Ee]=He(M,j[Ee]);const Y=j[0],ve=r.convert(M.format,M.colorSpace),he=r.convert(M.type);let pe=T(M.internalFormat,ve,he,M.normalized,M.colorSpace);const Ue=M.isVideoTexture!==!0,Qe=fe.__version===void 0||oe===!0,le=te.dataReady;let Oe=b(M,Y);et(s.TEXTURE_CUBE_MAP,M);let Je;if(M.isDepthTexture){if(pe=v(M.format===ti,M.type),Qe)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pe,Y.width,Y.height,0,ve,he,null)}else if(ge){Ue&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,pe,Y.width,Y.height);for(let Ee=0;Ee<6;Ee++){Je=j[Ee].mipmaps;for(let vt=0;vt<Je.length;vt++){const zt=Je[vt];M.format!==An?ve!==null?Ue?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,zt.width,zt.height,ve,zt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,pe,zt.width,zt.height,0,zt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,zt.width,zt.height,ve,he,zt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,pe,zt.width,zt.height,0,ve,he,zt.data)}}}else{if(Je=M.mipmaps,Ue&&Qe){Je.length>0&&Oe++;const Ee=$e(j[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,pe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(P){Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,j[Ee].width,j[Ee].height,ve,he,j[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pe,j[Ee].width,j[Ee].height,0,ve,he,j[Ee].data);for(let vt=0;vt<Je.length;vt++){const Wn=Je[vt].image[Ee].image;Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,Wn.width,Wn.height,ve,he,Wn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,pe,Wn.width,Wn.height,0,ve,he,Wn.data)}}else{Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ve,he,j[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pe,ve,he,j[Ee]);for(let vt=0;vt<Je.length;vt++){const zt=Je[vt];Ue?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,ve,he,zt.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,pe,ve,he,zt.image[Ee])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),fe.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Me(A,M,G,oe,te,fe){const Se=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=T(G.internalFormat,Se,J,G.normalized,G.colorSpace),ge=n.get(M),P=n.get(G);if(P.__renderTarget=M,!ge.__hasExternalTextures){const j=Math.max(1,M.width>>fe),Y=Math.max(1,M.height>>fe);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,Q,j,Y,M.depth,0,Se,J,null):t.texImage2D(te,fe,Q,j,Y,0,Se,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,te,P.__webglTexture,0,St(M)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,te,P.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(A,M,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const oe=M.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,fe=v(M.stencilBuffer,te),Se=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(M),fe,M.width,M.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(M),fe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,fe,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,A)}else{const oe=M.textures;for(let te=0;te<oe.length;te++){const fe=oe[te],Se=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),Q=T(fe.internalFormat,Se,J,fe.normalized,fe.colorSpace);xe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(M),Q,M.width,M.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(M),Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(A,M,G){const oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(M.depthTexture);te.__renderTarget=M;const fe=oe?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),oe?we(M.depthTexture,0):be(M.depthTexture,0);const Se=te.__webglTexture,J=St(M),Q=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ge=M.depthTexture.format===ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===ii)xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,Q,Se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ge,Q,Se,0);else if(M.depthTexture.format===ti)xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,Q,Se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ge,Q,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(A){const M=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const oe=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=oe}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)ke(M.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],A,0):ke(M.__webglFramebuffer,A,0);else if(G){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=s.createRenderbuffer(),Ke(M.__webglDepthbuffer[oe],A,!1);else{const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Ke(M.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(A,M,G){const oe=n.get(A);M!==void 0&&Me(oe.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&it(A)}function ft(A){const M=A.texture,G=n.get(A),oe=n.get(M);A.addEventListener("dispose",F),L(A);const te=A.textures,fe=A.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=M.version,a.memory.textures++),fe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=s.createFramebuffer()}else G.__webglFramebuffer[J]=s.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[J]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Se)for(let J=0,Q=te.length;J<Q;J++){const ge=n.get(te[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&xe(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const Q=te[J];G.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[J]);const ge=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),j=T(Q.internalFormat,ge,P,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Y=St(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,j,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,G.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),et(s.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Me(G.__webglFramebuffer[J][Q],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Me(G.__webglFramebuffer[J],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(M)?S(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let J=0,Q=te.length;J<Q;J++){const ge=te[J],P=n.get(ge);let j=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),et(j,ge),Me(G.__webglFramebuffer,A,ge,s.COLOR_ATTACHMENT0+J,j,0),E(ge)&&S(j)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),et(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Me(G.__webglFramebuffer[Q],A,M,s.COLOR_ATTACHMENT0,J,Q);else Me(G.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,J,0);E(M)?S(J):M.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&it(A)}function k(A){const M=A.textures;for(let G=0,oe=M.length;G<oe;G++){const te=M[G];if(E(te)&&te.mipmapsAutoUpdate===!0){const fe=C(A),Se=n.get(te).__webglTexture;t.bindTexture(fe,Se),S(fe),t.unbindTexture()}}}const Pt=[];function tt(A){if(A.samples>0){if(xe(A)===!1){const M=A.textures,G=A.width,oe=A.height;let te=s.COLOR_BUFFER_BIT;const fe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(A),J=M.length>1;if(J)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const P=n.get(M[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,G,oe,0,0,G,oe,te,s.NEAREST),l===!0&&(Pt.length=0,Pt.push(s.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pt.push(fe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const P=n.get(M[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,P,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function St(A){return Math.min(i.maxSamples,A.samples)}function xe(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(A){const M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function He(A,M){const G=A.colorSpace,oe=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==_r&&G!==jn&&(ct.getTransfer(G)===_t?(oe!==An||te!==cn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",G)),M}function $e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Re,this.setTexture2D=be,this.setTexture2DArray=Pe,this.setTexture3D=Be,this.setTextureCube=we,this.rebindTextures=rt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xe,this.dispose=V}function M0(s,e){function t(n,i=jn){let r;const a=ct.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===po)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return s.BYTE;if(n===Cc)return s.SHORT;if(n===xs)return s.UNSIGNED_SHORT;if(n===fo)return s.INT;if(n===Pn)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===Pc)return s.ALPHA;if(n===Lc)return s.RGB;if(n===An)return s.RGBA;if(n===ii)return s.DEPTH_COMPONENT;if(n===ti)return s.DEPTH_STENCIL;if(n===Nc)return s.RED;if(n===go)return s.RED_INTEGER;if(n===xi)return s.RG;if(n===vo)return s.RG_INTEGER;if(n===_o)return s.RGBA_INTEGER;if(n===cr||n===hr||n===dr||n===ur)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ta||n===Ca||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Pa||n===La||n===Na||n===Da||n===gr||n===Ia)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Pa)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Ua||n===Fa||n===za||n===Oa||n===Ba||n===Ga||n===Ha||n===Va||n===Wa||n===$a||n===Xa||n===qa||n===Ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Ka||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===ja||n===vr||n===eo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class E0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ri({vertexShader:b0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T0 extends yi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new E0,g={},_=t.getContextAttributes();let E=null,S=null;const C=[],T=[],v=new ce;let b=null,L=null;const R=new En;R.viewport=new Ct;const I=new En;I.viewport=new Ct;const F=[R,I],$=new Uu;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let be=C[K];return be===void 0&&(be=new $r,C[K]=be),be.getTargetRaySpace()},this.getControllerGrip=function(K){let be=C[K];return be===void 0&&(be=new $r,C[K]=be),be.getGripSpace()},this.getHand=function(K){let be=C[K];return be===void 0&&(be=new $r,C[K]=be),be.getHandSpace()};function Z(K){const be=T.indexOf(K.inputSource);if(be===-1)return;const Pe=C[be];Pe!==void 0&&(Pe.update(K.inputSource,K.frame,c||a),Pe.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",ae);for(let K=0;K<C.length;K++){const be=T[K];be!==null&&(T[K]=null,C[K].disconnect(be))}N=null,V=null,p.reset();for(const K in g)delete g[K];if(e.setRenderTarget(E),f=null,u=null,d=null,i=null,S=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),L!==null){const K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Be=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=_.stencil?ti:ii,Be=_.stencil?$i:Pn);const Ge={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ge),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Rn(u.textureWidth,u.textureHeight,{format:An,type:cn,depthTexture:new Xi(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Rn(f.framebufferWidth,f.framebufferHeight,{format:An,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ae(K){for(let be=0;be<K.removed.length;be++){const Pe=K.removed[be],Be=T.indexOf(Pe);Be>=0&&(T[Be]=null,C[Be].disconnect(Pe))}for(let be=0;be<K.added.length;be++){const Pe=K.added[be];let Be=T.indexOf(Pe);if(Be===-1){for(let Ge=0;Ge<C.length;Ge++)if(Ge>=T.length){T.push(Pe),Be=Ge;break}else if(T[Ge]===null){T[Ge]=Pe,Be=Ge;break}if(Be===-1)break}const we=C[Be];we&&we.connect(Pe)}}function X(K,be){be===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(be.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let be=K.near,Pe=K.far;p.texture!==null&&(p.depthNear>0&&(be=p.depthNear),p.depthFar>0&&(Pe=p.depthFar)),$.near=I.near=R.near=be,$.far=I.far=R.far=Pe,(N!==$.near||V!==$.far)&&(i.updateRenderState({depthNear:$.near,depthFar:$.far}),N=$.near,V=$.far),$.layers.mask=K.layers.mask|6,R.layers.mask=$.layers.mask&-5,I.layers.mask=$.layers.mask&-3;const Be=K.parent,we=$.cameras;X($,Be);for(let Ge=0;Ge<we.length;Ge++)X(we[Ge],Be);$.projectionMatrix.copy(R.projectionMatrix),$.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,$,Be)};function ne(K,be,Pe){Pe===null?K.matrix.copy(be.matrixWorld):(K.matrix.copy(Pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(be.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(be.projectionMatrix),K.projectionMatrixInverse.copy(be.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=no*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(K){return g[K]};let se=null;function Re(K,be){if(h=be.getViewerPose(c||a),m=be,h!==null){const Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Be=!1;Pe.length!==$.cameras.length&&($.cameras.length=0,Be=!0);for(let We=0;We<Pe.length;We++){const et=Pe[We];let nt=null;if(f!==null)nt=f.getViewport(et);else{const me=d.getViewSubImage(u,et);nt=me.viewport,We===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let ie=F[We];ie===void 0&&(ie=new En,ie.layers.enable(We),ie.viewport=new Ct,F[We]=ie),ie.matrix.fromArray(et.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(et.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(nt.x,nt.y,nt.width,nt.height),We===0&&($.matrix.copy(ie.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Be===!0&&$.cameras.push(ie)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const We=d.getDepthInformation(Pe[0]);We&&We.isValid&&We.texture&&p.init(We,i.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<Pe.length;We++){const et=Pe[We].camera;if(et){let nt=g[et];nt||(nt=new Zc,g[et]=nt);const ie=d.getCameraImage(et);nt.sourceTexture=ie}}}}for(let Pe=0;Pe<C.length;Pe++){const Be=T[Pe],we=C[Pe];Be!==null&&we!==void 0&&we.update(Be,be,c||a)}se&&se(K,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),m=null}const Ve=new oh;Ve.setAnimationLoop(Re),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}}const C0=new wt,vh=new Ye;vh.set(-1,0,0,0,1,0,0,0,1);function A0(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,sh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=e.get(g),E=_.envMap,S=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(vh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R0(s,e,t,n){let i={},r={};function a(_,E){const S=E.program;n.uniformBlockBinding(_,S,i[_.id])}function o(_,E){let S=i[_.id];S===void 0&&(m(_),S=l(_),i[_.id]=S,_.addEventListener("dispose",p));const C=E.program;n.updateUBOMapping(_,C);const T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){const E=s.createBuffer(),S=_.__size,C=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,S,C),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(_){const E=i[_.id],S=_.uniforms,C=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let T=0,v=S.length;T<v;T++){const b=S[T];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],T,L,C);else h(b,T,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,S,C){if(u(_,E,S,C)===!0){const T=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){const R=v[L],I=x(R,!0);d(R,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function d(_,E,S){typeof _=="number"||typeof _=="boolean"?E[S]=_:_.isMatrix3?(E[S]=_.elements[0],E[S+1]=_.elements[1],E[S+2]=_.elements[2],E[S+3]=0,E[S+4]=_.elements[3],E[S+5]=_.elements[4],E[S+6]=_.elements[5],E[S+7]=0,E[S+8]=_.elements[6],E[S+9]=_.elements[7],E[S+10]=_.elements[8],E[S+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-S),S):_.toArray(E,S)}function u(_,E,S,C){const T=_.value,v=E+"_"+S;if(Array.isArray(T)){C[v]===void 0&&(C[v]=[]);const b=C[v];let L=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(L=!0);return L}return f(T,C,v)}function f(_,E,S){if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:ArrayBuffer.isView(_)?E[S]=_.slice():E[S]=_.clone(),!0;{const C=E[S];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return E[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function m(_){const E=_.uniforms;let S=0;const C=16;for(let v=0,b=E.length;v<b;v++){const L=Array.isArray(E[v])?E[v]:[E[v]];for(let R=0,I=L.length;R<I;R++){const F=L[R],$=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(E[v])||Array.isArray(F.value);let V=S;for(let B=0,ae=$.length;B<ae;B++){const X=$[B],ne=x(X,N),se=S%C,Re=se%ne.boundary,Ve=se+Re;S+=Re,Ve!==0&&C-Ve<ne.storage&&(S+=C-Ve),B===0&&(V=S),S+=ne.storage}const Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((S-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const T=S%C;return T>0&&(S+=C-T),_.__size=S,_.__cache={},this}function x(_,E){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){const E=_.target;E.removeEventListener("dispose",p),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}const P0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yn=null;function L0(){return yn===null&&(yn=new Wd(P0,16,16,xi,Ln),yn.name="DFG_LUT",yn.minFilter=sn,yn.magFilter=sn,yn.wrapS=Bn,yn.wrapT=Bn,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}class N0{constructor(e={}){const{canvas:t=_d(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=f,p=new Set([_o,vo,go]),g=new Set([cn,Pn,xs,$i,po,mo]),_=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let C=null,T=null;const v=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,F=null,$=null,N=null,V=null;this._outputColorSpace=Zt;let Z=0,B=0,ae=null,X=-1,ne=null;const se=new Ct,Re=new Ct;let Ve=null;const K=new de(0);let be=0,Pe=t.width,Be=t.height,we=1,Ge=null,Et=null;const We=new Ct(0,0,Pe,Be),et=new Ct(0,0,Pe,Be);let nt=!1;const ie=new ys,me=new Mo;let ue=!1,Ae=!1;const Me=new wt,Ke=new U,ke=new Ct,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ft(){return ae===null?we:1}let k=n;function Pt(w,D){return t.getContext(w,D)}let tt,St,xe,Rt,He,$e,A,M,G,oe,te,fe,Se,J,Q,ge,P,j,Y,ve,he,pe,Ue;try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ho}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){const D="webgl2";if(k=Pt(D,w),k===null)throw Pt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ht("WebGLRenderer: "+w.message),w}function Qe(){tt=new km(k),tt.init(),he=new M0(k,tt),St=new wm(k,tt,e,he),xe=new S0(k,tt),St.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),$=k.createFramebuffer(),N=k.createFramebuffer(),V=k.createFramebuffer(),Rt=new zm(k),He=new a0,$e=new y0(k,tt,xe,He,St,he,Rt),A=new Im(R),M=new Ou(k),pe=new Mm(k,M),G=new Um(k,M,Rt,pe),oe=new Bm(k,G,M,pe,Rt),j=new Om(k,St,$e),Q=new Em(He),te=new r0(R,A,tt,St,pe,Q),fe=new A0(R,He),Se=new l0,J=new p0(tt),P=new ym(R,A,xe,oe,m,l),ge=new x0(R,oe,St),Ue=new R0(k,Rt,St,xe),Y=new bm(k,tt,Rt),ve=new Fm(k,tt,Rt),Rt.programs=te.programs,R.capabilities=St,R.extensions=tt,R.properties=He,R.renderLists=Se,R.shadowMap=ge,R.state=xe,R.info=Rt}x!==cn&&(L=new Hm(x,t.width,t.height,o,i,r));const le=new T0(R,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w!==void 0&&(we=w,this.setSize(Pe,Be,!1))},this.getSize=function(w){return w.set(Pe,Be)},this.setSize=function(w,D,W=!0){if(le.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=w,Be=D,t.width=Math.floor(w*we),t.height=Math.floor(D*we),W===!0&&(t.style.width=w+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Pe*we,Be*we).floor()},this.setDrawingBufferSize=function(w,D,W){Pe=w,Be=D,we=W,t.width=Math.floor(w*W),t.height=Math.floor(D*W),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===cn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(se)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,D,W,O){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,D,W,O),xe.viewport(se.copy(We).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(et)},this.setScissor=function(w,D,W,O){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,D,W,O),xe.scissor(Re.copy(et).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){xe.setScissorTest(nt=w)},this.setOpaqueSort=function(w){Ge=w},this.setTransparentSort=function(w){Et=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,W=!0){let O=0;if(w){let H=!1;if(ae!==null){const ye=ae.texture.format;H=p.has(ye)}if(H){const ye=ae.texture.type,Le=g.has(ye),_e=P.getClearColor(),Ce=P.getClearAlpha(),Ie=_e.r,Ze=_e.g,at=_e.b;Le?(_[0]=Ie,_[1]=Ze,_[2]=at,_[3]=Ce,k.clearBufferuiv(k.COLOR,0,_)):(E[0]=Ie,E[1]=Ze,E[2]=at,E[3]=Ce,k.clearBufferiv(k.COLOR,0,E))}else O|=k.COLOR_BUFFER_BIT}D&&(O|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&k.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P.dispose(),Se.dispose(),J.dispose(),$e.dispose(),He.dispose(),A.dispose(),oe.dispose(),G.dispose(),pe.dispose(),Ue.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Fo),le.removeEventListener("sessionend",zo),oi.stop()};function Oe(w){w.preventDefault(),yr("WebGLRenderer: Context Lost."),I=!0}function Je(){yr("WebGLRenderer: Context Restored."),I=!1;const w=Rt.autoReset,D=ge.enabled,W=ge.autoUpdate,O=ge.needsUpdate,H=ge.type;Qe(),Rt.autoReset=w,ge.enabled=D,ge.autoUpdate=W,ge.needsUpdate=O,ge.type=H}function Ee(w){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){const D=w.target;D.removeEventListener("dispose",vt),zt(D)}function zt(w){Wn(w),He.remove(w)}function Wn(w){const D=He.get(w).programs;D!==void 0&&(D.forEach(function(W){te.releaseProgram(W)}),w.isShaderMaterial&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,W,O,H,ye){D===null&&(D=it);const Le=H.isMesh&&H.matrixWorld.determinantAffine()<0,_e=Mh(w,D,W,O,H);xe.setMaterial(O,Le);let Ce=W.index,Ie=1;if(O.wireframe===!0){if(Ce=G.getWireframeAttribute(W),Ce===void 0)return;Ie=2}const Ze=W.drawRange,at=W.attributes.position;let Ne=Ze.start*Ie,ot=(Ze.start+Ze.count)*Ie;ye!==null&&(Ne=Math.max(Ne,ye.start*Ie),ot=Math.min(ot,(ye.start+ye.count)*Ie)),Ce!==null?(Ne=Math.max(Ne,0),ot=Math.min(ot,Ce.count)):at!=null&&(Ne=Math.max(Ne,0),ot=Math.min(ot,at.count));const Lt=ot-Ne;if(Lt<0||Lt===1/0)return;pe.setup(H,O,_e,W,Ce);let Mt,yt=Y;if(Ce!==null&&(Mt=M.get(Ce),yt=ve,yt.setIndex(Mt)),H.isMesh)O.wireframe===!0?(xe.setLineWidth(O.wireframeLinewidth*ft()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(H.isLine){let Wt=O.linewidth;Wt===void 0&&(Wt=1),xe.setLineWidth(Wt*ft()),H.isLineSegments?yt.setMode(k.LINES):H.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else H.isPoints?yt.setMode(k.POINTS):H.isSprite&&yt.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Wt=H._multiDrawStarts,De=H._multiDrawCounts,Jt=H._multiDrawCount,gt=Ce?M.get(Ce).bytesPerElement:1,li=He.get(O).currentProgram.getUniforms();for(let $t=0;$t<Jt;$t++)li.setValue(k,"_gl_DrawID",$t),yt.render(Wt[$t]/gt,De[$t])}else if(H.isInstancedMesh)yt.renderInstances(Ne,Lt,H.count);else if(W.isInstancedBufferGeometry){const Wt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Wt);yt.renderInstances(Ne,Lt,De)}else yt.render(Ne,Lt)};function Uo(w,D,W,O){F!==null&&w.isNodeMaterial&&F.setObject(O,w),ue===!0&&Q.setState(w,W,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,Qi(w,D,O),w.side=_i,w.needsUpdate=!0,Qi(w,D,O),w.side=un):Qi(w,D,O)}this.compile=function(w,D,W=null){W===null&&(W=w),F!==null&&F.renderStart(w,D,W),T=J.get(W),T.init(D),b.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),w!==W&&w.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ae),ue===!0&&Q.setGlobalState(this.clippingPlanes,D),F!==null&&ge.render(T.state.shadowsArray,W,D);const O=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ye=H.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){const _e=ye[Le];Uo(_e,W,D,H),O.add(_e)}else Uo(ye,W,D,H),O.add(ye)}),T=b.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(w,D,W=null){const O=this.compile(w,D,W);return new Promise(H=>{function ye(){if(O.forEach(function(Le){const Ce=He.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&O.delete(Le)}),O.size===0){H(w);return}setTimeout(ye,10)}tt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Pr=null;function Sh(w){Pr&&Pr(w)}function Fo(){oi.stop()}function zo(){oi.start()}const oi=new oh;oi.setAnimationLoop(Sh),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){Pr=w,le.setAnimationLoop(w),w===null?oi.stop():oi.start()},le.addEventListener("sessionstart",Fo),le.addEventListener("sessionend",zo),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,D);const W=le.enabled===!0&&le.isPresenting===!0,O=L!==null&&(ae===null||W)&&L.begin(R,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(D),D=le.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,D,ae),T=J.get(w,b.length),T.init(D),T.state.textureUnits=$e.getTextureUnits(),b.push(T),Me.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?me.setFromArrayCamera(D):ie.setFromProjectionMatrix(Me,xn,D.reversedDepth),Ae=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ae),C=Se.get(w,v.length),C.init(),v.push(C),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&Lr(Le,D,-1/0,R.sortObjects)}Lr(w,D,0,R.sortObjects),C.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&C.sort(Ge,Et),rt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,rt&&P.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();const H=T.state.shadowsArray;if(ge.render(H,w,D),ue===!0&&Q.endShadows(),(O&&L.hasRenderPass())===!1){const Le=C.opaque,_e=C.transmissive;if(T.setupLights(),D.isArrayCamera){const Ce=D.cameras;if(_e.length>0)for(let Ie=0,Ze=Ce.length;Ie<Ze;Ie++){const at=Ce[Ie];Bo(Le,_e,w,at)}rt&&P.render(w);for(let Ie=0,Ze=Ce.length;Ie<Ze;Ie++){const at=Ce[Ie];Oo(C,w,at,at.viewport)}}else _e.length>0&&Bo(Le,_e,w,D),rt&&P.render(w),Oo(C,w,D)}ae!==null&&B===0&&($e.updateMultisampleRenderTarget(ae),$e.updateRenderTargetMipmap(ae)),O&&L.end(R),w.isScene===!0&&w.onAfterRender(R,w,D),pe.resetDefaultState(),X=-1,ne=null,b.pop(),b.length>0?(T=b[b.length-1],$e.setTextureUnits(T.state.textureUnits),ue===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,F!==null&&F.renderEnd()};function Lr(w,D,W,O){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Le=D.isArrayCamera?me:ie;if(!w.frustumCulled||w.intersectsFrustum(Le)){O&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);const _e=oe.update(w),Ce=w.material;Ce.visible&&C.push(w,_e,Ce,W,ke.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){const Le=D.isArrayCamera?me:ie;if(!w.frustumCulled||w.intersectsFrustum(Le)){const _e=oe.update(w),Ce=w.material;if(O&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ke.copy(_e.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(Ce)){const Ie=_e.groups;for(let Ze=0,at=Ie.length;Ze<at;Ze++){const Ne=Ie[Ze],ot=Ce[Ne.materialIndex];ot&&ot.visible&&C.push(w,_e,ot,W,ke.z,Ne,D)}}else Ce.visible&&C.push(w,_e,Ce,W,ke.z,null,D)}}}const ye=w.children;for(let Le=0,_e=ye.length;Le<_e;Le++)Lr(ye[Le],D,W,O)}function Oo(w,D,W,O){const{opaque:H,transmissive:ye,transparent:Le}=w;T.setupLightsView(W),ue===!0&&Q.setGlobalState(R.clippingPlanes,W),O&&xe.viewport(se.copy(O)),H.length>0&&Ps(H,D,W),ye.length>0&&Ps(ye,D,W),Le.length>0&&Ps(Le,D,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Bo(w,D,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){const Ne=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new Rn(1,1,{generateMipmaps:!0,type:Ne?Ln:cn,minFilter:ei,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const ye=T.state.transmissionRenderTarget[O.id],Le=O.viewport||se;ye.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const _e=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(K),be=R.getClearAlpha(),be<1&&R.setClearColor(16777215,.5),R.clear(),rt&&P.render(W);const Ze=R.toneMapping;R.toneMapping=Hn;const at=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),ue===!0&&Q.setGlobalState(R.clippingPlanes,O),Ps(w,W,O),$e.updateMultisampleRenderTarget(ye),$e.updateRenderTargetMipmap(ye),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ot=0,Lt=D.length;ot<Lt;ot++){const Mt=D[ot],{object:yt,geometry:Wt,material:De,group:Jt}=Mt;if(De.side===un&&yt.layers.test(O.layers)){const gt=De.side;De.side=tn,De.needsUpdate=!0,Go(yt,W,O,Wt,De,Jt),De.side=gt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(ye),$e.updateRenderTargetMipmap(ye))}R.setRenderTarget(_e,Ce,Ie),R.setClearColor(K,be),at!==void 0&&(O.viewport=at),R.toneMapping=Ze}function Ps(w,D,W){const O=D.isScene===!0?D.overrideMaterial:null;for(let H=0,ye=w.length;H<ye;H++){const Le=w[H],{object:_e,geometry:Ce,group:Ie}=Le;let Ze=Le.material;Ze.allowOverride===!0&&O!==null&&(Ze=O),_e.layers.test(W.layers)&&Go(_e,D,W,Ce,Ze,Ie)}}function Go(w,D,W,O,H,ye){F!==null&&H.isNodeMaterial&&F.setObject(w,H),w.onBeforeRender(R,D,W,O,H,ye),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,D,W,O,w,ye),H.transparent===!0&&H.side===un&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,R.renderBufferDirect(W,D,O,H,w,ye),H.side=_i,H.needsUpdate=!0,R.renderBufferDirect(W,D,O,H,w,ye),H.side=un):R.renderBufferDirect(W,D,O,H,w,ye),w.onAfterRender(R,D,W,O,H,ye)}function Ho(w){let D=0;for(const W of w)W.texture!==null&&D++;return D}function Qi(w,D,W){D.isScene!==!0&&(D=it);const O=He.get(w),H=T.state.lights,ye=T.state.shadowsArray,Le=H.state.version,_e=te.getParameters(w,H.state,ye,D,W,T.state.lightProbeGridArray),Ce=te.getProgramCacheKey(_e);let Ie=O.programs;O.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;const Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;O.envMap=A.get(w.envMap||O.environment,Ze),O.envMapRotation=O.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ie===void 0&&(w.addEventListener("dispose",vt),Ie=new Map,O.programs=Ie,O.programVariants=new Map);let at=Ie.get(Ce);if(at!==void 0){if(O.currentProgram===at&&O.lightsStateVersion===Le)return Wo(w,_e),at}else _e.uniforms=te.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,W,_e),w.onBeforeCompile(_e,R),at=te.acquireProgram(_e,Ce),Ie.set(Ce,at),O.uniforms=_e.uniforms;const Ne=O.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Wo(w,_e),O.needsLights=wh(w),O.lightsStateVersion=Le,O.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.lightProbe.value=H.state.probe,Ne.sunLights.value=H.state.sun,Ne.sunLightShadows.value=H.state.sunShadow,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.sunShadowMatrix.value=H.state.sunShadowMatrix,Ne.sunShadowCascade.value=H.state.sunShadowCascade,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=Ho(T.state.lightProbeGridArray),O.currentProgram=at,O.uniformsList=null,at}function yh(w,D,W,O,H){const ye=He.get(w),Le=ye.currentProgram.id+","+O+","+H;let _e=ye.programVariants.get(Le);return _e===void 0?(_e=Qi(w,D,W),ye.programVariants.set(Le,_e)):(ye.currentProgram=_e,ye.uniformsList=null,ye.outputColorSpace=O,ye.toneMapping=H),_e}function Vo(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=pr.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Wo(w,D){const W=He.get(w);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Mh(w,D,W,O,H){D.isScene!==!0&&(D=it),$e.resetTextureUnits();const ye=D.fog,Le=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,_e=ae===null?R.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ct.workingColorSpace,Ce=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ie=A.get(O.envMap||Le,Ce),Ze=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,at=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ne=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color;let Mt=Hn;O.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Mt=R.toneMapping);const yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Wt=yt!==void 0?yt.length:0,De=He.get(O),Jt=T.state.lights;if(ue===!0&&(Ae===!0||w!==ne)){const Tt=w===ne&&O.id===X;Q.setState(O,w,Tt)}let gt=!1,li=!1;O.version===De.__version?De.needsLights&&De.lightsStateVersion!==Jt.state.version||H.isBatchedMesh&&De.batching===!1||!H.isBatchedMesh&&De.batching===!0||H.isBatchedMesh&&De.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&De.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&De.instancing===!1||!H.isInstancedMesh&&De.instancing===!0||H.isSkinnedMesh&&De.skinning===!1||!H.isSkinnedMesh&&De.skinning===!0||H.isInstancedMesh&&De.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&De.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&De.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&De.instancingMorph===!1&&H.morphTexture!==null||De.envMap!==Ie||O.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==Ze||De.vertexTangents!==at||De.morphTargets!==Ne||De.morphNormals!==ot||De.morphColors!==Lt||De.morphTargetsCount!==Wt||De.numLightProbeGrids!==Ho(T.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==_e||De.toneMapping!==Mt)&&(li=!0):(gt=!0,De.__version=O.version);let $t=De.currentProgram;(gt===!0||li===!0)&&($t=li===!0?yh(O,D,H,_e,Mt):Qi(O,D,H),F&&O.isNodeMaterial&&F.onUpdateProgram(O,$t,De));let Ls=!1,$n=!1,ci=!1;const dt=$t.getUniforms(),Ht=De.uniforms;if(xe.useProgram($t.program)&&(Ls=!0,$n=!0,ci=!0),O.id!==X&&(X=O.id,$n=!0),Ls||ne!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(k,"projectionMatrix",w.projectionMatrix),dt.setValue(k,"viewMatrix",w.matrixWorldInverse);const Ot=dt.map.cameraPosition;Ot!==void 0&&Ot.setValue(k,Ke.setFromMatrixPosition(w.matrixWorld)),St.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&dt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),ne!==w&&(ne=w,$n=!0,ci=!0)}if(De.needsLights&&(Jt.state.sunShadowMap.length>0&&dt.setValue(k,"sunShadowMap",Jt.state.sunShadowMap,$e),Jt.state.directionalShadowMap.length>0&&dt.setValue(k,"directionalShadowMap",Jt.state.directionalShadowMap,$e),Jt.state.spotShadowMap.length>0&&dt.setValue(k,"spotShadowMap",Jt.state.spotShadowMap,$e),Jt.state.pointShadowMap.length>0&&dt.setValue(k,"pointShadowMap",Jt.state.pointShadowMap,$e)),H.isSkinnedMesh){dt.setOptional(k,H,"bindMatrix"),dt.setOptional(k,H,"bindMatrixInverse");const Tt=H.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),dt.setValue(k,"boneTexture",Tt.boneTexture,$e))}H.isBatchedMesh&&(dt.setOptional(k,H,"batchingTexture"),dt.setValue(k,"batchingTexture",H._matricesTexture,$e),dt.setOptional(k,H,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",H._indirectTexture,$e),dt.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",H._colorsTexture,$e));const pn=W.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&j.update(H,W,$t),($n||De.receiveShadow!==H.receiveShadow)&&(De.receiveShadow=H.receiveShadow,dt.setValue(k,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(Ht.envMapIntensity.value=D.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=L0()),$n){if(dt.setValue(k,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&bh(Ht,ci),ye&&O.fog===!0&&fe.refreshFogUniforms(Ht,ye),fe.refreshMaterialUniforms(Ht,O,we,Be,T.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){const Tt=S;let Ot=0;for(const Dn of T.state.lightProbeGridArray)Dn.texture!==null&&(Tt.textures[Ot]=Dn.texture,Tt.min[Ot]=Dn.boundingBox.min,Tt.max[Ot]=Dn.boundingBox.max,Tt.resolution[Ot]=Dn.resolution,Ot++);for(const Dn in Tt)Tt[Dn].length=Ot;Ht.probesSH.value=Tt.textures,Ht.probesMin.value=Tt.min,Ht.probesMax.value=Tt.max,Ht.probesResolution.value=Tt.resolution}pr.upload(k,Vo(De),Ht,$e)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(pr.upload(k,Vo(De),Ht,$e),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&dt.setValue(k,"center",H.center),dt.setValue(k,"modelViewMatrix",H.modelViewMatrix),dt.setValue(k,"normalMatrix",H.normalMatrix),dt.setValue(k,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){const Tt=O.uniformsGroups;for(let Ot=0,Dn=Tt.length;Ot<Dn;Ot++){const Xo=Tt[Ot];Ue.update(Xo,$t),Ue.bind(Xo,$t)}}return $t}function bh(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function wh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,D,W){const O=He.get(w);O.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=D,He.get(w.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){const W=He.get(w);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,W=0){ae=w,Z=D,B=W;let O=null,H=!1,ye=!1;if(w){const _e=He.get(w);if(_e.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,_e.__webglFramebuffer),se.copy(w.viewport),Re.copy(w.scissor),Ve=w.scissorTest,xe.viewport(se),xe.scissor(Re),xe.setScissorTest(Ve),X=-1;return}else if(_e.__webglFramebuffer===void 0)$e.setupRenderTarget(w);else if(_e.__hasExternalTextures)$e.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ze=w.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&He.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(w)}}const Ce=w.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);const Ie=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?O=Ie[D][W]:O=Ie[D],H=!0):w.samples>0&&$e.useMultisampledRTT(w)===!1?O=He.get(w).__webglMultisampledFramebuffer:Array.isArray(Ie)?O=Ie[W]:O=Ie,se.copy(w.viewport),Re.copy(w.scissor),Ve=w.scissorTest}else se.copy(We).multiplyScalar(we).floor(),Re.copy(et).multiplyScalar(we).floor(),Ve=nt;if(W!==0&&(O=$),xe.bindFramebuffer(k.FRAMEBUFFER,O)&&xe.drawBuffers(w,O),xe.viewport(se),xe.scissor(Re),xe.setScissorTest(Ve),H){const _e=He.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,_e.__webglTexture,W)}else if(ye){const _e=D;for(let Ce=0;Ce<w.textures.length;Ce++){const Ie=He.get(w.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,W,_e)}}else if(w!==null&&W!==0){const _e=He.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,W)}X=-1};function $o(w){const D=He.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=St.textureFormatReadable(w.format),D.__typeReadable=St.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,W,O,H,ye,Le,_e=0){if(!(w&&w.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){xe.bindFramebuffer(k.FRAMEBUFFER,Ce);try{const Ie=w.textures[_e],Ze=Ie.format,at=Ie.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);const Ne=$o(Ie);if(Ne.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-O&&W>=0&&W<=w.height-H&&k.readPixels(D,W,O,H,he.convert(Ze),he.convert(at),ye)}finally{const Ie=ae!==null?He.get(ae).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(w,D,W,O,H,ye,Le,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(D>=0&&D<=w.width-O&&W>=0&&W<=w.height-H){xe.bindFramebuffer(k.FRAMEBUFFER,Ce);const Ie=w.textures[_e],Ze=Ie.format,at=Ie.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);const Ne=$o(Ie);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(D,W,O,H,he.convert(Ze),he.convert(at),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Lt=ae!==null?He.get(ae).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,Lt);const Mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xd(k,Mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ot),k.deleteSync(Mt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,W=0){const O=Math.pow(2,-W),H=Math.floor(w.image.width*O),ye=Math.floor(w.image.height*O),Le=D!==null?D.x:0,_e=D!==null?D.y:0;$e.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Le,_e,H,ye),xe.unbindTexture()},this.copyTextureToTexture=function(w,D,W=null,O=null,H=0,ye=0){let Le,_e,Ce,Ie,Ze,at,Ne,ot,Lt;const Mt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(W!==null)Le=W.max.x-W.min.x,_e=W.max.y-W.min.y,Ce=W.isBox3?W.max.z-W.min.z:1,Ie=W.min.x,Ze=W.min.y,at=W.isBox3?W.min.z:0;else{const dt=Math.pow(2,-H);Le=Math.floor(Mt.width*dt),_e=Math.floor(Mt.height*dt),w.isDataArrayTexture?Ce=Mt.depth:w.isData3DTexture?Ce=Math.floor(Mt.depth*dt):Ce=1,Ie=0,Ze=0,at=0}O!==null?(Ne=O.x,ot=O.y,Lt=O.z):(Ne=0,ot=0,Lt=0);const yt=he.convert(D.format),Wt=he.convert(D.type);let De;D.isData3DTexture?($e.setTexture3D(D,0),De=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($e.setTexture2DArray(D,0),De=k.TEXTURE_2D_ARRAY):($e.setTexture2D(D,0),De=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);const Jt=xe.getParameter(k.UNPACK_ROW_LENGTH),gt=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),li=xe.getParameter(k.UNPACK_SKIP_PIXELS),$t=xe.getParameter(k.UNPACK_SKIP_ROWS),Ls=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Mt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ie),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,at);const $n=w.isDataArrayTexture||w.isData3DTexture,ci=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){const dt=He.get(w),Ht=He.get(D),pn=He.get(dt.__renderTarget),Tt=He.get(Ht.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,pn.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ot=0;Ot<Ce;Ot++)$n&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(w).__webglTexture,H,at+Ot),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(D).__webglTexture,ye,Lt+Ot)),k.blitFramebuffer(Ie,Ze,Ie+Le,Ze+_e,Ne,ot,Ne+Le,ot+_e,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||He.has(w)){const dt=He.get(w),Ht=He.get(D);xe.bindFramebuffer(k.READ_FRAMEBUFFER,N),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let pn=0;pn<Ce;pn++)$n?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,H,at+pn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,H),ci?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.__webglTexture,ye,Lt+pn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ht.__webglTexture,ye),H!==0?k.blitFramebuffer(Ie,Ze,Ie+Le,Ze+_e,Ne,ot,Ne+Le,ot+_e,k.COLOR_BUFFER_BIT,k.NEAREST):ci?k.copyTexSubImage3D(De,ye,Ne,ot,Lt+pn,Ie,Ze,Le,_e):k.copyTexSubImage2D(De,ye,Ne,ot,Ie,Ze,Le,_e);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ci?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(De,ye,Ne,ot,Lt,Le,_e,Ce,yt,Wt,Mt.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(De,ye,Ne,ot,Lt,Le,_e,Ce,yt,Mt.data):k.texSubImage3D(De,ye,Ne,ot,Lt,Le,_e,Ce,yt,Wt,Mt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Ne,ot,Le,_e,yt,Wt,Mt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Ne,ot,Mt.width,Mt.height,yt,Mt.data):k.texSubImage2D(k.TEXTURE_2D,ye,Ne,ot,Le,_e,yt,Wt,Mt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Jt),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,gt),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,li),xe.pixelStorei(k.UNPACK_SKIP_ROWS,$t),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Ls),ye===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&k.generateMipmap(De),xe.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&$e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$e.setTextureCube(w,0):w.isData3DTexture?$e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$e.setTexture2DArray(w,0):$e.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){Z=0,B=0,ae=null,xe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Er=1,ut=.52,_h=on/2,xh=ln/2,oc={spring:9348727,summer:8296805,autumn:11902055,winter:9346467},D0={spring:15119806,summer:7312488,autumn:13204299,winter:12963540},Jn=[{t:0,bg:new de(858150),fog:new de(1122355),seaDeep:new de(991025),seaShallow:new de(1982290),sunColor:new de(8168150),sunIntensity:.65,sunAz:-2.2,sunEl:.65,hemiSky:new de(2572131),hemiGround:new de(1318185),hemiIntensity:.55,windowGlow:2.9,lanternGlow:1,beamAlpha:.42,exposure:1.04},{t:.25,bg:new de(4940668),fog:new de(7109774),seaDeep:new de(2641506),seaShallow:new de(5015700),sunColor:new de(16763284),sunIntensity:1.65,sunAz:-1.1,sunEl:.44,hemiSky:new de(10467535),hemiGround:new de(5524292),hemiIntensity:.78,windowGlow:.65,lanternGlow:.35,beamAlpha:.14,exposure:1.06},{t:.5,bg:new de(3828347),fog:new de(4881290),seaDeep:new de(2974322),seaShallow:new de(6006957),sunColor:new de(16773592),sunIntensity:2.35,sunAz:-.68,sunEl:.68,hemiSky:new de(13492972),hemiGround:new de(8287586),hemiIntensity:.92,windowGlow:.12,lanternGlow:.08,beamAlpha:0,exposure:1.08},{t:.75,bg:new de(1451062),fog:new de(2634308),seaDeep:new de(1189432),seaShallow:new de(2577506),sunColor:new de(16749640),sunIntensity:1.52,sunAz:.92,sunEl:.3,hemiSky:new de(5396331),hemiGround:new de(2892317),hemiIntensity:.52,windowGlow:2.8,lanternGlow:.92,beamAlpha:.46,exposure:1.04},{t:.9,bg:new de(726307),fog:new de(990254),seaDeep:new de(727337),seaShallow:new de(1521482),sunColor:new de(7247052),sunIntensity:.44,sunAz:1.7,sunEl:.58,hemiSky:new de(1913682),hemiGround:new de(923170),hemiIntensity:.36,windowGlow:3.4,lanternGlow:1,beamAlpha:.56,exposure:1.02},{t:1,bg:new de(858150),fog:new de(1122355),seaDeep:new de(991025),seaShallow:new de(1982290),sunColor:new de(8168150),sunIntensity:.65,sunAz:4.08,sunEl:.65,hemiSky:new de(2572131),hemiGround:new de(1318185),hemiIntensity:.55,windowGlow:2.9,lanternGlow:1,beamAlpha:.42,exposure:1.04}];function It(s,e){return{x:(s-_h)*Er,z:(e-xh)*Er}}function I0(s,e){return{gx:Math.floor(s/Er+_h),gy:Math.floor(e/Er+xh)}}function k0(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"rgba(255, 240, 185, 1.0)"),t.addColorStop(.28,"rgba(255, 198, 102, 0.62)"),t.addColorStop(.65,"rgba(245, 152, 62, 0.16)"),t.addColorStop(1,"rgba(245, 152, 62, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new bo(s);return n.colorSpace=Zt,n}function U0(){const s=document.createElement("canvas");s.width=64,s.height=256;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255, 224, 140, 0.85)"),t.addColorStop(.28,"rgba(255, 198, 96, 0.42)"),t.addColorStop(.65,"rgba(255, 182, 82, 0.12)"),t.addColorStop(1,"rgba(255, 182, 82, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,256);const n=new bo(s);return n.colorSpace=Zt,n}function F0(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,60);t.addColorStop(0,"rgba(130, 218, 224, 0.55)"),t.addColorStop(.55,"rgba(84, 178, 188, 0.25)"),t.addColorStop(1,"rgba(84, 178, 188, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new bo(s);return n.colorSpace=Zt,n}function z0(s){const e=new Es(s),t=new Hc,n=new en(20,24,16),i=new ri({side:tn,uniforms:{},vertexShader:`
      varying vec3 vPos;
      void main() {
        vPos = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vPos;
      void main() {
        float h = vPos.y * 0.5 + 0.5;
        vec3 bot = vec3(0.14, 0.22, 0.30);
        vec3 mid = vec3(0.75, 0.72, 0.66);
        vec3 top = vec3(0.45, 0.65, 0.80);
        vec3 col = h < 0.5 ? mix(bot, mid, h * 2.0) : mix(mid, top, (h - 0.5) * 2.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `});t.add(new q(n,i));const r=e.fromScene(t,.04);return n.dispose(),i.dispose(),e.dispose(),r.texture}class O0{constructor(e,t,n){z(this,"webgl");z(this,"overlayCanvas");z(this,"octx");z(this,"scene");z(this,"camera");z(this,"sunLight");z(this,"fillLight");z(this,"hemiLight");z(this,"oceanMesh");z(this,"oceanMat");z(this,"oceanBaseY");z(this,"shallowMat");z(this,"glowTex");z(this,"waterGlowTex");z(this,"matLimestone");z(this,"matLimestoneWarm");z(this,"matCliffMid");z(this,"matCliffWet");z(this,"matSand");z(this,"matGrass");z(this,"matGrassAlt");z(this,"matRoad");z(this,"matRoadBorder");z(this,"matTerracotta");z(this,"matTerracottaRose");z(this,"matRoofSlate");z(this,"matRoofSage");z(this,"matRoofBurgundy");z(this,"matRoofCopper");z(this,"matWood");z(this,"matWoodDark");z(this,"matBrass");z(this,"matIron");z(this,"matSail");z(this,"matCrimson");z(this,"matCobalt");z(this,"matGlassDome");z(this,"matWaterPool");z(this,"matSakura");z(this,"matPine");z(this,"matPineDark");z(this,"matCitrusFruit");z(this,"matWindowGlow");z(this,"matLanternCore");z(this,"matFoam");z(this,"matBeam");z(this,"matHoverGood");z(this,"matHoverBad");z(this,"matSelectRing");z(this,"terrainGroup",new Dt);z(this,"pierGroup",new Dt);z(this,"decorGroup",new Dt);z(this,"buildingGroup",new Dt);z(this,"reclaimGroup",new Dt);z(this,"hoverGroup",new Dt);z(this,"dynamicGroup",new Dt);z(this,"weatherGroup",new Dt);z(this,"lanternHalos",[]);z(this,"lighthouseBeams",[]);z(this,"foamRings",[]);z(this,"swayTrees",[]);z(this,"buoyObjs",[]);z(this,"buildingNodes",new Map);z(this,"villagerNodes",new Map);z(this,"ferryObj");z(this,"rowboatObj");z(this,"clipperObj");z(this,"weatherMotes",[]);z(this,"viewW",1);z(this,"viewH",1);z(this,"dpr",1);z(this,"camX",0);z(this,"camY",1.1);z(this,"zoom",1.05);z(this,"targetOrbitAngle",Math.PI*.25);z(this,"orbitAngle",Math.PI*.25);z(this,"drawerShiftX",0);z(this,"targetDrawerShiftX",0);z(this,"animTime",0);z(this,"trauma",0);z(this,"worldDirty",!0);z(this,"lastTerrainSig","");z(this,"lastDecorSig","");z(this,"lastReclaimMode",!1);z(this,"lastSeason",null);z(this,"tool",{kind:"inspect"});z(this,"selectedBuildingId",null);z(this,"hoverTile",null);z(this,"lastHoverKey","");z(this,"smoothFerry",{x:8.5,y:13.5});z(this,"smoothRowboat",{x:14.5,y:12.5});z(this,"raycaster",new Fu);z(this,"groundPlane",new wn(new U(0,1,0),-ut));z(this,"waterPlane",new wn(new U(0,1,0),0));z(this,"activePointers",new Map);z(this,"pinchStartDist",0);z(this,"pinchStartZoom",1);z(this,"dragStart",null);z(this,"dragged",!1);z(this,"paintingRoad",!1);z(this,"lastPaintedTileKey","");z(this,"pops",[]);z(this,"reclaimLabelCoords",[]);var l;this.canvas=e,this.engine=t,this.callbacks=n,this.dpr=Math.min(window.devicePixelRatio||1,window.innerWidth<900?1.5:2),this.webgl=new N0({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.webgl.setPixelRatio(this.dpr),this.webgl.toneMapping=uo,this.webgl.toneMappingExposure=1.08,this.webgl.outputColorSpace=Zt,this.webgl.shadowMap.enabled=!0,this.webgl.shadowMap.type=mc,this.overlayCanvas=document.createElement("canvas"),this.overlayCanvas.id="maquette-overlay",this.overlayCanvas.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;",(l=this.canvas.parentElement)==null||l.insertBefore(this.overlayCanvas,this.canvas.nextSibling);const i=this.overlayCanvas.getContext("2d");if(!i)throw new Error("Overlay 2D context unavailable");this.octx=i,this.scene=new Hc,this.scene.background=new de(2043970),this.scene.fog=new Mr(2635848,.015),this.scene.environment=z0(this.webgl),this.camera=new Po(-10,10,6,-6,.1,140),this.hemiLight=new Du(8953525,3880238,.75),this.scene.add(this.hemiLight),this.sunLight=new Ul(16758904,1.9),this.sunLight.castShadow=!0;const r=window.innerWidth<900?1024:2048;this.sunLight.shadow.mapSize.set(r,r),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=55,this.sunLight.shadow.camera.left=-16,this.sunLight.shadow.camera.right=16,this.sunLight.shadow.camera.top=16,this.sunLight.shadow.camera.bottom=-16,this.sunLight.shadow.bias=-3e-4,this.sunLight.shadow.normalBias=.03,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.fillLight=new Ul(7182791,.35),this.fillLight.position.set(-14,10,-12),this.scene.add(this.fillLight),this.glowTex=k0(),this.waterGlowTex=F0(),this.matLimestone=new pt({color:15393490,roughness:.86,metalness:.02}),this.matLimestoneWarm=new pt({color:14273974,roughness:.88,metalness:.02}),this.matCliffMid=new pt({color:11576206,roughness:.92,metalness:.02}),this.matCliffWet=new pt({color:6053988,roughness:.58,metalness:.06}),this.matSand=new pt({color:14469794,roughness:.92,metalness:0}),this.matGrass=new pt({color:9348727,roughness:.92,metalness:0}),this.matGrassAlt=new pt({color:8822384,roughness:.92,metalness:0}),this.matRoad=new pt({color:14076595,roughness:.85,metalness:.02}),this.matRoadBorder=new pt({color:10391933,roughness:.9,metalness:.02}),this.matTerracotta=new pt({color:12872523,roughness:.78,metalness:.04}),this.matTerracottaRose=new pt({color:11956833,roughness:.8,metalness:.04}),this.matRoofSlate=new pt({color:4939635,roughness:.72,metalness:.14}),this.matRoofSage=new pt({color:7113845,roughness:.82,metalness:.04}),this.matRoofBurgundy=new pt({color:8077382,roughness:.78,metalness:.05}),this.matRoofCopper=new pt({color:5804423,roughness:.52,metalness:.35}),this.matWood=new pt({color:8740416,roughness:.84,metalness:.02}),this.matWoodDark=new pt({color:4929063,roughness:.88,metalness:.02}),this.matBrass=new pt({color:14070892,roughness:.34,metalness:.76}),this.matIron=new pt({color:2896957,roughness:.45,metalness:.65}),this.matSail=new pt({color:16052195,roughness:.76,metalness:.02,side:un}),this.matCrimson=new pt({color:12076606,roughness:.72,metalness:.05}),this.matCobalt=new pt({color:3892106,roughness:.74,metalness:.06}),this.matGlassDome=new pt({color:6206142,roughness:.18,metalness:.12,transparent:!0,opacity:.76,emissive:new de(2984862),emissiveIntensity:.35}),this.matWaterPool=new pt({color:5749188,roughness:.16,metalness:.1,emissive:new de(2919321),emissiveIntensity:.3}),this.matSakura=new pt({color:15119806,roughness:.88,metalness:0}),this.matPine=new pt({color:4811858,roughness:.88,metalness:0}),this.matPineDark=new pt({color:3559998,roughness:.9,metalness:0}),this.matCitrusFruit=new pt({color:14848566,roughness:.55,emissive:new de(8405520),emissiveIntensity:.25}),this.matWindowGlow=new pt({color:3550502,roughness:.25,metalness:.1,emissive:new de(16759127),emissiveIntensity:2}),this.matLanternCore=new pt({color:16770726,roughness:.2,emissive:new de(16760143),emissiveIntensity:2.8}),this.matFoam=new Mn({color:15135989,transparent:!0,opacity:.36,depthWrite:!1}),this.matBeam=new Mn({map:U0(),color:16765562,transparent:!0,opacity:.45,blending:fs,depthWrite:!1,side:un}),this.matHoverGood=new Mn({color:11196850,transparent:!0,opacity:.34,depthWrite:!1}),this.matHoverBad=new Mn({color:14248811,transparent:!0,opacity:.38,depthWrite:!1}),this.matSelectRing=new Mn({color:14991996,transparent:!0,opacity:.55,depthWrite:!1}),this.shallowMat=new Mn({map:this.waterGlowTex,transparent:!0,opacity:.65,depthWrite:!1});const a=new dn(88,88,64,64);a.rotateX(-Math.PI/2),this.oceanBaseY=new Float32Array(a.attributes.position.count);for(let c=0;c<this.oceanBaseY.length;c++)this.oceanBaseY[c]=a.attributes.position.getY(c);this.oceanMat=new pt({color:1849934,roughness:.32,metalness:.22,flatShading:!1}),this.oceanMesh=new q(a,this.oceanMat),this.oceanMesh.receiveShadow=!0,this.oceanMesh.position.y=0,this.scene.add(this.oceanMesh),this.scene.add(this.terrainGroup,this.pierGroup,this.decorGroup,this.buildingGroup,this.reclaimGroup,this.hoverGroup,this.dynamicGroup,this.weatherGroup),this.buildHarborPier(),this.ferryObj=this.buildFerryMesh(),this.rowboatObj=this.buildRowboatMesh(),this.clipperObj=this.buildClipperMesh(),this.clipperObj.visible=!1,this.dynamicGroup.add(this.ferryObj,this.rowboatObj,this.clipperObj);const o=this.engine.getOpenWaterMooringSpots();this.smoothFerry.x=o.ferry.x,this.smoothFerry.y=o.ferry.y,this.smoothRowboat.x=o.rowboat.x,this.smoothRowboat.y=o.rowboat.y,this.initWeatherMotes(),this.engine.subscribe(c=>{if((c.type==="state"||c.type==="built"||c.type==="reclaimed")&&(this.worldDirty=!0),c.type==="built"&&c.isBig)this.trauma=Math.min(1,this.trauma+.25);else if(c.type==="bubble"){const h=It(c.gx,c.gy);this.pops.push({wx:h.x,wy:ut+1.4,wz:h.z,text:`+${c.coins}G`,color:"#f0cf84",life:1.15})}else if(c.type==="harvest"){const h=It(c.gx,c.gy),d=c.item==="citrus"?"柑橘":c.item==="seafood"?"鲜渔":"花蜜";this.pops.push({wx:h.x,wy:ut+1.5,wz:h.z,text:`+${c.qty} ${d} · +${c.coins}G`,color:"#f2c97d",life:1.45})}}),this.resize(),this.centerIsland(),window.addEventListener("resize",()=>this.resize()),this.bindInputs()}addGlowHalo(e,t,n,i,r=1.15){const a=new io({map:this.glowTex,color:16762475,transparent:!0,opacity:.75,blending:fs,depthWrite:!1}),o=new xl(a);return o.position.set(t,n,i),o.scale.set(r,r,1),e.add(o),this.lanternHalos.push({sprite:o,baseScale:r,phase:Math.random()*6.28}),o}initWeatherMotes(){const e=new dn(.11,.065);for(let t=0;t<34;t++){const n=new Mn({color:16047328,transparent:!0,opacity:.72,side:un,depthWrite:!1}),i=new q(e,n);i.position.set((Math.random()-.5)*20,.8+Math.random()*6.5,(Math.random()-.5)*20),this.weatherGroup.add(i),this.weatherMotes.push({mesh:i,vx:.35+Math.random()*.45,vy:-(.35+Math.random()*.45),vz:.2+Math.random()*.3,spin:1.2+Math.random()*1.8,phase:Math.random()*6.28})}}resize(){const e=this.canvas.getBoundingClientRect();this.viewW=Math.max(320,Math.floor(e.width||window.innerWidth)),this.viewH=Math.max(240,Math.floor(e.height||window.innerHeight)),this.dpr=Math.min(window.devicePixelRatio||1,this.viewW<900?1.5:2),this.webgl.setPixelRatio(this.dpr),this.webgl.setSize(this.viewW,this.viewH,!1),this.overlayCanvas.width=Math.floor(this.viewW*this.dpr),this.overlayCanvas.height=Math.floor(this.viewH*this.dpr),this.octx.setTransform(this.dpr,0,0,this.dpr,0,0),this.updateCamera()}updateCamera(){const e=this.viewW/Math.max(1,this.viewH),t=(this.viewW<900?11.4:12.6)/this.zoom,n=t*e;this.camera.left=-n/2,this.camera.right=n/2,this.camera.top=t/2,this.camera.bottom=-t/2,this.camera.updateProjectionMatrix();const i=n/Math.max(1,this.viewW),r=-this.drawerShiftX*i,a=Math.cos(this.orbitAngle),o=-Math.sin(this.orbitAngle),l=this.camX+a*r,c=this.camY+o*r,h=26,d=.615,u=Math.cos(d)*h,f=this.trauma*this.trauma*.14,m=f>.005?Math.sin(this.animTime*42)*f:0,x=f>.005?Math.cos(this.animTime*37)*f:0;this.camera.position.set(l+Math.sin(this.orbitAngle)*u+m,ut+Math.sin(d)*h,c+Math.cos(this.orbitAngle)*u+x),this.camera.lookAt(l,ut,c)}setDrawerOpen(e){const t=this.viewW<900?150:185;this.targetDrawerShiftX=e?-t:0}setTool(e){this.tool=e,this.lastHoverKey="",e.kind!=="inspect"&&(this.selectedBuildingId=null),this.rebuildHoverMesh(),this.worldDirty=!0}getTool(){return this.tool}zoomBy(e){this.zoom=Math.max(.62,Math.min(2.35,Number((this.zoom+e).toFixed(2)))),this.updateCamera()}zoomIn(){this.zoomBy(.18)}zoomOut(){this.zoomBy(-.18)}recenter(){this.targetOrbitAngle=Math.PI*.25,this.centerIsland()}setSelectedBuilding(e){this.selectedBuildingId=e,this.worldDirty=!0}setSelectedVillager(e){}rotateView(e=1){this.targetOrbitAngle+=e*(Math.PI/4)}centerIsland(){const e=It(9.2,8.5);this.camX=e.x,this.camY=e.z,this.zoom=this.viewW<900?.92:1.06,this.updateCamera()}tileToScreen(e,t){const n=It(e+.5,t+.5);return this.project3D(n.x,ut,n.z)}project3D(e,t,n){const i=new U(e,t,n).project(this.camera);return{sx:(i.x*.5+.5)*this.viewW,sy:(-i.y*.5+.5)*this.viewH}}screenToTile(e,t){const n=this.canvas.getBoundingClientRect(),i=(e-n.left)/Math.max(1,n.width)*2-1,r=-((t-n.top)/Math.max(1,n.height))*2+1;this.raycaster.setFromCamera(new ce(i,r),this.camera);const a=this.tool.kind==="reclaim"?this.waterPlane:this.groundPlane,o=new U;if(!this.raycaster.ray.intersectPlane(a,o))return null;const l=I0(o.x,o.z);return l.gx<0||l.gx>=on||l.gy<0||l.gy>=ln?null:l}bindInputs(){this.canvas.addEventListener("pointerdown",t=>{if(!(t.button!==0&&t.pointerType==="mouse")){if(this.canvas.setPointerCapture(t.pointerId),this.activePointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.activePointers.size===2){const n=[...this.activePointers.values()];this.pinchStartDist=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y),this.pinchStartZoom=this.zoom,this.dragStart=null,this.paintingRoad=!1;return}if(this.tool.kind==="decor"&&this.tool.decorId!=="erase"){const n=this.screenToTile(t.clientX,t.clientY);if(n&&this.engine.isLand(n.gx,n.gy)){this.paintingRoad=!0,this.lastPaintedTileKey="",this.dragStart=null,this.dragged=!0,this.tryPaintDecorAt(n.gx,n.gy);return}}this.dragStart={x:t.clientX,y:t.clientY,camX:this.camX,camY:this.camY},this.dragged=!1}}),this.canvas.addEventListener("pointermove",t=>{const n=this.screenToTile(t.clientX,t.clientY);this.hoverTile=n;const i=n?`${n.gx},${n.gy},${this.tool.kind}`:"";if(i!==this.lastHoverKey&&(this.lastHoverKey=i,this.rebuildHoverMesh()),this.activePointers.has(t.pointerId)&&this.activePointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.paintingRoad&&this.activePointers.size===1){n&&this.tryPaintDecorAt(n.gx,n.gy);return}if(this.activePointers.size===2&&this.pinchStartDist>10){const r=[...this.activePointers.values()],a=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y);this.zoom=Math.max(.62,Math.min(2.35,this.pinchStartZoom*(a/this.pinchStartDist))),this.updateCamera(),this.dragged=!0;return}if(this.dragStart&&this.activePointers.size===1){const r=t.clientX-this.dragStart.x,a=t.clientY-this.dragStart.y;if(Math.hypot(r,a)>6&&(this.dragged=!0),this.dragged){const o=this.viewW/Math.max(1,this.viewH),l=(this.viewW<900?11.4:12.6)/this.zoom,h=l*o/Math.max(1,this.viewW),d=l/Math.max(1,this.viewH),u=Math.cos(this.orbitAngle),f=-Math.sin(this.orbitAngle),m=-Math.sin(this.orbitAngle),x=-Math.cos(this.orbitAngle),p=1/Math.sin(.615);this.camX=this.dragStart.camX-r*h*u+a*d*p*m,this.camY=this.dragStart.camY-r*h*f+a*d*p*x,this.updateCamera()}}});const e=t=>{this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId);const n=this.paintingRoad,i=this.dragged;this.activePointers.delete(t.pointerId),this.activePointers.size<2&&(this.pinchStartDist=0),this.activePointers.size===0&&(this.dragStart=null,this.paintingRoad=!1,this.lastPaintedTileKey=""),!i&&!n&&t.type==="pointerup"&&this.handleClick(t.clientX,t.clientY)};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),this.canvas.addEventListener("wheel",t=>{t.preventDefault();const n=t.deltaY>0?-.12:.12;this.zoomBy(n)},{passive:!1})}tryPaintDecorAt(e,t){var r,a;if(this.tool.kind!=="decor"||this.tool.decorId==="erase")return;const n=`${e},${t}`;if(n===this.lastPaintedTileKey||(this.lastPaintedTileKey=n,this.engine.decors[n]===this.tool.decorId))return;this.engine.paintDecor(this.tool.decorId,e,t).ok&&(this.worldDirty=!0,(a=(r=this.callbacks).onActionDone)==null||a.call(r,"decor"))}handleClick(e,t){var c,h,d,u,f,m,x,p,g,_;const n=this.screenToTile(e,t);if(!n){this.selectedBuildingId=null,this.callbacks.onSelectBuilding(null),this.callbacks.onSelectVillager(null);return}const{gx:i,gy:r}=n;if(this.tool.kind==="build"){this.engine.placeBuilding(this.tool.buildingId,i,r).ok&&(this.tool={kind:"inspect"},this.rebuildHoverMesh(),this.worldDirty=!0,(h=(c=this.callbacks).onActionDone)==null||h.call(c,"build"));return}if(this.tool.kind==="move"){this.engine.moveBuilding(this.tool.buildingId,i,r).ok&&(this.tool={kind:"inspect"},this.rebuildHoverMesh(),this.worldDirty=!0,(u=(d=this.callbacks).onActionDone)==null||u.call(d,"move"));return}if(this.tool.kind==="decor"){this.engine.paintDecor(this.tool.decorId,i,r).ok&&(this.worldDirty=!0,(m=(f=this.callbacks).onActionDone)==null||m.call(f,"decor"));return}if(this.tool.kind==="reclaim"){this.engine.reclaimTile(i,r).ok&&(this.worldDirty=!0,(p=(x=this.callbacks).onActionDone)==null||p.call(x,"reclaim"));return}const a=this.engine.getBuildingAt(i,r);if(a){a.bubbleCoins>0&&this.engine.harvestBubble(a.id).ok&&((_=(g=this.callbacks).onActionDone)==null||_.call(g,"bubble")),this.selectedBuildingId=a.id,this.callbacks.onSelectVillager(null),this.callbacks.onSelectBuilding(a),this.worldDirty=!0;return}let o=null,l=1.1;for(const E of this.engine.villagers){const S=Math.hypot(E.x-(i+.5),E.y-(r+.5));S<l&&(l=S,o=E)}if(o){this.selectedBuildingId=null,this.callbacks.onSelectBuilding(null),this.callbacks.onSelectVillager(o);return}this.selectedBuildingId=null,this.callbacks.onSelectBuilding(null),this.callbacks.onSelectVillager(null),this.worldDirty=!0}buildHarborPier(){this.pierGroup.clear();const e=It(8.5,12.5),t=It(9.5,12.5),n=new ze(2.02,.14,.96),i=new q(n,this.matWood);i.position.set((e.x+t.x)/2,ut-.08,e.z),i.castShadow=!0,i.receiveShadow=!0,this.pierGroup.add(i);const r=new ze(2.04,.05,.07);for(const f of[-.46,.46]){const m=new q(r,this.matWoodDark);m.position.set((e.x+t.x)/2,ut+.01,e.z+f),this.pierGroup.add(m)}const a=new mt(.055,.065,.72,8),o=new mt(.05,.055,.14,8);for(const f of[e.x-.42,(e.x+t.x)/2,t.x+.42]){for(const x of[e.z-.36,e.z+.36]){const p=new q(a,this.matWoodDark);p.position.set(f,ut-.38,x),p.castShadow=!0,this.pierGroup.add(p)}const m=new q(o,this.matIron);m.position.set(f,ut+.06,e.z+.36),this.pierGroup.add(m)}const l=(e.x+t.x)/2,c=e.z-.05,h=new ze(.09,.88,.09);for(const f of[-.48,.48]){const m=new q(h,this.matWoodDark);m.position.set(l+f,ut+.44,c),m.castShadow=!0,this.pierGroup.add(m);const x=new q(new mt(.055,.045,.12,6),this.matLanternCore);x.position.set(l+f*.78,ut+.64,c+.06),this.pierGroup.add(x);const p=new q(new bn(.08,.06,6),this.matIron);p.position.set(l+f*.78,ut+.73,c+.06),this.pierGroup.add(p),this.addGlowHalo(this.pierGroup,l+f*.78,ut+.64,c+.06,.95)}const d=new q(new ze(1.26,.09,.18),this.matWoodDark);d.position.set(l,ut+.88,c),d.castShadow=!0,this.pierGroup.add(d);const u=new q(new ze(1.36,.08,.28),this.matRoofSlate);u.position.set(l,ut+.96,c),u.castShadow=!0,this.pierGroup.add(u)}buildFerryMesh(){const e=new Dt,t=new q(new ze(.56,.18,1.05),this.matWood);t.position.y=.08,t.castShadow=!0,e.add(t);const n=new q(new bn(.32,.36,4),this.matWood);n.rotation.x=Math.PI/2,n.rotation.y=Math.PI/4,n.scale.set(1.2,1,.42),n.position.set(0,.09,.68),e.add(n);const i=new q(new ze(.6,.05,1.08),this.matCobalt);i.position.y=.18,e.add(i);const r=new q(new ze(.4,.28,.48),this.matLimestone);r.position.set(0,.32,-.05),r.castShadow=!0,e.add(r);const a=new q(new ze(.46,.05,.54),this.matCrimson);a.position.set(0,.48,-.05),e.add(a);const o=new q(new ze(.42,.1,.32),this.matWindowGlow);o.position.set(0,.35,-.02),e.add(o);const l=new q(new mt(.02,.025,.45,6),this.matWoodDark);l.position.set(0,.68,-.05),e.add(l);const c=new q(new en(.04,8,8),this.matLanternCore);c.position.set(0,.9,-.05),e.add(c),this.addGlowHalo(e,0,.9,-.05,.85);const h=new q(new Gi(.42,.56,20),this.matFoam);return h.rotation.x=-Math.PI/2,h.scale.set(.85,1.45,1),h.position.y=.02,e.add(h),e.rotation.y=Math.PI*.25,e}buildRowboatMesh(){const e=new Dt,t=new q(new ze(.32,.1,.62),this.matWood);t.position.y=.05,t.castShadow=!0,e.add(t);const n=new q(new ze(.28,.03,.12),this.matLimestoneWarm);n.position.y=.1,e.add(n);const i=new q(new mt(.015,.018,.68,6),this.matWoodDark);i.position.set(0,.38,.02),e.add(i);const r=new wr;r.moveTo(0,0),r.lineTo(.42,.04),r.lineTo(0,.6),r.closePath();const a=new q(new Ao(r),this.matSail);a.position.set(0,.14,.02),a.rotation.y=Math.PI/2,a.castShadow=!0,e.add(a);const o=new q(new Gi(.24,.34,16),this.matFoam);return o.rotation.x=-Math.PI/2,o.scale.set(.8,1.5,1),o.position.y=.02,e.add(o),e.rotation.y=-Math.PI*.32,e}buildClipperMesh(){const e=new Dt,t=new q(new ze(.62,.24,1.55),this.matWoodDark);t.position.y=.1,t.castShadow=!0,e.add(t);const n=new q(new ze(.65,.05,1.58),this.matBrass);n.position.y=.18,e.add(n);for(const r of[-.35,.28]){const a=new q(new mt(.022,.03,1.25,6),this.matWood);a.position.set(0,.72,r),e.add(a);const o=new q(new dn(.62,.84),this.matSail);o.position.set(0,.76,r+.06),o.castShadow=!0,e.add(o)}const i=new q(new en(.05,8,8),this.matLanternCore);return i.position.set(0,.42,-.78),e.add(i),this.addGlowHalo(e,0,.42,-.78,1),e.rotation.y=Math.PI*.42,e}buildPitchedRoof(e,t,n,i,r=!1){const a=new wr,o=r?e:n,l=r?n:e;a.moveTo(-o/2,0),a.lineTo(0,t),a.lineTo(o/2,0),a.closePath();const c=new Co(a,{depth:l,bevelEnabled:!1});c.translate(0,0,-l/2),r||c.rotateY(Math.PI/2);const h=new q(c,i);return h.castShadow=!0,h.receiveShadow=!0,h}addWindowStrip(e,t,n,i,r,a,o){const l=new q(new ze(r+.04,a+.04,o+.04),this.matWoodDark);l.position.set(t,n,i),e.add(l);const c=r<o?r+.065:r,h=o<r?o+.065:o,d=new q(new ze(c,a,h),this.matWindowGlow);d.position.set(t,n,i),e.add(d)}buildMaquetteBuilding(e){const t=new Dt,n=e.level,i=e.signatureGrade==="gold",r=new q(new ze(1.78,.14,1.78),this.matLimestoneWarm);if(r.position.y=.07,r.castShadow=!0,r.receiveShadow=!0,t.add(r),i){const o=new q(new ze(1.82,.035,1.82),this.matBrass);o.position.y=.135,t.add(o)}const a=(n-1)*.14;if(e.type==="cafe"){const o=new q(new ze(1.36,.82+a,1.18),this.matLimestone);o.position.set(-.08,.55+a/2,-.14),o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=new q(new ze(1.44,.08,1.26),this.matLimestoneWarm);l.position.set(-.08,.98+a,-.14),l.castShadow=!0,t.add(l);const c=new q(new ze(1.26,.06,.52),this.matCobalt);c.position.set(-.04,.66,.58),c.rotation.x=.28,c.castShadow=!0,t.add(c);for(const h of[-.36,0,.36]){const d=new q(new ze(.18,.065,.53),this.matSail);d.position.set(-.04+h,.662,.58),d.rotation.x=.28,t.add(d)}this.addWindowStrip(t,-.08,.44,.45,.84,.36,.04),this.addWindowStrip(t,.6,.44,-.14,.04,.36,.66);for(const h of[-.36,.24]){const d=new q(new mt(.13,.11,.16,10),this.matWood);d.position.set(h,.22,.64),d.castShadow=!0,t.add(d)}this.addGlowHalo(t,-.04,.5,.58,1.05)}else if(e.type==="bakery"){const o=new q(new ze(1.38,.78+a,1.28),this.matLimestone);o.position.set(0,.53+a/2,-.04),o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=this.buildPitchedRoof(1.52,.54,1.44,this.matTerracotta,!1);l.position.set(0,.92+a,-.04),t.add(l);const c=new q(new mt(.14,.19,.68,8),this.matCliffMid);c.position.set(.36,1.24+a,-.26),c.castShadow=!0,t.add(c),this.addWindowStrip(t,-.22,.46,.6,.52,.32,.04),this.addWindowStrip(t,.69,.46,-.04,.04,.3,.58);const h=new q(new ze(.28,.42,.06),this.matWood);h.position.set(.34,.35,.6),t.add(h),this.addGlowHalo(t,.1,.48,.68,.95)}else if(e.type==="orchard"){const o=new q(new ze(1.02,.68+a*.7,.92),this.matLimestone);o.position.set(-.26,.48+a*.35,-.28),o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=this.buildPitchedRoof(1.14,.44,1.04,this.matRoofSage,!0);l.position.set(-.26,.82+a*.7,-.28),t.add(l),this.addWindowStrip(t,-.26,.45,.18,.32,.24,.04);for(const[c,h,d]of[[.44,-.26,1],[.42,.42,.92],[-.36,.48,.84]]){const u=new q(new mt(.045,.06,.34,7),this.matWoodDark);u.position.set(c,.3,h),t.add(u);const f=new q(new ps(.28*d,1),this.matPine);f.position.set(c,.58*d+.08,h),f.castShadow=!0,t.add(f);for(const[m,x,p]of[[.14,.04,.14],[-.12,.1,.15],[.05,-.06,.2]]){const g=new q(new en(.045,6,6),this.matCitrusFruit);g.position.set(c+m*d,.58*d+.08+x,h+p*d),t.add(g)}}}else if(e.type==="inn"){const o=new q(new ze(1.32,1.08+a,1.2),this.matLimestone);o.position.set(0,.68+a/2,-.06),o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=this.buildPitchedRoof(1.46,.52,1.36,this.matTerracottaRose,!1);l.position.set(0,1.22+a,-.06),t.add(l);const c=new q(new ze(.36,.3,.34),this.matLimestone);c.position.set(0,1.36+a,.28),t.add(c),this.addWindowStrip(t,0,1.36+a,.45,.22,.18,.04);const h=new q(new ze(.76,.06,.28),this.matWood);h.position.set(0,.72,.64),h.castShadow=!0,t.add(h),this.addWindowStrip(t,-.34,.44,.54,.24,.28,.04),this.addWindowStrip(t,.34,.44,.54,.24,.28,.04),this.addWindowStrip(t,0,.92,.54,.42,.26,.04),this.addWindowStrip(t,.66,.78,-.06,.04,.26,.48),this.addGlowHalo(t,0,.76,.64,1.05)}else if(e.type==="fishery"){const o=new q(new ze(1.74,.12,1.74),this.matWood);o.position.y=.18,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const l=new q(new ze(1.18,.72+a*.8,1.04),this.matLimestoneWarm);l.position.set(.08,.6+a*.4,-.18),l.castShadow=!0,t.add(l);const c=this.buildPitchedRoof(1.32,.46,1.18,this.matRoofSlate,!0);c.position.set(.08,.96+a*.8,-.18),t.add(c),this.addWindowStrip(t,.08,.56,.34,.44,.26,.04);const h=new q(new mt(.035,.04,.84,6),this.matWoodDark);h.position.set(-.56,.62,.52),t.add(h);const d=new q(new en(.055,8,8),this.matLanternCore);d.position.set(-.46,.92,.52),t.add(d),this.addGlowHalo(t,-.46,.92,.52,1.05)}else if(e.type==="bistro"){const o=new q(new ze(1.44,.86+a,1.26),this.matLimestoneWarm);o.position.set(0,.57+a/2,-.05),o.castShadow=!0,t.add(o);const l=this.buildPitchedRoof(1.58,.54,1.4,this.matRoofBurgundy,!1);l.position.set(0,1+a,-.05),t.add(l);const c=new q(new ze(.28,.66,.28),this.matCliffMid);c.position.set(-.44,1.28+a,-.24),c.castShadow=!0,t.add(c),this.addWindowStrip(t,-.26,.5,.58,.46,.32,.04),this.addWindowStrip(t,.36,.5,.58,.38,.32,.04),this.addWindowStrip(t,.72,.5,-.05,.04,.32,.64),this.addGlowHalo(t,.05,.52,.68,1.15)}else if(e.type==="lighthouse"){const o=new q(new mt(.56,.66,.44,8),this.matLimestoneWarm);o.position.y=.36,o.castShadow=!0,t.add(o);const l=new q(new mt(.28,.44,1.75+a,16),this.matLimestone);l.position.y=1.38+a/2,l.castShadow=!0,t.add(l);const c=new q(new mt(.32,.36,.34,16),this.matCrimson);c.position.y=1.56+a*.5,t.add(c);const h=new q(new mt(.4,.34,.08,16),this.matIron);h.position.y=2.26+a,t.add(h);const d=new q(new mt(.23,.23,.32,12),this.matLanternCore);d.position.y=2.46+a,t.add(d);const u=new q(new bn(.29,.26,12),this.matRoofCopper);u.position.y=2.74+a,u.castShadow=!0,t.add(u),this.addGlowHalo(t,0,2.48+a,0,1.75);const f=new Dt;f.position.set(0,2.46+a,0);const m=new bn(1.15,7.2,18,1,!0);m.translate(0,-3.6,0),m.rotateZ(Math.PI/2);const x=new q(m,this.matBeam),p=new q(m,this.matBeam);p.rotation.y=Math.PI,f.add(x,p),t.add(f),this.lighthouseBeams.push(f)}else if(e.type==="arcade"){const o=new q(new mt(.74,.78,.78+a,8),this.matLimestone);o.position.y=.53+a/2,o.castShadow=!0,t.add(o);const l=new q(new bn(.88,.58,8),this.matRoofCopper);l.position.y=1.2+a,l.castShadow=!0,t.add(l);const c=new q(new en(.09,10,10),this.matBrass);c.position.y=1.54+a,t.add(c);const h=new q(new mt(.77,.77,.26,8),this.matWindowGlow);h.position.y=.58,t.add(h),this.addGlowHalo(t,0,.85,0,1.25)}else if(e.type==="night_market"){for(const[c,h]of[[-.68,-.62],[.68,-.62],[-.68,.62],[.68,.62]]){const d=new q(new ze(.09,.96+a*.6,.09),this.matWoodDark);d.position.set(c,.62+a*.3,h),d.castShadow=!0,t.add(d)}const o=this.buildPitchedRoof(1.64,.42,1.48,this.matCrimson,!1);o.position.set(0,1.06+a*.6,0),t.add(o);const l=this.buildPitchedRoof(.68,.43,1.5,this.matSail,!1);l.position.set(0,1.065+a*.6,0),t.add(l);for(const c of[-.4,.4]){const h=new q(new ze(.46,.28,.96),this.matWood);h.position.set(c,.28,0),h.castShadow=!0,t.add(h)}for(const c of[-.52,-.18,.18,.52]){const h=new q(new en(.075,8,8),this.matLanternCore);h.position.set(c,.92+a*.5,.64),t.add(h)}this.addGlowHalo(t,0,.88,.52,1.55)}else if(e.type==="onsen"){const o=new q(new ze(1.36,.72+a*.8,.82),this.matLimestoneWarm);o.position.set(0,.5+a*.4,-.34),o.castShadow=!0,t.add(o);const l=this.buildPitchedRoof(1.56,.42,1.02,this.matRoofSlate,!1);l.position.set(0,.86+a*.8,-.34),t.add(l),this.addWindowStrip(t,0,.48,.08,.78,.34,.04);const c=new q(new ze(1.26,.16,.72),this.matCliffMid);c.position.set(0,.2,.44),t.add(c);const h=new q(new ze(1.06,.12,.54),this.matWaterPool);h.position.set(0,.23,.44),t.add(h),this.addGlowHalo(t,0,.5,.18,1.15)}else if(e.type==="aquarium"){const o=new q(new ze(1.52,.52+a*.6,1.52),this.matLimestone);o.position.y=.4+a*.3,o.castShadow=!0,t.add(o);const l=new q(new en(.68,20,14,0,Math.PI*2,0,Math.PI/2),this.matGlassDome);l.position.y=.64+a*.6,l.castShadow=!0,t.add(l);for(let c=0;c<4;c++){const h=new q(new Ro(.685,.02,6,20,Math.PI),this.matLimestone);h.position.y=.64+a*.6,h.rotation.y=c*Math.PI/4,t.add(h)}this.addWindowStrip(t,0,.42,.76,.92,.28,.04),this.addWindowStrip(t,.76,.42,0,.04,.28,.92),this.addGlowHalo(t,0,.9,0,1.35)}else{const o=new q(new ze(1.56,.78+a,1.56),this.matLimestone);o.position.y=.53+a/2,o.castShadow=!0,t.add(o);const l=new q(new ze(1.64,.08,1.64),this.matLimestoneWarm);l.position.y=.94+a,t.add(l);const c=new q(new mt(.54,.58,.24,16),this.matLimestoneWarm);c.position.y=1.08+a,t.add(c);const h=new q(new en(.54,20,12,0,Math.PI*2,0,Math.PI/2),this.matRoofCopper);h.position.y=1.2+a,h.castShadow=!0,t.add(h);const d=new q(new bn(.08,.34,8),this.matBrass);d.position.y=1.88+a,t.add(d),this.addWindowStrip(t,0,.48,.78,1.05,.36,.04),this.addWindowStrip(t,.78,.48,0,.04,.36,1.05),this.addGlowHalo(t,0,.65,.65,1.35)}if(e.id===this.selectedBuildingId){const o=new q(new Gi(1.12,1.26,4),this.matSelectRing);o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/4,o.position.y=.025,t.add(o)}return t}buildDecorMesh(e,t,n){if(e==="cobble_road")return null;const i=new Dt;if(e==="sakura_tree"){const r=new q(new mt(.055,.085,.56,7),this.matWoodDark);r.position.y=.28,r.castShadow=!0,i.add(r);for(const[a,o,l,c]of[[0,.72,0,.36],[-.22,.62,.12,.25],[.22,.64,-.08,.26]]){const h=new q(new ps(c,1),this.matSakura);h.position.set(a,o,l),h.castShadow=!0,i.add(h)}this.swayTrees.push({obj:i,phase:t*1.7+n*.9})}else if(e==="pine_tree"){for(const[r,a,o,l,c]of[[0,0,1.05,.24,this.matPine],[-.22,.16,.78,.18,this.matPineDark],[.2,-.14,.84,.19,this.matPine]]){const h=new q(new mt(.035,.05,.24,6),this.matWoodDark);h.position.set(r,.12,a),i.add(h);const d=new q(new bn(l,o,8),c);d.position.set(r,.2+o/2,a),d.castShadow=!0,i.add(d)}this.swayTrees.push({obj:i,phase:t*1.1+n*2.1})}else if(e==="flower_bed"){const r=new q(new ze(.68,.16,.68),this.matLimestoneWarm);r.position.y=.08,r.castShadow=!0,r.receiveShadow=!0,i.add(r);const a=new q(new ze(.56,.14,.56),this.matPine);a.position.y=.18,i.add(a);const o=[this.matSakura,this.matCitrusFruit,this.matSail];for(let l=0;l<6;l++){const c=l/6*Math.PI*2,h=new q(new en(.07,6,6),o[l%3]);h.position.set(Math.cos(c)*.18,.27,Math.sin(c)*.18),i.add(h)}}else if(e==="fountain"){const r=new q(new mt(.42,.44,.18,8),this.matLimestone);r.position.y=.09,r.castShadow=!0,r.receiveShadow=!0,i.add(r);const a=new q(new mt(.34,.34,.05,8),this.matWaterPool);a.position.y=.17,i.add(a);const o=new q(new mt(.08,.11,.36,8),this.matLimestoneWarm);o.position.y=.28,i.add(o);const l=new q(new en(.08,8,8),this.matFoam);l.position.y=.52,i.add(l)}else if(e==="harbor_lamp"){const r=new q(new ze(.22,.18,.22),this.matLimestoneWarm);r.position.y=.09,r.castShadow=!0,i.add(r);const a=new q(new mt(.025,.038,.72,8),this.matIron);a.position.y=.52,a.castShadow=!0,i.add(a);const o=new q(new mt(.075,.055,.16,6),this.matLanternCore);o.position.y=.92,i.add(o);const l=new q(new bn(.11,.08,6),this.matIron);l.position.y=1.04,i.add(l),this.addGlowHalo(i,0,.92,0,1.38)}else if(e==="sea_fence"){const r=new q(new ze(.84,.1,.22),this.matLimestoneWarm);r.position.y=.05,r.castShadow=!0,i.add(r);for(const c of[-.34,.34]){const h=new q(new ze(.16,.36,.24),this.matLimestone);h.position.set(c,.2,0),h.castShadow=!0,i.add(h)}for(const c of[-.12,.12]){const h=new q(new mt(.04,.05,.24,6),this.matLimestoneWarm);h.position.set(c,.2,0),i.add(h)}const a=new q(new ze(.86,.055,.18),this.matWood);a.position.y=.36,a.castShadow=!0,i.add(a);const o=!this.engine.isLand(t-1,n)||!this.engine.isLand(t+1,n),l=!this.engine.isLand(t,n-1)||!this.engine.isLand(t,n+1);o&&!l&&(i.rotation.y=Math.PI/2)}return i}syncWorld(){const e=this.engine.getSeason().id;e!==this.lastSeason&&(this.lastSeason=e,this.matGrass.color.setHex(oc[e]),this.matGrassAlt.color.setHex(oc[e]).offsetHSL(0,0,-.022),this.matSakura.color.setHex(D0[e]));let t=`${this.engine.seawallLevel}:`;for(let a=0;a<ln;a++)for(let o=0;o<on;o++)t+=this.engine.land[a][o]?"1":"0";const i=Object.keys(this.engine.decors).sort().map(a=>`${a}=${this.engine.decors[a]}`).join("|");(t!==this.lastTerrainSig||i!==this.lastDecorSig)&&(this.lastTerrainSig=t,this.lastDecorSig=i,this.rebuildTerrainAndDecors());const r=this.tool.kind==="reclaim";(r!==this.lastReclaimMode||this.worldDirty)&&(this.lastReclaimMode=r,this.rebuildReclaimOverlay()),this.syncBuildings(),this.syncVillagers(),this.worldDirty=!1}rebuildTerrainAndDecors(){this.terrainGroup.clear(),this.decorGroup.clear(),this.foamRings.length=0,this.swayTrees.length=0,this.lanternHalos.length=0,this.lighthouseBeams.length=0,this.buildHarborPier();const e=new ze(.995,.14,.995),t=new ze(.97,.28,.97),n=new ze(1.03,.16,1.03),i=new ze(.98,.04,.12),r=new ze(.46,.035,.46),a=new ze(.42,.032,.3),o=new ps(.24,1),l=new dn(2.8,2.8);l.rotateX(-Math.PI/2);const c=(h,d)=>{if((h===8||h===9)&&d===12)return!0;const u=this.engine.decors[this.engine.tileKey(h,d)];return u==="cobble_road"||u==="fountain"?!0:!!this.engine.getBuildingAt(h,d)};for(let h=0;h<ln;h++)for(let d=0;d<on;d++){if(!this.engine.land[h][d])continue;const u=It(d+.5,h+.5),f=!this.engine.isLand(d,h-1),m=!this.engine.isLand(d,h+1),x=!this.engine.isLand(d+1,h),p=!this.engine.isLand(d-1,h),g=f||m||x||p;if(g){const v=new q(l,this.shallowMat);v.position.set(u.x,.012,u.z),this.terrainGroup.add(v)}const _=new q(n,this.matCliffWet);_.position.set(u.x,.08,u.z),_.receiveShadow=!0,this.terrainGroup.add(_);const E=new q(t,this.engine.seawallLevel>=1?this.matLimestoneWarm:this.matCliffMid);E.position.set(u.x,.28,u.z),E.castShadow=!0,E.receiveShadow=!0,this.terrainGroup.add(E);const S=new q(e,(d+h)%2===0?this.matGrass:this.matGrassAlt);if(S.position.set(u.x,ut-.06,u.z),S.castShadow=!0,S.receiveShadow=!0,this.terrainGroup.add(S),m){const v=new q(i,this.matSand);v.position.set(u.x,ut+.005,u.z+.45),this.terrainGroup.add(v)}if(f){const v=new q(i,this.matSand);v.position.set(u.x,ut+.005,u.z-.45),this.terrainGroup.add(v)}if(x){const v=new q(i,this.matSand);v.rotation.y=Math.PI/2,v.position.set(u.x+.45,ut+.005,u.z),this.terrainGroup.add(v)}if(p){const v=new q(i,this.matSand);v.rotation.y=Math.PI/2,v.position.set(u.x-.45,ut+.005,u.z),this.terrainGroup.add(v)}const C=(d*17+h*31)%11;if(m&&(x||p)||g&&C===2){const v=x?.56:p?-.56:0,b=m?.56:f?-.56:0,L=new q(o,this.matLimestoneWarm);L.scale.set(1.2,.58,.95),L.position.set(u.x+v,.08,u.z+b),L.rotation.y=C*.7,L.castShadow=!0,this.terrainGroup.add(L);const R=new q(new Gi(.24,.34,14),this.matFoam);R.rotation.x=-Math.PI/2,R.position.set(u.x+v,.02,u.z+b),this.terrainGroup.add(R),this.foamRings.push({mesh:R,phase:d*.9+h*1.3})}const T=this.engine.decors[this.engine.tileKey(d,h)];if(T==="cobble_road"){const v=new q(r,this.matRoad);if(v.position.set(u.x,ut+.015,u.z),v.receiveShadow=!0,this.terrainGroup.add(v),c(d,h-1)){const b=new q(a,this.matRoad);b.position.set(u.x,ut+.014,u.z-.35),b.receiveShadow=!0,this.terrainGroup.add(b)}if(c(d,h+1)){const b=new q(a,this.matRoad);b.position.set(u.x,ut+.014,u.z+.35),b.receiveShadow=!0,this.terrainGroup.add(b)}if(c(d+1,h)){const b=new q(a,this.matRoad);b.rotation.y=Math.PI/2,b.position.set(u.x+.35,ut+.014,u.z),b.receiveShadow=!0,this.terrainGroup.add(b)}if(c(d-1,h)){const b=new q(a,this.matRoad);b.rotation.y=Math.PI/2,b.position.set(u.x-.35,ut+.014,u.z),b.receiveShadow=!0,this.terrainGroup.add(b)}}else if(T){const v=this.buildDecorMesh(T,d,h);v&&(v.position.set(u.x,ut+.01,u.z),this.decorGroup.add(v))}}this.buildingNodes.clear(),this.buildingGroup.clear()}syncBuildings(){const e=new Set;for(const t of this.engine.buildings){e.add(t.id);const n=`${t.type}:${t.gx},${t.gy}:lv${t.level}:${t.signatureGrade}:${t.id===this.selectedBuildingId?1:0}`,i=this.buildingNodes.get(t.id);if(i&&i.key===n)continue;i&&this.buildingGroup.remove(i.group);const r=this.buildMaquetteBuilding(t),a=It(t.gx+1,t.gy+1);r.position.set(a.x,ut+.01,a.z),this.buildingGroup.add(r),this.buildingNodes.set(t.id,{group:r,placedAtMs:t.placedAtMs,key:n})}for(const[t,n]of this.buildingNodes.entries())e.has(t)||(this.buildingGroup.remove(n.group),this.buildingNodes.delete(t))}syncVillagers(){const e=new Set,t={locals:3492702,foodies:8211515,seniors:5663070,families:9204040,vips:6179427};for(const n of this.engine.villagers){e.add(n.id);let i=this.villagerNodes.get(n.id);if(!i){const o=new Dt,l=t[n.groupId]??3689308,c=new pt({color:l,roughness:.85}),h=new q(new mt(.055,.075,.24,8),c);h.position.y=.13,h.castShadow=!0,o.add(h);const d=new q(new en(.05,8,8),this.matLimestoneWarm);d.position.y=.29,d.castShadow=!0,o.add(d);const u=new io({map:this.glowTex,color:16761958,transparent:!0,opacity:0,blending:fs,depthWrite:!1}),f=new xl(u);f.position.set(.09,.16,.04),f.scale.set(.42,.42,1),o.add(f),this.dynamicGroup.add(o),i={group:o,lanternHalo:f,coatColor:l},this.villagerNodes.set(n.id,i)}const r=It(n.x,n.y),a=Math.abs(Math.sin(this.animTime*6.5+n.x*2))*.022;i.group.position.set(r.x,ut+.02+a,r.z)}for(const[n,i]of this.villagerNodes.entries())e.has(n)||(this.dynamicGroup.remove(i.group),this.villagerNodes.delete(n))}rebuildReclaimOverlay(){if(this.reclaimGroup.clear(),this.buoyObjs.length=0,this.reclaimLabelCoords=[],this.tool.kind!=="reclaim")return;const e=new dn(.9,.9);e.rotateX(-Math.PI/2);const t=new Mn({color:9226144,transparent:!0,opacity:.32,depthWrite:!1}),n=new Mn({color:14925684,transparent:!0,opacity:.34,depthWrite:!1});for(let r=1;r<ln-1;r++)for(let a=1;a<on-1;a++){const o=this.engine.canReclaim(a,r);if(!o.ok)continue;const l=It(a+.5,r+.5),c=o.permits>0,h=new q(e,c?n:t);h.position.set(l.x,.06,l.z),this.reclaimGroup.add(h),this.reclaimLabelCoords.push({x:l.x,y:.12,z:l.z,tag:c?`${o.cost}G+P`:`${o.cost}G`,isOuter:c})}const i=[[7.35,13.45],[10.65,13.45],[7.35,15.25],[10.65,15.25]];for(let r=0;r<i.length;r++){const[a,o]=i[r],l=It(a,o),c=new Dt,h=new q(new mt(.14,.18,.16,10),this.matCrimson);h.position.y=.06,c.add(h);const d=new q(new mt(.035,.045,.24,8),this.matSail);d.position.y=.22,c.add(d);const u=new q(new en(.055,8,8),this.matLanternCore);u.position.y=.36,c.add(u),this.addGlowHalo(c,0,.36,0,.72),c.position.set(l.x,.02,l.z),this.reclaimGroup.add(c),this.buoyObjs.push({obj:c,baseY:.02,phase:r*1.4})}}rebuildHoverMesh(){if(this.hoverGroup.clear(),!this.hoverTile||this.tool.kind==="inspect")return;const{gx:e,gy:t}=this.hoverTile;if(this.tool.kind==="build"||this.tool.kind==="move"){const n=this.tool.kind==="move"?this.tool.buildingId:void 0,i=this.engine.canPlaceBuilding(e,t,n),r=It(e+1,t+1),a=new q(new dn(1.92,1.92),i.ok?this.matHoverGood:this.matHoverBad);a.rotation.x=-Math.PI/2,a.position.set(r.x,ut+.035,r.z),this.hoverGroup.add(a)}else if(this.tool.kind==="decor"){const n=this.engine.isLand(e,t)&&!this.engine.getBuildingAt(e,t),i=It(e+.5,t+.5),r=new q(new dn(.94,.94),n?this.matHoverGood:this.matHoverBad);r.rotation.x=-Math.PI/2,r.position.set(i.x,ut+.035,i.z),this.hoverGroup.add(r)}else if(this.tool.kind==="reclaim"&&this.engine.canReclaim(e,t).ok){const i=It(e+.5,t+.5),r=new q(new dn(.94,.94),this.matHoverGood);r.rotation.x=-Math.PI/2,r.position.set(i.x,.09,i.z),this.hoverGroup.add(r)}}updateLighting(){const e=(this.engine.timeOfDay%1+1)%1;let t=Jn[0],n=Jn[Jn.length-1];for(let _=0;_<Jn.length-1;_++)if(e>=Jn[_].t&&e<=Jn[_+1].t){t=Jn[_],n=Jn[_+1];break}const i=Math.max(1e-4,n.t-t.t),r=(e-t.t)/i,a=r*r*(3-2*r),o=!!this.engine.activeStorm,l=o?.58:1,c=t.bg.clone().lerp(n.bg,a),h=t.fog.clone().lerp(n.fog,a),d=t.seaDeep.clone().lerp(n.seaDeep,a);o&&(c.lerp(new de(858922),.52),h.lerp(new de(1254968),.52),d.lerp(new de(859694),.5)),this.scene.background=c,this.scene.fog instanceof Mr&&(this.scene.fog.color.copy(h),this.scene.fog.density=o?.022:.013),this.oceanMat.color.copy(d);const u=t.sunAz+(n.sunAz-t.sunAz)*a,f=t.sunEl+(n.sunEl-t.sunEl)*a,m=24;this.sunLight.position.set(Math.cos(f)*Math.sin(u)*m,Math.sin(f)*m,Math.cos(f)*Math.cos(u)*m),this.sunLight.color.copy(t.sunColor).lerp(n.sunColor,a),this.sunLight.intensity=(t.sunIntensity+(n.sunIntensity-t.sunIntensity)*a)*l,this.hemiLight.color.copy(t.hemiSky).lerp(n.hemiSky,a),this.hemiLight.groundColor.copy(t.hemiGround).lerp(n.hemiGround,a),this.hemiLight.intensity=(t.hemiIntensity+(n.hemiIntensity-t.hemiIntensity)*a)*(o?.78:1);const x=Math.max(t.windowGlow+(n.windowGlow-t.windowGlow)*a,o?2.4:0),p=Math.max(t.lanternGlow+(n.lanternGlow-t.lanternGlow)*a,o?.85:0),g=Math.max(t.beamAlpha+(n.beamAlpha-t.beamAlpha)*a,o?.35:0);return this.matWindowGlow.emissiveIntensity=x,this.matLanternCore.emissiveIntensity=.55+p*3.1,this.matGlassDome.emissiveIntensity=.2+p*.75,this.matWaterPool.emissiveIntensity=.2+p*.55,this.matBeam.opacity=g,this.shallowMat.opacity=.26+(1-p*.55)*.42,this.webgl.toneMappingExposure=t.exposure+(n.exposure-t.exposure)*a,{lanternStrength:p}}drawOverlay(){var n;const e=this.octx;if(e.clearRect(0,0,this.viewW,this.viewH),this.hoverTile&&(this.tool.kind==="build"||this.tool.kind==="move")){const{gx:i,gy:r}=this.hoverTile,a=this.tool.kind==="build"?this.tool.buildingId:((n=this.engine.buildings.find(l=>l.id===this.tool.buildingId))==null?void 0:n.type)??"cafe",o=this.tool.kind==="move"?this.tool.buildingId:void 0;if(this.engine.canPlaceBuilding(i,r,o).ok){const l=this.engine.previewBuildCombos(a,i,r,o);if(l.length>0){const c=It(i+1,r+1),h=this.project3D(c.x,ut+1.55,c.z),d=`+${Math.round(l[0].bonusPct*100)}% ${ee(l[0].name)}`;this.drawFrostedPill(e,h.sx,h.sy,d,"rgba(18, 32, 46, 0.88)","#e4c27c","#f5ebd6",11)}}}if(this.tool.kind==="reclaim"&&this.reclaimLabelCoords.length>0)for(const i of this.reclaimLabelCoords){const r=this.project3D(i.x,i.y,i.z);this.drawFrostedPill(e,r.sx,r.sy,i.tag,i.isOuter?"rgba(42, 31, 18, 0.88)":"rgba(15, 28, 38, 0.85)",i.isOuter?"#e4c27c":"rgba(148, 206, 180, 0.78)",i.isOuter?"#f5dca0":"#dfeee8",9.5)}const t=this.engine.getActiveCombos();for(const i of this.engine.buildings){const r=this.engine.evaluateBuilding(i,t),a=It(i.gx+1,i.gy+1),o=i.type==="lighthouse"?3.2:1.75,l=this.project3D(a.x,ut+o,a.z);if(!r.roadConnected)this.drawFrostedPill(e,l.sx,l.sy,"!","rgba(58, 30, 20, 0.9)","#e69f5c","#ffd6a8",10.5);else if(r.hasNoiseConflict)this.drawFrostedPill(e,l.sx,l.sy,"!","rgba(64, 22, 28, 0.9)","#d96b75","#ffc7cc",10.5);else if(i.harvestReady){const c=i.harvestReady.item==="seafood"?`×${i.harvestReady.qty}`:`×${i.harvestReady.qty}`,h=i.harvestReady.item==="seafood"?"#7ac7d4":"#e8b658";this.drawFrostedPill(e,l.sx,l.sy,c,"rgba(16, 28, 40, 0.88)",h,"#f5ecd8",10)}else if(i.bubbleCoins>0){const c=Math.sin(this.animTime*2.8+i.gx)*2,h=l.sx,d=l.sy+c;e.save(),e.fillStyle="rgba(232, 198, 126, 0.92)",e.strokeStyle="rgba(18, 26, 36, 0.85)",e.lineWidth=1.2,e.beginPath(),e.moveTo(h,d-5),e.lineTo(h+5,d),e.lineTo(h,d+5),e.lineTo(h-5,d),e.closePath(),e.fill(),e.stroke(),e.restore()}}for(const i of this.pops){const r=this.project3D(i.wx,i.wy,i.wz);e.save(),e.globalAlpha=Math.min(1,i.life*1.4),e.font='600 12px Georgia, "Noto Serif SC", serif',e.textAlign="center",e.lineWidth=3,e.strokeStyle="rgba(12, 20, 30, 0.88)",e.strokeText(i.text,r.sx,r.sy),e.fillStyle=i.color,e.fillText(i.text,r.sx,r.sy),e.restore()}}drawFrostedPill(e,t,n,i,r,a,o,l){e.save(),e.font=`600 ${l}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;const c=Math.max(20,Math.ceil(e.measureText(i).width)+12),h=l+7,d=Math.round(t-c/2),u=Math.round(n-h/2),f=4;e.beginPath(),e.moveTo(d+f,u),e.lineTo(d+c-f,u),e.quadraticCurveTo(d+c,u,d+c,u+f),e.lineTo(d+c,u+h-f),e.quadraticCurveTo(d+c,u+h,d+c-f,u+h),e.lineTo(d+f,u+h),e.quadraticCurveTo(d,u+h,d,u+h-f),e.lineTo(d,u+f),e.quadraticCurveTo(d,u,d+f,u),e.closePath(),e.fillStyle=r,e.fill(),e.strokeStyle=a,e.lineWidth=1,e.stroke(),e.fillStyle=o,e.textAlign="center",e.textBaseline="middle",e.fillText(i,t,n+.5),e.restore()}render(e){const t=Math.max(0,Math.min(.1,e));this.animTime+=t,this.trauma>0&&(this.trauma=Math.max(0,this.trauma-t*1.8)),this.drawerShiftX+=(this.targetDrawerShiftX-this.drawerShiftX)*Math.min(1,t*8),this.orbitAngle+=(this.targetOrbitAngle-this.orbitAngle)*Math.min(1,t*7),this.updateCamera(),this.syncWorld();const{lanternStrength:n}=this.updateLighting(),i=this.oceanMesh.geometry.attributes.position;for(let m=0;m<i.count;m++){const x=i.getX(m),p=i.getZ(m),g=Math.sin(x*.45+this.animTime*1.4)*.045+Math.cos(p*.38+this.animTime*1.15)*.038;i.setY(m,this.oceanBaseY[m]+g)}i.needsUpdate=!0;const r=this.engine.getOpenWaterMooringSpots(),a=Math.min(1,t*3.2);this.smoothFerry.x+=(r.ferry.x-this.smoothFerry.x)*a,this.smoothFerry.y+=(r.ferry.y-this.smoothFerry.y)*a,this.smoothRowboat.x+=(r.rowboat.x-this.smoothRowboat.x)*a,this.smoothRowboat.y+=(r.rowboat.y-this.smoothRowboat.y)*a;const o=Math.sin(this.engine.ferryProgress*Math.PI*2)*.32,l=It(this.smoothFerry.x+o,this.smoothFerry.y);this.ferryObj.position.set(l.x,.02+Math.sin(this.animTime*2.1)*.035,l.z),this.ferryObj.rotation.z=Math.sin(this.animTime*1.8)*.03;const c=It(this.smoothRowboat.x,this.smoothRowboat.y);if(this.rowboatObj.position.set(c.x,.02+Math.cos(this.animTime*2.3)*.028,c.z),this.engine.clipperAnimTimer>0){this.clipperObj.visible=!0;const m=1-this.engine.clipperAnimTimer/5.5,x=It(r.clipperStart.x+m*4.5,r.clipperStart.y+m*.4);this.clipperObj.position.set(x.x,.03+Math.sin(this.animTime*2)*.04,x.z)}else this.clipperObj.visible=!1;for(const m of this.lighthouseBeams)m.rotation.y=this.animTime*.72;for(const m of this.lanternHalos){const x=1+Math.sin(this.animTime*2.8+m.phase)*.07,p=m.baseScale*(.45+n*.9)*x;m.sprite.scale.set(p,p,1),m.sprite.material.opacity=Math.min(.95,.1+n*.85)}for(const m of this.villagerNodes.values())m.lanternHalo.material.opacity=Math.max(0,(n-.35)*1.15);for(const m of this.foamRings){const x=1+Math.sin(this.animTime*2.2+m.phase)*.14;m.mesh.scale.set(x,x,1)}for(const m of this.swayTrees)m.obj.rotation.z=Math.sin(this.animTime*1.5+m.phase)*.025;for(const m of this.buoyObjs)m.obj.position.y=m.baseY+Math.sin(this.animTime*2.6+m.phase)*.04,m.obj.rotation.z=Math.sin(this.animTime*2.1+m.phase)*.08;const h=Date.now();for(const m of this.buildingNodes.values()){const x=(h-m.placedAtMs)/1e3;if(x<.28){const p=x/.28,g=.84+Math.sin(p*Math.PI*.65)*.19;m.group.scale.set(1,g,1)}else m.group.scale.y!==1&&m.group.scale.set(1,1,1)}const d=this.engine.getSeason().id,u=!!this.engine.activeStorm,f=u?12769512:d==="spring"?16043478:d==="autumn"?14254907:d==="winter"?15791866:16245928;for(const m of this.weatherMotes){const x=m.mesh.material;x.color.setHex(f),x.opacity=u?.55:d==="summer"?.28:.62,m.mesh.position.x+=m.vx*t*(u?2.8:1),m.mesh.position.y+=m.vy*t*(u?4.2:1),m.mesh.position.z+=m.vz*t*(u?2:1),m.mesh.rotation.x+=m.spin*t,m.mesh.rotation.y+=m.spin*.7*t,(m.mesh.position.y<.2||m.mesh.position.x>11)&&m.mesh.position.set(-10+Math.random()*18,5.5+Math.random()*2.5,-10+Math.random()*18)}for(let m=this.pops.length-1;m>=0;m--)this.pops[m].life-=t,this.pops[m].wy+=t*.65,this.pops[m].life<=0&&this.pops.splice(m,1);this.webgl.render(this.scene,this.camera),this.drawOverlay()}}class B0{constructor(e,t,n){z(this,"drawer","none");z(this,"hallTab","chat");z(this,"codexTab","combos");z(this,"selectedBuildingId",null);z(this,"selectedVillagerId",null);z(this,"pickedIngredients",["sea_salt","sakura"]);z(this,"goalCollapsed",!1);z(this,"logCollapsed",!1);z(this,"lastBubbleCoins",-1);z(this,"toastTimer",null);z(this,"currentToast",null);z(this,"lastNextSeasonClickMs",0);z(this,"root");z(this,"topEl");z(this,"leftRailEl");z(this,"drawerEl");z(this,"modeEl");z(this,"villagerEl");z(this,"zoomBarEl");z(this,"dockEl");z(this,"toastEl");this.engine=t,this.renderer=n,this.root=e,this.topEl=document.createElement("div"),this.leftRailEl=document.createElement("div"),this.drawerEl=document.createElement("div"),this.modeEl=document.createElement("div"),this.villagerEl=document.createElement("div"),this.zoomBarEl=document.createElement("div"),this.dockEl=document.createElement("div"),this.toastEl=document.createElement("div"),this.root.append(this.topEl,this.leftRailEl,this.drawerEl,this.villagerEl,this.modeEl,this.zoomBarEl,this.dockEl,this.toastEl),this.root.addEventListener("click",i=>this.handleClick(i)),this.engine.subscribe(i=>{i.type==="toast"?(this.showToast(i.text,i.tone),(i.tone==="warn"||i.tone==="loss")&&qe.playWarn()):i.type==="fanfare"?(this.showToast(i.text,"good"),qe.playFanfare()):i.type==="state"&&this.renderAll()}),Uh(()=>this.renderAll()),this.renderAll(),this.engine.buildings.length===0&&this.showToast({zh:"南码头已启灯。点选下方「建造」落址首批临海工坊。",en:"South Pier beacons lit. Open Build below to raise your first harbor structures."},"info")}selectBuilding(e){this.selectedBuildingId=(e==null?void 0:e.id)??null,this.selectedVillagerId=null,e?(this.drawer="inspect",qe.playClick()):this.drawer==="inspect"&&(this.drawer="none"),this.renderAll()}selectVillager(e){this.selectedVillagerId=(e==null?void 0:e.id)??null,e&&(this.selectedBuildingId=null,this.drawer==="inspect"&&(this.drawer="none"),qe.playClick()),this.renderAll()}openHall(e){this.renderer.setTool({kind:"inspect"}),this.drawer="hall",this.hallTab=e,this.renderAll()}updateClockBar(){const e=this.topEl.querySelector(".season-bar-fill");e&&(e.style.width=`${Math.round(this.engine.getSeasonProgress()*100)}%`);const t=this.topEl.querySelector(".sundial-time");if(t){const r=this.engine.getDayPhase(),a=r==="dawn"?re("晨曦","DAWN"):r==="day"?re("晴昼","DAY"):r==="dusk"?re("暮色","DUSK"):re("守夜","NIGHT");t.textContent=`${this.engine.getClockString()} · ${a}`}const n=this.engine.getTotalBubbleCoins(),i=n.coins+n.produceCrates*1e4;i!==this.lastBubbleCoins&&(this.lastBubbleCoins=i,this.renderZoomBar())}showToast(e,t){this.currentToast={text:e,tone:t},this.renderToast(),this.renderLeftRail(),this.renderZoomBar(),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.currentToast=null,this.renderToast(),this.renderLeftRail()},3400)}renderToast(){if(!this.currentToast){this.toastEl.innerHTML="";return}const e=this.drawer!=="none"?"with-drawer":"";this.toastEl.innerHTML=`<div class="px-toast ${this.currentToast.tone} ${e}">${ee(this.currentToast.text)}</div>`}renderAll(){this.renderer.setDrawerOpen(this.drawer!=="none"),this.renderTopBar(),this.renderLeftRail(),this.renderDrawer(),this.renderModeBanner(),this.renderVillagerCard(),this.renderZoomBar(),this.renderDock(),this.renderToast()}renderTopBar(){const e=mr(),t=this.engine.getSeason(),n=this.engine.getTownStats(),i=Math.round(this.engine.getSeasonProgress()*100),r=n.avgSatisfaction>=78?"pos":n.avgSatisfaction<55?"warn":"",a=ee(Fe.yearSeason).replace("{y}",String(this.engine.getYear())).replace("{s}",ee(t.name)),o=this.engine.getDayPhase(),l=o==="dawn"?re("晨曦","DAWN"):o==="day"?re("晴昼","DAY"):o==="dusk"?re("暮色","DUSK"):re("守夜","NIGHT"),c=this.engine.timeMode==="auto"?"":this.engine.timeMode==="day"?re(" [定昼]"," [DAY]"):this.engine.timeMode==="dusk"?re(" [定暮]"," [DUSK]"):re(" [定夜]"," [NIGHT]"),h=`<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="#d8b87a" stroke-width="1.3" fill="rgba(14,24,38,0.85)"/>
      <path d="M10 2 A8 8 0 0 1 10 18 Z" fill="rgba(216,184,122,0.22)"/>
      <circle cx="6.8" cy="10" r="2.2" fill="#e6c47e"/>
      <path d="M13.8 7.5 A2.6 2.6 0 1 0 13.8 12.5 A2 2 0 1 1 13.8 7.5 Z" fill="#b7cde3"/>
    </svg>`;this.topEl.innerHTML=`
      <header class="px-topbar">
        <div class="top-group">
          <div class="brand-plate">
            ${lt("reclaim",13)}
            <span>${ee(Fe.gameTitle)}</span>
          </div>
          <button class="sundial-btn" data-act="cycle-time" title="${re("切换昼夜光影（自动/晴昼/暮色/守夜）","Cycle Lighting (Auto / Day / Dusk / Night)")}">
            ${h}
            <span class="sundial-time">${this.engine.getClockString()} · ${l}${c}</span>
          </button>
          <div class="season-box">
            <span>${a}</span>
            <div class="season-bar"><div class="season-bar-fill" style="width:${i}%"></div></div>
          </div>
          <button class="px-btn sm ${this.engine.simSpeed===0?"active":""}" data-act="speed" data-val="0">||</button>
          <button class="px-btn sm ${this.engine.simSpeed===1?"active":""}" data-act="speed" data-val="1">1x</button>
          <button class="px-btn sm ${this.engine.simSpeed===2?"active":""}" data-act="speed" data-val="2">2x</button>
          <button class="px-btn sm primary" data-act="next-season">${ee(Fe.nextSeason)}</button>
        </div>

        <div class="top-group">
          <div class="stat-chip" title="${ee(Fe.coins)}">
            ${lt("coin",13)} <span>${Fh(this.engine.coins)}</span>
          </div>
          <div class="stat-chip" title="${ee(Fe.hearts)}">
            ${lt("heart",13)} <span>${this.engine.hearts}</span>
          </div>
          <div class="stat-chip" title="${ee(Fe.permits)}">
            ${lt("permit",13)} <span>${this.engine.seaPermits}</span>
          </div>
          <button class="stat-chip ${r}" data-act="open-hall-chat" title="${ee(Fe.satisfaction)}" style="cursor:pointer;">
            ${lt("mood",13)} <span>${n.avgSatisfaction}%</span>
          </button>
        </div>

        <div class="top-group">
          <button class="px-btn sm" data-act="toggle-lang">${e==="zh"?"EN":"中文"}</button>
          <button class="px-btn sm" data-act="toggle-mute" title="${qe.isMuted()?ee(Fe.soundOff):ee(Fe.soundOn)}">
            ${lt(qe.isMuted()?"mute":"sound",13)}
          </button>
          <button class="px-btn sm" data-act="recenter">${re("回港","Reset")}</button>
        </div>
      </header>
    `}renderLeftRail(){const e=this.engine.getActiveGoal(),t=this.engine.activeStorm??this.engine.upcomingStorm;if(!e&&!t){this.leftRailEl.innerHTML="";return}let n="";if(e)if(this.goalCollapsed&&!e.completed)n=`
          <button class="goal-ribbon collapsed" data-act="toggle-goal">
            ${lt("star",12)}
            <span>${re(`海港契约 ${e.step}/${e.totalSteps}`,`Charter ${e.step}/${e.totalSteps}`)}</span>
          </button>
        `;else{const a=`+${e.rewardCoins}G +${e.rewardHearts}${re("声望","R")}${e.rewardPermits>0?` +${e.rewardPermits}${re("批文","P")}`:""}`;n=`
          <div class="goal-ribbon ${e.completed?"ready":""}">
            <div class="goal-head">
              <span>${lt("star",11)} ${re(`海港契约 ${e.step}/${e.totalSteps}`,`Charter ${e.step}/${e.totalSteps}`)}</span>
              ${e.completed?`<span class="tag gold">${re("可交付","Ready")}</span>`:'<button class="px-btn sm" style="min-height:18px;padding:0 5px;font-size:10px;" data-act="toggle-goal">-</button>'}
            </div>
            <div class="goal-title">${ee(e.title)}</div>
            ${e.completed?`<button class="px-btn sm primary" data-act="claim-goal">${re(`交付契约 (${a})`,`Claim (${a})`)}</button>`:`<div class="muted">${re(`酬金：${a}`,`Grant: ${a}`)}</div>`}
          </div>
        `}let i="";if(t){const a=this.engine.getTownShield().total,o=a>=t.power,l=this.engine.activeStorm?re(`风浪过境：${t.name.zh}`,`Storm Active: ${t.name.en}`):re(`气象：${t.name.zh}（风力${t.power}/护盾${a}）`,`Forecast: ${t.name.en} (Pwr ${t.power}/Shd ${a})`);i=`
        <button class="storm-pill ${o?"safe":"danger"}" data-act="open-hall-storm">
          ${lt("storm",13)}
          <span>${l}</span>
        </button>
      `}const r=this.currentToast?"has-toast":"";this.leftRailEl.innerHTML=`<div class="left-rail ${r}">${n}${i}</div>`}renderZoomBar(){const e=this.engine.getTotalBubbleCoins();this.lastBubbleCoins=e.coins+e.produceCrates*1e4;const t=e.produceCrates>0?re(` · ${e.produceCrates}筐特产`,` · ${e.produceCrates} Cargo`):"",n=e.count>0?`<button class="px-btn good collect-pill" data-act="collect-all">${lt("coin",12)} ${re(`入账 +${e.coins}G${t}`,`Collect +${e.coins}G${t}`)}</button>`:"",i=this.engine.harborLog.slice(0,2),r=!this.logCollapsed&&i.length>0?`
          <div class="harbor-log">
            <div class="harbor-log-head">
              <span>${re("海港日志 · HARBOR LOG","HARBOR LOG")}</span>
              <button class="log-min-btn" data-act="toggle-log">×</button>
            </div>
            ${i.map(a=>`<div class="harbor-log-line ${a.tone}">• ${ee(a.text)}</div>`).join("")}
          </div>
        `:"";this.zoomBarEl.innerHTML=`
      <div class="zoom-bar">
        ${r}
        <div class="zoom-controls-row">
          <div class="zoom-group">
            <button class="px-btn sm zoom-btn" data-act="zoom-out" title="${re("缩小视野","Zoom Out")}">-</button>
            <button class="px-btn sm zoom-btn" data-act="zoom-in" title="${re("放大细节","Zoom In")}">+</button>
            <button class="px-btn sm zoom-btn" data-act="rotate-cam" title="${re("旋转视角 45°","Rotate View 45°")}">↻</button>
          </div>
          ${n}
        </div>
      </div>
    `}renderDock(){const e=this.renderer.getTool(),t=this.drawer==="build"||e.kind==="build",n=this.drawer==="decor"||e.kind==="decor",i=e.kind==="reclaim",r=this.drawer==="hall",a=this.drawer==="codex";this.dockEl.innerHTML=`
      <nav class="px-dock">
        <button class="px-btn dock-btn ${t?"active":""}" data-act="dock" data-tab="build">
          ${lt("build",14)} <span>${ee(Fe.dockBuild)}</span>
        </button>
        <button class="px-btn dock-btn ${n?"active":""}" data-act="dock" data-tab="decor">
          ${lt("decor",14)} <span>${ee(Fe.dockDecor)}</span>
        </button>
        <button class="px-btn dock-btn ${i?"active":""}" data-act="dock" data-tab="reclaim">
          ${lt("reclaim",14)} <span>${ee(Fe.dockReclaim)}</span>
        </button>
        <button class="px-btn dock-btn ${r?"active":""}" data-act="dock" data-tab="hall">
          ${lt("hall",14)} <span>${ee(Fe.dockHall)}</span>
        </button>
        <button class="px-btn dock-btn ${a?"active":""}" data-act="dock" data-tab="codex">
          ${lt("codex",14)} <span>${ee(Fe.dockCodex)}</span>
        </button>
      </nav>
    `}renderModeBanner(){const e=this.renderer.getTool();if(e.kind==="inspect"){this.modeEl.innerHTML="";return}let t="";if(e.kind==="build"){const n=bt[e.buildingId];t=`${ee(n.shortName)} (${n.cost}G) · ${ee(Fe.placeHint)}`}else e.kind==="decor"?t=`${e.decorId==="erase"?re("清除造景","Eraser"):ee(fa.find(i=>i.id===e.decorId).shortName)} · ${ee(Fe.decorHint)}`:e.kind==="reclaim"?t=`${ee(Fe.reclaimHint)} (${ee(Fe.permits)}: ${this.engine.seaPermits})`:e.kind==="move"&&(t=ee(Fe.moveHint));this.modeEl.innerHTML=`
      <div class="mode-banner">
        <span>${t}</span>
        <button class="px-btn sm danger" data-act="cancel-tool">${ee(Fe.cancel)}</button>
      </div>
    `}renderVillagerCard(){if(!this.selectedVillagerId){this.villagerEl.innerHTML="";return}const e=this.engine.villagers.find(i=>i.id===this.selectedVillagerId);if(!e){this.villagerEl.innerHTML="";return}const t=this.engine.getResidentGroupStatuses().find(i=>i.id===e.groupId),n=Ko(e.groupId,e.variant);this.villagerEl.innerHTML=`
      <div class="villager-pop">
        <div class="row-between" style="margin-bottom:4px;">
          <div class="row-wrap">
            <img class="px-spr" src="${n}" width="36" height="36" alt="" />
            <div>
              <div style="font-weight:800;">${ee(e.name)}</div>
              <div class="muted">${t?ee(t.name):""}</div>
            </div>
          </div>
          <button class="px-btn sm" data-act="close-villager">×</button>
        </div>
        <div class="chat-bubble">“${ee(e.thought)}”</div>
      </div>
    `}renderDrawer(){if(this.drawer==="none"){this.drawerEl.innerHTML="";return}this.drawer==="build"?this.renderBuildDrawer():this.drawer==="decor"?this.renderDecorDrawer():this.drawer==="inspect"?this.renderInspectDrawer():this.drawer==="hall"?this.renderHallDrawer():this.drawer==="codex"&&this.renderCodexDrawer()}renderBuildDrawer(){const e=Is(),t=this.renderer.getTool(),n=this.engine.getTownStats(),i=n.gardenBonusPct>0?`<span class="tag pos">${re("花园浮城 +18%","Garden Haven +18%")}</span>`:n.gardenBonusPct<0?`<span class="tag warn">${re("建筑偏密 -12%","Crowded -12%")}</span>`:`<span class="tag blue">${re("62%+绿意+花树 享+18%","62%+ Green = +18%")}</span>`,r=Qn.map(a=>{const o=this.engine.unlockedBlueprints.has(a.id),l=t.kind==="build"&&t.buildingId===a.id,c=a.isNoisy?`<span class="tag warn">${re("有噪音","Noisy")}</span>`:a.needsQuiet?`<span class="tag blue">${re("喜静谧","Quiet")}</span>`:"";return`
        <button class="build-item ${l?"active":""} ${o?"":"is-locked"}" data-act="pick-build" data-id="${a.id}">
          <div class="build-thumb">
            <img class="px-spr" src="${e.buildingDataUrls[a.id]}" width="48" height="48" alt="" />
            <div style="text-align:right;">
              <div style="font-weight:800;">${o?`${a.cost}G`:`${lt("lock",11)} ${ee(Fe.locked)}`}</div>
              <div class="muted">+${a.baseIncome}G/${re("季","s")}</div>
            </div>
          </div>
          <div style="font-weight:800;font-size:11.5px;">${ee(a.name)}</div>
          <div class="muted">${ee(o?a.desc:a.unlockHint)}</div>
          ${c?`<div>${c}</div>`:""}
        </button>
      `}).join("");this.drawerEl.innerHTML=`
      <aside class="px-drawer">
        <div class="drawer-head">
          <span>${lt("build",14)} ${ee(Fe.dockBuild)} (${this.engine.unlockedBlueprints.size}/${Qn.length})</span>
          <button class="px-btn sm" data-act="close-drawer">${ee(Fe.close)}</button>
        </div>
        <div class="drawer-body">
          <div class="px-card ${n.gardenBonusPct>0?"highlight":n.gardenBonusPct<0?"warn-card":""}">
            <div class="row-between">
              <strong style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;">${lt("decor",13)} ${re(`绿意留白 ${n.greeneryPct}%`,`Greenery ${n.greeneryPct}%`)}</strong>
              ${i}
            </div>
            <div class="muted">${re("建筑间须留 1 格步道/花树庭院，既清爽透气又能触发 5 格内街区连携！","Keep 1 tile of path or garden between shops—clean views & 5-tile Street Combos!")}</div>
          </div>
          <div class="build-grid">${r}</div>
        </div>
      </aside>
    `}renderDecorDrawer(){const e=Is(),t=this.renderer.getTool(),n=fa.map(r=>`
        <button class="build-item ${t.kind==="decor"&&t.decorId===r.id?"active":""}" data-act="pick-decor" data-id="${r.id}">
          <div class="build-thumb">
            <img class="px-spr" src="${e.decorDataUrls[r.id]}" width="40" height="40" alt="" />
            <div style="font-weight:800;">${r.cost}G</div>
          </div>
          <div style="font-weight:800;">${ee(r.name)}</div>
          <div class="muted">${ee(r.desc)}</div>
        </button>
      `).join(""),i=t.kind==="decor"&&t.decorId==="erase";this.drawerEl.innerHTML=`
      <aside class="px-drawer">
        <div class="drawer-head">
          <span>${lt("decor",14)} ${ee(Fe.dockDecor)}</span>
          <button class="px-btn sm" data-act="close-drawer">${ee(Fe.close)}</button>
        </div>
        <div class="drawer-body">
          <div class="muted">${re("铺石板路让岛民加速漫步，种 2 棵樱花/防风柏即可隔绝噪音！","Pave Cobble Roads for strolling; 2 Sakura or Pines block nearby noise!")}</div>
          <div class="build-grid">
            ${n}
            <button class="build-item ${i?"active":""}" data-act="pick-decor" data-id="erase">
              <div style="font-weight:800;">${re("清除造景 / 道路","Eraser Tool")}</div>
              <div class="muted">${re("点选已放置的造景或石板路清除","Tap placed decor or road to clear")}</div>
            </button>
          </div>
        </div>
      </aside>
    `}renderInspectDrawer(){const e=this.engine.buildings.find(S=>S.id===this.selectedBuildingId);if(!e){this.drawer="none",this.drawerEl.innerHTML="";return}const t=bt[e.type],n=this.engine.evaluateBuilding(e),i=Is(),r=e.level>=3,a=Math.min(3,e.level+1),o=hc[a],l=r?100:Math.min(100,Math.round(e.patronXp/o*100)),c=r?0:t.upgradeCosts[a-1],h=!r&&e.patronXp>=o&&this.engine.coins>=c,d=e.signatureGrade==="normal",u=d?Math.round(t.craftCostCoins*.5):t.craftCostCoins,f=d?Math.max(2,Math.round(t.craftCostHearts*.5)):t.craftCostHearts,m=dc.map(S=>{const C=this.pickedIngredients.includes(S.id),T=S.isSpecialty?`(${this.engine.specialties[S.id]??0})`:re("(免费)","(Free)");return`
        <button class="ing-chip ${C?"picked":""}" data-act="toggle-ing" data-id="${S.id}">
          <span class="ing-dot" style="background:${S.color};"></span>
          <span>${ee(S.shortName)}${T}</span>
        </button>
      `}).join(""),x=n.comboIds.map(S=>{const C=gi.find(T=>T.id===S);return C?`<span class="tag gold">${ee(C.name)} +${Math.round(C.bonusPct*100)}%</span>`:""}).join(""),p=e.type==="orchard"||e.type==="fishery",g=p?this.engine.getSeasonalProduceSpec(e):null,_=Math.round(Math.min(1,e.harvestProgress??0)*100),E=p?`
        <div class="px-card ${e.harvestReady?"highlight":""}">
          <div class="row-between">
            <strong>${lt("decor",13)} ${e.type==="orchard"?re("时令果园采收","Seasonal Orchard Harvest"):re("潮汐渔获收网","Seasonal Tide Catch")}</strong>
            ${e.harvestReady?`<span class="tag gold">${ee(e.harvestReady.label)}</span>`:`<span class="tag blue">${re(`成长中 ${_}%`,`Ripening ${_}%`)}</span>`}
          </div>
          ${e.type==="orchard"?`<div class="muted">${re("春酿花蜜 · 夏育青果 · 秋冬金橘大丰收！","Spring Honey · Summer Growth · Autumn & Winter Citrus!")}${n.flowerPollinators>0?re(`（周边花坛授粉 +${n.flowerPollinators} 筐！）`,` (+${n.flowerPollinators} crate from nearby Flowers!)`):re("（旁栽绣球花坛可授粉 +1 筐！）"," (Plant Flower Beds nearby for +1 crate!)")}</div>`:`<div class="muted">${re("夏/冬季大渔潮双倍丰收，收网直供鲜鱼馆与远洋海贸！","Double catch in Summer & Winter tides for Bistros & Trade!")}</div>`}
          ${e.harvestReady?`<button class="px-btn primary" data-act="harvest-produce" data-id="${e.id}">${lt("star",13)} ${re(`点击采收 ${ee(kt[e.harvestReady.item].shortName)} ×${e.harvestReady.qty} (+${e.harvestReady.coins}G · +15口碑)`,`Harvest ${ee(kt[e.harvestReady.item].shortName)} ×${e.harvestReady.qty} (+${e.harvestReady.coins}G)`)}</button>`:`<div class="px-meter"><div class="px-meter-fill gold" style="width:${_}%"></div></div>${g?`<div class="muted">${re(`成熟将产出：${ee(kt[g.item].name)} ×${g.qty}（+${g.coins}G）`,`Next yield: ${ee(kt[g.item].name)} ×${g.qty} (+${g.coins}G)`)}</div>`:""}`}
        </div>
      `:"";this.drawerEl.innerHTML=`
      <aside class="px-drawer">
        <div class="drawer-head">
          <span>${ee(t.name)} · Lv.${e.level}</span>
          <button class="px-btn sm" data-act="close-drawer">${ee(Fe.close)}</button>
        </div>
        <div class="drawer-body">
          <div class="px-card ${n.roadConnected?"":"warn-card"}">
            <div class="row-between">
              <div class="row-wrap">
                <img class="px-spr" src="${i.buildingDataUrls[e.type]}" width="58" height="58" alt="" />
                <div>
                  <div style="font-weight:800;font-size:13px;">${ee(t.name)}</div>
                  <div class="muted">${ee(t.desc)}</div>
                  <div class="row-wrap" style="margin-top:4px;">
                    <span class="tag ${n.hasNoiseConflict?"warn":"pos"}">${ee(Fe.comfort)} ${n.comfort} (×${n.comfortMult.toFixed(2)})</span>
                    <span class="tag gold">${ee(Fe.incomeSeason)} +${n.netIncome}G</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="row-wrap">
              ${n.roadConnected?`<span class="tag pos">${re("石板路已贯通","Pier Road Linked")}</span>`:`<span class="tag warn">${re("未通石板路！游客无法抵达（收益×0.35）","No Pier Road! Guests cannot walk here (×0.35)")}</span>`}
              ${n.freshSupplied?`<span class="tag pos">${re("鲜材直供 +25%","Fresh Supply +25%")}</span>`:""}
              ${n.noiseBuffered?`<span class="tag pos">${re("林荫隔音生效","Trees Buffered Noise")}</span>`:""}
              ${n.hasNoiseConflict?`<span class="tag warn">${re("噪音冲突！请挪远或种 2 棵树","Noisy! Move or plant 2 trees")}</span>`:""}
              ${x}
            </div>
            ${n.roadConnected?"":`<button class="px-btn primary" data-act="quick-pave">${lt("decor",13)} ${re("立即铺设石板路连通码头","Pave Cobble Road from Pier")}</button>`}
            ${e.bubbleCoins>0?`<button class="px-btn good" data-act="harvest-bubble" data-id="${e.id}">${lt("coin",13)} ${re(`收取熟客气泡 +${e.bubbleCoins}G (+12口碑)`,`Collect Bubble +${e.bubbleCoins}G (+12 XP)`)}</button>`:""}
            <div class="row-between">
              <button class="px-btn sm" data-act="start-move" data-id="${e.id}">${ee(Fe.moveBtn)}</button>
              <button class="px-btn sm danger" data-act="demolish" data-id="${e.id}">${ee(Fe.demolishBtn)}</button>
            </div>
          </div>

          ${E}

          <div class="px-card">
            <div class="row-between">
              <strong>${ee(Fe.patronXp)}</strong>
              <span class="muted">${r?ee(Fe.maxLevel):`${e.patronXp} / ${o} XP`}</span>
            </div>
            <div class="px-meter"><div class="px-meter-fill" style="width:${l}%"></div></div>
            <div class="muted">${re("岛民进店、点气泡 (+12) 及每季营业都会积累熟客口碑","Villagers, coin bubbles (+12) & seasons grow Patron XP")}</div>
            ${r?`<div class="tag gold">${ee(Fe.maxLevel)} Lv.3</div>`:`<button class="px-btn ${h?"primary":"is-soft-disabled"}" data-act="upgrade-b" data-id="${e.id}">${ee(Fe.upgrade)} Lv.${a} (${c}G)</button>`}
          </div>

          <div class="px-card ${e.signatureGrade==="gold"?"highlight":""}">
            <div class="row-between">
              <strong>${lt("star",13)} ${ee(t.signatureName)}</strong>
              ${e.signatureGrade==="gold"?`<span class="tag gold">${ee(Fe.goldSigBadge)}</span>`:e.signatureGrade==="normal"?`<span class="tag pos">${ee(Fe.normalSigBadge)}</span>`:`<span class="tag">${re("未试制","Uncrafted")}</span>`}
            </div>
            ${e.signatureTip?`<div class="chat-bubble">${ee(e.signatureTip)}</div>`:`<div class="muted">${ee(Fe.recipeTitle)}</div>`}
            ${e.signatureGrade==="gold"?"":`
              <div class="ing-grid">${m}</div>
              <button class="px-btn primary" data-act="craft-sig" data-id="${e.id}">
                ${ee(d?Fe.recraftBtn:Fe.craftBtn)} (${u}G · ${f}${re("心","H")})
              </button>
            `}
          </div>
        </div>
      </aside>
    `}renderHallDrawer(){let e="";if(this.hallTab==="chat"){const t=this.engine.getResidentGroupStatuses(),n=this.engine.getTownStats(),i=n.avgSatisfaction,r=i>=80?re("全岛好评如潮：季收 +10%、每季 +3 口碑心！","Delighted Town: +10% income & +3 Hearts/season!"):i<50?re("群里差评较多：季收 -10%，请按下方诊断解决痛点！","Low Mood: -10% income. Check complaints below!"):re("达到 80% 满意度可享全岛 +10% 收益加成！","Reach 80% Mood for +10% town income!"),a=t.map(l=>{const c=Ko(l.id,0),h=l.needs.map(d=>`
          <div class="need-row">
            <span class="need-box ${d.met?"met":""}">${d.met?"+":""}</span>
            <span>${ee(d.label)}</span>
          </div>
        `).join("");return`
          <div class="px-card ${l.unlocked?l.moodTone==="neg"?"warn-card":"":"locked"}">
            <div class="row-between">
              <div class="row-wrap">
                <img class="px-spr" src="${c}" width="32" height="32" alt="" />
                <div>
                  <strong>${ee(l.name)}</strong>
                  <div class="muted">${ee(l.speaker)} · ${ee(l.roleTag)}</div>
                </div>
              </div>
              <span class="tag ${l.moodTone==="pos"?"pos":l.moodTone==="warn"?"gold":"warn"}">
                ${l.unlocked?`${l.satisfaction}% ${ee(l.moodLabel)}`:ee(l.moodLabel)}
              </span>
            </div>
            <div class="chat-bubble"><strong>${ee(l.speaker)}:</strong> ${ee(l.chatLine)}</div>
            ${l.unlocked?`<div style="display:flex;flex-direction:column;gap:3px;">${h}</div>`:""}
          </div>
        `}).join(""),o=n.gardenBonusPct>0?`<span class="tag pos">${re(`绿意 ${n.greeneryPct}% +18%`,`Green ${n.greeneryPct}% +18%`)}</span>`:n.gardenBonusPct<0?`<span class="tag warn">${re(`偏密 ${n.greeneryPct}% -12%`,`Dense ${n.greeneryPct}% -12%`)}</span>`:`<span class="tag blue">${re(`绿意 ${n.greeneryPct}%`,`Green ${n.greeneryPct}%`)}</span>`;e=`
        <div class="px-card highlight">
          <div class="row-between">
            <strong style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;">${lt("chat",13)} ${re("浮城茶话群","Town Chat")}</strong>
            <div class="row-wrap" style="justify-content:flex-end;">
              ${o}
              <span class="tag ${i>=80?"pos":i<50?"warn":"gold"}">${ee(Fe.satisfaction)} ${i}%</span>
            </div>
          </div>
          <div class="muted">${r}</div>
        </div>
        ${a}
      `}else if(this.hallTab==="contest"){const t=this.engine.lastContestResult,n=a=>a==="gold"?re("金奖","Gold"):a==="silver"?re("银奖","Silver"):a==="bronze"?re("铜奖","Bronze"):re("未获奖","None"),i=t?`
        <div class="px-card ${t.passed?"highlight":"warn-card"}">
          <div class="row-between">
            <strong>${ee(t.contestName)} · ${t.totalScore}/100</strong>
            <span class="tag ${t.passed?"gold":"warn"}">${t.passed?n(t.medal):re("遗憾落选","Failed")}</span>
          </div>
          ${t.judges.map(a=>`
            <div class="row-between" style="font-size:10.5px;">
              <span><strong>${ee(a.judgeName)}</strong> (${ee(a.category)})</span>
              <strong>${a.score}/${a.maxScore}</strong>
            </div>
            <div class="muted">${ee(a.comment)}</div>
          `).join("")}
          ${t.diagnosis.length>0?`<div class="chat-bubble"><strong>${re("评委改进建议：","Judge Tips:")}</strong><br/>${t.diagnosis.map(a=>`• ${ee(a)}`).join("<br/>")}</div>`:""}
        </div>
      `:"",r=uc.map(a=>{const o=this.engine.contestMedals[a.id]??"none",l=this.engine.contestBest[a.id]??0;return`
          <div class="px-card">
            <div class="row-between">
              <div>
                <strong>${ee(a.name)}</strong>
                <div class="muted">${ee(a.subtitle)}</div>
              </div>
              <span class="tag ${o==="gold"?"gold":o!=="none"?"pos":""}">
                ${n(o)}${l>0?` (${l})`:""}
              </span>
            </div>
            <div class="muted">${re(`门槛：铜${a.thresholds.bronze} / 银${a.thresholds.silver} / 金${a.thresholds.gold}`,`Target: B ${a.thresholds.bronze} / S ${a.thresholds.silver} / G ${a.thresholds.gold}`)}</div>
            <div class="muted">${ee(a.unlocksNote)}</div>
            <button class="px-btn primary sm" data-act="enter-contest" data-id="${a.id}">
              ${lt("trophy",12)} ${ee(Fe.enterContest)} (${a.entryFee}G)
            </button>
          </div>
        `}).join("");e=`${i}${r}`}else if(this.hallTab==="trade"){const t=this.engine.specialties,n=this.engine.getTradeBonusMult(),i=this.engine.tradeOrders.map(o=>{const l=kt[o.specialty],c=Math.round(o.rewardCoins*n),h=t[o.specialty]??0,d=!o.fulfilled&&h>=o.qty;return`
            <div class="px-card">
              <div class="row-between">
                <strong>${ee(o.portName)}</strong>
                <span class="tag gold">+${c}G · +${o.rewardHearts}${re("心","H")}</span>
              </div>
              <div class="row-between">
                <span class="muted">${re("需求","Need")}: ${ee(l.name)} ×${o.qty} (${re("库存","Have")} ${h})</span>
                <button class="px-btn sm ${o.fulfilled?"is-soft-disabled":d?"good":"is-soft-disabled"}" data-act="ship-order" data-id="${o.id}">
                  ${o.fulfilled?re("已交付","Shipped"):ee(Fe.sellCargo)}
                </button>
              </div>
            </div>
          `}).join(""),r=this.engine.voyageDoneSeason===this.engine.seasonIndex,a=fc.map(o=>{const l=Math.round(o.rewardCoins*n),c=o.reqSpec?`${o.costCoins}G + ${ee(kt[o.reqSpec.id].shortName)}×${o.reqSpec.qty}`:`${o.costCoins}G`;return`
          <div class="px-card">
            <div class="row-between">
              <strong>${lt("ship",12)} ${ee(o.portName)}</strong>
              ${o.rewardPermit?`<span class="tag gold">+1 ${ee(Fe.permits)}!</span>`:""}
            </div>
            <div class="muted">${re(`投入 ${c} · 满载回报 +${l}G +${o.rewardHearts}心 · 安全护盾 ${o.safeShield}`,`Cost ${c} · Return +${l}G +${o.rewardHearts}H · Safe Shield ${o.safeShield}`)}</div>
            <button class="px-btn sm ${r?"is-soft-disabled":"primary"}" data-act="sail-route" data-id="${o.id}">
              ${r?re("本季已出航","Sailed"):ee(Fe.dispatchShip)}
            </button>
          </div>
        `}).join("");e=`
        <div class="px-card highlight">
          <div class="row-between">
            <strong>${re("岛屿特产仓库","Island Cargo")}</strong>
            <span class="tag blue">${re(`灯塔海贸加成 ×${n}`,`Trade Bonus ×${n}`)}</span>
          </div>
          <div class="row-wrap">
            <span class="tag">${ee(kt.citrus.shortName)}: ${t.citrus}</span>
            <span class="tag">${ee(kt.seafood.shortName)}: ${t.seafood}</span>
            <span class="tag">${ee(kt.honey.shortName)}: ${t.honey}</span>
          </div>
        </div>
        ${i}
        <div style="font-weight:800;margin-top:2px;">${re("远洋商船航线（每季 1 次）","Far-Ocean Voyages (1/Season)")}</div>
        ${a}
      `}else{const t=this.engine.getTownShield(),n=ds[this.engine.seawallLevel],i=ds[this.engine.seawallLevel+1],r=this.engine.activeStorm??this.engine.upcomingStorm;e=`
        <div class="px-card highlight">
          <div class="row-between">
            <strong>${lt("shield",14)} ${re("全城风暴护盾","Town Storm Shield")}</strong>
            <span class="tag pos" style="font-size:12px;">${t.total}</span>
          </div>
          <div class="muted">${re(`防浪堤 ${t.seawall} + 防波灯塔 ${t.lighthouses} + 防风青柏 ${t.pines}${t.emergency?` + 沙袋 ${t.emergency}`:""}`,`Seawall ${t.seawall} + Lighthouses ${t.lighthouses} + Pines ${t.pines}${t.emergency?` + Sandbags ${t.emergency}`:""}`)}</div>
          <div class="muted">${re("完美抵御风暴（护盾≥风力）将颁发 +1 张「拓海批文」！","Perfect Storm Defense (Shield ≥ Power) awards +1 Sea Permit!")}</div>
        </div>
        ${r?`<div class="px-card warn-card"><strong>${lt("storm",13)} ${ee(r.name)} (${re(`风力 ${r.power}`,`Power ${r.power}`)})</strong><div class="muted">${t.total>=r.power?re("当前护盾充足，可完美抗风拿批文！","Shield ready for Perfect Defense!"):re(`还差 ${r.power-t.total} 护盾即可零损拿奖！`,`Need ${r.power-t.total} more Shield for Perfect Defense!`)}</div></div>`:`<div class="px-card"><div class="muted">${re("近期海面风平浪静，每 4 季将迎来一次海风考验。","Calm seas ahead. A coastal storm arrives every 4 seasons.")}</div></div>`}
        <div class="px-card">
          <div class="row-between">
            <strong>${ee(n.name)} (Lv.${n.level})</strong>
            <span class="tag blue">+${n.shield}</span>
          </div>
          ${i?`<button class="px-btn primary" data-act="upgrade-wall">${ee(Fe.seawallUpgrade)} → ${ee(i.name)} (${i.cost}G)</button>`:`<span class="tag gold">${re("防浪堤已满级","Max Seawall")}</span>`}
          <button class="px-btn ${this.engine.emergencyBarrier?"is-soft-disabled":""}" data-act="sandbag">
            ${this.engine.emergencyBarrier?re("应急沙袋已就位 (+28)","Sandbags Ready (+28)"):re("启动应急防风沙袋 (+28 护盾 · 45G)","Deploy Emergency Sandbags (+28 · 45G)")}
          </button>
        </div>
        ${this.engine.lastStormReport?`<div class="px-card"><div class="muted"><strong>${re("上次战报：","Last Storm:")}</strong> ${ee(this.engine.lastStormReport.summary)}</div></div>`:""}
        <div class="px-card">
          <button class="px-btn danger sm" data-act="reset-game">${ee(Fe.newGame)}</button>
        </div>
      `}this.drawerEl.innerHTML=`
      <aside class="px-drawer">
        <div class="drawer-head">
          <span>${lt("hall",14)} ${ee(Fe.dockHall)}</span>
          <button class="px-btn sm" data-act="close-drawer">${ee(Fe.close)}</button>
        </div>
        <div class="drawer-tabs">
          <button class="px-btn sm ${this.hallTab==="chat"?"active":""}" data-act="hall-tab" data-tab="chat">${lt("chat",11)} ${ee(Fe.tabChat)}</button>
          <button class="px-btn sm ${this.hallTab==="contest"?"active":""}" data-act="hall-tab" data-tab="contest">${lt("trophy",11)} ${ee(Fe.tabContest)}</button>
          <button class="px-btn sm ${this.hallTab==="trade"?"active":""}" data-act="hall-tab" data-tab="trade">${lt("ship",11)} ${ee(Fe.tabTrade)}</button>
          <button class="px-btn sm ${this.hallTab==="storm"?"active":""}" data-act="hall-tab" data-tab="storm">${lt("storm",11)} ${ee(Fe.tabStorm)}</button>
        </div>
        <div class="drawer-body">${e}</div>
      </aside>
    `}renderCodexDrawer(){const e=Is();let t="";if(this.codexTab==="combos"){const r=new Set(this.engine.getActiveCombos().map(a=>a.id));t=gi.map(a=>{const o=this.engine.discoveredCombos.has(a.id),l=r.has(a.id),c=a.requires.map(h=>ee(bt[h].shortName)).join(" + ");return`
          <div class="px-card ${l?"highlight":o?"":"locked"}">
            <div class="row-between">
              <strong>${ee(a.name)}</strong>
              <span class="tag ${l?"pos":o?"gold":""}">${l?re("生效中","Active"):o?re("已收录","Found"):re("待发现","Undiscovered")}</span>
            </div>
            <div class="muted">${re("配方","Pair")}: ${c} (+${Math.round(a.bonusPct*100)}%)</div>
          </div>
        `}).join("")}else this.codexTab==="buildings"?t=Qn.map(r=>{const a=this.engine.discoveredBuildings.has(r.id);return`
          <div class="px-card ${a?"":"locked"}">
            <div class="row-between">
              <div class="row-wrap">
                <img class="px-spr" src="${e.buildingDataUrls[r.id]}" width="38" height="38" alt="" />
                <div>
                  <strong>${ee(r.name)}</strong>
                  <div class="muted">${ee(a?r.desc:r.unlockHint)}</div>
                </div>
              </div>
              <span class="tag ${a?"pos":""}">${a?re("已建成","Built"):re("未建成","New")}</span>
            </div>
          </div>
        `}).join(""):t=Qn.map(r=>{const a=this.engine.discoveredGoldSigs.has(r.id),o=r.idealPair.map(l=>ee(kt[l].shortName)).join(" + ");return`
          <div class="px-card ${a?"highlight":"locked"}">
            <div class="row-between">
              <strong>${ee(r.signatureName)}</strong>
              <span class="tag ${a?"gold":""}">${a?re("金奖已收录","Gold!"):re("待试制","Hint")}</span>
            </div>
            <div class="muted">${ee(r.shortName)} · ${a?o:ee(r.tasteClue)}</div>
          </div>
        `}).join("");const n=gi.length+Qn.length*2,i=this.engine.discoveredCombos.size+this.engine.discoveredBuildings.size+this.engine.discoveredGoldSigs.size;this.drawerEl.innerHTML=`
      <aside class="px-drawer">
        <div class="drawer-head">
          <span>${lt("codex",14)} ${ee(Fe.dockCodex)} (${i}/${n})</span>
          <button class="px-btn sm" data-act="close-drawer">${ee(Fe.close)}</button>
        </div>
        <div class="drawer-tabs">
          <button class="px-btn sm ${this.codexTab==="combos"?"active":""}" data-act="codex-tab" data-tab="combos">${ee(Fe.combosTab)}</button>
          <button class="px-btn sm ${this.codexTab==="buildings"?"active":""}" data-act="codex-tab" data-tab="buildings">${ee(Fe.buildingsTab)}</button>
          <button class="px-btn sm ${this.codexTab==="recipes"?"active":""}" data-act="codex-tab" data-tab="recipes">${ee(Fe.recipesTab)}</button>
        </div>
        <div class="drawer-body">${t}</div>
      </aside>
    `}handleClick(e){var i;const t=(i=e.target)==null?void 0:i.closest("[data-act]");if(!t)return;const n=t.dataset.act;if(n==="toggle-lang"){qe.playClick(),kh();return}if(n==="toggle-mute"){qe.toggleMute(),this.renderTopBar();return}if(n==="recenter"){qe.playClick(),this.renderer.recenter();return}if(n==="cycle-time"){qe.playClick(),this.engine.cycleTimeMode();return}if(n==="rotate-cam"){qe.playClick(),this.renderer.rotateView(1);return}if(n==="toggle-log"){qe.playClick(),this.logCollapsed=!this.logCollapsed,this.renderZoomBar();return}if(n==="zoom-in"){qe.playClick(),this.renderer.zoomIn();return}if(n==="zoom-out"){qe.playClick(),this.renderer.zoomOut();return}if(n==="collect-all"){this.engine.collectAllBubbles().count>0&&qe.playCoin();return}if(n==="claim-goal"){this.engine.claimGoalReward().ok&&qe.playFanfare();return}if(n==="toggle-goal"){qe.playClick(),this.goalCollapsed=!this.goalCollapsed,this.renderLeftRail();return}if(n==="speed"){qe.playClick();const r=Number(t.dataset.val);this.engine.simSpeed=r,this.renderTopBar();return}if(n==="next-season"){const r=Date.now();if(r-this.lastNextSeasonClickMs<1500){this.showToast({zh:"海岛正在结账营业中，稍等片刻再切下季～",en:"Season just settled—give your villagers a moment!"},"info");return}this.lastNextSeasonClickMs=r,qe.playCoin(),this.engine.advanceSeason();return}if(n==="open-hall-chat"){qe.playClick(),this.openHall("chat");return}if(n==="open-hall-storm"){qe.playClick(),this.openHall("storm");return}if(n==="dock"){qe.playClick();const r=t.dataset.tab;if(r==="reclaim"){const a=this.renderer.getTool();this.drawer="none",this.renderer.setTool(a.kind==="reclaim"?{kind:"inspect"}:{kind:"reclaim"}),this.renderAll();return}(r==="build"||r==="decor"||r==="hall"||r==="codex")&&(this.renderer.setTool({kind:"inspect"}),this.drawer=this.drawer===r?"none":r,this.renderAll());return}if(n==="close-drawer"){qe.playClick(),this.drawer="none",this.selectedBuildingId=null,this.renderer.setSelectedBuilding(null),this.renderAll();return}if(n==="close-villager"){qe.playClick(),this.selectedVillagerId=null,this.renderer.setSelectedVillager(null),this.renderVillagerCard();return}if(n==="cancel-tool"){qe.playClick(),this.renderer.setTool({kind:"inspect"}),this.renderAll();return}if(n==="pick-build"){const r=t.dataset.id,a=bt[r];if(!this.engine.unlockedBlueprints.has(r)){qe.playWarn(),this.showToast({zh:`【${a.name.zh}】未解锁：${a.unlockHint.zh}`,en:`${a.name.en} locked: ${a.unlockHint.en}`},"warn");return}qe.playClick(),this.renderer.setTool({kind:"build",buildingId:r}),this.drawer="none",this.renderAll();return}if(n==="pick-decor"){const r=t.dataset.id;qe.playClick(),this.renderer.setTool({kind:"decor",decorId:r}),this.drawer="none",this.renderAll();return}if(n==="harvest-bubble"){const r=t.dataset.id;this.engine.harvestBubble(r).ok&&qe.playCoin();return}if(n==="harvest-produce"){const r=t.dataset.id;this.engine.harvestProduce(r).ok&&qe.playFanfare();return}if(n==="quick-pave"){qe.playClick(),this.renderer.setTool({kind:"decor",decorId:"cobble_road"}),this.drawer="none",this.renderAll();return}if(n==="start-move"){const r=t.dataset.id;qe.playClick(),this.renderer.setTool({kind:"move",buildingId:r}),this.drawer="none",this.renderAll();return}if(n==="demolish"){const r=t.dataset.id;qe.playWarn(),this.engine.demolishBuilding(r),this.selectedBuildingId=null,this.drawer="none",this.renderAll();return}if(n==="upgrade-b"){const r=t.dataset.id;this.engine.upgradeBuilding(r).ok&&qe.playBuild();return}if(n==="toggle-ing"){const r=t.dataset.id;qe.playClick(),this.pickedIngredients.includes(r)?this.pickedIngredients=this.pickedIngredients.filter(a=>a!==r):(this.pickedIngredients.length>=2&&this.pickedIngredients.shift(),this.pickedIngredients.push(r)),this.renderInspectDrawer();return}if(n==="craft-sig"){const r=t.dataset.id;if(this.pickedIngredients.length!==2){qe.playWarn(),this.showToast({zh:"请先点选 2 种原料再上炉试制！",en:"Select 2 ingredients first!"},"warn");return}this.engine.craftSignature(r,this.pickedIngredients[0],this.pickedIngredients[1]);return}if(n==="hall-tab"){qe.playClick(),this.hallTab=t.dataset.tab,this.renderHallDrawer();return}if(n==="codex-tab"){qe.playClick(),this.codexTab=t.dataset.tab,this.renderCodexDrawer();return}if(n==="enter-contest"){const r=t.dataset.id;this.engine.enterContest(r);return}if(n==="ship-order"){const r=t.dataset.id;this.engine.fulfillTradeOrder(r).ok&&qe.playCoin();return}if(n==="sail-route"){const r=t.dataset.id;this.engine.dispatchVoyage(r);return}if(n==="upgrade-wall"){this.engine.upgradeSeawall().ok&&qe.playBuild();return}if(n==="sandbag"){this.engine.activateEmergencyBarrier().ok&&qe.playBuild();return}n==="reset-game"&&(this.engine.resetGame(),this.drawer="none",this.selectedBuildingId=null,this.renderer.setTool({kind:"inspect"}),this.renderAll())}}function G0(){const s=document.getElementById("game-canvas"),e=document.getElementById("hud-root");if(!s||!e)throw new Error("Missing #game-canvas or #hud-root");ma(mr(),!1);const t=new Oh(!0);let n=null;Ch(()=>{n==null||n.renderAll()});const i=new O0(s,t,{onSelectBuilding:l=>n==null?void 0:n.selectBuilding(l),onSelectVillager:l=>n==null?void 0:n.selectVillager(l),onActionDone:l=>{l==="build"||l==="move"?qe.playBuild():l==="decor"?qe.playPlant():l==="reclaim"?qe.playSplash():l==="bubble"&&qe.playCoin(),n==null||n.renderAll()}});n=new B0(e,t,i),window.__SEA_HAVEN__={engine:t,renderer:i,hud:n,setLang:ma,getLang:mr,getHiBitLoadStats:cc};let r=performance.now(),a=0;const o=l=>{const c=Math.max(0,Math.min(.1,(l-r)/1e3));r=l,t.tick(c),i.render(c),a+=c,a>=.2&&(a=0,n==null||n.updateClockBar()),requestAnimationFrame(o)};requestAnimationFrame(o)}G0();
