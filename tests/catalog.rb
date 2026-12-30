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
