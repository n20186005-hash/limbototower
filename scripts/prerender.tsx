import React from 'react';
import {renderToString} from 'react-dom/server';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {copy,legalCopy,siteName} from '../client/src/lib/siteContent';
import Home from '../client/src/pages/Home';
import LegalPage from '../client/src/components/LegalPage';
import TopicPage from '../client/src/components/TopicPage';
import {topicSlugs,getTopic,topicAlternates,topicGroups} from '../client/src/lib/topics';

const origin='https://limbototower.com';
const dir=path.resolve('dist/public');
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

let template=await readFile(path.join(dir,'index.html'),'utf8');
template=template.replace(/<title>[\s\S]*?<\/title>/g,'').replace(/<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/g,'').replace(/<meta\b[^>]*>/g,tag=>/name="(?:description|twitter:[^"]*)"|property="og:[^"]*"/.test(tag)?'':tag);

type Lang='id'|'en';
type Entry={
  idRoute:string;
  enRoute:string;
  idTitle:string;
  enTitle:string;
  idDesc:string;
  enDesc:string;
  render:(lang:Lang)=>string;
  schema:(lang:Lang)=>string;
};

const legalKinds=['privacy','terms','cookies'] as const;
const descriptions={
  id:['',
    'Informasi privasi Limboto Tower Guide: data teknis, Google Maps, font dan persetujuan analitik.',
    'Syarat panduan independen Limboto Tower: perubahan informasi kunjungan, sumber dan hak konten.',
    'Atur persetujuan Google Analytics dan penyimpanan pilihan browser untuk Limboto Tower Guide.'],
  en:['',
    'Limboto Tower Guide privacy information: technical data, Google Maps, fonts and analytics consent.',
    'Terms for the independent Limboto Tower guide: changing visitor information, sources and content rights.',
    'Manage Google Analytics consent and browser preference storage for Limboto Tower Guide.']
};

const entries:Entry[]=[];

entries.push({
  idRoute:'/',enRoute:'/en/',
  idTitle:copy.id.documentTitle,enTitle:copy.en.documentTitle,
  idDesc:copy.id.metaDescription,enDesc:copy.en.metaDescription,
  render:(lang)=>renderToString(<Home locale={lang} onLocaleToggle={()=>{}}/>),
  schema:(lang)=>`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'TouristAttraction',name:'Menara Keagungan Limboto',alternateName:['Pakaya Tower','Limboto Tower','Menara Pakaya'],url:origin+(lang==='id'?'/':'/en/'),hasMap:'https://maps.app.goo.gl/M5UJnygnGbkTTB3W9',geo:{'@type':'GeoCoordinates',latitude:0.6269984,longitude:122.9798882},address:{'@type':'PostalAddress',streetAddress:'Jl. Baso Bobihoe No.308, Kayubulan',addressLocality:'Limboto',addressRegion:'Gorontalo',postalCode:'96214',addressCountry:'ID'}}).replaceAll('<','\\u003c')}</script><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:copy[lang].faq.map(item=>({'@type':'Question',name:item.q,acceptedAnswer:{'@type':'Answer',text:item.a}}))}).replaceAll('<','\\u003c')}</script>`
});

for(const kind of legalKinds){
  const i=legalKinds.indexOf(kind)+1;
  entries.push({
    idRoute:`/${kind}/`,enRoute:`/en/${kind}/`,
    idTitle:legalCopy.id[kind].title+' | Limboto Tower Guide',enTitle:legalCopy.en[kind].title+' | Limboto Tower Guide',
    idDesc:descriptions.id[i],enDesc:descriptions.en[i],
    render:(lang)=>renderToString(<LegalPage locale={lang} kind={kind} onLocaleToggle={()=>{}} analyticsEnabled={false} onAnalyticsChange={()=>false}/>),
    schema:()=>''
  });
}

for(const slug of topicSlugs){
  const topic=getTopic(slug);
  if(!topic)continue;
  entries.push({
    idRoute:`/${slug}/`,enRoute:`/en/${slug}/`,
    idTitle:topic.id.metaTitle,enTitle:topic.en.metaTitle,
    idDesc:topic.id.metaDescription,enDesc:topic.en.metaDescription,
    render:(lang)=>renderToString(<TopicPage slug={slug} locale={lang} onLocaleToggle={()=>{}}/>),
    schema:(lang)=>{
      const c=topic[lang];
      const breadcrumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
        {'@type':'ListItem',position:1,name:lang==='id'?'Panduan':'Guide',item:origin+(lang==='id'?'/':'/en/')},
        {'@type':'ListItem',position:2,name:topicGroups[topic.group][lang].title,item:origin+(lang==='id'?'/':'/en/')},
        {'@type':'ListItem',position:3,name:c.h1,item:origin+(lang==='id'?`/${slug}/`:`/en/${slug}/`)}
      ]};
      const faq={'@context':'https://schema.org','@type':'FAQPage',mainEntity:c.faq.map(item=>({'@type':'Question',name:item.q,acceptedAnswer:{'@type':'Answer',text:item.a}}))};
      const webPage={'@context':'https://schema.org','@type':'WebPage',name:c.h1,description:c.lead,url:origin+(lang==='id'?`/${slug}/`:`/en/${slug}/`),inLanguage:lang==='id'?'id-ID':'en',isPartOf:{'@type':'WebSite',name:siteName,url:origin}};
      return [breadcrumb,faq,webPage].map(o=>JSON.stringify(o).replaceAll('<','\\u003c')).map(s=>`<script type="application/ld+json">${s}</script>`).join('');
    }
  });
}

function headTags(lang:Lang,title:string,description:string,canonical:string,altId:string,altEn:string){
  return `<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${origin+canonical}"><link rel="alternate" hreflang="id" href="${origin+altId}"><link rel="alternate" hreflang="en" href="${origin+altEn}"><link rel="alternate" hreflang="x-default" href="${origin+altId}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin+canonical}"><meta property="og:locale" content="${lang==='id'?'id_ID':'en_US'}"><meta property="og:image" content="${origin}/assets/icon-512.png"><meta property="og:image:width" content="512"><meta property="og:image:height" content="512"><meta property="og:image:alt" content="${lang==='id'?'Ilustrasi identitas panduan Limboto Tower':'Limboto Tower guide identity illustration'}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${origin}/assets/icon-512.png">`;
}

for(const entry of entries){
  for(const lang of ['id','en'] as Lang[]){
    const route=lang==='id'?entry.idRoute:entry.enRoute;
    const title=lang==='id'?entry.idTitle:entry.enTitle;
    const description=lang==='id'?entry.idDesc:entry.enDesc;
    const head=headTags(lang,title,description,route,entry.idRoute,entry.enRoute);
    const body=entry.render(lang);
    const schema=entry.schema(lang);
    const html=template.replace(/<html lang="[^"]*">/,`<html lang="${lang}">`).replace('</head>',head+schema+'</head>').replace('<div id="root"></div>',`<div id="root">${body}</div>`);
    const target=path.join(dir,route.slice(1),'index.html');
    await mkdir(path.dirname(target),{recursive:true});
    await writeFile(target,html);
  }
}

await writeFile(path.join(dir,'404.html'),'<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>404 — Limboto Tower Guide</title></head><body><main><h1>404</h1><p>Halaman tidak ditemukan / Page not found.</p><a href="/">Panduan Bahasa Indonesia</a> · <a href="/en/">English guide</a></main></body></html>');
await writeFile(path.join(dir,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);

const pairs=entries.map(e=>[e.idRoute,e.enRoute]);
const sitemap=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pairs.flatMap(p=>p.map(route=>`<url><loc>${origin+route}</loc><xhtml:link rel="alternate" hreflang="id" href="${origin+p[0]}"/><xhtml:link rel="alternate" hreflang="en" href="${origin+p[1]}"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin+p[0]}"/></url>`)).join('')}</urlset>`;
await writeFile(path.join(dir,'sitemap.xml'),sitemap);

const total=entries.length*2;
console.log(`Prerendered ${total} pages (${entries.length} entries × 2 languages), noindex404, sitemap and robots.`);
