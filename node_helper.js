const NodeHelper = require('node_helper');
const missions = require('./missions');
const {select}=require('./selection');
const {parse,url} = require('./horizons');
module.exports = NodeHelper.create({
 start(){this.cache=new Map();this.queue=Promise.resolve();},
 socketNotificationReceived(notification,payload){
  if(notification!=='SMT_FETCH'||!payload)return;
  this.queue=this.queue.then(async()=>{
   const data=[]; const fallback=[]; const {keys,limit,manual}=select(payload);
   for(const key of keys){
    if(data.length>=limit)break;
    let entry=this.cache.get(key); const now=new Date();
    if(!entry||Date.now()-entry.at>Math.max(300000,Number(payload.interval)||3600000)){
     try{const response=await fetch(url(missions[key].id,now),{signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error('HTTP '+response.status);const body=await response.json();if(body.error)throw Error(body.error);entry={...parse(body.result||''),at:now.getTime()};this.cache.set(key,entry);}
     catch(e){console.warn('[MMM-SpaceMissionTracker]',key,e.message);entry=entry?{...entry,stale:true}:null;}
    }
    const item={key,...missions[key],reading:entry||null};
    if(entry||manual)data.push(item);else fallback.push(item);
   }
   this.sendSocketNotification('SMT_DATA',{instance:payload.instance,data:data.length?data:fallback.slice(0,limit),at:Date.now()});
  }).catch(e=>console.error('[MMM-SpaceMissionTracker]',e.message));
 }
});
