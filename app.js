// Shows which build is live. The n8n pipeline writes build-info.json on every deploy.
(function () {
  var text = document.getElementById('build-text');
  var dot = document.getElementById('build-dot');
  var version = document.getElementById('hero-version');
  var dashboardLink = document.getElementById('dashboard-link');

  function timeAgo(iso) {
    var seconds = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
    if (seconds < 60) return seconds + ' s ago';
    if (seconds < 3600) return Math.round(seconds / 60) + ' min ago';
    if (seconds < 86400) return Math.round(seconds / 3600) + ' h ago';
    return Math.round(seconds / 86400) + ' days ago';
  }

  fetch('build-info.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('no build info');
      return response.json();
    })
    .then(function (info) {
      dot.classList.add('live');
      version.textContent = 'build #' + info.build + ' · ' + info.short_sha;
      var link = document.createElement('a');
      link.href = info.commit_url;
      link.textContent = info.short_sha;
      text.textContent = '';
      text.append(
        'Live: build #' + info.build + ' · commit ',
        link,
        ' · "' + info.message + '" by ' + info.author +
          ' · deployed ' + timeAgo(info.deployed_at) +
          ' · checks ' + info.checks
      );
      if (info.dashboard_url) {
        dashboardLink.href = info.dashboard_url;
        dashboardLink.target = '_blank';
        dashboardLink.rel = 'noopener';
      }
    })
    .catch(function () {
      // Opened from disk or before the first deploy: keep the local preview text.
    });
})();
