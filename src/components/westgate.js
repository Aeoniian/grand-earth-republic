import gsap from 'gsap';

export const chapters = [
  [0, 'The last bus'], [4, 'Guided Democracy'], [8, 'Mayor Bell'],
  [12, 'Shared Prosperity'], [16, 'Earned Liberty'], [20, 'Your rank'],
];
export const duration = 24;

// Draw in poster coordinates. Seeking and exporting use exactly the same camera.
export function createFilm(canvas, onFrame = () => {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const ink = '#082820', pine = '#104836', jade = '#28735a', mint = '#83baa0';
  const gold = '#f6c458', cream = '#fff3cd', orange = '#d85031';
  const tau = Math.PI * 2;
  const m = {
    t: 0, bus: -510, paper: 1100, ink: 0, stamp: 0, lift: 0, zoom: 0,
    apartment: -760, wires: 0, detail: 0, balcony: 0, close: 0, seal: 0,
  };
  const titles = Array.from({ length: 6 }, () => ({ first: 0, second: 0 }));
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' }, onUpdate: draw });
  chapters.forEach(([time, name], i) => {
    tl.addLabel(name, time)
      .to(titles[i], { first: 1, duration: .76 }, time + (i ? .18 : 0))
      .to(titles[i], { second: 1, duration: .88 }, time + (i === 1 ? 1.5 : .65));
  });
  tl.to(m, { t: duration, duration, ease: 'none' }, 0)
    .to(m, { bus: 486, duration: 2.15 }, 0)
    .to(m, { bus: 1440, duration: 1.54, ease: 'power2.in' }, 2.46)
    .to(m, { paper: 0, duration: 1.05, ease: 'expo.inOut' }, 3.52)
    .to(m, { ink: 1, duration: .53 }, 4.72)
    .to(m, { stamp: 1, duration: .37, ease: 'power3.in' }, 5.74)
    .to(m, { lift: 1, duration: .98, ease: 'power4.inOut' }, 7.52)
    .to(m, { zoom: 1, duration: 1.25, ease: 'expo.inOut' }, 11.375)
    .to(m, { apartment: 0, duration: 1.65, ease: 'power2.inOut' }, 12.08)
    .to(m, { wires: 1, duration: 1.5, ease: 'power2.in' }, 13.76)
    .to(m, { detail: 1, duration: 1.12, ease: 'power4.inOut' }, 15.44)
    .to(m, { balcony: 1, duration: .95, ease: 'expo.out' }, 16.38)
    .to(m, { close: 1, duration: 1.13, ease: 'expo.inOut' }, 19.45)
    .to(m, { seal: 1, duration: 1.65, ease: 'expo.out' }, 20.01);

  function box(x,y,w,h,c,r=0) {
    ctx.fillStyle=c;
    if (!r) return ctx.fillRect(x,y,w,h);
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill();
  }
  function disc(x,y,r,c) {
    ctx.fillStyle=c; ctx.beginPath(); ctx.arc(x,y,r,0,tau); ctx.fill();
  }
  function path(c, ...p) {
    ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2) ctx.lineTo(p[i],p[i+1]);
    ctx.closePath(); ctx.fill();
  }
  function stroke(c,w,...p) {
    ctx.strokeStyle=c; ctx.lineWidth=w; ctx.beginPath(); ctx.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2) ctx.lineTo(p[i],p[i+1]);
    ctx.stroke();
  }
  function place(x,y,s,angle,fn) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(s,s); fn(); ctx.restore();
  }
  function text(str,x,y,size,c,align='left',max=1240,face='Anton') {
    ctx.font=face==='Anton' ? size+'px Anton, Impact, sans-serif' : '600 '+size+'px "Space Grotesk", sans-serif';
    ctx.textAlign=align; ctx.textBaseline='alphabetic'; ctx.fillStyle=c;
    ctx.fillText(str,x,y,max);
  }
  function headline(i,x,y,lines,size,width,colors=[cream,gold]) {
    lines.forEach((line,j)=>{
      const u=j ? titles[i].second : titles[i].first;
      const base=y+j*size*1.14;
      ctx.save();ctx.beginPath();ctx.rect(x-4,base-size*1.04,width+10,size*1.14);ctx.clip();
      text(line,x,base+(1-u)*size*1.16,size,colors[j],'left',width);
      ctx.restore();
    });
  }
  function rays(x,y,c) {
    place(x,y,1,m.t*.011,()=>{
      for(let i=0;i<24;i++){
        path(c,0,0,2000,-118,2000,118);
        ctx.rotate(tau/24);
      }
    });
  }
  function street() {
    box(-400,-400,2200,1500,ink);
    rays(965,364,'#103a2e');
    disc(965,364,261,gold);
    for(let i=0;i<7;i++) box(695,368+i*26,540,3+i*2,ink);
    for(let i=0;i<7;i++){
      const x=720+i*132+(m.t)*9;
      box(x,136+(i%3)*69,100,4,cream);
    }
    for(let layer=0;layer<2;layer++){
      for(let i=-6;i<30;i++){
        const x=i*71-m.t*(layer+1)*4;
        const h=(Math.sin(i*11.7+layer)+1)*65+78+(i>10?116:0)-layer*68;
        const c=layer?pine:jade;
        box(x,590-h,73,h,c); box(x+14,570-h,45,30,c);
        if(i%3===0)box(x+33,514-h,4,68,c);
        for(let j=0;j<5;j++)for(let k=0;k<3;k++){
          if((i+j+k)%4===0||h<j*26+36)continue;
          box(x+9+k*20,608-h+j*26,9,14,(i*j+k)%5===0?gold:mint);
        }
      }
    }
    box(-400,582,2200,400,ink);
    box(-400,593,2200,7,mint);
    for(let i=-4;i<17;i++)box(i*110,675,66,5,cream);
  }
  function bus(x) {
    place(x,430+Math.sin(m.t*12)*1.4,1,0,()=>{
      box(0,0,474,196,ink,32); box(5,4,464,169,cream,26);
      box(6,92,462,76,gold,10);box(6,113,462,11,orange);
      box(6,130,462,5,orange);
      for(let i=0;i<8;i++){
        const X=18+i*55;
        box(X,27,48,62,ink,6);box(X+5,31,38,52,jade,4);
        path(mint,X+6,32,X+32,32,X+6,62);
        if(i%3!==0){disc(X+30,61,10,ink);box(X+17,70,26,15,ink,6)}
      }
      box(310,20,82,149,ink,4);
      for(let k=0;k<2;k++)box(316+38*k,30,31,98,jade,3);
      box(422,137,43,17,cream,6);
      box(140,96,118,52,ink,4);text('WESTGATE',199,134,31,cream,'center',104);
      for(const X of [84,406]){
        disc(X,177,39,ink);disc(X,177,24,cream);disc(X,177,15,jade);
        place(X,177,1,x/37,()=>{box(-12,-2,24,4,ink)});
      }
    });
  }
  function stop() {
    box(947,200,16,394,ink);box(947,200,4,394,cream);
    box(810,174,290,160,cream,16);box(817,181,276,146,ink,12);
    text('LAST BUS',955,226,36,gold,'center');
    text('5:00 PM',955,305,75,cream,'center');
  }
  function ballot() {
    place(0,m.paper-1060*m.lift,1,0,()=>{
      box(-100,-180,1500,1150,cream);
      box(0,0,1280,26,orange);box(0,36,1280,5,orange);
      place(640,360,1+(m.t-4)*.009,0,()=>{
        box(-557,-260,1114,4,ink);
        text('OFFICE OF PUBLIC CHOICE',-557,-282,26,ink,'left',770,'body');
        text('WESTGATE   /   06',557,-282,26,ink,'right',360,'body');
        headline(1,-552,-15,['WE VOTED','FOR YOU.'],116,490,[ink,pine]);
        box(8,-180,4,376,ink);
        for(const y of [-144,38]){
          box(70,y,66,66,ink);box(75,y+5,56,56,cream);
        }
        text('Your request',162,-116,32,pine,'left',380,'body');
        text('A later bus',162,-41,71,ink);
        text('Your vote',162,64,32,pine,'left',380,'body');
        text('Mayor Bell',162,142,74,ink);
        const f=m.ink;
        if(f>0){
          const turn=Math.min(1,f*3);
          stroke(jade,13,78,-112,78+24*turn,-112+26*turn);
          if(f>1/3)stroke(jade,13,102,-86,102+54*(f*3-1)/2,-86-78*(f*3-1)/2);
        }
        if(m.stamp>0){
          ctx.save();ctx.globalAlpha=Math.min(1,m.stamp*3);
          place(103,70,2.7-1.7*m.stamp,-.14,()=>{
            stroke(orange,16,-24,0,-4,23,46,-46);
          });ctx.restore();
        }
        box(-557,254,1114,4,ink);
      });
    });
  }
  function apartment() {
    place(920,520+m.apartment,1,0,()=>{
      for(const d of [-1,1]) stroke(cream,6,0,-980-m.wires*780,0,-580-m.wires*780,d*138,-408-m.wires*780);
      box(-164,-404,328,476,cream);box(110,-404,54,476,mint);
      for(let row=0;row<4;row++){
        const y=-380+row*105;
        for(let i=0;i<4;i++){
          const x=-143+77*i;
          box(x,y,54,74,ink);
          box(x+5,y+5,44,64,row===0||((row+i)%3===1)?gold:jade);
          box(x+25,y+4,4,68,ink);box(x,y+32,54,4,ink);
        }
        box(-170,y+80,340,10,pine);
      }
      box(-178,-420,356,19,ink);box(-178,-425,356,6,gold);
      box(-45,5,90,67,ink);box(-39,10,34,62,jade);box(4,10,34,62,jade);
      place(0,-283-m.balcony*18,1,0,()=>{
        box(-184,0,368,14,ink);
        for(let i=-176;i<=176;i+=16)box(i,-44,5,44,ink);
        box(-182,-48,364,8,ink);
        if(m.balcony>0)place(0,-22,m.balcony,0,()=>{
          path(gold,-49,-35,49,-35,49,36,0,68,-49,36);
          text('II',0,24,60,ink,'center');
        });
      });
    });
  }
  function housing() {
    const z=Math.exp(m.detail*.445);
    place(920+24*m.detail,310+206*m.detail,z,0,()=>{
      ctx.translate(-920,-310);
      street();
      box(498,410,290,180,pine);
      for(let i=0;i<3;i++){
        path(pine,498+96*i,410,594+96*i,332,594+96*i,410);
        box(509+96*i,435,76,39,mint);
      }
      box(523,508,218,55,ink);
      text('WESTGATE MILL',632,547,34,cream,'center');
      apartment();
    });
  }
  function emblem() {
    place(944,334,.8+.20*m.seal+.012*(m.t-20),-.27*(1-m.seal),()=>{
      disc(0,0,241,gold);disc(0,0,234,pine);disc(0,0,222,gold);disc(0,0,220,ink);
      ctx.strokeStyle=gold;ctx.lineWidth=10;
      for(const [a,b,angle] of [[130,130,0],[60,130,0],[187,55,-.43]]){
        ctx.beginPath();ctx.ellipse(0,0,a,b,angle,0,tau);ctx.stroke();
      }
      stroke(gold,9,-130,0,130,0);
      for(let i=0;i<60;i++)place(0,0,1,tau*i/60,()=>box(-2,190,4,i%5?9:20,gold));
    });
  }
  function draw() {
    ctx.setTransform(canvas.width/1280,0,0,canvas.height/720,0,0);
    const t=m.t;
    if(t<12){
      place(640,360,1+.01*(t<7.52 ? t : t-8),0,()=>{
        ctx.translate(-640,-360);street();stop();
        if(t<7.52){headline(0,75,193,['YOU ASKED FOR','A LATER BUS.'],104,654);bus(m.bus)}
        else {
          headline(2,72,201,['MAYOR BELL KEPT','THE 5:00 BUS.'],96,665);
          bus(-500+Math.max(0,t-8)*430);
        }
      });
    } else {
      housing();
      if(t<16)headline(3,65,171-410*m.detail,['HE MOVED YOUR','APARTMENT.'],99,650);
      else headline(4,62,173,['A BALCONY?','GRADE II OR ABOVE.'],84,548);
    }
    if(t>=3.52 && t<=8.51)ballot();
    if(m.zoom>0&&m.zoom<1){
      const x=-2400+4000*m.zoom;
      path(gold,x,720,x+280,0,x+2350,0,x+2070,720);
      path(pine,x,720,x+280,0,x+455,0,x+175,720);
    }
    if(m.close>0){
      ctx.save();ctx.beginPath();ctx.arc(944,334,1270*m.close,0,tau);ctx.clip();
      box(0,0,1280,720,ink);rays(944,334,'#103a2e');emblem();
      headline(5,76,290,['A BETTER LIFE','FOR ALL'],104,590);
      if(t>20.96){
        const u=1-Math.exp(-4*(t-20.96));
        box(76,465,520*u,4,gold);
        ctx.save();ctx.beginPath();ctx.rect(76,480,540*u,100);ctx.clip();
        text('Find your civic rank',76,536,44,cream,'left',560,'body');ctx.restore();
      }
      text('GRAND EARTH REPUBLIC',76,132,32,gold,'left',560,'body');
      ctx.restore();
    }
    onFrame(t);
  }
  draw();
  return tl;
}

