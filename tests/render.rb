require "yaml"

# Run after hugo --minify, passing the output directory if different from public.
root = ARGV.fetch(0, "public")
{ "fr" => "", "en" => "en" }.each do |lang, prefix|
  page = File.read(File.join(root, prefix, "docs/annexes/self-evaluation/index.html"))
  keys = YAML.load_file("i18n/#{lang}.yaml").map { |row| row.fetch("id") }
  expected = keys.grep(/^level_.*_item_\d+_title$/).uniq.map do |key|
    key.delete_suffix("_title").sub("_section_", "_section")
  end
  ids = page.scan(/<input\b[^>]*\bid=["']?(level_[\w]+)/).flatten
  labels = page.scan(/<label\b[^>]*\bfor=["']?(level_[\w]+)/).flatten
  abort "Missing or duplicated answers in #{lang}" unless ids.sort == expected.sort
  abort "Mismatched labels in #{lang}" unless labels == ids
  puts "#{lang} - #{ids.size} answers"
end
