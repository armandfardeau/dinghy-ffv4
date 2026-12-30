require "yaml"

# Run after hugo --minify, passing the output directory if different from public.
root = ARGV.fetch(0, "public")
{ "fr" => "", "en" => "en" }.each do |lang, prefix|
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
