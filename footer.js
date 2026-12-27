(function () {
  var year = new Date().getFullYear();
  var html =
    '<footer class="site-foot">' +
      '<div class="container">' +
        '<div>' +
          '<h4>Hope Community Development Group</h4>' +
          '<p style="max-width: 46ch;">A non-partisan, non-religious community group working with residents of Kakinzi-Lugagala, Kakabala Parish, Butuntumula Sub-county, Luwero District.</p>' +
          '<p style="font-size: .9rem; opacity: .85;">Registered with the Community Based Services Department, Luwero.</p>' +
        '</div>' +
        '<div>' +
          '<h4>Explore</h4>' +
          '<ul>' +
            '<li><a href="work.html">Our Work</a></li>' +
            '<li><a href="about.html">About</a></li>' +
            '<li><a href="join.html">Join</a></li>' +
            '<li><a href="news.html">News</a></li>' +
            '<li><a href="involved.html">Get involved</a></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h4>Contact</h4>' +
          '<ul>' +
            '<li>Phone: <span style="opacity:.7;">to be added</span></li>' +
            '<li>Email: <span style="opacity:.7;">to be added</span></li>' +
            '<li>Kakinzi-Lugagala, Kakabala Parish, Butuntumula, Luwero</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="container legal">' +
        '<span>&copy; ' + year + ' HCDG.</span>' +
        '<span style="margin-left: 1rem;"><a href="privacy.html">Privacy</a></span>' +
      '</div>' +
    '</footer>';

  var mount = document.getElementById('site-footer');
  if (mount) mount.innerHTML = html;
})();