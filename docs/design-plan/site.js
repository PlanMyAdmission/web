{
  const here = document.body.dataset.page || ''
  const nav = [
    ['matchmaker', 'matchmaker.html', 'AI University Matchmaker'],
    ['essay', 'essay.html', 'Essay Reviewer'],
    ['explore', 'explore.html', 'Explore Universities'],
    ['blog', 'blog.html', 'Blogs'],
    ['pricing', 'pricing.html', 'Pricing'],
    ['about', 'about.html', 'About us'],
  ]
  const ic = {
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 7.2c-.1-1.6-.4-3-1.6-4.2C18.2 1.8 16.8 1.5 15.2 1.4 13.6 1.3 10.4 1.3 8.8 1.4 7.2 1.5 5.8 1.8 4.6 3 3.4 4.2 3.1 5.6 3 7.2c-.1 1.6-.1 6.8 0 8.4.1 1.6.4 3 1.6 4.2 1.2 1.2 2.6 1.5 4.2 1.6 1.6.1 6.8.1 8.4 0 1.6-.1 3-.4 4.2-1.6 1.2-1.2 1.5-2.6 1.6-4.2.1-1.6.1-6.8 0-8.4Zm-2.1 10.6a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.1.4s-3.8.1-5.1-.4a3.2 3.2 0 0 1-1.8-1.8C4.6 16.5 4.7 13.5 4.7 12s-.1-4.5.4-5.8a3.2 3.2 0 0 1 1.8-1.8C8.2 3.9 11.2 4 12 4s3.8-.1 5.1.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.8s.1 4.5-.4 5.8Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.6v3.3h2.7V22h3.7v-10.2h2.7l.4-3.3H14Z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1.1 8.9 1.1 12 1.1 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM9.8 15.1V8.9l5.7 3.1-5.7 3.1Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.8 2.5h3.2l-7 8 8.2 11h-6.4l-5-6.6-5.8 6.6H1.8l7.5-8.6L1.4 2.5H8l4.5 6 5.3-6Zm-1.1 17h1.8L7.4 4.3H5.5l11.2 15.2Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.2-.2-.5-.3Z"/></svg>',
  }
  const social = [
    ['Instagram', 'https://instagram.com/planmyadmission', ic.ig, '#F23A8C'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61552697291311', ic.fb, '#2878E5'],
    ['YouTube', 'https://www.youtube.com/channel/UCU5motLLs6TlH79FbnLBANg', ic.yt, '#F21F2B'],
    ['X', 'https://twitter.com/planmyadmission', ic.x, '#111827'],
    ['WhatsApp', 'https://wa.me/918828099194', ic.wa, '#1FA855'],
  ]
  const phone =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>'
  const brand = (light) =>
    `<a class="brand" href="home.html" aria-label="Plan My Admission home"><img src="img/mark-coral.svg" alt="" width="34" height="37"><span${light ? ' style="color:#fff"' : ''}><b>Plan my</b>Admission</span></a>`
  const hdr = document.getElementById('hdr')
  if (hdr) {
    hdr.outerHTML = `<header class="hdr"><div class="wrap">${brand()}
      <nav class="nav" aria-label="Main">${nav.map(([k, h, t]) => `<a href="${h}"${k === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <a class="talk" href="contact.html">${phone}Talk to an Expert</a>
      <button class="menu" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
    <nav class="mnav" id="mnav" aria-label="Main" hidden>${nav.map(([k, h, t]) => `<a href="${h}"${k === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a class="btn p block" href="contact.html">Talk to an Expert</a></nav></header>`
    const mb = document.querySelector('.hdr .menu'),
      mn = document.getElementById('mnav')
    mb.addEventListener('click', () => {
      const o = mb.getAttribute('aria-expanded') === 'true'
      mb.setAttribute('aria-expanded', String(!o))
      mb.setAttribute('aria-label', o ? 'Open menu' : 'Close menu')
      mn.hidden = o
    })
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mn.hidden) {
        mn.hidden = true
        mb.setAttribute('aria-expanded', 'false')
        mb.focus()
      }
    })
  }
  const ftr = document.getElementById('ftr')
  if (ftr) {
    ftr.outerHTML = `<footer class="ftr" id="ftr-nav"><div class="wrap">
      <div class="cols">
        <div><p class="word">Plan My <span>Admission</span></p>
          <p style="margin-top:14px;max-width:44ch">Start your study abroad journey and let our experts plan and secure your admission.</p>
          <div class="soc">${social.map(([n, h, s, c]) => `<a href="${h}" aria-label="${n}" style="background:${c}">${s}</a>`).join('')}</div></div>
        <div><h4>Important links</h4><ul><li><a href="pricing.html">Pricing</a></li><li><a href="home.html#how">How it works</a></li><li><a href="blog.html">Blogs</a></li><li><a href="contact.html">Contact us</a></li></ul></div>
        <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="#">Privacy policy</a></li><li><a href="#">Terms and conditions</a></li></ul></div>
        <div><h4>Tools</h4><ul><li><a href="explore.html">Explore universities</a></li><li><a href="matchmaker.html">AI University Matchmaker</a></li><li><a href="essay.html">AI SOP and Essay Reviewer</a></li></ul></div>
      </div>
      <p class="copy">© 2026 Plan My Admission. All rights reserved.</p></div></footer>`
  }
}
