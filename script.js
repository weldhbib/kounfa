const OPEN=9,CLOSE=22,$=i=>document.getElementById(i);
const P=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Tunis',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const today=P.year+'-'+P.month+'-'+P.day,H=+P.hour;
$('st').textContent=H>=OPEN&&H<CLOSE?'● Ouvert maintenant, ferme à '+CLOSE+':00':'○ Fermé, ouvre à '+OPEN+':00';$('st').hidden=false;
for(let h=OPEN;h<CLOSE;h++)for(const m of['00','30'])$('h').add(new Option(String(h).padStart(2,'0')+':'+m));
$('d').min=$('d').value=today;
$('go').addEventListener('click',e=>{
const n=$('n').value.trim(),d=$('d').value;
const past=d===today&&+$('h').value.slice(0,2)<=H;
if(!n||!d||d<today||past){e.preventDefault();$('m').textContent=!n?'Écrivez votre nom.':past?'Choisissez une heure plus tard.':'Choisissez un jour à venir.';return}
$('go').href='https://wa.me/21625900001?text='+encodeURIComponent('Bonjour, je suis '+n+'. Je voudrais réserver avec '+($('k').value||'le premier coiffeur libre')+' : '+$('c').value+', le '+d.split('-').reverse().join('/')+' à '+$('h').value+'.')});
{const i=document.querySelector(".bb img"),c=i.cloneNode();c.alt="";i.after(c)}
