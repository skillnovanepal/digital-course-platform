
document.body.insertAdjacentHTML('afterbegin', `
<header class="sr-header">
  <div class="sr-navbar">
    <a class="sr-brand" href="index.html">
      <img src="logo.png" alt="Skill Rise Nepal">
    </a>

    <button class="sr-menu-button" id="srMenuButton"
      aria-label="Open menu" aria-expanded="false">☰</button>

    <nav class="sr-mobile-menu" id="srMobileMenu">
      <a href="index.html#home">Home</a>
      <a href="index.html#plans">Our Plans</a>
      <a href="index.html#courses">Courses</a>
      <a href="index.html#about">About Us</a>
      <a href="index.html#contact">Contact Us</a>
      <a href="index.html#faq">FAQ</a>
      <a href="index.html#login" class="sr-login-link">Login →</a>
    </nav>
  </div>
</header>
`);

const style = document.createElement('style');
style.textContent = `
.sr-header{
  position:sticky;
  top:0;
  z-index:1000;
  background:#fffffffa;
  box-shadow:0 3px 18px #071b4910;
  padding:0;
}
.sr-navbar{
  width:min(1160px,92%);
  height:65px;
  margin:auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:15px;
}
.sr-brand{display:flex;align-items:center}
.sr-brand img{
  display:block;
  width:250px;
  max-height:64px;
  height:auto;
  object-fit:contain;
}

@media(max-width:600px){
  .sr-brand img{
    width:200px;
    max-height:58px;
  }
}
.sr-menu-button{
  width:45px;
  height:45px;
  border:1px solid #e0e7f3;
  background:white;
  border-radius:12px;
  font-size:25px;
  color:#071b49;
  cursor:pointer;
}
.sr-mobile-menu{
  display:none;
  position:absolute;
  top:76px;
  right:4%;
  width:min(300px,80vw);
  background:white;
  padding:13px;
  border:1px solid #e6ebf5;
  border-radius:18px;
  box-shadow:0 18px 45px #071b4926;
  z-index:1100;
}
.sr-mobile-menu.open{display:block}
.sr-mobile-menu a{
  display:block;
  padding:12px 14px;
  border-radius:10px;
  font-weight:700;
  text-decoration:none;
  color:#172033;
}
.sr-mobile-menu a:hover{
  background:#f4f7ff;
  color:#1759e8;
}
.sr-mobile-menu .sr-login-link{
  background:#071b49;
  color:white;
  text-align:center;
  margin-top:8px;
}
`;
document.head.appendChild(style);

const menuButton = document.getElementById('srMenuButton');
const mobileMenu = document.getElementById('srMobileMenu');

menuButton.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});
