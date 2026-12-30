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
