const fs=require('fs'),{execSync}=require('child_process'),{tools}=require('./src/seo.js');
const SITE=process.env.SITE||'https://hecolister-gif.github.io/Naijatoolshub/';
execSync('npx tailwindcss -i src/in.css -o /tmp/out.css --minify',{stdio:'pipe'});
const css=fs.readFileSync('/tmp/out.css','utf8');
const PAGES=[['about','About'],['privacy','Privacy Policy'],['terms','Terms of Use'],['contact','Contact']];
const links=base=>'<nav aria-label="Footer" class="mx-auto grid max-w-6xl gap-4 px-4 pt-8 text-sm"><div class="flex flex-wrap gap-x-4 gap-y-2">'+tools.map(t=>`<a class="text-gray-600 hover:text-naija-dark" href="${base}${t[0]}/">${t[2]}</a>`).join('')+'</div><div class="flex flex-wrap gap-x-4 gap-y-2 font-semibold">'+PAGES.map(p=>`<a href="${base}${p[0]}/">${p[1]}</a>`).join('')+'</div></nav>';
const tpl=fs.readFileSync('src/page.html','utf8');
const {minify}=require('html-minifier-terser');fs.mkdirSync('dist',{recursive:true});
const out=async(dir,h)=>{const min=await minify(h,{collapseWhitespace:true,conservativeCollapse:true,removeComments:true,minifyCSS:true,minifyJS:true});fs.mkdirSync('dist/'+dir,{recursive:true});fs.writeFileSync('dist/'+dir+'index.html','<!-- (c) 2026 ToolsHub. All rights reserved. -->\n'+min)};
const appJs=fs.readFileSync('src/app.js','utf8');
// Put the tool's own heading and panel in the HTML itself, so it does not depend on JavaScript.
function prerender(h,id,desc){
 const m=appJs.match(new RegExp("\\['"+id+"','([^']*)','([^']*)','([^']*)'"));if(!m)throw new Error('No tool '+id);
 const sub=(a,b)=>{if(!h.includes(a))throw new Error('Missing in page.html: '+a);h=h.replace(a,()=>b)};
 sub('<div id="home">','<div id="home" class="hidden">');
 sub('<div id="toolView" class="mx-auto hidden ','<div id="toolView" class="mx-auto ');
 sub(`<section id="t-${id}" class="tool panel hidden">`,`<section id="t-${id}" class="tool panel">`);
 sub('<div id="guide" class="panel mt-4 hidden">','<div id="guide" class="panel mt-4">');
 sub('shadow-card"></div><div><h1',`shadow-card">${m[1]}</div><div><h1`);
 sub('sm:text-3xl"></h1><p id="tDesc" class="text-sm text-gray-600"></p>',`sm:text-3xl">${m[2]}</h1><p id="tDesc" class="text-sm text-gray-600">${m[3]}</p>`);
 h=h.replace(/<h1 (class="mx-auto mt-5[^>]*)>([\s\S]*?)<\/h1>/,'<p $1>$2</p>').replace(/<h1 (class="text-3xl[^>]*)>(About ToolsHub)<\/h1>/,'<h2 $1>$2</h2>');
 return h}
function app(dir,title,desc,guide,extra,id){let h=tpl;const put=(k,v)=>h=h.split(k).join(v);
 if(dir){h=prerender(h,id,desc);h=h.replace(/<title>.*?<\/title>/,()=>`<title>Free ${title} Online | ToolsHub</title>`).replace(/(name="description" content=")[^"]*/,(m,a)=>a+desc).replace(/(og:title" content=")[^"]*/,(m,a)=>a+title+' | ToolsHub').replace(/(og:description" content=")[^"]*/,(m,a)=>a+desc).replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="../">')}
 put('__CANON__',SITE+dir);put('__GUIDE__',guide);put('__LINKS__',links(''));
 h=h.replace('<style>',()=>extra+'<style>').replace('/*CSS*/',()=>css).replace('/*APP*/',()=>fs.readFileSync('src/app.js','utf8'));out(dir,h)}
app('','','','','');
for(const [i,[slug,id,title,desc,paras,qa]] of tools.entries()){
 const g=`<h2 class="text-xl font-extrabold">How the ${title} works</h2>`+paras.map(p=>`<p class="mt-3 leading-relaxed text-gray-700">${p}</p>`).join('')+'<h2 class="mt-6 text-xl font-extrabold">Questions</h2>'+qa.map(q=>`<h3 class="mt-4 font-bold">${q[0]}</h3><p class="mt-1 text-gray-700">${q[1]}</p>`).join('');
 const more='<h2 class="mt-6 text-xl font-extrabold">More free tools</h2><ul class="mt-3 space-y-2">'+[1,2,3,4].map(n=>tools[(i+n)%tools.length]).map(t=>`<li><a class="text-naija-dark underline" href="${t[0]}/">${t[2]}</a></li>`).join('')+'</ul>';
 const ld=JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:title,description:desc,url:SITE+slug+'/',applicationCategory:'UtilitiesApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}});
 app(slug+'/',title,desc,g+more,`<script type="application/ld+json">${ld}</script>\n<script>window.PAGE='${id}'</script>\n`,id)}
const h2=t=>`<h2 class="mt-6 font-bold">${t}</h2>`,p=t=>`<p class="mt-2 leading-relaxed text-gray-700">${t}</p>`,a=(u,t)=>`<a class="underline" href="${u}" rel="noopener">${t}</a>`;
const issues=a('https://github.com/hecolister-gif/Naijatoolshub/issues','our GitHub page');
const text={
about:p('ToolsHub is a set of free online tools for students, creators, traders and business owners. You can convert currency, calculate, generate and resize without signing up.')+h2('How it works')+p('Most tools run in your browser; the QR Code Generator uses api.qrserver.com. Results are guidance, so confirm money and health matters with a qualified source.'),
privacy:p('Last updated: 26 December 2026.')+h2('What you enter')+p('Photos, dates, passwords and figures you enter in the tools are processed on your device. We do not collect or store them. The QR Code Generator sends the link, text or number you enter to api.qrserver.com to create the image.')+h2('Other services')+p('Our hosting provider receives standard technical data such as your IP address. Fonts load from Google Fonts, and the converter requests rates from open.er-api.com. Sharing a tool opens WhatsApp.')+h2('Advertising and cookies')+p('We plan to show ads through Google AdSense. When ads run, third party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google\'s advertising cookies enable it and its partners to serve ads based on your visits to this and other sites. These third parties may place and read cookies, or use web beacons or IP addresses to collect information.')+p('You can opt out of personalised advertising in '+a('https://adssettings.google.com','Google Ads Settings')+', or opt out of some other vendors at '+a('https://www.aboutads.info','aboutads.info')+'. See '+a('https://policies.google.com/technologies/partner-sites','how Google uses data from partner sites')+'.')+h2('Contact')+p('Questions about privacy can be raised through '+issues+'. Do not post personal information there, as it is public.'),
terms:p('By using ToolsHub you accept these terms.')+h2('Guidance only')+p('Tools are provided free and as they are. Exchange rates, loan figures, prices and health results are estimates, not financial or medical advice. Confirm them before acting.')+h2('Fair use')+p('Do not use the tools for unlawful or misleading purposes. You are responsible for what you create and share.')+h2('Liability')+p('To the extent the law allows, we are not liable for losses from relying on results. We may change tools or these terms.'),
contact:p('Found a bug or want a new tool? Open a message on '+issues+' (a free GitHub account is needed). Messages there are public, so do not include personal information.')};
for(const [slug,title] of PAGES){
 out(slug+'/',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ToolsHub</title><meta name="description" content="${title} for ToolsHub, free online tools."><link rel="canonical" href="${SITE}${slug}/"><style>${css}</style></head><body><header class="border-b bg-white"><div class="mx-auto max-w-6xl px-4 py-4"><a class="text-lg font-extrabold" href="../">🛠️ Tools<span class="text-naija-dark">Hub</span></a></div></header><main class="mx-auto max-w-3xl px-4 py-8"><article class="panel"><h1 class="text-3xl font-extrabold">${title}</h1>${text[slug]}</article></main><footer class="border-t bg-white pb-8">${links('../')}<p class="mx-auto max-w-6xl px-4 pt-6 text-sm text-gray-600">© 2026 ToolsHub. All rights reserved.</p></footer></body></html>`)}
const urls=['',...tools.map(t=>t[0]+'/'),...PAGES.map(x=>x[0]+'/')];
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('\n')+'\n</urlset>\n');
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
fs.writeFileSync('dist/.nojekyll','');
