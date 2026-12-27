(function () {
  var NAV = [
  { href: "index.html",    label: "Home" },
  { href: "work.html",     label: "Our Work" },
  { href: "about.html",    label: "About" },
  { href: "join.html",     label: "Join" },
  { href: "news.html",     label: "News" },
  { href: "involved.html", label: "Get involved" },
  { href: "contact.html",  label: "Contact" }
];

  var path = (location.pathname.split('/').pop() || 'index.html');

  var navItems = NAV.map(function (item) {
    var current = (item.href === path) ? ' aria-current="page"' : '';
    return '<li><a href="' + item.href + '"' + current + '>' + item.label + '</a></li>';
  }).join('');

  var html =
  '<div class="bg-slideshow" aria-hidden="true"><span></span><span></span><span></span></div>' +
  '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site-head">' +
      '<div class="container">' +
        '<a class="brand" href="index.html">' +
  '<img src="logo.png" alt="Hope Community Development Group" class="brand-logo">' +
'</a>' +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav">Menu</button>' +
        '<nav class="primary-nav" id="primary-nav" aria-label="Main"><ul>' + navItems + '</ul></nav>' +
      '</div>' +
    '</header>';

  var mount = document.getElementById('site-header');
  if (mount) mount.innerHTML = html;

  // mobile menu toggle
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
  }
})();