{{- $swJS := resources.Get "sw.js" | resources.ExecuteAsTemplate "sw.js" . -}}
if (navigator.serviceWorker) {
  // The default scope is the script directory, including the GitHub Pages prefix.
  navigator.serviceWorker.register("{{ $swJS.RelPermalink }}");
}
