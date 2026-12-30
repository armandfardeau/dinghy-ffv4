require "yaml"

root = ARGV.fetch(0, "public")
keys = %w[fr en].map do |lang|
  prefix = lang == "fr" ? "" : "en/"
  questions = YAML.load_file("content/#{lang}/docs/annexes/quiz.md").fetch("questions")
  html = File.read("#{root}/#{prefix}docs/annexes/quiz/index.html")
  abort "Questions missing" unless questions.size == 10 && html.scan("<fieldset").size == 10
  questions.map do |question|
    options = question.fetch("options")
    index = question.fetch("correct")
    abort "Invalid choices" unless options.uniq.size == 3 && (0..2).cover?(index)
    lesson = question.fetch("lesson")
    abort "Missing lesson" unless html.include?("/dinghy-ffv4/#{prefix}#{lesson.delete_prefix('/')}/")
    [lesson, index]
  end
end
abort "Answer keys differ" unless keys.uniq.one?
