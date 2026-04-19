document.getElementById('dark-color').addEventListener('input', e => {
  document.getElementById('dark-label').textContent = e.target.value;
});

document.getElementById('light-color').addEventListener('input', e => {
  document.getElementById('light-label').textContent = e.target.value;
});

document.getElementById('qr-input').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    generateQR();
  }
});

function generateQR() {
  const text = document.getElementById('qr-input').value.trim();
  if (!text) {
    document.getElementById('qr-input').focus();
    document.getElementById('qr-input').style.borderColor = '#f87171';
    setTimeout(() => document.getElementById('qr-input').style.borderColor = '', 1200);
    return;
  }

  const size    = parseInt(document.getElementById('qr-size').value) || 200;
  const ecLevel = document.getElementById('qr-error').value;
  const dark    = document.getElementById('dark-color').value;
  const light   = document.getElementById('light-color').value;

  const container = document.getElementById('qrcode');
  container.innerHTML = '';
  document.getElementById('qr-placeholder').style.display = 'none';
  container.style.display = 'flex';

  new QRCode(container, {
    text,
    width: Math.min(size, 200),
    height: Math.min(size, 200),
    colorDark: dark,
    colorLight: light,
    correctLevel: QRCode.CorrectLevel[ecLevel]
  });

  container.classList.remove('qr-pop');
  void container.offsetWidth;
  container.classList.add('qr-pop');

  document.getElementById('qr-box').classList.add('has-qr');
  document.getElementById('btn-dl').disabled = false;
}

function downloadQR() {
  const canvas = document.querySelector('#qrcode canvas');
  const img    = document.querySelector('#qrcode img');
  const src    = canvas ? canvas.toDataURL('image/png') : (img ? img.src : null);
  if (!src) return;
  const a = document.createElement('a');
  a.href = src;
  a.download = 'qrcode-niyal.png';
  a.click();
}
