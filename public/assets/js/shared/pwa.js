/* Service worker registration.
   OFF on localhost / 127.0.0.1 / file:// (so you always see your latest edits) and any old worker + cache is removed.
   Runs only on a real https site. */
(function(){
  if(!('serviceWorker' in navigator))return;
  var dev=/^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname)||location.protocol==='file:';
  if(dev){
    navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){});
    if(window.caches)caches.keys().then(function(k){k.forEach(function(x){caches.delete(x)})}).catch(function(){});
    return;
  }
  var base=((window.APP&&APP.base)||'').replace(/\/$/,'');
  addEventListener('load',function(){navigator.serviceWorker.register(base+'/sw.js').catch(function(){})});
})();
