/* Art direction layer: all art is drawn into existing static caches. No new collision geometry,
   no overlay on game UI, no shader or external asset dependency. */
const cinema18Floor=detailedFloor,cinema18Furniture=furnitureModel;
function cinema18Screw(x,y){rell(x,y,2.8,2.8,'#425864');rell(x-.5,y-.5,1.6,1.6,'#e2e7de');line(x-1,y+1,x+1,y-1,'#6b8587',.7)}
detailedFloor=function(p,t){cinema18Floor(p,t);const end=sy(SZ);rx.save();rx.beginPath();rx.rect(0,306,1280,end-306);rx.clip();const bounce=rx.createLinearGradient(0,306,0,end);bounce.addColorStop(0,'#24465222');bounce.addColorStop(.26,'#fff9df0a');bounce.addColorStop(.82,'#fff2cf09');bounce.addColorStop(1,'#28445013');rx.fillStyle=bounce;rx.fillRect(0,306,1280,end-306);const positions=p[0]==='factory'?[385,930]:[312,1010];for(const x of positions){let g=rx.createRadialGradient(x,399,8,x,399,214);g.addColorStop(0,'#fff9dc22');g.addColorStop(1,'#fff9dc00');rx.fillStyle=g;rx.fillRect(x-214,306,428,end-306)}rx.restore()};
furnitureModel=function(f,p){cinema18Furniture(f,p);const s=f.style,x=f.x,z=f.z,w=f.w,d=f.d,h=fixtureHeight(f),X=sx(x,z),Y=sy(z+d/2),W=Math.abs(sx(x+w/2,z+d/2)-sx(x-w/2,z+d/2));
 // Build subtle believable joinery at the furniture's own coordinates, rather than floating stickers.
 if(['teacher-desk','staff-desk','student-desk','art-table','banquet','picnic-table'].includes(s)){const q=plane(x-w/2+8,z+d/2-3,x+w/2-8,z+d/2-3,h-5);line(...q[0],...q[1],'#654f3b55',1);if(s!=='student-desk')for(const v of [-.35,.35])cinema18Screw(X+v*W,Y-h+12)}
 if(['service-counter','receiving-counter','lab-bench','lab-island','clinic-cabinet','locker','filing-counter'].includes(s)){const L=X-W*.43,R=X+W*.43;line(L,Y-6,R,Y-6,'#304a524e',1.3);line(L+2,Y-4,R-2,Y-4,'#e0ece54f',1);for(const q of [-1,1])cinema18Screw(X+q*W*.40,Y-h+14)}
 if(s==='sofa'||s==='seat-bank'){const n=Math.max(1,Math.floor(W/45));for(let j=0;j<n;j++){let a=X-W*.43+j*W*.86/n,b=a+W*.86/n;rx.save();rx.beginPath();rx.moveTo(a,Y-32);rx.quadraticCurveTo((a+b)/2,Y-36,b,Y-32);rx.strokeStyle='#f6eee766';rx.lineWidth=1.4;rx.stroke();rx.restore()}}
 if(s==='exam-bed'){line(X-W*.39,Y-h+6,X+W*.39,Y-h+6,'#f7fff3b0',1.8);line(X-W*.38,Y-h+11,X+W*.38,Y-h+11,'#64888b70',1)}
 if(s==='conveyor'){const a=plane(x-w/2+7,z-d/2+7,x+w/2-7,z+d/2-7,h+2);for(let j=0;j<3;j++)line(a[0][0]+j*4,a[0][1]+j,a[1][0]-j*4,a[1][1]+j,'#edf5ec55',1)}
 if(s==='music-chair'){line(X-W*.32,Y-h+10,X+W*.32,Y-h+10,'#e0f0e8a0',1.2)}
};
