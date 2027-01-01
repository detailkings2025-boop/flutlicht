// Bilder für "Durchblick": Fotos, falls vorhanden, sonst Flaggen
const PICS=(()=>{const a=Object.entries(PHOTO).filter(([,p])=>!p.no).map(([k,p])=>{const st=k.startsWith('st:'),n=st?k.slice(3):k;return{n,al:st?[n,...(p.al||[])]:(byName[k]?.al||nameAlts(n)),ph:k,c:p.c}});
  if(a.length<40)for(const [k,n] of Object.entries(NAT))if(k!=='ru')a.push({n:'Flagge: '+n,al:[n,...({'gb-eng':['Großbritannien'],nl:['Holland'],us:['Amerika'],ba:['Bosnien-Herzegowina'],kr:['Korea']}[k]||[])],fl:k,c:''});
  return a.map((x,id)=>({...x,id}))})();
