const OPEN=9,CLOSE=22,$=id=>document.getElementById(id);
const SUPABASE_URL=window.APP_CONFIG?.supabaseUrl;
const SUPABASE_ANON_KEY=window.APP_CONFIG?.supabaseAnonKey;
const clientReady=Boolean(window.supabase&&SUPABASE_URL&&SUPABASE_ANON_KEY&&
  !SUPABASE_URL.includes("YOUR_")&&!SUPABASE_ANON_KEY.includes("YOUR_"));
const db=clientReady?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const P=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Tunis',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const today=P.year+'-'+P.month+'-'+P.day,H=+P.hour;
$('st').textContent=H>=OPEN&&H<CLOSE?'● Ouvert maintenant, ferme à '+CLOSE+':00':'○ Fermé, ouvre à '+OPEN+':00';
$('st').hidden=false;
for(let h=OPEN;h<CLOSE;h++)for(const m of ['00','30'])$('h').add(new Option(String(h).padStart(2,'0')+':'+m));
$('d').min=$('d').value=today;

$('go').addEventListener('click',async()=>{
  const name=$('n').value.trim(),phone=$('p').value.trim(),date=$('d').value,time=$('h').value;
  const barber=$('k').value||'le premier coiffeur libre',service=$('c').value;
  const past=date===today&&+time.slice(0,2)<=H;
  if(!name||!phone||!date||date<today||past){
    $('m').textContent=!name?'Écrivez votre nom.':!phone?'Écrivez votre numéro de téléphone.':past?'Choisissez une heure plus tard.':'Choisissez un jour à venir.';
    return;
  }
  if(!db){
    $('m').textContent='Configuration Supabase manquante. Contactez le responsable du site.';
    return;
  }
  $('go').disabled=true;$('go').textContent='Enregistrement...';
  $('m').textContent='Enregistrement de votre demande...';
  try{
    const {error}=await db.from('bookings').insert({
      customer_name:name,customer_phone:phone,barber,service,booking_date:date,booking_time:time,status:'pending'
    });
    if(error)throw error;
    const message=`Bonjour, je viens d'envoyer une demande de rendez-vous.\nNom : ${name}\nTéléphone : ${phone}\nCoiffeur : ${barber}\nCoupe : ${service}\nDate : ${date.split('-').reverse().join('/')}\nHeure : ${time}\nMerci de confirmer le rendez-vous.`;
    $('m').textContent='Demande enregistrée. WhatsApp va s’ouvrir pour envoyer le message.';
    window.location.href='https://wa.me/21625900001?text='+encodeURIComponent(message);
  }catch(err){
    console.error(err);
    $('m').textContent='Impossible d’enregistrer la demande. Vérifiez votre connexion ou réessayez.';
  }finally{
    $('go').disabled=false;$('go').textContent='Envoyer sur WhatsApp';
  }
});
{const i=document.querySelector(".bb img"),c=i.cloneNode();c.alt="";i.after(c)}
