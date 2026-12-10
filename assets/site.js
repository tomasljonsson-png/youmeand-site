(function(){
  var isSv=document.documentElement.lang==='sv';
  var rawPath=location.pathname||'/';
  var currentEn=isSv?rawPath.replace(/^\/sv(?=\/|$)/,'')||'/':rawPath;
  if(currentEn!=='/'&&!currentEn.endsWith('/'))currentEn+='/';
  var currentSv=isSv?rawPath:(currentEn==='/'?'/sv/':'/sv'+currentEn);
  if(!isSv){
    var nav=document.querySelector('#site-nav');
    if(nav&&!nav.querySelector('[data-language-switch]')){
      var a=document.createElement('a');a.href=currentSv;a.lang='sv';a.hreflang='sv';a.textContent='Svenska';a.setAttribute('data-language-switch','');a.style.cssText='white-space:nowrap;margin-left:6px;padding-left:14px;border-left:1px solid rgba(243,238,228,.35)';nav.appendChild(a);
    }
    var head=document.head;
    [['sv','https://youmeand.se'+currentSv],['en','https://youmeand.se'+currentEn],['x-default','https://youmeand.se'+currentEn]].forEach(function(x){if(!head.querySelector('link[hreflang="'+x[0]+'"][rel="alternate"]')){var l=document.createElement('link');l.rel='alternate';l.hreflang=x[0];l.href=x[1];head.appendChild(l);}});
  }
  var t=document.querySelector('.menu-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?(isSv?'Stäng':'Close'):(isSv?'Meny':'Menu');});}
  var f=document.getElementById('enquiry');if(!f)return;
  var p=new URLSearchParams(location.search).get('interest'),s=document.getElementById('f-interest');
  if(p&&s&&s.querySelector('option[value="'+p+'"]'))s.value=p;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var N=f.elements['name'],E=f.elements['email'],name=N.value.trim(),email=E.value.trim(),ok=true;
    [N,E].forEach(function(el){el.removeAttribute('aria-invalid');});
    if(!name){N.setAttribute('aria-invalid','true');ok=false;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){E.setAttribute('aria-invalid','true');ok=false;}
    var st=document.getElementById('form-status');
    if(!ok){st.textContent=isSv?'Fyll i namn och en giltig e-postadress.':'Please add your name and a valid email address.';(name?E:N).focus();return;}
    var label=s.options[s.selectedIndex].text;
    var body=(isSv?'Namn: ':'Name: ')+name+'\n'+(isSv?'E-post: ':'Email: ')+email+'\n'+(isSv?'Intresserad av: ':'Interested in: ')+label+'\n'+(isSv?'Önskat språk: ':'Preferred language: ')+f.elements['language'].value+'\n'+(isSv?'Bor i: ':'Based in: ')+(f.elements['location'].value.trim()||'-')+'\n\n'+(f.elements['message'].value.trim()||'');
    location.href='mailto:info@youmeand.se?subject='+encodeURIComponent((isSv?'Förfrågan: ':'Enquiry: ')+label)+'&body='+encodeURIComponent(body);
    st.textContent=isSv?'E-postappen bör nu öppnas med meddelandet. Om inget händer, skriv direkt till info@youmeand.se.':'Your email app should now open with your message. If nothing happens, write to us directly at info@youmeand.se.';
  });
})();
