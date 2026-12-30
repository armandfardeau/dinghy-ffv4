# Run after hugo --minify
root = ARGV.fetch(0, "public")
pages = Dir.glob("#{root}/{,en/}{index.html,docs/**/index.html}")
abort "Missing site" if pages.empty?
pages.each do |file|
  html = File.read(file)
  links = html.scan(/<link [^>]+>/)
  canonical = links.grep(/rel=["']?canonical/)
  path = file.delete_prefix(root).delete_suffix("index.html")
  abort "Canonical #{file}" unless canonical.one? && canonical.first.include?("https://armandfardeau.github.io/dinghy-ffv4#{path}")
  abort "Description #{file}" unless html.match?(/<meta name=["']?description["']? content=["']?[^"' >]/)
  locales = links.filter_map { |link| link[/hreflang=["']?(\w+)/, 1] }
  abort "Languages #{file}" unless locales.sort == %w[en fr]
end
puts "#{pages.size} pages checked"
