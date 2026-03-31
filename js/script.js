// Custom cursor
  const ring = document.getElementById('cursorRing');
  const dot  = document.getElementById('cursorDot');
  let rx = 0, ry = 0, mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
  function animCursor(){ rx += (mx-rx)*0.12; ry += (my-ry)*0.12; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(animCursor); }
  animCursor();

  // Fade-up scroll
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach((e,i)=>{ if(e.isIntersecting){ setTimeout(()=>e.target.classList.add('visible'), i*80); obs.unobserve(e.target); } });
  }, {threshold:0.08});
  document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));

  // Back to top
  window.addEventListener('scroll',()=>{ document.getElementById('backTop').classList.toggle('show', window.scrollY>400); });

  // Collection filter
  document.querySelectorAll('.cf-btn').forEach(btn=>{
    btn.addEventListener('click', function(){ document.querySelectorAll('.cf-btn').forEach(b=>b.classList.remove('active')); this.classList.add('active'); });
  });

  // Wishlist toggle
  document.querySelectorAll('.pc-wishlist').forEach(btn=>{
    btn.addEventListener('click', function(e){ e.stopPropagation(); const icon=this.querySelector('i'); icon.classList.toggle('bi-heart'); icon.classList.toggle('bi-heart-fill'); this.style.background = icon.classList.contains('bi-heart-fill') ? 'var(--gold)' : ''; this.style.color = icon.classList.contains('bi-heart-fill') ? 'white' : ''; });
  });

  // Add to cart feedback
  document.querySelectorAll('.btn-add-cart').forEach(btn=>{
    btn.addEventListener('click', function(){ const orig=this.textContent; this.textContent='✓ Added!'; this.style.background='var(--gold)'; this.style.color='white'; setTimeout(()=>{ this.textContent=orig; this.style.background=''; this.style.color=''; },2000); });
  });