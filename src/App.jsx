import { useEffect, useState } from "react";
import { THREAT_DATA } from "./data/threatData.js";
import Loader from "./components/Loader.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import DashboardView from "./components/DashboardView.jsx";
import CategoryView from "./components/CategoryView.jsx";
import DetailView from "./components/DetailView.jsx";
import Footer from "./components/Footer.jsx";
import AdminLoginModal from "./components/AdminLoginModal.jsx";
import CategoryFormModal from "./components/CategoryFormModal.jsx";
import TemplateFormModal from "./components/TemplateFormModal.jsx";
import ConfirmDialog from "./components/ConfirmDialog.jsx";
import { verifyAdminPassword } from "./utils/adminAuth.js";
import { makeUniqueId } from "./utils/id.js";

export default function App() {
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [view, setView] = useState("dashboard");
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [activeAttackId, setActiveAttackId] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("irp-theme") || "light");
  const [pendingScroll, setPendingScroll] = useState(null);

  // ---- Categories / Templates as React state (so Admin edits reflect live) ----
  const [categories, setCategories] = useState(() => JSON.parse(JSON.stringify(THREAT_DATA.categories)));

  // ---- Admin authentication state ----
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // ---- Modal state: Add/Edit Category, Add/Edit Template ----
  const [categoryModal, setCategoryModal] = useState(null); // { mode: 'add'|'edit', data }
  const [templateModal, setTemplateModal] = useState(null); // { mode: 'add'|'edit', categoryId, data }

  // ---- Confirm dialog state (used for delete confirmations) ----
  const [confirmDialog, setConfirmDialog] = useState(null); // { title, message, confirmLabel, onConfirm }

  useEffect(() => {
    const t = setTimeout(() => setLoaderHidden(true), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("irp-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!pendingScroll) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(pendingScroll);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    setPendingScroll(null);
  }, [pendingScroll, view]);

  function findCategory(id) {
    return categories.find((c) => c.id === id);
  }
  function findAttack(catId, attackId) {
    const cat = findCategory(catId);
    if (!cat) return null;
    return cat.attacks.find((a) => a.id === attackId);
  }

  const goDashboard = () => {
    setActiveCategoryId(null);
    setActiveAttackId(null);
    setView("dashboard");
  };

  const openCategory = (catId) => {
    if (!findCategory(catId)) return;
    setActiveCategoryId(catId);
    setActiveAttackId(null);
    setView("category");
  };

  const openDetail = (catId, attackId) => {
    if (!findAttack(catId, attackId)) return;
    setActiveCategoryId(catId);
    setActiveAttackId(attackId);
    setView("detail");
  };

  const handleNavClick = (scrollTarget) => {
    goDashboard();
    if (scrollTarget) setPendingScroll(scrollTarget);
    setSidebarMobileOpen(false);
  };

  const handleBreadcrumbClick = (target) => {
    if (target === "dashboard") goDashboard();
    else if (target.startsWith("category:")) openCategory(target.split(":")[1]);
  };

  // ---------------- Admin authentication ----------------
  const handleAdminLogin = (password) => {
    const ok = verifyAdminPassword(password);
    if (ok) {
      setIsAdmin(true);
      setShowLoginModal(false);
    }
    return ok;
  };
  const handleAdminLogout = () => setIsAdmin(false);

  // ---------------- Category CRUD (Admin only) ----------------
  const openAddCategory = () => setCategoryModal({ mode: "add", data: null });
  const openEditCategory = (cat) => setCategoryModal({ mode: "edit", data: cat });

  const saveCategory = (payload) => {
    if (categoryModal?.mode === "edit") {
      const catId = categoryModal.data.id;
      setCategories((prev) => prev.map((c) => (c.id === catId ? { ...c, ...payload } : c)));
    } else {
      const existingIds = categories.map((c) => c.id);
      const id = makeUniqueId(payload.title, existingIds);
      const newCat = { id, ...payload, attacks: [] };
      setCategories((prev) => [...prev, newCat]);
      // Jump straight into the new category so the admin can add templates.
      setActiveCategoryId(id);
      setActiveAttackId(null);
      setView("category");
    }
    setCategoryModal(null);
  };

  // ---------------- Template CRUD (Admin only) ----------------
  const openAddTemplate = (categoryId) => setTemplateModal({ mode: "add", categoryId, data: null });
  const openEditTemplate = (categoryId, attack) => setTemplateModal({ mode: "edit", categoryId, data: attack });

  const saveTemplate = (payload) => {
    const { mode, categoryId, data } = templateModal;
    if (mode === "edit") {
      const attackId = data.id;
      setCategories((prev) =>
        prev.map((c) =>
          c.id === categoryId
            ? { ...c, attacks: c.attacks.map((a) => (a.id === attackId ? { ...a, ...payload } : a)) }
            : c
        )
      );
    } else {
      const cat = findCategory(categoryId);
      const existingIds = cat ? cat.attacks.map((a) => a.id) : [];
      const id = makeUniqueId(payload.name, existingIds);
      const newAttack = { id, ...payload };
      setCategories((prev) => prev.map((c) => (c.id === categoryId ? { ...c, attacks: [...c.attacks, newAttack] } : c)));
    }
    setTemplateModal(null);
  };

  // ---------------- Delete Category (Admin only) ----------------
  const requestDeleteCategory = (cat) => {
    setConfirmDialog({
      title: "🗑️ Delete Category",
      message: `Delete "${cat.title}" and all ${cat.attacks.length} attack template(s) inside it? This cannot be undone.`,
      confirmLabel: "Delete Category",
      onConfirm: () => {
        setCategories((prev) => prev.filter((c) => c.id !== cat.id));
        if (activeCategoryId === cat.id) {
          goDashboard();
        }
        setConfirmDialog(null);
      },
    });
  };

  // ---------------- Delete Template (Admin only) ----------------
  const requestDeleteTemplate = (categoryId, attack) => {
    setConfirmDialog({
      title: "🗑️ Delete Attack Template",
      message: `Delete the "${attack.name}" template? This cannot be undone.`,
      confirmLabel: "Delete Template",
      onConfirm: () => {
        setCategories((prev) =>
          prev.map((c) => (c.id === categoryId ? { ...c, attacks: c.attacks.filter((a) => a.id !== attack.id) } : c))
        );
        if (activeAttackId === attack.id) {
          openCategory(categoryId);
        }
        setConfirmDialog(null);
      },
    });
  };

  const activeCategory = activeCategoryId ? findCategory(activeCategoryId) : null;
  const activeAttack = activeCategoryId && activeAttackId ? findAttack(activeCategoryId, activeAttackId) : null;

  const breadcrumb = [{ label: "Dashboard", target: "dashboard" }];
  if (view === "category" && activeCategory) {
    breadcrumb.push({ label: activeCategory.title, target: `category:${activeCategory.id}` });
  }
  if (view === "detail" && activeCategory && activeAttack) {
    breadcrumb.push({ label: activeCategory.title, target: `category:${activeCategory.id}` });
    breadcrumb.push({ label: activeAttack.name, target: "" });
  }

  return (
    <>
      <Loader hidden={loaderHidden} />
      <div className="app">
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={sidebarMobileOpen}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          onNavClick={handleNavClick}
        />
        <div className="main-column">
          <Topbar
            breadcrumb={breadcrumb}
            onBreadcrumbClick={handleBreadcrumbClick}
            onMobileMenuToggle={() => setSidebarMobileOpen((o) => !o)}
            onSearchSelect={openDetail}
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            categories={categories}
            isAdmin={isAdmin}
            onAdminLoginClick={() => setShowLoginModal(true)}
            onAdminLogout={handleAdminLogout}
          />
          <main className="content">
            <DashboardView
              hidden={view !== "dashboard"}
              categories={categories}
              onOpenCategory={openCategory}
              isAdmin={isAdmin}
              onAddCategory={openAddCategory}
              onEditCategory={openEditCategory}
              onDeleteCategory={requestDeleteCategory}
            />
            <CategoryView
              hidden={view !== "category"}
              category={activeCategory}
              onBack={goDashboard}
              onOpenDetail={openDetail}
              isAdmin={isAdmin}
              onEditCategory={openEditCategory}
              onDeleteCategory={requestDeleteCategory}
              onAddTemplate={openAddTemplate}
              onEditTemplate={openEditTemplate}
              onDeleteTemplate={requestDeleteTemplate}
            />
            <DetailView
              hidden={view !== "detail"}
              category={activeCategory}
              attack={activeAttack}
              onBack={() => (activeCategoryId ? openCategory(activeCategoryId) : goDashboard())}
              isAdmin={isAdmin}
              onEditTemplate={openEditTemplate}
              onDeleteTemplate={requestDeleteTemplate}
            />
          </main>
          <Footer />
        </div>
      </div>

      {showLoginModal && <AdminLoginModal onClose={() => setShowLoginModal(false)} onLogin={handleAdminLogin} />}

      {categoryModal && (
        <CategoryFormModal
          mode={categoryModal.mode}
          initialData={categoryModal.data}
          onClose={() => setCategoryModal(null)}
          onSave={saveCategory}
        />
      )}

      {templateModal && (
        <TemplateFormModal
          mode={templateModal.mode}
          initialData={templateModal.data}
          onClose={() => setTemplateModal(null)}
          onSave={saveTemplate}
        />
      )}

      {confirmDialog && (
        <ConfirmDialog
          title={confirmDialog.title}
          message={confirmDialog.message}
          confirmLabel={confirmDialog.confirmLabel}
          onConfirm={confirmDialog.onConfirm}
          onCancel={() => setConfirmDialog(null)}
        />
      )}
    </>
  );
}
