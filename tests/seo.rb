# Run after hugo --minify
require "json"

root = ARGV.fetch(0, "public")
base = "https://www.dinghyacademy.com/"
pages = Dir.glob("#{root}/{,en/}{index.html,docs/**/index.html}")
titles = {}
descriptions = {}
%w[index.html en/index.html docs/index.html en/docs/index.html].each do |path|
  abort "Missing #{path}" unless pages.include?(File.join(root, path))
end

pages.each do |file|
  html = File.read(file)
  path = file.delete_prefix("#{root}/").delete_suffix("index.html")
  url = base + path
  lang = path.start_with?("en/") ? "en" : "fr"
  abort "Expected one H1 in #{file}" unless html.scan(/<h1[\s>]/i).size == 1
  page_titles = html.scan(%r{<title>(.*?)</title>}m).flatten
  title = page_titles.first.to_s.strip
  abort "Expected one non-empty title in #{file}" unless page_titles.one? && !title.empty?
  abort "Duplicate title in #{file} and #{titles[title]}" if titles.key?(title)
  titles[title] = file

  meta = html.scan(/<meta name=["']?description["']? content=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/)
  description = meta.first.to_a.compact.first.to_s.strip
  abort "Expected one non-empty description in #{file}" unless meta.one? && !description.empty?
  abort "Duplicate description in #{file} and #{descriptions[description]}" if descriptions.key?(description)
  descriptions[description] = file

  links = html.scan(/<link [^>]+>/)
  canonical = links.grep(/rel=["']?canonical/).map { |link| link[/href=["']?([^"' >]+)/, 1] }
  abort "Canonical #{file}" unless canonical == [url]
  relative = path.delete_prefix("en/")
  expected = { "fr" => base + relative, "en" => base + "en/" + relative }
  locales = links.grep(/hreflang=/).map do |link|
    [link[/hreflang=["']?(\w+)/, 1], link[/href=["']?([^"' >]+)/, 1]]
  end
  abort "Languages #{file}" unless locales.sort == expected.sort && expected.values.all? { |href|
    pages.include?(File.join(root, href.delete_prefix(base), "index.html"))
  }

  records = html.scan(%r{<script type=["']?application/ld\+json["']?>(.*?)</script>}m).flatten.map { |s| JSON.parse(s) }
  abort "Context #{file}" unless records.all? { |r| r["@context"] == "https://schema.org" }
  if relative.empty?
    abort "Website #{file}" unless records.map { |r| r["@type"] } == ["WebSite"]
  else
    trail = records.shift
    abort "Breadcrumbs #{file}" unless trail && trail["@type"] == "BreadcrumbList"
    items = trail.fetch("itemListElement")
    home = base + (lang == "fr" ? "" : "en/")
    abort "Breadcrumb path #{file}" unless items.first["item"] == home && items.last["item"] == url
    items.each_with_index do |item, index|
      abort "Breadcrumb #{file}" unless item["position"] == index + 1 && !item["name"].to_s.empty? &&
        item["item"].start_with?(home) && pages.include?(File.join(root, item["item"].delete_prefix(base), "index.html"))
    end
    next if records.empty? && relative.count("/") <= 2
    abort "Article #{file}" unless records.map { |r| r["@type"] } == ["Article"] && !records.first["headline"].to_s.empty?
  end
  abort "URL or language #{file}" unless records.first["url"] == url && records.first["inLanguage"] == lang
end
puts "#{pages.size} pages checked"
