require "yaml"

# Run after hugo --minify, passing the output directory if different from public.
root = ARGV.fetch(0, "public")
{ "fr" => "", "en" => "en" }.each do |lang, prefix|
  home = File.read(File.join(root, prefix, "index.html"))
  menu = home[%r{<div class=home_menu id=workshops>(.*?)</div>}m, 1]
  workshop_link = %r{href=["']?([^"' >]+)["']?><span aria-hidden=["']?true["']?>([^<]+)</span> (.*?)</a>}m
  entries = menu.to_s.scan(workshop_link)
  titles = entries.to_h { |url, icon, title| [url, title] }
  workshops = titles.keys
  abort "Missing workshop icons in #{lang}" if workshops.empty? || entries.size != menu.scan(/<a\b/).size
  abort "Duplicate workshop icons in #{lang}" unless entries.map { |entry| entry[1] }.uniq.size == entries.size
  abort "Inconsistent workshop menus in #{lang}" unless home.scan(workshop_link) == entries * 2
  index_url = File.join("/dinghy-ffv4", prefix, "#workshops")
  workshops.each_with_index do |url, i|
    path = url.delete_prefix("/dinghy-ffv4/")
    page = File.read(File.join(root, path, "index.html"))
    nav = page[%r{<nav class=practice-nav>(.*?)</nav>}m, 1]
    expected_links = [index_url]
    expected_links.unshift(workshops[i - 1]) if i.positive?
    expected_links.push(workshops[i + 1]) if i + 1 < workshops.size
    links = nav.to_s.scan(/href=["']?([^"' >]+)/).flatten
    abort "Unexpected workshop navigation on #{url}" unless links == expected_links
    labels = nav.scan(%r{<span>(.*?)</span>}m).flatten
    links.zip(labels).each do |target, label|
      next if target == index_url
      abort "Expected destination title on #{url}" unless label == titles.fetch(target)
    end
  end
  puts "#{lang} - #{workshops.size} workshop pages"

  keys = YAML.load_file("i18n/#{lang}.yaml").map { |row| row.fetch("id") }
  expected = keys.grep(/^level_.*_item_\d+_title$/).uniq.map do |key|
    key.delete_suffix("_title").sub("_section_", "_section")
  end
  views = %w[self-evaluation skill-tree].map do |view|
    page = File.read(File.join(root, prefix, "docs/annexes", view, "index.html"))
    ids = page.scan(/<input\b[^>]*\bid=["']?(level_[\w]+)/).flatten
    labels = page.scan(%r{<label\b[^>]*\bfor=["']?(level_[\w]+)[^>]*>(?:<input[^>]*>)?([^<]*)</label>})
    abort "Missing or duplicated answers in #{lang}/#{view}" unless ids.sort == expected.sort
    abort "Mismatched labels in #{lang}/#{view}" unless labels.map(&:first) == ids
    if view == "skill-tree"
      abort "Missing explanations" unless page.scan("<details>").size == expected.size
      lessons = page.scan(%r{<a class=tree-lesson href=["']?/dinghy-ffv4/([^"'> ]+)}).flatten
      abort "Missing lessons" unless lessons.size == page.scan("class=tree-group").size && lessons.any?
      lessons.each do |path|
        abort "Broken lesson #{path}" unless path.start_with?(prefix.empty? ? "docs/" : "en/docs/") &&
          File.file?(File.join(root, path, "index.html"))
      end
    end
    puts "#{lang}/#{view} - #{ids.size} answers"
    labels.to_h
  end
  abort "Different criterion wording in #{lang}" unless views.first == views.last
end
