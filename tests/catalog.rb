require "yaml"

catalogs = %w[fr en].map do |lang|
  entries = YAML.load_file("i18n/#{lang}.yaml").select { |row| row["id"].match?(/^(level|section)_/) }
  ids = entries.map { |row| row.fetch("id") }
  abort "Duplicate identifiers in #{lang}" unless ids.uniq == ids
  abort "Empty label in #{lang}" if entries.any? { |row| row["translation"].to_s.strip.empty? }
  abort "Incomplete catalog in #{lang}" unless ids.grep(/_item_/).size >= 79
  ids.sort
end
abort "Mismatched translations" unless catalogs.first == catalogs.last

branches = YAML.load_file("data/skills.yaml")
abort "Expected six distinct branches" unless branches.map { |branch| branch.fetch("id") }.uniq.size == 6
groups = branches.flat_map { |branch| branch.fetch("groups") }
items = groups.flat_map { |group| group.fetch("items") }
expected = catalogs.first.grep(/_item_\d+_title$/)
abort "Each criterion must appear exactly once" unless items.map { |item| item.fetch("key") + "_title" }.sort == expected
%w[fr en].each do |lang|
  (branches + groups).each do |node|
    abort "Missing heading in #{lang}" if node.fetch(lang).strip.empty?
  end
  items.each do |item|
    %w[plain example].each do |field|
      abort "Missing #{field} for #{item['key']} in #{lang}" if item.fetch(lang).fetch(field).strip.empty?
    end
  end
end
