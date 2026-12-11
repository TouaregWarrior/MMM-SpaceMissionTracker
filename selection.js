const missions=require('./missions');
function select(config,random=Math.random){
 const manual=Array.isArray(config.missions)&&config.missions.length>0;
 const keys=[...new Set(manual?config.missions:Object.keys(missions))].filter(k=>Object.hasOwn(missions,k));
 if(config.randomiseMissions)for(let i=keys.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[keys[i],keys[j]]=[keys[j],keys[i]];}
 const n=Number(config.maxMissions);return {keys,limit:n===0?keys.length:Number.isFinite(n)&&n>0?Math.max(1,Math.floor(n)):10,manual};
}
module.exports={select};
