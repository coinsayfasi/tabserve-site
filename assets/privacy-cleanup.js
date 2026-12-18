// No tracking. Remove the retired banner choice and first-party analytics cookies.
(() => {
  try { localStorage.removeItem('cookie_consent'); } catch {}
  try {
    const scopes = ['', '; Domain=' + location.hostname, '; Domain=tabserve.com.tr'];
    for (const part of document.cookie.split(';')) {
      const key = part.trim().split('=')[0];
      if (!/^(_ga(_[A-Za-z0-9]+)?|_gid|_gat(_[A-Za-z0-9_-]+)?)$/.test(key)) continue;
      for (const scope of scopes) document.cookie = key + '=; Max-Age=0; Path=/' + scope;
    }
  } catch {}
})();
