require "yaml"

root = ARGV.fetch(0, "public")
keys = %w[fr en].map do |lang|
  prefix = lang == "fr" ? "" : "en/"
  files = Dir.glob("data/exercises/#{lang}/*.yaml")
  abort "No exercises" if files.empty?
  files.to_h do |file|
    id = File.basename(file, ".yaml")
    page = id == "quiz" ? "quiz" : "examens"
    html = File.read("#{root}/#{prefix}docs/annexes/#{page}/index.html")
    questions = YAML.load_file(file)
    abort "Missing questions" if questions.empty?
    abort "Duplicate ID" unless questions.uniq { |q| q.fetch("id") }.size == questions.size
    answers = questions.map do |q|
      lesson = q.fetch("lesson")
      abort "Missing lesson #{lesson}" unless html.include?("/dinghy-ffv4/#{prefix}#{lesson.delete_prefix('/')}/")
      abort "Missing question" unless html.match?(/data-id=["']?#{Regexp.escape(q["id"])}["' >]/)
      if q["options"]
        abort "Invalid choices" unless q["options"].uniq.size == 3 && (0..2).cover?(q.fetch("correct"))
      elsif q["criteria"]
        abort "Expected two marking criteria" unless q["criteria"].size == 2
      else
        abort "Invalid calculation" unless q.fetch("correct").is_a?(Numeric) && q["unit"]
      end
      [q["id"], lesson, q["correct"], q["criteria"]&.size]
    end
    [id, answers]
  end
end
abort "Answer keys differ" unless keys.uniq.one?

mapping = YAML.load_file("data/question_skills.yaml")
branches = YAML.load_file("data/skills.yaml")
criteria = branches.to_h do |branch|
  [branch.fetch("id"), branch.fetch("groups").flat_map { |group| group.fetch("items").map { |item| item.fetch("key") } }]
end
abort "Exercise sets differ" unless mapping.keys.sort == keys.first.keys.sort
keys.first.each do |set, questions|
  links = mapping.fetch(set)
  abort "Question mapping differs for #{set}" unless links.keys.sort == questions.map(&:first).sort
  links.each do |id, items|
    abort "Duplicate criterion for #{id}" unless items.uniq == items
    abort "Unknown criterion for #{id}" unless (items - criteria.values.flatten).empty?
  end
end
criteria.each do |branch, items|
  count = mapping.values.sum { |links| links.values.count { |linked| !(linked & items).empty? } }
  quiz = mapping.fetch("quiz").values.count { |linked| !(linked & items).empty? }
  gaps = items - mapping.values.flat_map(&:values).flatten
  puts "#{branch} - #{quiz} quiz, #{count - quiz} exam, #{gaps.size} uncovered criteria"
end
%w[fr en].each do |lang|
  prefix = lang == "fr" ? "" : "en/"
  base = "#{root}/#{prefix}docs/annexes"
  training = File.read("#{base}/training/index.html")
  dashboard = File.read("#{base}/progress/index.html")
  home = File.read("#{root}/#{prefix}index.html")
  abort "Missing progress shortcut #{lang}" unless home.include?("/#{prefix}docs/annexes/progress/")
  abort "Dashboard still on training page" if training.include?("practice-history")
  cards = training.scan(%r{class=["']?training-card["']? href=["']?[^ >]+/annexes/(\w+)/}).flatten
  abort "Wrong training cards #{lang}" unless cards == %w[quiz examens progress]
  cards.each do |page|
    abort "Missing photo #{page}" unless File.file?("#{root}/training/#{page}.jpg")
  end
  %w[self-evaluation skill-tree].each do |view|
    abort "Missing assessment #{view}" unless dashboard.include?("/#{prefix}docs/annexes/#{view}/")
    abort "Assessment in menu #{view}" if home.include?("/#{prefix}docs/annexes/#{view}/")
  end
  %w[weather handling tides racing].each do |topic|
    abort "Missing replay for #{topic}" unless dashboard.include?("/#{prefix}docs/annexes/quiz/?topic=#{topic}")
  end
  criteria.each do |branch, items|
    ids = items.map { |item| item.sub("_section_", "_section") }.join(" ")
    abort "Wrong checklist #{lang}/#{branch}" unless dashboard.include?(%Q(data-items="#{ids}"))
    abort "Missing branch #{branch}" unless dashboard.include?("/#{prefix}docs/annexes/skill-tree/##{branch}")
  end
  rendered = dashboard.scan(/data-branches(?:=(?:"([^"]*)"|([^ >]*)))? data-question=["']?([^"' >]+)/)
  actual = rendered.to_h { |quoted, plain, question| [question, (quoted || plain).to_s.split.sort] }
  mapping.each do |set, questions|
    questions.each do |id, linked|
      expected = criteria.select { |_, items| !(linked & items).empty? }.keys.sort
      abort "Wrong branches for #{lang}/#{set}/#{id}" unless actual["#{set}/#{id}"] == expected
    end
  end
end

%w[fr en].each do |lang|
  prefix = lang == "fr" ? "" : "en/"
  sitemap = File.read("#{root}/#{lang}/sitemap.xml")
  tree = File.read("#{root}/#{prefix}docs/annexes/skill-tree/index.html")
  criteria.each do |branch, items|
    path = "docs/annexes/training-#{branch}/"
    html = File.read("#{root}/#{prefix}#{path}index.html")
    expected = mapping.fetch("quiz").select { |_, linked| !(linked & items).empty? }.keys
    actual = html.scan(/<fieldset [^>]*data-id=["']?([\w-]+)/).flatten
    abort "Wrong quiz #{path}" unless expected.sort == actual.sort
    anchor = expected.empty? ? "lessons" : "series"
    abort "Missing action #{path}" unless tree.include?("/#{prefix}#{path}##{anchor}")
    abort "Missing sitemap entry #{path}" unless sitemap.include?("/#{prefix}#{path}</loc>")
    %w[fr en].each do |locale|
      link = html.scan(/<link [^>]+>/).find { |tag| tag.match?(/hreflang=["']?#{locale}/) }
      abort "Wrong alternate #{path}" unless link&.include?("/dinghy-ffv4/#{locale == 'fr' ? '' : 'en/'}#{path}")
    end
    html.scan(/<a [^>]*href=["']?\/dinghy-ffv4\/([^"' >?#]*)/).flatten.each do |href|
      abort "Broken link #{href}" unless File.file?(File.join(root, href, "index.html")) || File.file?(File.join(root, href))
    end
  end
end
