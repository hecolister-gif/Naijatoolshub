(function(){
'use strict';
var $=function(id){return document.getElementById(id)},all=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var TOOLS=[
['currency','💱','Currency Converter','Convert between world currencies.','usd eur gbp dollar naira exchange rate money'],
['age','🎂','Age Calculator','Your exact age and birthday countdown.','birthday date of birth'],
['words','✍️','Word Counter','Count words, characters and reading time.','essay character sentence blog'],
['qr','📱','QR Code Generator','QR codes for links, text and WhatsApp.','barcode business'],
['image','🖼️','Image Compressor / Resizer','Resize photos for WhatsApp, IG or passport.','picture photo instagram compress'],
['tags','#️⃣','YouTube / TikTok Tag Generator','Hashtags and video title ideas.','hashtag social video'],
['loan','💰','Loan / Interest Calculator','Monthly payment and total to repay.','borrow repayment'],
['bmi','⚖️','BMI Calculator','Check your body mass index.','weight height health'],
['password','🔐','Strong Password Generator','Secure passwords in one tap.','security random'],
['business','🏦','Importer Price Calculator','Selling price in your currency.','profit seller import business'],
['cgpa','🎓','CGPA Calculator','Your GPA and CGPA on the 5-point scale.','gpa grade student university polytechnic result'],
['invoice','🧾','Invoice and Receipt Maker','Make a receipt or invoice and send it on WhatsApp.','bill sales trader shop business'],
['outline','📝','Article Outline Maker','Headings and writing prompts for your topic.','article generator blog writer essay content'],
['hijri','🌙','Islamic Calendar Calculator','Convert Hijri dates and see coming Islamic dates.','hijri muslim ramadan eid arafah muharram date converter'],
['trends','📈','Keyword Trend Research','Compare search interest on Google Trends.','google trends seo keyword blog research'],
['pdf','📄','Images to PDF','Turn photos into one PDF on your own device.','jpg png picture convert document scan'],
['meet','🌍','Time Zone Meeting Planner','See your meeting time in other cities.','timezone world clock call international'],
['units','📏','Unit Converter','Length, weight, temperature, area and more.','metre feet kg pounds celsius fahrenheit litre convert']];
var SLUG={currency:'currency-converter',age:'age-calculator',words:'word-counter',qr:'qr-code-generator',image:'image-compressor',tags:'hashtag-generator',loan:'loan-calculator',bmi:'bmi-calculator',password:'password-generator',business:'import-price-calculator',cgpa:'cgpa-calculator',invoice:'invoice-maker',outline:'article-outline-maker',hijri:'islamic-calendar',trends:'keyword-trends',pdf:'images-to-pdf',meet:'meeting-planner',units:'unit-converter'};
var num=function(v){var s=String(v).replace(/[,\s$%]/g,'');return /^(\d+\.?\d*|\.\d+)$/.test(s)?parseFloat(s):NaN};
var money=function(n,c){return (c?c+' ':'')+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})};
var stat=function(v,l){return '<div class="stat"><b>'+v+'</b><span>'+l+'</span></div>'};
var hint=function(t){return '<p class="note">'+t+'</p>'};
var tt;function toast(m){var t=$('toast');t.textContent=m;t.style.opacity=1;clearTimeout(tt);tt=setTimeout(function(){t.style.opacity=0},1800)}
function copy(text){
 if(!text)return toast('Nothing to copy yet');
 function old(){var a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();toast(ok?'Copied ✓':'Press and hold to copy')}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(function(){toast('Copied ✓')},old);else old();
}

/* grid, search, routing */
function match(q){q=q.trim().toLowerCase();return TOOLS.filter(function(t){var h=(t[2]+' '+t[3]+' '+t[4]).toLowerCase();return q.split(/\s+/).every(function(w){return h.indexOf(w)>-1})})}
function renderGrid(q){var m=match(q||'');$('grid').innerHTML=m.map(function(t){return '<a href="'+SLUG[t[0]]+'/" class="group flex items-start gap-4 rounded-3xl border border-black/5 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:border-naija/40 hover:shadow-lift xl:flex-col"><span class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-naija-soft text-3xl transition group-hover:bg-gold-soft">'+t[1]+'</span><span class="flex flex-1 flex-col"><span class="font-bold leading-snug">'+t[2]+'</span><span class="mt-1 text-sm text-gray-600">'+t[3]+'</span><span class="mt-3 text-sm font-semibold text-naija-dark">Open tool →</span></span></a>'}).join('');
 $('empty').classList.toggle('hidden',m.length>0);$('count').textContent=m.length+(q?' found':' live now')}
var current='';
function route(){
 var id=location.hash?location.hash.replace(/^#\/?/,''):(window.PAGE||''),t=TOOLS.filter(function(x){return x[0]===id})[0];
 current=t?id:'';
 $('home').classList.toggle('hidden',!!t||id==='about');$('hero').classList.toggle('hidden',!!t);document.documentElement.classList.toggle('in-tool',!!t);$('toolView').classList.toggle('hidden',!t);$('about').classList.toggle('hidden',id!=='about');
 $('drop').classList.add('hidden');$('topSearch').value='';
 all('.tool').forEach(function(s){s.classList.toggle('hidden',s.id!=='t-'+id)});
 $('guide').classList.toggle('hidden',!t||t[0]!==window.PAGE);
 if(!(window.PAGE&&!location.hash))document.title=(t?t[2]+' | ':id==='about'?'About | ':'')+'ToolsHub'+(t||id==='about'?'':' | Free Online Tools');
 if(t){$('tIcon').textContent=t[1];$('tName').textContent=t[2];$('tDesc').textContent=t[3];window.scrollTo(0,0);$('tName').focus({preventScroll:true});if(id==='password'&&!$('pw').textContent)generate();if((id==='currency'||id==='business')&&!liveTried)fetchRate()}
 else if(id==='tools'){$('heroSearch').value='';renderGrid('');$('tools').scrollIntoView()}
 else window.scrollTo(0,0);
}
$('heroSearch').addEventListener('input',function(){renderGrid(this.value)});
$('heroForm').addEventListener('submit',function(e){e.preventDefault();var q=$('heroSearch').value,m=match(q);if(q.trim()&&m.length===1)location.hash='#/'+m[0][0];else{$('heroSearch').blur();$('tools').scrollIntoView({behavior:'smooth'})}});
$('topSearch').addEventListener('input',function(){var q=this.value,d=$('drop');d.classList.toggle('hidden',!q.trim());d.innerHTML=match(q).map(function(t){return '<a class="block px-4 py-3 text-sm font-semibold hover:bg-naija-soft" href="#/'+t[0]+'">'+t[1]+' '+t[2]+'</a>'}).join('')||'<p class="px-4 py-3 text-sm">No tool found</p>'});
$('topSearch').addEventListener('keydown',function(e){var m=match(this.value);if(e.key==='Enter'&&this.value.trim()&&m[0])location.hash='#/'+m[0][0];if(e.key==='Escape')$('drop').classList.add('hidden')});
document.addEventListener('click',function(e){if(!e.target.closest('#drop,#topSearch'))$('drop').classList.add('hidden')});
$('share').onclick=function(){var t=$('tName').textContent;window.open('https://wa.me/?text='+encodeURIComponent('Try this free '+t+' on ToolsHub: '+location.href),'_blank','noopener')};

/* converter */
var rates=null,stamp='',liveTried=false,loading=null,edited=false,bizEdited=false;
var CODES='USD EUR GBP NGN CAD AUD NZD CHF JPY CNY INR PKR BDT AED SAR QAR TRY EGP ZAR KES GHS TZS UGX XOF XAF MAD BRL MXN ARS COP IDR MYR PHP SGD HKD KRW THB VND SEK NOK DKK PLN'.split(' ');
var names=null;try{names=new Intl.DisplayNames(['en'],{type:'currency'})}catch(e){}
function fill(id,def){var s=$(id),v=s.value||def;s.innerHTML=(rates?Object.keys(rates):CODES.slice()).sort().map(function(c){return '<option value="'+c+'">'+c+(names?' · '+names.of(c):'')+'</option>'}).join('');s.value=v}
function fillAll(){fill('from','USD');fill('to','EUR');fill('ccur','USD');fill('scur','EUR')}
function cross(f,t){if(f===t)return 1;return rates&&rates[f]>0&&rates[t]>0?rates[t]/rates[f]:null}
var round=function(n){return String(Number(n.toPrecision(6)))};
function setRate(){if(edited)return;var r=cross($('from').value,$('to').value);$('rate').value=r?round(r):'';
 $('rateInfo').textContent=r?(stamp?'🟢 Live reference rate, updated '+stamp:''):'🟠 Live rate unavailable. Type the rate you were quoted.'}
function convert(){var a=num($('amt').value),r=num($('rate').value),f=$('from').value,t=$('to').value;
 $('rateLabel').textContent='Rate: 1 '+f+' in '+t;
 if(!(a>=0)||!(r>0)){$('convFrom').textContent='Enter an amount and rate';$('convOut').textContent='—';return}
 $('convFrom').textContent=money(a,f)+' =';$('convOut').textContent=money(a*r,t)}
$('quick').innerHTML=[10,50,100,500,1000,10000].map(function(n){return '<button type="button" class="chip" data-v="'+n+'">'+n.toLocaleString('en-US')+'</button>'}).join('');
$('quick').onclick=function(e){var b=e.target.closest('[data-v]');if(b){$('amt').value=b.dataset.v;convert()}};
function pair(){edited=false;setRate();convert()}
$('from').onchange=$('to').onchange=pair;
$('swap').onclick=function(){var f=$('from').value;$('from').value=$('to').value;$('to').value=f;pair()};
$('amt').oninput=convert;$('rate').oninput=function(){edited=true;$('rateInfo').textContent='Using your own rate.';convert()};
function fetchRate(){
 if(loading)return loading;liveTried=true;$('rateInfo').textContent='Getting live rate…';
 var c=window.AbortController?new AbortController():null,timer=setTimeout(function(){if(c)c.abort()},7000);
 return loading=fetch('https://open.er-api.com/v6/latest/USD',c?{signal:c.signal}:{}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  if(!(d&&d.rates&&d.rates.USD))throw 0;rates=d.rates;stamp=new Date(d.time_last_update_unix*1000).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});fillAll()
 }).catch(function(){}).then(function(){clearTimeout(timer);loading=null;setRate();convert();bizRate();biz()});
}
$('refresh').onclick=function(){edited=false;fetchRate()};
fillAll();

/* age */
function today(){var n=new Date();return new Date(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))}
function addMonths(d,m){var y=d.getUTCFullYear(),mo=d.getUTCMonth()+m,last=new Date(Date.UTC(y,mo+1,0)).getUTCDate();return new Date(Date.UTC(y,mo,Math.min(d.getUTCDate(),last)))}
(function(){var o=function(v,l){return '<option value="'+v+'">'+l+'</option>'},d=o('','Day'),m=o('','Month'),y=o('','Year'),i;
 for(i=1;i<=31;i++)d+=o(i,i);'January February March April May June July August September October November December'.split(' ').forEach(function(n,k){m+=o(k+1,n)});
 for(i=today().getUTCFullYear();i>=1900;i--)y+=o(i,i);$('dobD').innerHTML=d;$('dobM').innerHTML=m;$('dobY').innerHTML=y})();
function age(){var o=$('ageOut'),d=+$('dobD').value,mo=+$('dobM').value,yr=+$('dobY').value;if(!d||!mo||!yr){o.innerHTML=hint('Pick your date of birth to see your exact age.');return}
 var v=yr+'-'+('0'+mo).slice(-2)+'-'+('0'+d).slice(-2),chk=new Date(Date.UTC(yr,mo-1,d));if(chk.getUTCDate()!==d){o.innerHTML=hint('That month does not have '+d+' days. Check your date.');return}
 var b=new Date(v+'T00:00:00Z'),n=today();if(b>n||b.getUTCFullYear()<1900){o.innerHTML=hint('Enter a date between 1900 and today.');return}
 var m=(n.getUTCFullYear()-b.getUTCFullYear())*12+n.getUTCMonth()-b.getUTCMonth();if(addMonths(b,m)>n)m--;
 var days=Math.round((n-addMonths(b,m))/864e5),y=Math.floor(m/12);
 var k=n.getUTCFullYear()-b.getUTCFullYear(),nx=addMonths(b,k*12);if(nx<n){k++;nx=addMonths(b,k*12)}
 var left=Math.round((nx-n)/864e5);
 o.innerHTML='<div class="grid grid-cols-3 gap-3">'+stat(y,'Years')+stat(m%12,'Months')+stat(days,'Days')+'</div><div class="result mt-3 text-center">'+(left===0?'<p class="big">🎉 Happy Birthday!</p>':'<p class="text-sm font-medium">Next birthday (you turn '+k+')</p><p class="big text-naija-dark">'+left+(left===1?' day':' days')+'</p><p class="text-sm">'+nx.toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p>')+'</div>'+hint('You have lived '+Math.round((n-b)/864e5).toLocaleString('en-US')+' days.')}
['dobD','dobM','dobY'].forEach(function(i){$(i).onchange=age});

/* words */
function count(){var s=$('text').value,w=(s.match(/[\p{L}\p{N}]+(?:['’\-.,][\p{L}\p{N}]+)*/gu)||[]).length,
 sn=s.split(/[.!?…]+(?=\s|$)|\n+/).filter(function(x){return /[\p{L}\p{N}]/u.test(x)}).length,sec=Math.ceil(w/200*60);
 $('wordStats').innerHTML=stat(w,'Words')+stat(Array.from(s).length,'Characters')+stat(sn,'Sentences')+stat(sec<60?sec+' sec':Math.ceil(sec/60)+' min','Reading time')}
$('text').oninput=count;$('clearText').onclick=function(){$('text').value='';count()};$('copyText').onclick=function(){copy($('text').value)};count();

/* qr */
var qrMode='link',qrTimer,qrUrl='';
var QR_API='https://api.qrserver.com/v1/create-qr-code/?size=250x250&margin=10&data=';
/* + or 00 keeps that country code; a local 0... number becomes 234... */
function waNumber(v){var d=v.replace(/[\s\-().]/g,'');if(!/^\+?\d+$/.test(d))return null;if(d[0]==='+')d=d.slice(1);else if(d.slice(0,2)==='00')d=d.slice(2);else if(d[0]==='0'){if(d.length!==11)return null;d='234'+d.slice(1)}return d[0]!=='0'&&d.length>=8&&d.length<=15?d:null}
function makeQR(){clearTimeout(qrTimer);var v=$('qrIn').value.trim(),o=$('qrOut'),m=$('qrMsg'),img=$('qrImg');o.classList.add('hidden');qrUrl='';
 if(!v){m.textContent='Your QR code appears as you type.';return}
 var opens='';
 if(qrMode==='wa'){var n=waNumber(v);if(!n){m.textContent='Enter a full number, e.g. 0803 123 4567, or start with + and your country code.';return}var t=$('waMsg').value.trim();v='https://wa.me/'+n+(t?'?text='+encodeURIComponent(t):'');opens='Opens: '+v+'. '}
 var url;try{url=QR_API+encodeURIComponent(v)}catch(e){url=''}
 if(!url||url.length>2000){m.textContent='That text is too long for a QR code. Please shorten it.';return}
 m.textContent='Creating your QR code…';
 qrTimer=setTimeout(function(){qrUrl=url;
  img.onload=function(){if(qrUrl!==url)return;o.classList.remove('hidden');m.textContent=opens+'Ready. Scan to test before you print.'};
  img.onerror=function(){if(qrUrl!==url)return;m.textContent='Could not create the QR code. Check your internet connection and try again.'};
  if(img.getAttribute('src')===url&&img.complete&&img.naturalWidth)img.onload();else img.src=url},250)}
$('qrIn').oninput=$('waMsg').oninput=makeQR;
all('[data-qr]').forEach(function(b){b.onclick=function(){qrMode=b.dataset.qr;all('[data-qr]').forEach(function(x){x.classList.toggle('on',x===b)});var w=qrMode==='wa';$('waBox').classList.toggle('hidden',!w);$('qrLabel').textContent=w?'WhatsApp number':'Link or text';$('qrIn').placeholder=w?'0803 123 4567':'https://yourshop.com';$('qrIn').inputMode=w?'tel':'text';$('qrIn').value='';makeQR()}});
function save(href,name){var a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove()}
$('qrDl').onclick=function(){var url=qrUrl;if(!url)return;
 fetch(url).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){var u=URL.createObjectURL(b);save(u,'toolshub-qr.png');setTimeout(function(){URL.revokeObjectURL(u)},4000);toast('Not saved? Press and hold the QR code')})
 .catch(function(){toast('Press and hold the QR code to save it')})};

/* image */
var src=null,job=0,url=null,fname='photo';
var kb=function(b){return b<1048576?Math.max(1,Math.round(b/1024))+' KB':(b/1048576).toFixed(2)+' MB'};
function render(){if(!src)return;var id=++job,p=$('preset').value.split('x').map(Number),w=p[0],h=p[1],iw=src.img.naturalWidth,ih=src.img.naturalHeight;
 $('imgOut').classList.add('hidden');
 if(!w){var k=Math.min(1,4096/Math.max(iw,ih));w=Math.round(iw*k);h=Math.round(ih*k)}
 var c=document.createElement('canvas'),x=c.getContext('2d');c.width=w;c.height=h;x.fillStyle='#fff';x.fillRect(0,0,w,h);x.imageSmoothingQuality='high';
 var s=Math[$('fit').value==='cover'?'max':'min'](w/iw,h/ih);x.drawImage(src.img,(w-iw*s)/2,(h-ih*s)/2,iw*s,ih*s);
 c.toBlob(function(b){if(id!==job)return;if(!b){$('imgMsg').textContent='Your phone could not process this photo. Try a smaller size.';return}
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);$('preview').src=url;$('imgDl').href=url;$('imgDl').download=fname+'-'+w+'x'+h+'.jpg';
  $('imgInfo').textContent=w+'×'+h+' px · '+kb(src.size)+' → '+kb(b.size)+(b.size>=src.size?' (not smaller: lower the quality)':' ('+Math.round((1-b.size/src.size)*100)+'% smaller)');
  $('imgOut').classList.remove('hidden');$('imgMsg').textContent='Done. Your photo never left your device.'},'image/jpeg',$('quality').value/100)}
$('file').onchange=function(){var f=this.files[0];if(!f)return;src=null;job++;$('imgOut').classList.add('hidden');var u=URL.createObjectURL(f),i=new Image();
 i.onload=function(){src={img:i,size:f.size};fname=f.name.replace(/\.[^.]+$/,'')||'photo';render();URL.revokeObjectURL(u)};
 i.onerror=function(){URL.revokeObjectURL(u);$('imgMsg').textContent='This file could not be opened. Choose a JPG or PNG photo.'};i.src=u};
$('preset').onchange=$('fit').onchange=render;$('quality').oninput=function(){$('qVal').textContent=this.value;render()};

/* tags */
var allTags='';
$('tagForm').onsubmit=function(e){e.preventDefault();var raw=$('topic').value.trim().replace(/\s+/g,' '),words=raw.match(/[\p{L}\p{M}\p{N}]+/gu);
 if(!words){$('tagMsg').textContent='Type a topic first, e.g. Football.';$('tagOut').classList.add('hidden');return}
 var T=words.map(function(w){return w[0].toUpperCase()+w.slice(1)}).join(''),name=words.join(' ');
 var list=[T,T+'TikTok',T+'Shorts',T+'Video',T+'Tips',T+'Lovers',T+'Daily',T+'2027',T+'Challenge','FYP','ForYou','Shorts','YouTubeShorts','Trending','Viral','Explore','ContentCreator','Creator','HowTo','Community','NewVideo'];
 var seen={},tags=list.filter(function(t){var k=t.toLowerCase();if(seen[k])return false;return seen[k]=true}).slice(0,20).map(function(t){return '#'+t});
 allTags=tags.join(' ');$('tags').innerHTML=tags.map(function(t){return '<span class="rounded-full bg-naija-soft px-3 py-1.5 text-sm font-semibold text-naija-dark">'+t+'</span>'}).join('');
 var year=new Date().getFullYear()+(new Date().getMonth()===11?1:0);
 var titles=[name+': What Nobody Is Telling You','Top 5 '+name+' Moments You Need To See',name+': The Honest Truth','Beginner\'s Guide To '+name+' ('+year+')','I Tried '+name+' For 7 Days. See What Happened!'];
 $('titles').innerHTML='';titles.forEach(function(t){var li=document.createElement('li');li.className='flex items-center justify-between gap-3 rounded-xl bg-paper p-3 text-sm font-medium';var s=document.createElement('span');s.textContent=t;var b=document.createElement('button');b.type='button';b.className='btn-soft shrink-0';b.textContent='Copy';b.onclick=function(){copy(t)};li.appendChild(s);li.appendChild(b);$('titles').appendChild(li)});
 $('tagMsg').textContent='Ready-made ideas, not live trend data. Edit them to match your video.';$('tagOut').classList.remove('hidden')};
$('copyTags').onclick=function(){copy(allTags)};

/* loan */
function loan(){var P=num($('loan').value),i=num($('int').value),n=num($('months').value),o=$('loanOut');
 if(!(P>0&&P<=1e12&&i>=0&&i<=100&&n>=1&&n<=360&&n%1===0)){o.innerHTML=hint('Enter an amount, interest from 0 to 100% and whole months from 1 to 360.');return}
 var r=i/100/($('per').value==='year'?12:1),flat=$('method').value==='flat';
 var M=flat?P/n+P*r:r?P*r/(1-Math.pow(1+r,-n)):P/n,total=M*n,rows='',bal=P;
 for(var k=1;k<=n;k++){var it=flat?P*r:bal*r,pr=M-it;bal=Math.max(0,bal-pr);rows+='<tr class="border-t"><td class="py-2 text-left">'+k+'</td><td>'+money(pr,'')+'</td><td>'+money(it,'')+'</td><td>'+money(bal,'')+'</td></tr>'}
 var open=o.querySelector('details')&&o.querySelector('details').open;
 o.innerHTML='<div class="result"><p class="text-sm font-medium">Monthly payment</p><p class="big text-naija-dark">'+money(M)+'</p></div><div class="mt-3 grid gap-3 sm:grid-cols-3">'+stat(money(P),'You borrow')+stat(money(total-P),'Total interest')+stat(money(total),'Total to pay')+'</div><details class="mt-4"'+(open?' open':'')+'><summary class="cursor-pointer font-semibold">Month-by-month breakdown</summary><div class="mt-2 max-h-80 overflow-auto"><table class="w-full whitespace-nowrap text-right text-xs sm:text-sm"><thead><tr><th class="text-left">Month</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead><tbody>'+rows+'</tbody></table></div></details>'+hint('Excludes lender fees and insurance.')}
['loan','int','months','per','method'].forEach(function(id){$(id).addEventListener('input',loan)});loan();

/* bmi */
function bmi(){var h=num($('height').value),w=num($('weight').value),o=$('bmiOut');
 if(!(h>=80&&h<=250&&w>=20&&w<=350)){o.innerHTML=hint($('height').value&&$('weight').value?'Check your values: height in cm (80–250), weight in kg (20–350).':'Enter your height and weight.');return}
 var b=Math.round(w/Math.pow(h/100,2)*10)/10,c=b<18.5?['Underweight','#1d4ed8']:b<25?['Normal','#007A3B']:b<30?['Overweight','#92600a']:['Obese','#b91c1c'];
 o.innerHTML='<div class="result text-center"><p class="text-sm font-medium">Your BMI</p><p class="big">'+b.toFixed(1)+'</p><p class="text-xl font-bold" style="color:'+c[1]+'">'+c[0]+'</p></div>'+hint('Under 18.5 Underweight · 18.5–24.9 Normal · 25–29.9 Overweight · 30+ Obese')}
$('height').oninput=$('weight').oninput=bmi;bmi();

/* password */
function rand(n){var a=new Uint32Array(1),lim=4294967296-(4294967296%n);do{crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n}
function generate(){var sets=['abcdefghijkmnopqrstuvwxyz','ABCDEFGHJKLMNPQRSTUVWXYZ','23456789'];if($('sym').checked)sets.push('!@#$%&*?-_=+');
 var L=+$('len').value,pool=sets.join(''),p=sets.map(function(s){return s[rand(s.length)]});while(p.length<L)p.push(pool[rand(pool.length)]);
 for(var i=p.length-1;i>0;i--){var j=rand(i+1),t=p[i];p[i]=p[j];p[j]=t}$('pw').textContent=p.join('')}
$('gen').onclick=generate;$('len').oninput=function(){$('lenVal').textContent=this.value;generate()};$('sym').onchange=generate;$('copyPw').onclick=function(){copy($('pw').textContent)};

/* business */
function bizRate(){if(bizEdited)return;var r=cross($('ccur').value,$('scur').value);$('brate').value=r?round(r):''}
function biz(){var c=num($('cost').value),p=num($('profit').value),r=num($('brate').value),x=num($('extra').value||'0'),o=$('bizOut'),f=$('ccur').value,t=$('scur').value;
 $('costLabel').textContent='Cost price per item ('+f+')';$('brateLabel').textContent='Your rate: 1 '+f+' in '+t;$('extraLabel').textContent='Shipping + duty per item ('+t+')';
 if(!(c>0&&p>=0&&r>0&&x>=0)){o.innerHTML=hint('Enter your cost price, profit and exchange rate to see your selling price.');return}
 var cost=c*r+x,sell=cost*(1+p/100);
 o.innerHTML='<div class="result"><p class="text-sm font-medium">Sell each item for</p><p class="big text-naija-dark">'+money(sell,t)+'</p></div><div class="mt-3 grid gap-3 sm:grid-cols-3">'+stat(money(cost,t),'Your total cost')+stat(money(sell-cost,t),'Profit per item')+stat(money(sell/r,f),'Selling price in '+f)+'</div>'+hint('Profit is a markup on your total cost.')}
['cost','profit','extra'].forEach(function(id){$(id).oninput=biz});$('brate').oninput=function(){bizEdited=true;biz()};
$('ccur').onchange=$('scur').onchange=function(){bizEdited=false;bizRate();biz()};
$('useLive').onclick=function(){bizEdited=false;function use(){bizRate();biz();toast(rates?'Live reference rate applied':'Live rate unavailable')}if(rates)use();else fetchRate().then(use)};
setRate();convert();bizRate();biz();

/* cgpa */
function courseRow(){var d=document.createElement('div'),n=$('courses').children.length+1;d.className='grid grid-cols-2 gap-2';
 d.innerHTML='<input class="field" inputmode="numeric" placeholder="Units" aria-label="Course '+n+' units"><select class="field" aria-label="Course '+n+' grade"><option value="">Grade</option><option value="5">A</option><option value="4">B</option><option value="3">C</option><option value="2">D</option><option value="1">E</option><option value="0">F</option></select>';
 $('courses').appendChild(d)}
function cgpa(){var units=0,points=0,bad=false,o=$('cgpaOut');
 all('#courses > div').forEach(function(d){var u=d.querySelector('input').value.trim(),g=d.querySelector('select').value;if(!u||g==='')return;var n=num(u);if(!(n>=1&&n<=30&&n%1===0)){bad=true;return}units+=n;points+=n*g});
 if(bad){o.innerHTML=hint('Units must be a whole number from 1 to 30.');return}
 if(!units){o.innerHTML=hint('Enter the units and grade for each course.');return}
 var html='<div class="result text-center"><p class="text-sm font-medium">GPA for these courses</p><p class="big text-naija-dark">'+(points/units).toFixed(2)+'</p><p class="text-sm">'+units+' units</p></div>';
 var pc=$('prevCgpa').value.trim(),pu=$('prevUnits').value.trim();
 if(pc||pu){var c=num(pc),n=num(pu);
  if(c>=0&&c<=5&&n>=1&&n<=500)html+='<div class="result mt-3 text-center"><p class="text-sm font-medium">New CGPA</p><p class="big text-naija-dark">'+((c*n+points)/(n+units)).toFixed(2)+'</p><p class="text-sm">'+(n+units)+' units in total</p></div>';
  else html+=hint('For your CGPA, enter both a previous CGPA (0 to 5) and previous units.')}
 o.innerHTML=html}
function resetCourses(){$('courses').innerHTML='';for(var i=0;i<5;i++)courseRow();cgpa()}
$('addCourse').onclick=function(){courseRow()};
$('clearCourses').onclick=function(){$('prevCgpa').value='';$('prevUnits').value='';resetCourses()};
$('t-cgpa').addEventListener('input',cgpa);$('t-cgpa').addEventListener('change',cgpa);
resetCourses();

/* invoice */
var invText='';
function itemRow(){var d=document.createElement('div'),n=$('invItems').children.length+1;d.className='grid grid-cols-3 gap-2';
 d.innerHTML='<input class="field col-span-3" data-k="name" maxlength="60" placeholder="Item name" aria-label="Item '+n+' name"><input class="field" data-k="qty" inputmode="decimal" placeholder="Qty" aria-label="Item '+n+' quantity"><input class="field col-span-2" data-k="price" inputmode="decimal" placeholder="Price each (₦)" aria-label="Item '+n+' price">';
 $('invItems').appendChild(d)}
function invoice(){var lines=[],total=0,bad=false;
 all('#invItems > div').forEach(function(d){var v=function(k){return d.querySelector('[data-k="'+k+'"]').value.trim()},name=v('name'),q=v('qty'),p=v('price');
  if(!name&&!q&&!p)return;var qty=q?num(q):1,price=num(p);
  if(!name||!(qty>0&&qty<=1e6)||!(price>=0&&price<=1e12)){bad=true;return}
  var amt=Math.round(qty*price*100)/100;total+=amt;lines.push(name+'\n  '+qty+' x '+money(price,'₦')+' = '+money(amt,'₦'))});
 var paidRaw=$('invPaid').value.trim(),paid=num(paidRaw),biz=$('invBiz').value.trim(),msg='';
 if(bad)msg='Each item needs a name and a price. Quantity must be more than 0.';
 else if(paidRaw&&!(paid>=0))msg='Check the amount paid.';
 else if(!biz||!lines.length)msg='Enter your business name and at least one item.';
 invText='';
 if(!msg){var type=$('invType').value,phone=$('invPhone').value.trim(),cust=$('invCust').value.trim();
  var out=[biz.toUpperCase()];if(phone)out.push(phone);
  out.push('',type.toUpperCase(),'Date: '+new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}));
  if(cust)out.push('Customer: '+cust);
  out.push('');out=out.concat(lines);out.push('','TOTAL: '+money(total,'₦'));
  if(paidRaw){var left=Math.round((total-paid)*100)/100;out.push('Paid: '+money(paid,'₦'),(left<0?'Change: ':'Balance: ')+money(Math.abs(left),'₦'))}
  out.push('','Thank you!');invText=out.join('\n')}
 $('invMsg').innerHTML=msg?hint(msg):'';$('invOut').textContent=invText;$('invOut').classList.toggle('hidden',!invText)}
function resetInvoice(){$('invItems').innerHTML='';itemRow();itemRow();$('invCust').value='';$('invPaid').value='';invoice()}
$('addItem').onclick=itemRow;$('invClear').onclick=resetInvoice;
$('invCopy').onclick=function(){copy(invText)};
$('invSend').onclick=function(){if(!invText)return toast('Fill in the details first');window.open('https://wa.me/?text='+encodeURIComponent(invText),'_blank','noopener')};
$('t-invoice').addEventListener('input',invoice);$('t-invoice').addEventListener('change',invoice);
resetInvoice();

/* article outline */
var outText='';
var OUTLINES={
how:['A practical guide to {t}',['Introduction','Who needs this guide, and what problem does it solve?'],['What you need','List the tools, money, time or skills required.'],['Step-by-step','Explain each step in order, with an example.'],['Common mistakes','What goes wrong, and how can the reader avoid it?'],['Conclusion','Sum up and give the first action to take.']],
list:['Useful tips on {t}',['Introduction','Why should the reader care about this topic?'],['Tip 1','Give the most useful tip first, with an example.'],['Tip 2','Share a way to save time or money.'],['Tip 3','Warn about a common mistake.'],['Tip 4','Add something from your own experience.'],['Conclusion','Which tip should the reader try today?']],
explain:['{t}: what you should know',['Introduction','Say what the topic is in one or two simple sentences.'],['Background','How did it start, or why does it matter now?'],['How it works','Break it into simple parts, with an example.'],['Benefits and challenges','Give both sides fairly.'],['Common questions','Answer three questions readers often ask.'],['Conclusion','What is the one thing to remember?']],
opinion:['My view on {t}',['Introduction','State your position clearly.'],['Reason 1','Give your strongest reason and your evidence.'],['Reason 2','Add a real example or experience.'],['The other side','What would someone who disagrees say? Answer them fairly.'],['Conclusion','Restate your view and invite readers to respond.']]};
$('outForm').onsubmit=function(e){e.preventDefault();var t=$('outTopic').value.trim().replace(/\s+/g,' ');outText='';
 if(t){var o=OUTLINES[$('outType').value],title=o[0].replace('{t}',function(){return t});
  outText=title.charAt(0).toUpperCase()+title.slice(1)+'\n\n'+o.slice(1).map(function(s){return s[0]+'\n- '+s[1]}).join('\n\n')}
 $('outMsg').textContent=t?'':'Type a topic first.';$('outOut').textContent=outText;$('outOut').classList.toggle('hidden',!t)};
$('outCopy').onclick=function(){copy(outText)};

/* islamic calendar */
var HM=['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Ula','Jumada al-Akhirah','Rajab',"Sha'ban",'Ramadan','Shawwal',"Dhul Qa'dah",'Dhul Hijjah'];
var hFmt=null;try{hFmt=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura-nu-latn',{timeZone:'UTC',day:'numeric',month:'numeric',year:'numeric'});if(hFmt.resolvedOptions().calendar!=='islamic-umalqura')hFmt=null}catch(e){}
var DAY=864e5;
function toH(ms){var o={};hFmt.formatToParts(new Date(ms+Number($('hAdj').value)*DAY)).forEach(function(p){o[p.type]=parseInt(p.value,10)});return {d:o.day,m:o.month,y:o.year||o.relatedYear}}
function fromH(y,m,d){var est=Date.UTC(622,6,19)+Math.round((y-1)*354.367+(m-1)*29.53+d-1)*DAY;for(var i=-10;i<=10;i++){var h=toH(est+i*DAY);if(h.y===y&&h.m===m&&h.d===d)return est+i*DAY}return null}
var hName=function(h){return h.d+' '+HM[h.m-1]+' '+h.y+' AH'};
var gName=function(ms){return new Date(ms).toLocaleDateString('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'})};
function gConv(){var v=$('gDate').value,ms=v?Date.parse(v+'T00:00:00Z'):NaN;
 $('gOut').textContent=!v?'Pick a date.':ms>=Date.UTC(1940,0,1)&&ms<=Date.UTC(2076,11,31)?gName(ms)+' = '+hName(toH(ms)):'Pick a date from 1940 to 2076.'}
function hConv(){var d=num($('hD').value),y=num($('hY').value),m=+$('hM').value,o=$('hOut');
 if(!$('hD').value.trim()||!$('hY').value.trim())return void(o.textContent='Enter a Hijri day and year.');
 if(!(d>=1&&d<=30&&d%1===0&&y>=1360&&y<=1499&&y%1===0))return void(o.textContent='Enter a day from 1 to 30 and a year from 1360 to 1499.');
 var ms=fromH(y,m,d);o.textContent=ms===null?'That month has no day '+d+' in this calendar.':hName({d:d,m:m,y:y})+' = '+gName(ms)}
function hRender(){var t=today().getTime(),h=toH(t);$('hToday').textContent=hName(h);
 var list=[['Islamic New Year',1,1],['Ashura',1,10],['Ramadan begins',9,1],['Eid al-Fitr',10,1],['Day of Arafah',12,9],['Eid al-Adha',12,10]].map(function(e){var ms=fromH(h.y,e[1],e[2]);if(ms<t)ms=fromH(h.y+1,e[1],e[2]);return [e[0],ms]}).sort(function(a,b){return a[1]-b[1]});
 $('hEvents').innerHTML=list.map(function(e){var n=Math.round((e[1]-t)/DAY);return '<li class="rounded-xl bg-paper p-3 text-sm"><b>'+e[0]+'</b><br>'+gName(e[1])+' · '+(n===0?'today':'in '+n+(n===1?' day':' days'))+'</li>'}).join('');gConv();hConv()}
if(hFmt){$('hM').innerHTML=HM.map(function(n,i){return '<option value="'+(i+1)+'">'+n+'</option>'}).join('');
 var now=today();$('gDate').value=now.toISOString().slice(0,10);
 $('hAdj').onchange=hRender;$('gDate').oninput=gConv;$('hD').oninput=$('hY').oninput=$('hM').onchange=hConv;hRender();
}else $('t-hijri').innerHTML=hint('This browser cannot show the Islamic calendar. Please update it or try Chrome.');

/* trends */
$('trForm').onsubmit=function(e){e.preventDefault();var q=$('trQ').value.split(',').map(function(s){return s.trim()}).filter(Boolean);
 if(!q.length||q.length>5)return void($('trMsg').textContent='Enter 1 to 5 keywords, separated by commas.');
 var u='https://trends.google.com/trends/explore?date='+encodeURIComponent($('trTime').value)+($('trGeo').value?'&geo='+$('trGeo').value:'')+'&q='+q.map(encodeURIComponent).join(',');
 $('trMsg').textContent="Opening Google's website in a new tab.";window.open(u,'_blank','noopener')};

/* images to pdf */
var pdfJob=0,pdfUrl=null;
function loadJpeg(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){URL.revokeObjectURL(u);var s=Math.min(1,2000/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas'),x=c.getContext('2d');
  c.width=Math.max(1,Math.round(im.naturalWidth*s));c.height=Math.max(1,Math.round(im.naturalHeight*s));x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  var bin=atob(c.toDataURL('image/jpeg',0.85).split(',')[1]),b=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);ok({w:c.width,h:c.height,data:b})};
 im.onerror=function(){URL.revokeObjectURL(u);no()};im.src=u})}
function makePdf(imgs){var parts=[],len=0,off=[];
 function put(p){parts.push(p);len+=p.length}
 function obj(n,body,stream){off[n]=len;put(n+' 0 obj\n'+body+'\n');if(stream){put('stream\n');put(stream);put('\nendstream\n')}put('endobj\n')}
 put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+imgs.length+' /Kids ['+imgs.map(function(_,i){return (3+i*3)+' 0 R'}).join(' ')+'] >>');
 imgs.forEach(function(m,i){var n=3+i*3,wide=m.w>m.h,W=wide?842:595,H=wide?595:842,s=Math.min((W-40)/m.w,(H-40)/m.h),w=(m.w*s).toFixed(2),h=(m.h*s).toFixed(2),
  draw='q '+w+' 0 0 '+h+' '+((W-m.w*s)/2).toFixed(2)+' '+((H-m.h*s)/2).toFixed(2)+' cm /I Do Q';
  obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /I '+(n+2)+' 0 R >> >> /Contents '+(n+1)+' 0 R >>');
  obj(n+1,'<< /Length '+draw.length+' >>',draw);
  obj(n+2,'<< /Type /XObject /Subtype /Image /Width '+m.w+' /Height '+m.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+m.data.length+' >>',m.data)});
 var start=len,count=3+imgs.length*3;put('xref\n0 '+count+'\n0000000000 65535 f \n');
 for(var n=1;n<count;n++)put(('000000000'+off[n]).slice(-10)+' 00000 n \n');
 put('trailer\n<< /Size '+count+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})}
$('pdfFiles').onchange=function(){var files=Array.prototype.slice.call(this.files),job=++pdfJob,msg=$('pdfMsg'),dl=$('pdfDl'),imgs=[];
 dl.classList.add('hidden');$('pdfList').innerHTML='';
 if(!files.length)return void(msg.textContent='Choose at least one photo.');
 if(files.length>20)return void(msg.textContent='Choose 20 photos or fewer.');
 msg.textContent='Making your PDF…';
 files.reduce(function(p,f){return p.then(function(){if(job!==pdfJob)return;return loadJpeg(f).then(function(m){imgs.push(m);var li=document.createElement('li');li.className='rounded-xl bg-paper p-3 text-sm';li.textContent=imgs.length+'. '+f.name;$('pdfList').appendChild(li)})})},Promise.resolve()).then(function(){
  if(job!==pdfJob)return;var blob=makePdf(imgs);if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(blob);dl.href=pdfUrl;dl.classList.remove('hidden');
  msg.textContent=imgs.length+(imgs.length===1?' page':' pages')+' ready · '+(blob.size/1048576).toFixed(2)+' MB'},function(){if(job===pdfJob)msg.textContent='One file could not be opened. Choose JPG or PNG photos.'})};

/* meeting planner */
var CITIES=[['Lagos','Africa/Lagos'],['Accra','Africa/Accra'],['Nairobi','Africa/Nairobi'],['Johannesburg','Africa/Johannesburg'],['Cairo','Africa/Cairo'],['London','Europe/London'],['Paris','Europe/Paris'],['Berlin','Europe/Berlin'],['Istanbul','Europe/Istanbul'],['Riyadh','Asia/Riyadh'],['Dubai','Asia/Dubai'],['Karachi','Asia/Karachi'],['India (Delhi, Mumbai)','Asia/Kolkata'],['Dhaka','Asia/Dhaka'],['Singapore','Asia/Singapore'],['China (Beijing)','Asia/Shanghai'],['Tokyo','Asia/Tokyo'],['Sydney','Australia/Sydney'],['New York','America/New_York'],['Chicago','America/Chicago'],['Los Angeles','America/Los_Angeles'],['Toronto','America/Toronto'],['Sao Paulo','America/Sao_Paulo']];
var mtExtra=[5,18],mtText='';
function wall(ms,tz){var o={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(new Date(ms)).forEach(function(p){o[p.type]=parseInt(p.value,10)});return Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute)}
function toUtc(local,tz){var t=local-(wall(local,tz)-local);return local-(wall(t,tz)-t)}
function meet(){var v=$('mtWhen').value,local=v?Date.parse(v+':00Z'):NaN,from=+$('mtFrom').value,out=$('mtOut');mtText='';
 if(isNaN(local)){out.innerHTML='<li class="note">Pick a date and time.</li>';return}
 var tz=CITIES[from][1],utc=toUtc(local,tz),lines=[],html='';
 if(wall(utc,tz)!==local){out.innerHTML='<li class="note">That time is skipped there because the clocks change. Pick another time.</li>';return}
 [from].concat(mtExtra.filter(function(i){return i!==from})).forEach(function(i,n){var w=new Date(wall(utc,CITIES[i][1])),h=w.getUTCHours(),
  s=w.toLocaleString('en-GB',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true});
  lines.push(CITIES[i][0]+': '+s);
  html+='<li class="flex items-center justify-between gap-3 rounded-xl bg-paper p-3 text-sm"><span><b>'+CITIES[i][0]+'</b><br>'+s+(h<8||h>=18?' · outside 8am to 6pm':'')+'</span>'+(n?'<button class="btn-soft shrink-0" data-rm="'+i+'" aria-label="Remove '+CITIES[i][0]+'">✕</button>':'')+'</li>'});
 mtText=lines.join('\n');out.innerHTML=html}
(function(){var opts=CITIES.map(function(c,i){return '<option value="'+i+'">'+c[0]+'</option>'}).join('');
 $('mtFrom').innerHTML=opts;$('mtAdd').innerHTML='<option value="">Choose a city…</option>'+opts;
 var n=new Date(Date.now()+36e5),z=function(x){return ('0'+x).slice(-2)};
 var mine='';try{mine=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
 CITIES.forEach(function(c,i){if(c[1]===mine)$('mtFrom').value=i});
 var w=new Date(wall(n.getTime(),CITIES[+$('mtFrom').value][1]));
 $('mtWhen').value=w.getUTCFullYear()+'-'+z(w.getUTCMonth()+1)+'-'+z(w.getUTCDate())+'T'+z(w.getUTCHours())+':00'})();
$('mtFrom').onchange=$('mtWhen').oninput=meet;
$('mtAdd').onchange=function(){if(this.value!==''&&mtExtra.indexOf(+this.value)<0)mtExtra.push(+this.value);this.value='';meet()};
$('mtOut').onclick=function(e){var b=e.target.closest('[data-rm]');if(!b)return;mtExtra=mtExtra.filter(function(i){return i!==+b.dataset.rm});meet()};
$('mtCopy').onclick=function(){copy(mtText)};
meet();

/* units: each factor is the size in the base unit */
var UNITS={Length:{metre:1,kilometre:1000,centimetre:0.01,millimetre:0.001,mile:1609.344,yard:0.9144,foot:0.3048,inch:0.0254},
Weight:{kilogram:1,gram:0.001,tonne:1000,pound:0.45359237,ounce:0.028349523125},
Temperature:{Celsius:1,Fahrenheit:1,Kelvin:1},
Area:{'square metre':1,'square foot':0.09290304,'square kilometre':1e6,hectare:1e4,acre:4046.8564224},
Volume:{litre:1,millilitre:0.001,'cubic metre':1000,'US gallon':3.785411784,'UK gallon':4.54609},
Speed:{'km per hour':1,'miles per hour':1.609344,'metres per second':3.6,knot:1.852},
Data:{MB:1,KB:0.001,GB:1000,TB:1e6}};
function unOpts(list){return list.map(function(n){return '<option>'+n+'</option>'}).join('')}
function unSet(){var k=Object.keys(UNITS[$('unType').value]);$('unFrom').innerHTML=$('unTo').innerHTML=unOpts(k);$('unTo').selectedIndex=1;unCalc()}
function unCalc(){var raw=$('unVal').value.replace(/[,\s]/g,''),v=/^-?(\d+\.?\d*|\.\d+)$/.test(raw)?parseFloat(raw):NaN,type=$('unType').value,f=$('unFrom').value,t=$('unTo').value,o=$('unOut'),r;
 if(isNaN(v)){o.textContent='Enter a number';return}
 if(type==='Temperature'){var c=f==='Fahrenheit'?(v-32)*5/9:f==='Kelvin'?v-273.15:v;
  if(c< -273.15-1e-9){o.textContent='Below absolute zero';return}
  r=t==='Fahrenheit'?c*9/5+32:t==='Kelvin'?c+273.15:c}
 else{if(v<0){o.textContent='Enter 0 or more';return}r=v*UNITS[type][f]/UNITS[type][t]}
 o.textContent=Number(r.toPrecision(10)).toLocaleString('en-US',{maximumSignificantDigits:10})+' '+t}
$('unType').innerHTML=unOpts(Object.keys(UNITS));$('unType').onchange=unSet;$('unVal').oninput=$('unFrom').onchange=$('unTo').onchange=unCalc;
$('unSwap').onclick=function(){var a=$('unFrom').value;$('unFrom').value=$('unTo').value;$('unTo').value=a;unCalc()};
unSet();

$('year').textContent=new Date().getFullYear();
renderGrid('');window.addEventListener('hashchange',route);route();
})();
