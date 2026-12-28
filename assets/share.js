/* כפתור שיתוף: לחיצה מעתיקה את הקישור ומציגה הודעה קצרה */
(function(){'use strict';
var T={he:'הקישור הועתק',en:'Link copied',fr:'Lien copié',es:'Enlace copiado',ru:'Ссылка скопирована',ar:'تم نسخ الرابط',zh:'链接已复制'},box,tm;
function say(x){if(!box){box=document.createElement('div');box.setAttribute('role','status');box.id='shToast';box.style.cssText='position:fixed;left:50%;bottom:calc(28px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#0d1b2e;color:#fff;font-size:18px;font-weight:700;padding:14px 26px;border-radius:99px;z-index:99;box-shadow:0 8px 28px rgba(0,0,0,.3);max-width:92vw;pointer-events:none';document.body.appendChild(box);}
 box.textContent=x;box.hidden=false;clearTimeout(tm);tm=setTimeout(function(){box.hidden=true;},2200);}
function old(u,ok){var a=document.createElement('textarea'),f=document.activeElement,r=false;a.value=u;a.readOnly=true;a.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,u.length);try{r=document.execCommand('copy');}catch(e){}a.remove();if(f&&f.focus)f.focus({preventScroll:true});if(r)ok();else say(u);}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-sh]');if(!b)return;e.preventDefault();e.stopPropagation();var u=b.getAttribute('data-sh'),ok=function(){say('✓ '+(T[document.documentElement.lang]||T.en));};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,function(){old(u,ok);});else old(u,ok);},true);
})();
