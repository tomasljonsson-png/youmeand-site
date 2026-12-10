(function(){
  var t=document.querySelector('.menu-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.textContent=o?'Close':'Menu';});}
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
    if(!ok){st.textContent='Please add your name and a valid email address.';(name?E:N).focus();return;}
    var label=s.options[s.selectedIndex].text;
    var body='Name: '+name+'\nEmail: '+email+'\nInterested in: '+label+'\nPreferred language: '+f.elements['language'].value+'\nBased in: '+(f.elements['location'].value.trim()||'-')+'\n\n'+(f.elements['message'].value.trim()||'');
    location.href='mailto:info@youmeand.se?subject='+encodeURIComponent('Enquiry: '+label)+'&body='+encodeURIComponent(body);
    st.textContent='Your email app should now open with your message. If nothing happens, write to us directly at info@youmeand.se.';
  });
})();
