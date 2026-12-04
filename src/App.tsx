
import {
  BookOpen,
  LayoutDashboard,
  FolderOpen,
  Palette,
  Sparkles,
  Settings,
  Plus,
  Search,
  Bell,
  FileText,
  GraduationCap,
  ChevronLeft,
  Clock3,
  MoreHorizontal
} from 'lucide-react';

const templates = [
  {
    title: 'كتاب تعليمي',
    description: 'صمم كتابًا تعليميًا متكاملًا',
    icon: GraduationCap,
    color: 'gold'
  },
  {
    title: 'مذكرة مدرسية',
    description: 'مذكرات منظمة وجاهزة للطباعة',
    icon: BookOpen,
    color: 'blue'
  },
  {
    title: 'كتاب تدريبات',
    description: 'أسئلة وتمارين واختبارات',
    icon: FileText,
    color: 'purple'
  },
  {
    title: 'كتاب أطفال',
    description: 'كتب تعليمية برسومات جذابة',
    icon: Palette,
    color: 'pink'
  }
];

const projects = [
  {
    title: 'مذكرة اللغة العربية',
    type: 'مذكرة تعليمية',
    date: 'آخر تعديل منذ يومين',
    progress: 75,
    color: 'gold'
  },
  {
    title: 'كتاب الرياضيات',
    type: 'كتاب تعليمي',
    date: 'آخر تعديل منذ 4 أيام',
    progress: 45,
    color: 'blue'
  },
  {
    title: 'كتاب التأسيس',
    type: 'كتاب أطفال',
    date: 'آخر تعديل منذ أسبوع',
    progress: 90,
    color: 'purple'
  }
];

function App() {
  return (
    <div className="app" dir="rtl">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BookOpen size={27} />
          </div>
          <div>
            <h2>SMART BOOK</h2>
            <span>DESIGNER</span>
          </div>
        </div>

        <div className="sidebar-label">القائمة الرئيسية</div>

        <nav className="navigation">
          <a className="nav-item active" href="#dashboard">
            <LayoutDashboard size={20} />
            <span>لوحة التحكم</span>
          </a>

          <a className="nav-item" href="#projects">
            <FolderOpen size={20} />
            <span>مشاريعي</span>
          </a>

          <a className="nav-item" href="#templates">
            <Palette size={20} />
            <span>القوالب الجاهزة</span>
          </a>

          <a className="nav-item" href="#ai">
            <Sparkles size={20} />
            <span>التصميم بالذكاء الاصطناعي</span>
          </a>
        </nav>

        <div className="sidebar-label">الإعدادات</div>

        <nav className="navigation">
          <a className="nav-item" href="#settings">
            <Settings size={20} />
            <span>الإعدادات</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">
            <Sparkles size={23} />
          </div>
          <h3>أطلق إبداعك</h3>
          <p>حوّل أفكارك إلى كتب احترافية جاهزة للطباعة.</p>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">
            <span>الرئيسية</span>
            <ChevronLeft size={16} />
            <strong>لوحة التحكم</strong>
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="بحث">
              <Search size={20} />
            </button>
            <button className="icon-button" aria-label="الإشعارات">
              <Bell size={20} />
            </button>
            <div className="user-profile">
              <div className="avatar">S</div>
              <div>
                <strong>المستخدم</strong>
                <span>حساب شخصي</span>
              </div>
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <div className="welcome-content">
            <span className="welcome-tag">
              <Sparkles size={15} />
              منصة الإبداع والتصميم
            </span>

            <h1>أهلاً بك في عالم تصميم الكتب</h1>

            <p>
              أنشئ كتبك ومذكراتك التعليمية باحترافية،
              ودع الذكاء الاصطناعي يساعدك في تحويل أفكارك إلى واقع.
            </p>

            <div className="welcome-buttons">
              <button className="primary-button" onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}>
                <Plus size={19} />
                إنشاء كتاب جديد
              </button>

              <button className="secondary-button" onClick={() => document.getElementById('ai')?.scrollIntoView({ behavior: 'smooth' })}>
                <Sparkles size={18} />
                جرب الذكاء الاصطناعي
              </button>
            </div>
          </div>

          <div className="welcome-art">
            <div className="art-circle">
              <BookOpen size={100} strokeWidth={1.2} />
              <Sparkles className="art-sparkle sparkle-one" size={25} />
              <Sparkles className="art-sparkle sparkle-two" size={19} />
            </div>
          </div>
        </section>

        <section className="section" id="templates">
          <div className="section-heading">
            <div>
              <span className="section-kicker">ابدأ الإبداع</span>
              <h2>ماذا تريد أن تصمم اليوم؟</h2>
              <p>اختر نوع التصميم الذي يناسب فكرتك.</p>
            </div>

            <a href="#all-templates" className="view-all">
              جميع القوالب
              <ChevronLeft size={17} />
            </a>
          </div>

          <div className="template-grid">
            {templates.map((template) => {
              const Icon = template.icon;

              return (
                <article className="template-card" key={template.title}>
                  <div className={`template-icon ${template.color}`}>
                    <Icon size={29} />
                  </div>

                  <h3>{template.title}</h3>
                  <p>{template.description}</p>

                  <button className="card-arrow" aria-label={`اختيار ${template.title}`}>
                    <ChevronLeft size={19} />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <div>
              <span className="section-kicker">مساحة العمل</span>
              <h2>مشاريعك الأخيرة</h2>
              <p>تابع أعمالك واستكمل التصميم من حيث توقفت.</p>
            </div>

            <a href="#all-projects" className="view-all">
              كل المشاريع
              <ChevronLeft size={17} />
            </a>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className={`project-preview ${project.color}`}>
                  <div className="preview-paper">
                    <div className="paper-line short"></div>
                    <div className="paper-title"></div>
                    <div className="paper-line"></div>
                    <div className="paper-line"></div>
                    <div className="paper-box"></div>
                    <div className="paper-line"></div>
                  </div>

                  <button className="project-more" aria-label="المزيد">
                    <MoreHorizontal size={21} />
                  </button>
                </div>

                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <span>{project.type}</span>
                  </div>

                  <div className="project-progress">
                    <div className="progress-label">
                      <span>اكتمال المشروع</span>
                      <strong>{project.progress}%</strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="project-date">
                    <Clock3 size={15} />
                    {project.date}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ai-banner" id="ai">
          <div className="ai-icon">
            <Sparkles size={35} />
          </div>

          <div className="ai-text">
            <h2>اجعل الذكاء الاصطناعي يصمم معك</h2>
            <p>
              اكتب فكرة كتابك، وسنساعدك في تنظيم الفصول
              واقتراح التصميمات والعناصر التعليمية.
            </p>
          </div>

          <button className="ai-button">
            ابدأ التصميم
            <ChevronLeft size={18} />
          </button>
        </section>

        <footer className="footer">
          <div className="footer-brand">
            <BookOpen size={19} />
            <strong>Smart Book Designer</strong>
          </div>

          <span>منصة إبداعية لتصميم الكتب والمطبوعات</span>
          <span>© 2026 جميع الحقوق محفوظة</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
