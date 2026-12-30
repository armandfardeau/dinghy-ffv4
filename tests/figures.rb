# Run after hugo --minify
root = ARGV.fetch(0, "public")
figures = Dir.glob("#{root}/**/*.html").flat_map do |path|
  File.read(path).scan(%r{<figure>.*?</figure>}m)
end
abort "Missing figures" if figures.empty?
figures.each do |figure|
  img = figure[/<img [^>]+>/]
  abort figure unless img && img.match?(/ alt=["']?[^ "'>]/)
  next if img.match?(/\.svg["' >]/)
  abort figure unless img.include?(" width=") && img.include?(" height=")
  figure.scan(%r{/dinghy-ffv4/([^ "]+\.webp)}) do |file,|
    abort file unless File.file?(File.join(root, file))
  end
end
puts "#{figures.size} figures checked"
