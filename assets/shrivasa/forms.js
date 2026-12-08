// Send every website form to Shrivasa on WhatsApp (replaces the template's form service).
addEventListener('submit', function (e) {
  e.preventDefault();
  e.stopImmediatePropagation();
  var lines = ['Website enquiry (' + location.pathname + ')'];
  new FormData(e.target).forEach(function (value, key) {
    if (typeof value === 'string' && value.trim()) lines.push(key + ': ' + value.trim());
  });
  var url = 'https://wa.me/919060185719?text=' + encodeURIComponent(lines.join(String.fromCharCode(10)));
  if (!window.open(url, '_blank')) location.href = url;
}, true);
