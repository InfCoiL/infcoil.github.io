/* InfCoiL project page: copy the displayed BibTeX entry. */
(function () {
  'use strict';

  const copyBibtexBtn = document.getElementById('copy-bibtex-btn');
  const copyBibtexLabel = document.getElementById('copy-bibtex-label');
  const bibtexCopyStatus = document.getElementById('bibtex-copy-status');
  const bibtexCodeEl = document.getElementById('bibtex-code');

  function fallbackCopyText(text) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function selectBibtexPre() {
    if (!bibtexCodeEl || !window.getSelection) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bibtexCodeEl);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  if (copyBibtexBtn && bibtexCodeEl) {
    copyBibtexBtn.addEventListener('click', function () {
      const rawText = bibtexCodeEl.textContent.trim();

      function announceCopy(success) {
        if (success) {
          if (copyBibtexLabel) copyBibtexLabel.textContent = 'Copied';
          if (bibtexCopyStatus) bibtexCopyStatus.textContent = 'Copied to clipboard.';
        } else {
          selectBibtexPre();
          if (copyBibtexLabel) copyBibtexLabel.textContent = 'Copy failed';
          if (bibtexCopyStatus) {
            bibtexCopyStatus.textContent = 'Copy failed \u2014 text selected (press Ctrl/Cmd+C).';
          }
        }

        setTimeout(function () {
          if (copyBibtexLabel) copyBibtexLabel.textContent = 'Copy';
          if (bibtexCopyStatus) bibtexCopyStatus.textContent = '';
        }, 3500);
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
        navigator.clipboard
          .writeText(rawText)
          .then(function () {
            announceCopy(true);
          })
          .catch(function () {
            const ok = fallbackCopyText(rawText);
            announceCopy(ok);
          });
      } else {
        const ok = fallbackCopyText(rawText);
        announceCopy(ok);
      }
    });
  }
})();
