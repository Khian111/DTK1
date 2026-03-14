self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open("chavez-cache-v1").then(function(cache) {
      return cache.addAll(["index.html"]);
    })
  );
});