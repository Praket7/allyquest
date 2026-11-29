/* Full-bleed scenery. Keep the approved art, layout, and gameplay coordinates;
 * replace portrait partial-height illustrations with proportional cover. */
{
 const css=document.createElement('style');css.id='aq24-full-viewport';
 css.textContent=`
 /* Animate opacity, not the full-screen scene position: no exposed edge. */
 @keyframes aq24-scene-arrive{from{opacity:.25}to{opacity:1}}
 #home.cin-arrive,#map.cin-arrive,#overlay.cin-complete.cin-arrive{animation-name:aq24-scene-arrive!important;transform:none!important}
 @media(max-aspect-ratio:4/5){
 #home #home-stage .cin-home-art{background:linear-gradient(180deg,#392c3210 12%,#392c3238 35%,#392c32c7 67%,#392c32de 100%),var(--scenic-title) 10% center/cover no-repeat!important}
 #map.aqj .aqj-adventure.cin-welcome{background:linear-gradient(180deg,transparent 16%,#583c2920 42%,#553c298c 100%),var(--scenic-title) 10% center/cover no-repeat!important;background-attachment:scroll!important}
 #map.aqj .aqj-adventure.cin-market{background:linear-gradient(180deg,transparent 16%,#583c2920 42%,#553c298c 100%),var(--scenic-market) 35% center/cover no-repeat!important;background-attachment:scroll!important}
 #overlay.cin-complete .panel .cin-end-art{background:linear-gradient(180deg,transparent 16%,#6c493a42 42%,#6c493ad9 80%),var(--scenic-complete) 25% center/cover no-repeat!important}
 }
 `;document.head.append(css);
 // Fill the actual backing buffer before the camera-translated scenery. This
 // prevents stale/transparent edges during shake, rotation and fractional DPR.
 const bg=drawBackground;drawBackground=function(){ctx.save();ctx.setTransform(1,0,0,1,0,0);const y=Math.max(0,Math.min(c.height,Math.round((567+verticalPad)*scale*dpr)));ctx.fillStyle='#96cce7';ctx.fillRect(0,0,c.width,y);ctx.fillStyle=world.scene==='cafeteria'||world.scene==='label_lab'?'#344957':world.scene==='celebration'?'#6e5866':'#655d53';ctx.fillRect(0,y,c.width,c.height-y);ctx.restore();return bg()};
}
