const toggle=document.querySelector('[data-menu-toggle]');const menu=document.querySelector('[data-mobile-menu]');const close=document.querySelector('[data-menu-close]');const setMenu=(open)=>{menu?.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);toggle?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-hidden',String(!open));if(open)close?.focus();else toggle?.focus();};toggle?.addEventListener('click',()=>setMenu(true));close?.addEventListener('click',()=>setMenu(false));menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.classList.contains('open'))setMenu(false);if(e.key==='Tab'&&menu?.classList.contains('open')){const els=[...menu.querySelectorAll('button,a')];const i=els.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&i===els.length-1){e.preventDefault();els[0].focus()}}});
const io='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08}):null;document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('visible'));
// Below-the-fold service video: load only when on screen, never on initial hero load.
document.querySelectorAll('video[data-optional-video]').forEach(video=>{
  let started=false;
  const start=()=>{
    if(started || window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData)return;
    started=true; video.src=video.dataset.videoSrc; video.load();video.play().catch(()=>{});
  };
  video.addEventListener('error',()=>{video.removeAttribute('src');video.load();});
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){start();if(started)observer.unobserve(video)}
    }),{threshold:0.05});observer.observe(video);
  }else start();
});
document.querySelectorAll('[data-featured-play]').forEach(btn=>btn.addEventListener('click',()=>{const frame=btn.closest('.feature-film');const video=frame?.querySelector('video');if(!video)return;video.hidden=false;video.controls=true;video.muted=false;video.play().then(()=>{btn.hidden=true;frame.querySelector('.film-empty')?.setAttribute('hidden','')}).catch(()=>{video.hidden=true;btn.hidden=true;frame.querySelector('.film-empty')?.removeAttribute('hidden')})}));
document.querySelectorAll('form[data-purpose-form]').forEach(form=>{const purpose=form.querySelector('[data-purpose-select]');const panel=form.querySelector('[data-service-fields]');const controls=panel?.querySelectorAll('input,select')||[];function update(){const show=purpose.value==='Service request';panel.hidden=!show;controls.forEach(el=>{el.disabled=!show;el.required=show&&['service_address','city','postal_code'].includes(el.name)});};purpose.addEventListener('change',update);update()});
document.querySelectorAll('form[data-contact-form]').forEach(form=>form.addEventListener('submit',async e=>{e.preventDefault();const msg=form.querySelector('[role=status]');if(!form.checkValidity()){form.reportValidity();return;}const fd=new FormData(form);if(fd.get('website'))return;if(['localhost','127.0.0.1'].includes(location.hostname)||location.hostname.startsWith('192.168.')||location.hostname.startsWith('10.')){msg.textContent='Preview mode: submissions work after deployment to Netlify. No request was sent. Call or email our team to reach us now.';return;}msg.textContent='Sending your message…';const button=form.querySelector('button[type=submit]');if(button)button.disabled=true;try{const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()});if(!response.ok)throw Error('Delivery unavailable');form.reset();form.querySelector('[data-purpose-select]')?.dispatchEvent(new Event('change'));msg.textContent='Thank you! Your message has been submitted. We will follow up to discuss next steps.';}catch(err){msg.textContent='We could not confirm delivery. Please call (760) 832-8300 or email info@desertcoolerspecialist.com.';}finally{if(button)button.disabled=false}}));

// Home and About heroes: recreate the video at each desktop/mobile breakpoint change.
// Recreating the element avoids browser-specific stale media decoders/source caches.
(() => {
  const hero = document.querySelector('[data-responsive-hero]')?.closest('.hero');
  if (!hero) return;
  let video = hero.querySelector('video[data-responsive-hero]');
  if (!video) return;

  const mobile = window.matchMedia('(max-width: 820px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const desktopSrc = video.dataset.desktopSrc;
  const mobileSrc = video.dataset.mobileSrc;
  const debug = new URLSearchParams(location.search).has('heroDebug');
  let selectedMode = '';
  let visible = true;
  let observer;
  let debugLabel;

  if (debug) {
    debugLabel = document.createElement('output');
    debugLabel.className = 'hero-debug-label';
    debugLabel.setAttribute('aria-live', 'polite');
    hero.append(debugLabel);
  }
  function report(status) {
    const active = video?.dataset.activeHero || 'poster';
    const src = video?.currentSrc || video?.src || '';
    if (debugLabel) debugLabel.textContent = `Hero: ${active} | ${status} | viewport ${innerWidth}px | ${src.split('/').pop()}`;
    if (debug) console.info('[DCS hero]', {active, status, width: innerWidth, src});
  }
  function enabled() {return !reduce.matches && !connection?.saveData;}
  function stop() {
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
    }
    selectedMode = '';
  }
  function sync() {
    if (!enabled()) {
      if (selectedMode) stop();
      report('poster preference');
      return;
    }
    const mode = mobile.matches ? 'mobile' : 'desktop';
    if (mode !== selectedMode) {
      const next = document.createElement('video');
      next.className = 'responsive-hero-video';
      next.setAttribute('data-responsive-hero', '');
      next.setAttribute('autoplay', '');
      next.setAttribute('muted', '');
      next.muted = true;
      next.defaultMuted = true;
      next.loop = true;
      next.playsInline = true;
      next.setAttribute('playsinline', '');
      next.setAttribute('preload', 'none');
      next.setAttribute('aria-hidden', 'true');
      next.dataset.desktopSrc = desktopSrc;
      next.dataset.mobileSrc = mobileSrc;
      next.dataset.activeHero = mode;
      next.addEventListener('loadeddata', () => report('ready'));
      next.addEventListener('error', () => report('media error - check Network'));
      const previous = video;
      video = next;
      hero.insertBefore(next, hero.querySelector('.container'));
      // DOM replacement: the previous decoder and media request are discarded.
      previous.pause();
      previous.removeAttribute('src');
      previous.load();
      previous.remove();
      selectedMode = mode;
      next.src = mode === 'mobile' ? mobileSrc : desktopSrc;
      report('loading');
    }
    if (visible && !document.hidden) video.play().catch(() => report('autoplay blocked'));
    else video.pause();
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      visible = !!entries[0]?.isIntersecting;
      if (!visible) video.pause();
      else sync();
    }, {threshold:0.02});
    // Observe the stable hero section, not the video node that gets replaced.
    observer.observe(hero);
  }
  mobile.addEventListener?.('change', sync);
  reduce.addEventListener?.('change', sync);
  connection?.addEventListener?.('change', sync);
  window.addEventListener('resize', sync, {passive:true});
  document.addEventListener('visibilitychange', sync);
  sync();
})();

// Homepage service reels: no video URL until approaching viewport; pause when offscreen.
(() => {
  const videos=[...document.querySelectorAll('video[data-service-card-video]')];
  if(!videos.length) return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const dataConnection=navigator.connection;
  const allowed=()=>!reduce.matches&&!dataConnection?.saveData;
  const onVisible=(video,visible)=>{
    if(!allowed()){video.pause();return;}
    if(!visible || document.hidden){video.pause();return;}
    if(!video.dataset.loaded){
      video.dataset.loaded='true';
      video.src=video.dataset.src;
      video.load();
    }
    video.play().catch(()=>{});
  };
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        entry.target.dataset.inView=String(entry.isIntersecting);
        onVisible(entry.target,entry.isIntersecting);
      }
    },{rootMargin:'100px 0px',threshold:0.01});
    videos.forEach(v=>observer.observe(v));
  }else videos.forEach(v=>onVisible(v,true));
  const refresh=()=>videos.forEach(v=>onVisible(v,v.dataset.inView!=='false'));
  document.addEventListener('visibilitychange',refresh);
  reduce.addEventListener?.('change',refresh);
  dataConnection?.addEventListener?.('change',refresh);
})();

// Dedicated service-page hero player: poster first, no playback when reduced motion or Save-Data is enabled.
(()=>{
 const video=document.querySelector('video[data-service-hero]');
 if(!video)return;
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const saveData=()=>!!navigator.connection?.saveData;
 const allowed=()=>!media.matches&&!saveData()&&!document.hidden;
 let started=false;
 function sync(){
  if(!allowed()){video.pause();video.classList.remove('is-playing');return;}
  if(!started){const url=video.dataset.src;if(!url)return;video.src=url;video.load();started=true;}
  const result=video.play();if(result?.catch)result.catch(()=>video.classList.remove('is-playing'));
 }
 video.addEventListener('playing',()=>video.classList.add('is-playing'));
 video.addEventListener('error',()=>video.classList.remove('is-playing'));
 document.addEventListener('visibilitychange',sync);
 media.addEventListener?.('change',sync);
 sync();
})();

// Swipeable, button-driven testimonials. Native scroll snap handles touch gestures.
(()=>{
 for(const carousel of document.querySelectorAll('[data-testimonial-carousel]')){
  const track=carousel.querySelector('[data-testimonial-track]');
  const slides=[...carousel.querySelectorAll('.testimonial-slide')];
  const dots=[...carousel.querySelectorAll('[data-testimonial-dot]')];
  const prev=carousel.querySelector('[data-testimonial-prev]');
  const next=carousel.querySelector('[data-testimonial-next]');
  if(!track||!slides.length)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const getIndex=()=>{const x=track.scrollLeft;let best=0;let dist=Infinity;slides.forEach((slide,i)=>{const d=Math.abs(slide.offsetLeft-slides[0].offsetLeft-x);if(d<dist){dist=d;best=i}});return best};
  const sync=()=>{const i=getIndex();dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(j===i)));};
  const go=i=>{const dest=(i+slides.length)%slides.length;track.scrollTo({left:slides[dest].offsetLeft-slides[0].offsetLeft,behavior:motion.matches?'instant':'smooth'});dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(j===dest)));};
  prev?.addEventListener('click',()=>go(getIndex()-1));next?.addEventListener('click',()=>go(getIndex()+1));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>go(i)));
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(getIndex()+(e.key==='ArrowRight'?1:-1));}});
  let ticking=false;track.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{sync();ticking=false})},{passive:true});
  window.addEventListener('resize',sync,{passive:true});sync();
 }
})();
