(() => {
  const ACCESS_KEY = '75c250f4-d2e8-4db0-a64a-4df1f9318e3b';
  const form = document.getElementById('email-form');
  if (!form) return;

  const wrapper = form.closest('.w-form');
  const done = wrapper && wrapper.querySelector('.w-form-done');
  const fail = wrapper && wrapper.querySelector('.w-form-fail');
  const submitBtn = form.querySelector('input[type="submit"], button[type="submit"]');

  form.addEventListener(
    'submit',
    async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      e.stopPropagation();

      const val = (id) => (document.getElementById(id)?.value || '').trim();
      const services = Array.from(form.querySelectorAll('input[name="service"]:checked'))
        .map((cb) => cb.closest('label')?.querySelector('.w-form-label')?.textContent.trim())
        .filter(Boolean);

      const name = val('Name');
      const email = val('Email');
      const origLabel = submitBtn ? submitBtn.value : 'Send Project Brief';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.value = 'Sending...';
      }

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            subject: `New Project Brief from ${name || 'Website Visitor'}`,
            from_name: 'MadeBYMOhit. Portfolio',
            name,
            email,
            timeline: val('Timeline'),
            budget: val('Budget'),
            services: services.length ? services.join(', ') : 'Not sure yet',
            message: val('Text-Area'),
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          form.reset();
          form.style.display = 'none';
          if (done) {
            done.innerHTML = '<div>Got it! Your brief was sent straight to Mohit—I&rsquo;ll reply soon.</div>';
            done.style.display = 'block';
          }
          if (fail) fail.style.display = 'none';
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      } catch {
        if (fail) {
          fail.innerHTML = '<div>Something went wrong—please try again or email madebymohit.create@gmail.com.</div>';
          fail.style.display = 'block';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.value = origLabel;
        }
      }
    },
    true
  );
})();