Module.register('MMM-SpaceMissionTracker',{
 defaults:{width:'390px',header:'SPACE MISSION TRACKER',missions:[],maxMissions:10,randomiseMissions:false,showGraphic:true,graphicSize:85,showLaunchDate:false,updateInterval:3600000,rotationInterval:15000,showAU:true,showSignalTime:true,showMilestone:true,showUpdateTime:true,showIndicators:true,animationSpeed:500},
 getStyles(){return ['MMM-SpaceMissionTracker.css'];},
 start(){this.missionData=[];this.index=0;this.updated=null;this.active=true;this.fetchData();this.startTimers();},
 fetchData(){this.sendSocketNotification('SMT_FETCH',{instance:this.identifier,missions:this.config.missions,maxMissions:this.config.maxMissions,randomiseMissions:this.config.randomiseMissions,interval:this.config.updateInterval});},
 startTimers(){this.refreshTimer=setInterval(()=>this.fetchData(),Math.max(300000,this.config.updateInterval));this.rotateTimer=setInterval(()=>{if(this.missionData.length>1){this.index=(this.index+1)%this.missionData.length;this.updateDom(this.config.animationSpeed);}},Math.max(3000,this.config.rotationInterval));},
 suspend(){clearInterval(this.refreshTimer);clearInterval(this.rotateTimer);},
 resume(){this.fetchData();this.startTimers();},
 socketNotificationReceived(n,p){if(n!=='SMT_DATA'||p.instance!==this.identifier)return;this.missionData=p.data;this.updated=p.at;this.index=this.index%Math.max(1,this.missionData.length);this.updateDom(this.config.animationSpeed);},
 getDom(){const root=document.createElement('div');root.className='smt';root.style.width=typeof this.config.width==='number'?this.config.width+'px':this.config.width;root.style.setProperty('--smt-graphic-size',Math.max(48,Math.min(160,Number(this.config.graphicSize)||85))+'px');const add=(parent,cls,value)=>{const el=document.createElement('div');el.className=cls;el.textContent=value;parent.appendChild(el);return el;};
 add(root,'smt-header', this.config.header+(this.config.showUpdateTime&&this.updated?' ('+new Date(this.updated).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})+')':''));
 const m=this.missionData[this.index];if(!m){add(root,'dimmed small',this.updated?'No valid missions selected':'Loading missions…');return root;}
 const heading=add(root,'smt-heading','');const info=add(heading,'smt-info','');add(info,'smt-name bright',m.name);add(info,'smt-label small',m.agency);if(this.config.showGraphic){const img=document.createElement('img');img.className='smt-graphic';img.alt=m.name+' schematic';img.src=this.file('graphics/'+m.key+'.svg');heading.appendChild(img);}
 const line=(label,value)=>{const r=add(root,'smt-row','');add(r,'smt-label',label);add(r,'bright smt-value',value);};
 const launch=new Date(m.launch+'T00:00:00Z'),now=new Date();let years=now.getUTCFullYear()-launch.getUTCFullYear();let anniversary=new Date(launch);anniversary.setUTCFullYear(launch.getUTCFullYear()+years);if(anniversary>now){years--;anniversary.setUTCFullYear(launch.getUTCFullYear()+years);}const days=Math.floor((now-anniversary)/86400000);
 if(this.config.showLaunchDate)line('Launch date',launch.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}));line('Mission elapsed',`${years} ${years===1?'year':'years'}, ${days} ${days===1?'day':'days'}`);const d=m.reading;
 line('Distance from Earth',d? (d.km>=1e9?(d.km/1e9).toFixed(2)+' billion km':d.km>=1e6?(d.km/1e6).toFixed(2)+' million km':Math.round(d.km).toLocaleString()+' km'):'Unavailable');
 if(this.config.showAU)line('Distance in AU',d?d.au.toFixed(3)+' AU':'—');
 if(this.config.showSignalTime){const s=d?Math.round(d.lightSeconds):0;line('Signal travel time',d?`${Math.floor(s/3600)}h ${Math.floor(s%3600/60)}m ${s%60}s`:'—');}
 line('Destination',m.destination);if(this.config.showMilestone){const r=add(root,'smt-milestone','');add(r,'smt-label','LATEST MAJOR MILESTONE');const v=add(r,'bright smt-event-block','');const parts=m.milestone.split(' · ');add(v,'smt-event',parts[0]);if(parts[1])add(v,'smt-date',parts[1]);}
 if(d&&d.stale)add(root,'smt-cache dimmed xsmall','Cached distance · '+new Date(d.at).toLocaleString());
 if(this.config.showIndicators)add(root,'smt-dots dimmed',this.missionData.map((_,i)=>i===this.index?'●':'○').join(' '));return root;
 }
});
