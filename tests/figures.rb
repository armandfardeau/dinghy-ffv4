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

["", "en"].each do |prefix|
  html = File.read(File.join(root, prefix, "index.html"))
  picture = html.scan(%r{<picture>.*?</picture>}m).find { |p| p.include?("laser-solo.jpg") }
  abort "Missing hero fallback" unless picture && picture.include?("image/webp") && picture.include?("fetchpriority=high")
  widths = picture.scan(%r{/dinghy-ffv4/images/laser-solo-(\d+)\.avif (\d+)w}).map do |width, descriptor|
    file = File.join(root, "images", "laser-solo-#{width}.avif")
    abort file unless width == descriptor && File.size?(file)
    width
  end
  abort "Missing AVIF variants" unless widths == %w[480 800 1280]
end
