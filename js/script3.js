(function () {
  var tree = document.querySelector('.tree');
  var rail = document.getElementById('rail');
  var leaves = document.querySelector('.leaves');
  var homeNode = document.querySelector('[data-node="home"]');

  function drawRail() {
    if (!rail || !leaves) return;
    rail.innerHTML = '';
    var railBox = rail.getBoundingClientRect();
    var nodes = leaves.querySelectorAll('.node');
    if (!nodes.length) return;

    var centers = [];
    nodes.forEach(function (n) {
      var b = n.getBoundingClientRect();
      centers.push(b.left - railBox.left + b.width / 2);
    });

    var bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.left = centers[0] + 'px';
    bar.style.width = (centers[centers.length - 1] - centers[0]) + 'px';
    rail.appendChild(bar);

    centers.forEach(function (c) {
      var d = document.createElement('div');
      d.className = 'drop';
      d.style.left = c + 'px';
      rail.appendChild(d);
    });

    if (homeNode) {
      var hb = homeNode.getBoundingClientRect();
      var up = document.createElement('div');
      up.className = 'up';
      up.style.left = (hb.left - railBox.left + hb.width / 2) + 'px';
      rail.appendChild(up);
    }
  }

  drawRail();
  window.addEventListener('resize', drawRail);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawRail);

  var group = document.getElementById('content-group');
  var pills = document.getElementById('content-pills');
  var toggle = document.querySelector('.group-toggle');

  function setExpanded(open) {
    if (!pills || !toggle) return;
    pills.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    var contentNode = document.querySelector('[data-node="content"]');
    if (contentNode) contentNode.setAttribute('aria-expanded', String(open));
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setExpanded(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  var pageMap = {
    splash: './index.html',
    home: './home.html',
    gallery: './gallery.html',
    ais: './ais.html',
    contact: './contact.html',
    'page-editor': './pageEditor.html',
    sitemap: './sitemap.html'
  };

  if (tree) {
    tree.addEventListener('click', function (e) {
      var btn = e.target.closest('.node');
      if (!btn) return;
      tree.querySelectorAll('.node').forEach(function (n) {
        if (n !== btn) n.classList.remove('is-active');
      });
      btn.classList.add('is-active');

      if (btn.dataset.node === 'content') {
        setExpanded(true);
        if (group) group.classList.add('is-highlighted');
      } else {
        if (group) group.classList.remove('is-highlighted');
        var target = pageMap[btn.dataset.node];
        if (target) {
          window.location.href = target;
        }
      }
    });
  }
})();
