const openButton = document.getElementById('openLetter');
const backButton = document.getElementById('backButton');
const letterScreen = document.getElementById('letterScreen');

openButton.addEventListener('click', () => {
  openButton.disabled = true;
  document.querySelector('.envelope-flap').style.transform = 'rotateX(180deg)';
  document.querySelector('.letter-preview').style.transform = 'translateY(-65px)';

  window.setTimeout(() => {
    document.body.classList.add('opened');
    letterScreen.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => {
      document.body.classList.add('show-letter');
    }, 40);
  }, 650);
});

backButton.addEventListener('click', () => {
  document.body.classList.remove('show-letter', 'opened');
  letterScreen.setAttribute('aria-hidden', 'true');
  openButton.disabled = false;
  document.querySelector('.envelope-flap').style.transform = '';
  document.querySelector('.letter-preview').style.transform = '';
});
