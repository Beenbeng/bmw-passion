# ===== js/script.js =====

```javascript
// Basic interactivity: year, menu toggle, lightbox, quiz and contact form stub
document.addEventListener('DOMContentLoaded',()=>{
  // years
  document.querySelectorAll('[id^="year"]').forEach(el=>el.textContent=new Date().getFullYear());

  // mobile nav
  const toggle = document.querySelector('.nav-toggle');
  if(toggle){
    toggle.addEventListener('click',()=>{
      const nav = document.querySelector('.nav');
      nav.style.display = (nav.style.display==='flex')? 'none':'flex';
    });
  }

  // lightbox
  const lightEls = document.querySelectorAll('.gallery-grid img, .light');
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox && lightbox.querySelector('.lightbox-img');
  const lbClose = lightbox && lightbox.querySelector('.lightbox-close');
  lightEls.forEach(img=>{
    img.addEventListener('click',()=>{
      if(!lightbox) return;
      lbImg.src = img.src;
      lightbox.setAttribute('aria-hidden','false');
    });
  });
  if(lbClose) lbClose.addEventListener('click',()=> lightbox.setAttribute('aria-hidden','true'));

  // contact form stub
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      alert('Thank you! This demo does not send messages. Replace with a backend or service.');
      form.reset();
    });
  }

  // Quiz: simple 5 question quiz embedded here
  const quizData = [
    {q:'Which country is BMW originally from?', a:['France','Germany','Italy','USA'], correct:1},
    {q:'What does "BMW" stand for?', a:['Bavarian Motor Works','Berlin Motor Works','Brilliant Motor Works','Bachelor Motor Works'], correct:0},
    {q:'Which BMW division focuses on performance cars?', a:['M Division','X Division','i Division','S Division'], correct:0},
    {q:'Which BMW model is an electric SUV?', a:['i3','iX','M4','Z4'], correct:1},
    {q:'BMW badge features which two colors?', a:['Red & blue','Blue & white','Black & silver','Green & white'], correct:1}
  ];

  const quizEl = document.getElementById('quiz');
  if(quizEl){
    let index=0, score=0;
    function render(){
      if(index>=quizData.length){
        quizEl.innerHTML=`<div class="card"><h3>Your score: ${score}/${quizData.length}</h3><p>${score===quizData.length? 'Perfect!':'Nice try!'}</p><a class="btn" href="index.html">Back to Home</a></div>`;
        return;
      }
      const cur = quizData[index];
      const answers = cur.a.map((t,i)=>`<button class="btn answer" data-i="${i}">${t}</button>`).join('');
      quizEl.innerHTML = `<div class="card"><h3>Q${index+1}. ${cur.q}</h3><div class="answers">${answers}</div></div>`;
      document.querySelectorAll('.answer').forEach(b=>b.addEventListener('click',()=>{
        const chosen = Number(b.getAttribute('data-i'));
        if(chosen===cur.correct) score++;
        index++;
        render();
      }));
    }
    render();
  }
});
```

# ===== Notes & usage =====

1. Save each code block into matching files and create an `assets/` folder with image placeholders and an optional `hero.mp4` for the video background. Use high-quality, royalty-free images or your own photography — do not use BMW/Bugatti copyrighted media without permission.
2. The hero uses `assets/hero.mp4` with fallback poster `assets/hero.jpg` — if you don't have a video, remove the video element and use a full-bleed image.
3. To deploy: upload to any static host (Netlify, Vercel, GitHub Pages) or open locally.
4. Accessibility: the example includes basic ARIA attributes for the lightbox; further improvements recommended for full WCAG compliance.

-- End of files --