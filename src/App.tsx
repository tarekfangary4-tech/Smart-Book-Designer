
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
  Printer,
  ChevronLeft,
  Clock3,
  MoreHorizontal
} from 'lucide-react';

const templates = [
  { title: 'كتاب تعليمي', desc: 'تصميم الكتب والشروحات', icon: BookOpen },
  { title: 'مذكرة مدرسية', desc: 'المراجعات والملخصات', icon: GraduationCap },
  { title: 'كتاب تدريبات', desc: 'الأسئلة والأنشطة', icon: FileText },
  { title: 'كتاب أطفال', desc: 'التأسيس والتعلم المبسط', icon: Palette }
];

const projects = [
  { name: 'مذكرة اللغة العربية', type: 'المرحلة الابتدائية', pages: '32 صفحة', color: 'blue' },
  { name: 'كتاب الرياضيات', type: 'شرح وتدريبات', pages: '48 صفحة', color: 'gold' },
  { name: 'كتاب التأسيس', type: 'مرحلة KG', pages: '24 صفحة', color: 'purple' }
];

export default function App() {
  return (
    <div className="app-shell" dir="rtl">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BookOpen size={27} />
          </div>
          <div>
            <h2>Smart Book</h2>
            <span>DESIGNER STUDIO</span>
          </div>
        </div>

        <div className="side-label">القائمة الرئيسية</div>

        <nav className="side-nav">
          <a className="nav-item active">
            <LayoutDashboard size={19} />
            الرئيسية
          </a>
          <a className="nav-item">
            <FolderOpen size={19} />
            مشاريعي
          </a>
          <a className="nav-item">
            <Palette size={19} />
            قوالب التصميم
          </a>
          <a className="nav-item">
            <Sparkles size={19} />
            المصمم الذكي
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="side-label">الإعدادات</div>
          <a className="nav-item">
            <Settings size={19} />
            إعدادات التطبيق
          </a>

          <div className="sidebar-card">
            <Sparkles size={23} />
            <h3>أفكار بلا حدود</h3>
            <p>حوّل أفكارك إلى كتب تعليمية احترافية.</p>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="breadcrumb">
            <span>Smart Book</span>
            <ChevronLeft size={16} />
            <strong>الرئيسية</strong>
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="البحث">
              <Search size={19} />
            </button>
            <button className="icon-button" aria-label="الإشعارات">
              <Bell size={19} />
            </button>
            <div className="avatar">م</div>
          </div>
        </header>

        <section className="welcome-section">
          <div className="welcome-text">
            <span className="eyebrow">
              <Sparkles size={15} />
              استوديو التصميم التعليمي
            </span>

            <h1>أهلاً بك في عالم الإبداع</h1>

            <p>
              أنشئ كتبك التعليمية، نسّق صفحاتك،
              وحوّل أفكارك إلى تصميمات احترافية.
            </p>

            <button className="primary-button">
              <Plus size={20} />
              إنشاء كتاب جديد
            </button>
          </div>

          <div className="welcome-art">
            <div className="art-glow"></div>
            <div className="book-illustration">
              <BookOpen size={105} strokeWidth={1.1} />
              <Sparkles className="art-sparkle" size={30} />
            </div>
            <div className="art-caption">
              <strong>إبداعك يبدأ هنا</strong>
              <span>Smart Book Designer</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <h2>ابدأ مشروعك</h2>
              <p>اختر نوع الكتاب الذي تريد تصميمه</p>
            </div>
            <button className="text-button">
              جميع القوالب <ChevronLeft size={16} />
            </button>
          </div>

          <div className="template-grid">
            {templates.map((item, index) => {
              const Icon = item.icon;
              return (
                <button className="template-card" key={index}>
                  <div className={`template-icon icon-${index}`}>
                    <Icon size={27} />
                  </div>
                  <div className="template-info">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <ChevronLeft className="template-arrow" size={19} />
                </button>
              );
            })}
          </div>
        </section>

        <section className="section projects-section">
          <div className="section-heading">
            <div>
              <h2>مشاريعك الأخيرة</h2>
              <p>تابع أعمالك واستكمل التصميم من حيث توقفت</p>
            </div>
            <button className="text-button">
              عرض الكل <ChevronLeft size={16} />
            </button>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <div className={`project-cover ${project.color}`}>
                  <BookOpen size={48} strokeWidth={1.2} />
                  <span>SMART BOOK</span>
                  <strong>{project.name}</strong>
                </div>
                <div className="project-details">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.type}</p>
                  </div>
                  <button className="icon-button" aria-label="المزيد">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
                <div className="project-footer">
                  <span><FileText size={15} /> {project.pages}</span>
                  <span><Clock3 size={15} /> مشروع تجريبي</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <span>Smart Book Designer © 2026</span>
          <span>صُمم للإبداع التعليمي</span>
        </footer>

      </main>
    </div>
  );
}
