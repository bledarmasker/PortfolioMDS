// Background animated paths — inspired by 21st.dev/r/kokonutd/background-paths
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const svg = document.getElementById('bg-paths');
  if (!svg) return;

  [1, -1].forEach(function (pos) {
    for (var i = 0; i < 36; i++) {
      var x1  = -(380 - i * 5 * pos);
      var y1  = -(189 + i * 6);
      var cx2 = -(312 - i * 5 * pos);
      var cy2 =  216 - i * 6;
      var ex1 =  152 - i * 5 * pos;
      var ey1 =  343 - i * 6;
      var cx3 =  616 - i * 5 * pos;
      var cy3 =  470 - i * 6;
      var ex2 =  684 - i * 5 * pos;
      var ey2 =  875 - i * 6;

      var d =
        'M'  + x1  + ' ' + y1  +
        ' C' + x1  + ' ' + y1  + ' ' + cx2 + ' ' + cy2 + ' ' + ex1 + ' ' + ey1 +
        ' C' + cx3 + ' ' + cy3 + ' ' + ex2 + ' ' + ey2 + ' ' + ex2 + ' ' + ey2;

      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'rgba(255,255,255,1)');
      path.setAttribute('stroke-width', (0.5 + i * 0.03).toFixed(2));

      // Static opacity — no animation on opacity to avoid GPU layer conflicts
      var op = 0.06 + (i / 36) * 0.35;
      path.style.opacity = op;

      svg.appendChild(path);

      var total = path.getTotalLength();
      var dash  = total * 0.3;

      // Set dasharray once (not animated) — only dashoffset moves
      path.setAttribute('stroke-dasharray', dash + ' ' + total);

      var dur   = (20 + Math.random() * 10) * 1000;
      var delay = -Math.random() * dur;

      // Seamless loop: dashoffset goes 0 → -total (same visual as 0 again)
      path.animate(
        [
          { strokeDashoffset: 0      },
          { strokeDashoffset: -total }
        ],
        {
          duration:   dur,
          delay:      delay,
          iterations: Infinity,
          easing:     'linear'
        }
      );
    }
  });
})();
