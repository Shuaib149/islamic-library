/* Public-domain geographic outlines with editorial, approximate regional washes.
   No modern borders and no claim to political frontiers in a particular year. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),land=JSON.parse(fs.readFileSync(path.join(root,'sources/seerah-map-land.json'),'utf8'));
const W=900,H=810,xy=([lon,lat])=>[(lon-20)/46*W,(43-lat)/38*H],n=v=>Number(v.toFixed(1));
const point=p=>xy(p).map(n).join(' '),line=ps=>'M '+ps.map(point).join(' L '),landPath=land.polygons.map(rings=>rings.map(r=>line(r)+' Z').join(' ')).join(' ');
const ellipse=(lon,lat,rx,ry)=>{const [cx,cy]=xy([lon,lat]);return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${rx}" ry="${ry}"/>`};
const regions=[
 {name:'Arabia',center:[48.3,22],wash:ellipse(45,23,152,196),lines:['ARABIA']},
 {name:'Byzantine world',center:[30,37.5],wash:ellipse(30,37.5,160,91)+ellipse(32.3,29.8,53,132),lines:['BYZANTINE','WORLD']},
 {name:'Sasanian Persia',center:[55.4,34],wash:ellipse(55,34.4,158,142),lines:['SASANIAN','PERSIA']},
 {name:'Aksum, across the Red Sea',center:[35.8,12.4],wash:ellipse(37,13.8,80,100),lines:['AKSUM','Abyssinia']}
];
// Hand-drawn relief marks follow broad highland belts, not individual peaks.
const belts=[[[35,29],[36.3,26.8],[38.1,24.3],[39.8,21.8],[41,19.5],[42.4,17.2],[43.5,15.2]],[[29,39],[32,38.2],[35,38.7],[38,39]],[[46,35],[48,33],[50,31],[52,29]],[[37,15],[38,13],[39,11],[39,9]]];
const relief=belts.flatMap(b=>b.map((p,i)=>{const [x,y]=xy(p);return `<path d="M ${n(x-14)} ${n(y+8)} q 8 -18 15 -24 q 8 8 16 24 m -16 -22 l 7 20" opacity="${.23+(i%3)*.07}"/>`})).join('');
const labels=regions.map((r,i)=>{const [x,y]=xy(r.center);return `<g class="seerah-geo-label${i===0?' is-selected':''}" data-map-region="${i}" role="button" tabindex="0" aria-label="Highlight ${r.name}" aria-pressed="${i===0}" aria-controls="seerahGeoDescription" transform="translate(${n(x)} ${n(y)})"><rect x="-121" y="-39" width="242" height="${r.lines.length>1?88:70}" rx="12"/><text text-anchor="middle">${r.lines.map((s,j)=>`<tspan x="0" y="${j*32}"${i===3&&j===1?' class="seerah-geo-secondary"':''}>${s}</tspan>`).join('')}</text></g>`}).join('');
const [mx,my]=xy([39.8579,21.3891]);
const svg=`<svg class="seerah-geo-map" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="group" aria-labelledby="seerahGeoTitle seerahGeoDesc">
<title id="seerahGeoTitle">Arabia and its neighbours, with Makkah marked</title><desc id="seerahGeoDesc">North is up. Arabia lies between the Red Sea and the Gulf. The Byzantine world is to the north-west, Sasanian Persia to the north-east, and Aksum across the Red Sea in north-east Africa. Select a region to highlight its broad setting. The shaded areas are orientation cues, not historical borders.</desc>
<defs>
 <linearGradient id="seerahGeoSea" x2="1" y2="1"><stop stop-color="#dce4d9"/><stop offset="1" stop-color="#91b4b1"/></linearGradient>
 <linearGradient id="seerahGeoLand" x2=".5" y2="1"><stop stop-color="#e4c890"/><stop offset=".5" stop-color="#f0dfb5"/><stop offset="1" stop-color="#d5b875"/></linearGradient>
 <filter id="seerahGeoPaper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".065" numOctaves="3" seed="12"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".15"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter>
 <filter id="seerahGeoWash"><feGaussianBlur stdDeviation="15"/></filter>
 <clipPath id="seerahGeoLandClip"><path d="${landPath}"/></clipPath>
</defs>
<g filter="url(#seerahGeoPaper)" aria-hidden="true"><rect width="900" height="810" fill="url(#seerahGeoSea)"/>
<path d="${landPath}" fill="url(#seerahGeoLand)" stroke="#b59d6d" stroke-width="1.6" stroke-linejoin="round"/>
<g clip-path="url(#seerahGeoLandClip)">${regions.map((r,i)=>`<g class="seerah-geo-wash${i===0?' is-selected':''}" data-map-wash="${i}" fill="${['#c3933d','#739584','#b48a72','#739584'][i]}" filter="url(#seerahGeoWash)">${r.wash}</g>`).join('')}
<g fill="none" stroke="#957b4e" stroke-width="2" stroke-linecap="round">${relief}</g>
</g></g>
<g class="seerah-geo-water" aria-hidden="true"><text x="88" y="220" transform="rotate(-8 88 220)">Mediterranean Sea</text><text x="340" y="510" transform="rotate(61 340 510)">Red Sea</text><text x="682" y="435" transform="rotate(33 682 435)">The Gulf</text><text x="660" y="716">Arabian Sea</text></g>
${labels}
<g class="seerah-geo-makkah" transform="translate(${n(mx)} ${n(my)})" role="img" aria-label="Makkah, in western Arabia"><circle r="15" fill="#fff8e4" stroke="#9b6433" stroke-width="2"/><circle r="6" fill="#963b2b"/><path d="M -17 0 H -48" stroke="#75492b" stroke-width="2"/><rect x="-165" y="-27" width="118" height="54" rx="25" fill="#fff8e4" stroke="#b69b67"/><text x="-106" y="9" text-anchor="middle">Makkah</text></g>
<g class="seerah-geo-compass" transform="translate(842 69)" aria-label="North is up" role="img"><path d="M 0 -18 L -8 12 L 0 7 L 8 12 Z" fill="#31564c"/><text y="-30" text-anchor="middle">N</text></g>
<rect x="11" y="11" width="878" height="788" rx="12" fill="none" stroke="#fff6df" stroke-width="2" opacity=".8" aria-hidden="true"/>
</svg>`;
fs.writeFileSync(path.join(root,'seerah-art/orientation-map.svg'),svg+'\n');
console.log('Seerah map: public-domain coastlines, four approximate regions and a fixed Makkah marker.');
