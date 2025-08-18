import React, { useMemo, useState } from "react";

const MODULES = {
  INTRO: "Intro & Getting Started",
  PROJ: "Project, App, Views, URLs",
  TPL: "Templates",
  MODEL: "Models & CRUD",
  ADMIN: "Admin",
  QS: "QuerySets",
  STATIC: "Static Files",
  PG: "PostgreSQL",
  DEPLOY: "Deployment",
  MORE: "More Django",
};

/** @typedef {{ id:number, module:string, question:string, options:string[], answerIndex:number }} Question */

/**
 * 100 Questions — correct answers are kept internally for scoring only.
 * We do not display them in the UI.
 */
const QUESTION_BANK /**: Question[] */ = [
  // Intro & Getting Started (1-10)
  { id: 1, module: MODULES.INTRO, question: "What architectural pattern does Django follow?", options: ["MVC", "MVT", "MTV", "MVP"], answerIndex: 1 },
  { id: 2, module: MODULES.INTRO, question: "What does DRY stand for in Django’s philosophy?", options: ["Do Repeat Yourself", "Do Reuse Yourself", "Don’t Repeat Yourself", "Don’t Reuse Yourself"], answerIndex: 2 },
  { id: 3, module: MODULES.INTRO, question: "Which command checks if Python is installed?", options: ["python3 --version", "django --version", "pip --version", "python --version"], answerIndex: 3 },
  { id: 4, module: MODULES.INTRO, question: "What is the recommended practice for dependencies in each Django project?", options: ["Global install", "Virtual environment per project", "System-wide install", "Docker only"], answerIndex: 1 },
  { id: 5, module: MODULES.INTRO, question: "Which tool creates a new Django project?", options: ["pip install django", "django-admin startproject", "python manage.py startapp", "django start project"], answerIndex: 1 },
  { id: 6, module: MODULES.INTRO, question: "What file maps URLs to views?", options: ["views.py", "models.py", "urls.py", "settings.py"], answerIndex: 2 },
  { id: 7, module: MODULES.INTRO, question: "To create an app named ‘members’, you run:", options: ["django-admin makemigrations members", "python manage.py startapp members", "python django startapp members", "manage.py start members"], answerIndex: 1 },
  { id: 8, module: MODULES.INTRO, question: "A view function in Django returns:", options: ["HTML file path", "HttpResponse or TemplateResponse", "SQL query", "URL pattern"], answerIndex: 1 },
  { id: 9, module: MODULES.INTRO, question: "Which command runs the development server?", options: ["python manage.py runserver", "django-admin runserver", "python manage.py serve", "django runserver"], answerIndex: 0 },
  { id: 10, module: MODULES.INTRO, question: "Which file contains project-level settings?", options: ["views.py", "settings.py", "urls.py", "apps.py"], answerIndex: 1 },

  // Templates (11-20)
  { id: 11, module: MODULES.TPL, question: "How do you output a variable in a Django template?", options: ["[[ var ]]", "{{ var }}", "<% var %>", "{ var }"], answerIndex: 1 },
  { id: 12, module: MODULES.TPL, question: "Where are Django templates typically stored?", options: ["static/", "template/", "templates/", "views/"], answerIndex: 2 },
  { id: 13, module: MODULES.TPL, question: "Which template tag is used for conditions?", options: ["{% loop %}", "{% if %}", "{% include %}", "{% tag %}"], answerIndex: 1 },
  { id: 14, module: MODULES.TPL, question: "To include another template, you use:", options: ["{% import %}", "{% use %}", "{% include %}", "{% add %}"], answerIndex: 2 },
  { id: 15, module: MODULES.TPL, question: "How do you write a comment in a Django template?", options: ["<!-- comment -->", "{# comment #}", "// comment", "{% comment %}"], answerIndex: 1 },
  { id: 16, module: MODULES.TPL, question: "Which template tag is used for loops?", options: ["{% loop %}", "{% repeat %}", "{% for %}", "{% each %}"], answerIndex: 2 },
  { id: 17, module: MODULES.TPL, question: "What symbol pair denotes Django template tags?", options: ["[[ ]]", "{{ }}", "{% %}", "[ ]"], answerIndex: 2 },
  { id: 18, module: MODULES.TPL, question: "What symbol pair outputs variables?", options: ["[[ ]]", "{{ }}", "( )", "< >"], answerIndex: 1 },
  { id: 19, module: MODULES.TPL, question: "Which tag extends another template?", options: ["{% import %}", "{% inherit %}", "{% extend %}", "{% extends %}"], answerIndex: 3 },
  { id: 20, module: MODULES.TPL, question: "Which tag loads static files in templates?", options: ["{% include 'static' %}", "{% static %}", "{% load static %}", "{% use static %}"], answerIndex: 2 },

  // Models & CRUD (21-30)
  { id: 21, module: MODULES.MODEL, question: "A Django model represents:", options: ["HTML template", "URL pattern", "Database table", "View function"], answerIndex: 2 },
  { id: 22, module: MODULES.MODEL, question: "Which command creates a new migration file?", options: ["python manage.py migrate", "python manage.py makemigrations", "python manage.py syncdb", "django-admin make migrations"], answerIndex: 1 },
  { id: 23, module: MODULES.MODEL, question: "Which command applies migrations to the database?", options: ["migrate now", "python manage.py makemigrations", "python manage.py migrate", "python manage.py sqlmigrate"], answerIndex: 2 },
  { id: 24, module: MODULES.MODEL, question: "Which command shows the SQL of a migration?", options: ["sqlmigrate", "makemigrations", "showmigrations", "sqlshow"], answerIndex: 0 },
  { id: 25, module: MODULES.MODEL, question: "What does objects.all() return?", options: ["All records", "One record", "Empty set", "Only SQL"], answerIndex: 0 },
  { id: 26, module: MODULES.MODEL, question: "Which field is automatically added if not defined?", options: ["CharField", "ID primary key", "SlugField", "EmailField"], answerIndex: 1 },
  { id: 27, module: MODULES.MODEL, question: "Which field stores long text?", options: ["CharField", "TextField", "IntegerField", "BooleanField"], answerIndex: 1 },
  { id: 28, module: MODULES.MODEL, question: "Which field stores true/false values?", options: ["CharField", "TextField", "IntegerField", "BooleanField"], answerIndex: 3 },
  { id: 29, module: MODULES.MODEL, question: "What must you run after changing a model?", options: ["python manage.py migrate", "python manage.py runserver", "makemigrations then migrate", "Nothing"], answerIndex: 2 },
  { id: 30, module: MODULES.MODEL, question: "Show all applied/unapplied migrations:", options: ["python manage.py migrations", "python manage.py showmigrations", "python manage.py sqlmigrate", "python manage.py check"], answerIndex: 1 },

  // Admin (31-40)
  { id: 31, module: MODULES.ADMIN, question: "Which command creates a superuser?", options: ["python manage.py superuser", "python manage.py createsuperuser", "django-admin superuser", "django-admin createuser"], answerIndex: 1 },
  { id: 32, module: MODULES.ADMIN, question: "Where do you register models for the admin?", options: ["settings.py", "urls.py", "apps.py", "admin.py"], answerIndex: 3 },
  { id: 33, module: MODULES.ADMIN, question: "Which admin attribute customizes list columns?", options: ["list_view", "list_columns", "list_display", "columns"], answerIndex: 2 },
  { id: 34, module: MODULES.ADMIN, question: "Which command starts the admin site?", options: ["python manage.py runserver", "python manage.py admin", "django-admin start", "django-admin runserver"], answerIndex: 0 },
  { id: 35, module: MODULES.ADMIN, question: "What URL path is used by default for admin?", options: ["/admin", "/dashboard", "/control", "/root"], answerIndex: 0 },
  { id: 36, module: MODULES.ADMIN, question: "What must you do before accessing the admin site?", options: ["Create a superuser", "Create migrations", "Add urls", "Nothing"], answerIndex: 0 },
  { id: 37, module: MODULES.ADMIN, question: "Which decorator restricts admin views to staff?", options: ["@staff_member_required", "@login_required", "@admin_only", "@user_passes_test"], answerIndex: 0 },
  { id: 38, module: MODULES.ADMIN, question: "Which file do you edit to include admin URLs?", options: ["settings.py", "urls.py", "views.py", "models.py"], answerIndex: 1 },
  { id: 39, module: MODULES.ADMIN, question: "Which admin option enables search?", options: ["search_fields", "search_columns", "filter_fields", "lookup_fields"], answerIndex: 0 },
  { id: 40, module: MODULES.ADMIN, question: "Which admin option adds sidebar filters?", options: ["filter_fields", "list_filter", "search_fields", "lookup_filter"], answerIndex: 1 },

  // QuerySets (41-50)
  { id: 41, module: MODULES.QS, question: "Which QuerySet method returns exactly one object?", options: [".filter()", ".get()", ".all()", ".exclude()"], answerIndex: 1 },
  { id: 42, module: MODULES.QS, question: "Which QuerySet method returns multiple objects?", options: [".get()", ".filter()", ".first()", ".last()"], answerIndex: 1 },
  { id: 43, module: MODULES.QS, question: "Which QuerySet method sorts results?", options: [".order_by()", ".sort()", ".arrange()", ".rank()"], answerIndex: 0 },
  { id: 44, module: MODULES.QS, question: "If .get() finds multiple objects:", options: ["Returns the first one", "Returns all", "Raises an error", "Ignores duplicates"], answerIndex: 2 },
  { id: 45, module: MODULES.QS, question: "Which method returns everything?", options: [".all()", ".filter()", ".get()", ".select()"], answerIndex: 0 },
  { id: 46, module: MODULES.QS, question: "Which method excludes matches?", options: [".filter()", ".remove()", ".exclude()", ".without()"], answerIndex: 2 },
  { id: 47, module: MODULES.QS, question: "How do you return the first record?", options: [".head()", ".first()", ".take()", ".one()"], answerIndex: 1 },
  { id: 48, module: MODULES.QS, question: "How to limit results to 10?", options: ["[:10]", "[10]", "limit(10)", "first(10)"], answerIndex: 0 },
  { id: 49, module: MODULES.QS, question: "Which method counts objects?", options: [".length()", ".count()", ".size()", ".total()"], answerIndex: 1 },
  { id: 50, module: MODULES.QS, question: "Which method returns distinct values?", options: [".unique()", ".distinct()", ".different()", ".separate()"], answerIndex: 1 },

  // Static Files (51-60)
  { id: 51, module: MODULES.STATIC, question: "Where do you typically put CSS/JS files?", options: ["templates/", "static/", "media/", "assets/"], answerIndex: 1 },
  { id: 52, module: MODULES.STATIC, question: "Which setting lists extra static directories?", options: ["STATIC_DIRS", "STATICFILES_DIRS", "STATIC_PATHS", "FILES_STATIC"], answerIndex: 1 },
  { id: 53, module: MODULES.STATIC, question: "Which command collects all static files?", options: ["python manage.py collectstatic", "python manage.py gatherstatic", "python manage.py makestatic", "django-admin collectstatic"], answerIndex: 0 },
  { id: 54, module: MODULES.STATIC, question: "What is WhiteNoise used for?", options: ["Database management", "Static file serving", "Error handling", "Security"], answerIndex: 1 },
  { id: 55, module: MODULES.STATIC, question: "Which template tag loads static files?", options: ["{% include 'static' %}", "{% static %}", "{% load static %}", "{% use static %}"], answerIndex: 2 },
  { id: 56, module: MODULES.STATIC, question: "Where are collected static files stored?", options: ["STATIC_ROOT", "STATICFILES_DIRS", "STATIC_DIR", "STATIC_PATH"], answerIndex: 0 },
  { id: 57, module: MODULES.STATIC, question: "Which is NOT typically a static file?", options: ["CSS", "JS", "Images", "Python code"], answerIndex: 3 },
  { id: 58, module: MODULES.STATIC, question: "To add CSS globally, include it in:", options: ["base template", "views.py", "settings.py", "urls.py"], answerIndex: 0 },
  { id: 59, module: MODULES.STATIC, question: "What setting defines URL prefix for static files?", options: ["STATIC_URL", "STATIC_PATH", "STATICFILES_URL", "STATIC_DIR"], answerIndex: 0 },
  { id: 60, module: MODULES.STATIC, question: "Which middleware helps with static files in production?", options: ["StaticMiddleware", "WhiteNoiseMiddleware", "DjangoStaticMiddleware", "CollectStaticMiddleware"], answerIndex: 1 },

  // PostgreSQL (61-70)
  { id: 61, module: MODULES.PG, question: "Which database does Django use by default?", options: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"], answerIndex: 2 },
  { id: 62, module: MODULES.PG, question: "Why prefer PostgreSQL for production?", options: ["Lightweight", "Better scalability", "Less secure", "Easier install"], answerIndex: 1 },
  { id: 63, module: MODULES.PG, question: "Which AWS service provides PostgreSQL databases?", options: ["S3", "RDS", "EC2", "Lambda"], answerIndex: 1 },
  { id: 64, module: MODULES.PG, question: "Which file holds DB connection settings?", options: ["settings.py", "urls.py", "models.py", "db.py"], answerIndex: 0 },
  { id: 65, module: MODULES.PG, question: "Which setting key defines DB engine?", options: ["ENGINE", "BACKEND", "DATABASE", "DRIVER"], answerIndex: 0 },
  { id: 66, module: MODULES.PG, question: "Which DB config key is for database name?", options: ["NAME", "DB", "DATABASE", "TITLE"], answerIndex: 0 },
  { id: 67, module: MODULES.PG, question: "Which library is required for PostgreSQL support?", options: ["mysqlclient", "psycopg2", "sqlite3", "pyodbc"], answerIndex: 1 },
  { id: 68, module: MODULES.PG, question: "Which AWS service hosts Django apps easily?", options: ["EC2", "RDS", "Elastic Beanstalk", "Lambda"], answerIndex: 2 },
  { id: 69, module: MODULES.PG, question: "How can you add members to the DB?", options: ["Via SQL", "Via QuerySets", "Via admin", "All of the above"], answerIndex: 3 },
  { id: 70, module: MODULES.PG, question: "Which keys store DB username/password?", options: ["USER and PASSWORD", "USERNAME and PASS", "CREDENTIALS", "AUTH"], answerIndex: 0 },

  // Deployment (71-85)
  { id: 71, module: MODULES.DEPLOY, question: "Which AWS service is often used for Django deployment?", options: ["EC2", "S3", "Elastic Beanstalk", "CloudFront"], answerIndex: 2 },
  { id: 72, module: MODULES.DEPLOY, question: "Which file lists dependencies?", options: ["requirements.txt", "dependencies.txt", "libs.txt", "packages.txt"], answerIndex: 0 },
  { id: 73, module: MODULES.DEPLOY, question: "Which command creates requirements.txt?", options: ["pip freeze > requirements.txt", "django-admin requirements", "python manage.py freeze", "pip list > requirements.txt"], answerIndex: 0 },
  { id: 74, module: MODULES.DEPLOY, question: "Which EB config file customizes deployment?", options: ["django.config", "eb.config", "aws.config", "settings.config"], answerIndex: 0 },
  { id: 75, module: MODULES.DEPLOY, question: "Which archive format is uploaded to EB?", options: [".zip", ".tar.gz", ".rar", ".7z"], answerIndex: 0 },
  { id: 76, module: MODULES.DEPLOY, question: "Which commands update DB after model changes?", options: ["python manage.py update", "python manage.py makemigrations", "python manage.py migrate", "Both B and C"], answerIndex: 3 },
  { id: 77, module: MODULES.DEPLOY, question: "Which tool manages EB deployments from the terminal?", options: ["EB CLI", "Django CLI", "EC2 CLI", "Elastic CLI"], answerIndex: 0 },
  { id: 78, module: MODULES.DEPLOY, question: "Which file must define STATIC_ROOT for EB?", options: ["settings.py", "urls.py", "wsgi.py", "asgi.py"], answerIndex: 0 },
  { id: 79, module: MODULES.DEPLOY, question: "What is WSGI used for?", options: ["Serving static files", "Connecting Django to a web server", "Database queries", "Template rendering"], answerIndex: 1 },
  { id: 80, module: MODULES.DEPLOY, question: "Which file is the EB entry point for Django?", options: ["manage.py", "wsgi.py", "asgi.py", "urls.py"], answerIndex: 1 },
  { id: 81, module: MODULES.DEPLOY, question: "Which AWS service provides load balancing?", options: ["S3", "RDS", "ELB", "IAM"], answerIndex: 2 },
  { id: 82, module: MODULES.DEPLOY, question: "What does EB stand for?", options: ["Elastic Block", "Elastic Beanstalk", "Elastic Bridge", "Elastic Board"], answerIndex: 1 },
  { id: 83, module: MODULES.DEPLOY, question: "Which command initializes an EB app?", options: ["eb init", "eb create", "eb start", "aws eb"], answerIndex: 0 },
  { id: 84, module: MODULES.DEPLOY, question: "Which command deploys updates?", options: ["eb push", "eb deploy", "eb update", "eb publish"], answerIndex: 1 },
  { id: 85, module: MODULES.DEPLOY, question: "Which AWS service handles DB backups/snapshots?", options: ["S3", "RDS", "EC2", "CloudWatch"], answerIndex: 1 },

  // More Django (86-100)
  { id: 86, module: MODULES.MORE, question: "What is a slug field used for?", options: ["Primary keys", "SEO-friendly URLs", "File uploads", "Passwords"], answerIndex: 1 },
  { id: 87, module: MODULES.MORE, question: "Which field type is best for slugs?", options: ["SlugField", "CharField", "TextField", "URLField"], answerIndex: 0 },
  { id: 88, module: MODULES.MORE, question: "How do you auto-generate slugs in code?", options: ["slugify()", "make_slug()", "create_slug()", "slugfield()"], answerIndex: 0 },
  { id: 89, module: MODULES.MORE, question: "What is Bootstrap mainly used for?", options: ["Database queries", "Frontend styling", "Security", "APIs"], answerIndex: 1 },
  { id: 90, module: MODULES.MORE, question: "Which Bootstrap major version is commonly used with modern tutorials?", options: ["4", "5", "3", "2"], answerIndex: 1 },
  { id: 91, module: MODULES.MORE, question: "How do you include Bootstrap CSS via CDN in a template?", options: ["<script>", "<link>", "settings.py", "admin.py"], answerIndex: 1 },
  { id: 92, module: MODULES.MORE, question: "Which classes are part of Bootstrap’s grid?", options: ["container", "row", "col", "All of the above"], answerIndex: 3 },
  { id: 93, module: MODULES.MORE, question: "Which Django tag is commonly used to reuse a navbar template across pages?", options: ["{% static %}", "{% include %}", "{% if %}", "{% load %}"], answerIndex: 1 },
  { id: 94, module: MODULES.MORE, question: "Which is NOT a Bootstrap component?", options: ["Cards", "Buttons", "Models", "Forms"], answerIndex: 2 },
  { id: 95, module: MODULES.MORE, question: "Which file should reference Bootstrap CSS for the whole site?", options: ["base template", "settings.py", "urls.py", "models.py"], answerIndex: 0 },
  { id: 96, module: MODULES.MORE, question: "Which library contains Django’s built-in tags/filters?", options: ["django.template.defaulttags", "django.template.library", "django.template.base", "django.template.system"], answerIndex: 0 },
  { id: 97, module: MODULES.MORE, question: "Which reference lists all template tags?", options: ["Template Tag Reference", "Filter Reference", "Template Reference", "Field Reference"], answerIndex: 0 },
  { id: 98, module: MODULES.MORE, question: "Which reference lists all filters?", options: ["Template Tag Reference", "Filter Reference", "Field Reference", "All of these"], answerIndex: 1 },
  { id: 99, module: MODULES.MORE, question: "Which reference covers DB lookups (gte, icontains, etc.)?", options: ["Field lookups Reference", "Filter Reference", "Template Tag Reference", "DB Reference"], answerIndex: 0 },
  { id: 100, module: MODULES.MORE, question: "Which Django file is the server entry point for requests?", options: ["urls.py", "wsgi.py", "manage.py", "views.py"], answerIndex: 1 },
];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function DjangoQuizApp() {
  const [mode, setMode] = useState("practice"); // 'practice' | 'quiz'
  const [shuffle, setShuffle] = useState(true);
  const [activeModules, setActiveModules] = useState(() => new Set(Object.values(MODULES)));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionId]: optionIndex }
  const [notes, setNotes] = useState({}); // { [questionId]: string }
  const [startedAt, setStartedAt] = useState(null);
  const [finished, setFinished] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false); // shows correct/incorrect per question WITHOUT revealing the right option
  const [showImmediateFeedback, setShowImmediateFeedback] = useState(true);

  const filtered = useMemo(() => {
    const list = QUESTION_BANK.filter(q => activeModules.has(q.module));
    return shuffle ? shuffleArray(list) : list;
  }, [activeModules, shuffle]);

  const total = filtered.length;
  const q = filtered[index];

  const progress = Math.round(((index + 1) / Math.max(total, 1)) * 100);

  function toggleModule(modKey) {
    const next = new Set(activeModules);
    if (next.has(modKey)) next.delete(modKey); else next.add(modKey);
    setActiveModules(next);
    setIndex(0);
    setAnswers({});
    setNotes({});
    setFinished(false);
  }

  function selectAnswer(questionId, optionIndex) {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  }

  function computeScore() {
    let score = 0;
    for (const q of filtered) {
      if (answers[q.id] === q.answerIndex) score += 1;
    }
    return score;
  }

  function startQuiz() {
    setMode("quiz");
    setStartedAt(Date.now());
    setFinished(false);
    setIndex(0);
    setAnswers({});
    setNotes({});
  }

  function finishQuiz() {
    setFinished(true);
  }

  function resetAll() {
    setMode("practice");
    setShuffle(true);
    setActiveModules(new Set(Object.values(MODULES)));
    setIndex(0);
    setAnswers({});
    setNotes({});
    setStartedAt(null);
    setFinished(false);
    setShowBreakdown(false);
  }

  function exportResponsesCSV() {
    const rows = [
      ["Question ID","Module","Question","Your Choice (index)","Your Choice (text)","Correct?"],
      ...filtered.map((qq) => {
        const choiceIdx = answers[qq.id] ?? "";
        const choiceText = typeof choiceIdx === "number" ? qq.options[choiceIdx] : "";
        const correct = typeof choiceIdx === "number" ? (choiceIdx === qq.answerIndex ? "YES" : "NO") : "";
        return [qq.id, qq.module, qq.question, choiceIdx, choiceText, correct];
      })
    ];
    const csv = rows.map(r => r.map(cell => `"${String(cell).replaceAll('"','""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "django_quiz_responses.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const elapsedMs = startedAt && finished ? (Date.now() - startedAt) : (startedAt ? (Date.now() - startedAt) : 0);
  const mins = Math.floor((elapsedMs || 0) / 60000);
  const secs = Math.floor(((elapsedMs || 0) % 60000) / 1000).toString().padStart(2, "0");

  return (
    <div className="mx-auto max-w-4xl p-6 space-y-6">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Django Interactive Quiz (100 MCQs)</h1>
          <p className="text-sm text-gray-600">Covers W3Schools Django syllabus • No answers revealed by default</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={resetAll} className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200">Reset</button>
          <label className="flex items-center gap-2 text-sm bg-gray-100 px-3 py-2 rounded-xl">
            <input type="checkbox" checked={shuffle} onChange={() => setShuffle(s => !s)} /> Shuffle
          </label>
        </div>
      </header>

      {/* Mode Controls */}
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl border">
          <h2 className="font-semibold mb-2">Mode</h2>
          <div className="flex gap-2">
            <button onClick={() => setMode("practice")} className={`px-3 py-2 rounded-xl ${mode==='practice' ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>Practice</button>
            <button onClick={startQuiz} className={`px-3 py-2 rounded-xl ${mode==='quiz' && !finished ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>Start Quiz</button>
            {mode==='quiz' && !finished && (
              <button onClick={finishQuiz} className="px-3 py-2 rounded-xl bg-indigo-600 text-white">Finish</button>
            )}
          </div>
          {mode==='quiz' && (
            <p className="text-sm mt-2">Time: <span className="font-mono">{mins}:{secs}</span></p>
          )}
          {mode==='quiz' && finished && (
            <div className="mt-3 p-3 rounded-xl bg-green-50 border border-green-200">
              <p className="font-semibold">Score</p>
              <p className="text-2xl font-bold">{computeScore()} / {total}</p>
              <p className="text-xs text-gray-600">We don’t reveal the answer key here. Ask if you want that later.</p>
              <div className="mt-2">
                <label className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={showBreakdown} onChange={() => setShowBreakdown(b=>!b)} /> Show which questions I got right/wrong (no answers)
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Module Filters */}
        <div className="p-4 rounded-2xl border sm:col-span-2">
          <h2 className="font-semibold mb-2">Filter by Module</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.values(MODULES).map((m) => (
              <label key={m} className="flex items-center gap-2 text-sm bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-xl">
                <input type="checkbox" checked={activeModules.has(m)} onChange={() => toggleModule(m)} />
                {m}
              </label>
            ))}
          </div>
          <p className="text-xs text-gray-600 mt-2">Active: {filtered.length} questions</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex justify-between text-sm mb-1"><span>Progress</span><span>{index + 1} / {total}</span></div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Question Card */}
      {q ? (
        <div className="p-5 rounded-2xl border space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">{q.module}</div>
              <h3 className="text-lg font-semibold">Q{index + 1}. {q.question}</h3>
            </div>
            <div className="text-xs text-gray-500">ID #{q.id}</div>
          </div>

          <div className="grid gap-2">
            {q.options.map((opt, i) => {
            const selected = answers[q.id] === i;
            const isCorrect = i === q.answerIndex;

            // End-of-quiz breakdown (your original behavior)
            const showEndState = mode === "quiz" && finished && showBreakdown;

            // Base styles
            let border = "border";
            let bg = "bg-white";

            // 🔹 Immediate feedback: color the selected choice right away
            if (selected && showImmediateFeedback) {
              border = "border-2";
              bg = isCorrect ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500";
            }

            // 🔹 If not using immediate feedback, preserve your old selected highlight
            if (selected && !showImmediateFeedback && !showEndState) {
              border = "border-2 border-indigo-600";
              bg = "bg-indigo-50";
            }

            // 🔹 End-of-quiz breakdown coloring (only for the selected option)
            if (showEndState) {
              if (selected && isCorrect) {
                border = "border-2 border-green-600";
                bg = "bg-green-50";
              }
              if (selected && !isCorrect) {
                border = "border-2 border-red-600";
                bg = "bg-red-50";
              }
            }

            return (
              <button
                key={i}
                className={`text-left px-4 py-3 rounded-xl ${border} ${bg} hover:bg-gray-50`}
                onClick={() => selectAnswer(q.id, i)}
              >
                <span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + i)}.</span> {opt}
              </button>
            );
          })}

          </div>

          <div className="grid sm:grid-cols-2 gap-3 items-center">
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200" onClick={() => setIndex(i => Math.max(0, i - 1))}>Prev</button>
              <button className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200" onClick={() => setIndex(i => Math.min(total - 1, i + 1))}>Next</button>
              <button className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200" onClick={() => setIndex(0)}>First</button>
              <button className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200" onClick={() => setIndex(total - 1)}>Last</button>
            </div>
            <div className="text-right">
              <button className="px-3 py-2 rounded-xl bg-indigo-600 text-white" onClick={exportResponsesCSV}>Export my responses (CSV)</button>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-2">
            <label className="text-sm text-gray-600">Notes (just for you):</label>
            <textarea
              value={notes[q.id] || ''}
              onChange={(e) => setNotes(prev => ({ ...prev, [q.id]: e.target.value }))}
              className="mt-1 w-full min-h-[80px] p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Jot down a reminder, definition, or link…"
            />
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-2xl border bg-amber-50">
          <p>No questions match your filter. Toggle more modules above.</p>
        </div>
      )}

      {/* Quick Jump */}
      <div className="p-4 rounded-2xl border">
        <h2 className="font-semibold mb-2">Quick jump</h2>
        <div className="flex flex-wrap gap-2">
          {filtered.map((qq, i) => {
            const answered = typeof answers[qq.id] === 'number';
            const isCurrent = i === index;
            const base = 'w-8 h-8 rounded-full flex items-center justify-center text-xs';
            const style = isCurrent ? 'bg-indigo-600 text-white' : (answered ? 'bg-green-100' : 'bg-gray-100 hover:bg-gray-200');
            return (
              <button key={qq.id} className={`${base} ${style}`} onClick={() => setIndex(i)}>{i + 1}</button>
            );
          })}
        </div>
      </div>

      <footer className="text-xs text-gray-500 pb-6">
        Built for practice. Correct answers are not displayed by default. Ask if you want an answer key reveal toggle.
      </footer>
    </div>
  );
}
