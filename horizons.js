const AU = 149597870.7;
function parse(text) {
 const match = text.match(/\$\$SOE\s*([\s\S]*?)\$\$EOE/);
 if (!match) throw new Error('No ephemeris returned');
 const row = match[1].trim().split(/\r?\n/)[0].split(',').map(x=>x.trim());
 // VEC_TABLE=1: Julian date, calendar date, X, Y, Z.
 const xyz = row.slice(2,5).map(x=>x === '' ? NaN : Number(x));
 const km = Math.hypot(...xyz);
 if (xyz.length!==3 || !Number.isFinite(km) || km<=0) throw new Error('Invalid vector');
 return {km,au:km/AU,lightSeconds:km/299792.458};
}
function url(id, now) {
 const p = new URLSearchParams({format:'json',COMMAND:`'${id}'`,OBJ_DATA:"'NO'",MAKE_EPHEM:"'YES'",EPHEM_TYPE:"'VECTORS'",CENTER:"'500@399'",TLIST:`'${now.getTime()/86400000+2440587.5}'`,TIME_TYPE:"'UT'",OUT_UNITS:"'KM-S'",VEC_TABLE:"'1'",VEC_CORR:"'NONE'",CSV_FORMAT:"'YES'"});
 return 'https://ssd.jpl.nasa.gov/api/horizons.api?'+p;
}
module.exports={parse,url};
