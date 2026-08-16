/**
 * Progressive enhancement for the campaign's Netlify-backed forms.
 *
 * Without JS the forms still work: they post natively to Netlify and land on
 * /thanks/. With JS we intercept, POST in the background, and swap in an inline
 * success message so the visitor keeps their place on the page.
 */

type FormEls = {
  form: HTMLFormElement;
  submit: HTMLButtonElement | null;
  status: HTMLElement | null;
  success: HTMLElement | null;
};

function encode(data: FormData): string {
  const params = new URLSearchParams();
  for (const [key, value] of data.entries()) {
    if (typeof value === 'string') params.append(key, value);
  }
  return params.toString();
}

function setBusy({ submit, status }: FormEls, busy: boolean, label: string) {
  if (submit) {
    submit.disabled = busy;
    submit.textContent = busy ? 'Sending…' : label;
  }
  if (status && busy) {
    status.textContent = '';
  }
}

function showError({ status }: FormEls, message: string) {
  if (!status) return;
  status.textContent = message;
  status.hidden = false;
}

export function enhanceForm(form: HTMLFormElement) {
  const els: FormEls = {
    form,
    submit: form.querySelector('button[type="submit"]'),
    status: form.querySelector('[data-form-status]'),
    success: document.querySelector(`[data-form-success="${form.getAttribute('name')}"]`),
  };

  const submitLabel = els.submit?.textContent?.trim() ?? 'Submit';

  form.addEventListener('submit', async (event) => {
    // Let the browser's own validation run first and report natively.
    if (!form.checkValidity()) return;

    event.preventDefault();
    setBusy(els, true, submitLabel);
    if (els.status) els.status.hidden = true;

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(new FormData(form)),
      });

      if (!response.ok) throw new Error(`Netlify returned ${response.status}`);

      if (els.success) {
        form.hidden = true;
        els.success.hidden = false;
        // Move focus to the confirmation so screen readers announce it.
        els.success.setAttribute('tabindex', '-1');
        els.success.focus();
      } else {
        window.location.href = '/thanks/';
      }
    } catch {
      setBusy(els, false, submitLabel);
      showError(
        els,
        "Something went wrong sending that. Please try again, or email the campaign directly and we'll add you by hand.",
      );
    }
  });
}

export function enhanceAllForms() {
  document
    .querySelectorAll<HTMLFormElement>('form[data-netlify]')
    .forEach((form) => enhanceForm(form));
}
