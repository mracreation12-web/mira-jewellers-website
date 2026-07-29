/**
 * MIRA JEWELLERS — ADMIN SHELL CONTROLLER
 * Enterprise Admin Foundation — Phase 6.1
 *
 * Responsibilities:
 *   - Sidebar toggle (collapse/expand + mobile drawer)
 *   - Theme toggle (light/dark) with persistence
 *   - Client-side admin routing (page shell switching)
 *   - Breadcrumb updates
 *   - Keyboard navigation & accessibility
 *
 * Does NOT implement:
 *   - Authentication / JWT / Sessions
 *   - Database / API calls
 *   - Product CRUD / Media Upload
 *   - Orders / Customers / Analytics
 *   - Role permissions
 */

import { AdminRouteGuard } from './auth/route-guard.js';
import { AdminLoginView } from './auth/login-view.js';
import { SessionManager } from './auth/session-manager.js';
import { AdminAuthState } from './auth/auth-state.js';
import { SessionEventBus, SESSION_EVENTS } from './auth/session-events.js';
import { RoleContext } from './rbac/role-context.js';
import { UIAccessLayer } from './rbac/ui-access-layer.js';
import { ROLES } from './rbac/rbac-definitions.js';
import { DashboardLayout } from './dashboard/index.js';
import { MediaManager } from './media/index.js';

class MiraAdminShell {
    static _instance = null;

    static init() {
        if (MiraAdminShell._instance) return MiraAdminShell._instance;
        MiraAdminShell._instance = new MiraAdminShell();
        return MiraAdminShell._instance;
    }

    constructor() {
        this.sidebar = document.getElementById('admin-sidebar');
        this.mainArea = document.getElementById('admin-main');
        this.content = document.getElementById('admin-content');
        this.collapseBtn = document.getElementById('sidebar-collapse-btn');
        this.mobileToggle = document.getElementById('mobile-sidebar-toggle');
        this.themeToggle = document.getElementById('admin-theme-toggle');
        this.breadcrumbList = document.getElementById('admin-breadcrumb-list');
        this.navLinks = document.querySelectorAll('.admin-nav-link[data-page]');
        this.overlay = null;

        // Page definitions for admin sub-routing
        this._pages = {
            dashboard: { title: 'Dashboard', breadcrumb: ['Dashboard'] },
            products: { title: 'Products', breadcrumb: ['Products'] },
            collections: { title: 'Collections', breadcrumb: ['Collections'] },
            media: { title: 'Media Library', breadcrumb: ['Media'] },
            orders: { title: 'Orders', breadcrumb: ['Orders'] },
            appointments: { title: 'Appointments', breadcrumb: ['Appointments'] },
            customers: { title: 'Customers', breadcrumb: ['Customers'] },
            analytics: { title: 'Analytics', breadcrumb: ['Analytics'] },
            settings: { title: 'Settings', breadcrumb: ['Settings'] },
        };

        this._currentPage = 'dashboard';
        this._sidebarCollapsed = false;

        this.loginWrapper = null;
        this.loginView = null;

        /** @type {UIAccessLayer|null} */
        this._uiAccess = null;

        /** @type {DashboardLayout} */
        this._dashboardLayout = new DashboardLayout();

        this._createOverlay();
        this._bindEvents();
        this._restoreTheme();
        this._restoreSidebarState();
        this._initSecurityLayer();
    }


    /* ═════════════════════════════════════════════════════════
       SIDEBAR
       ═════════════════════════════════════════════════════════ */

    _createOverlay() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'admin-sidebar-overlay';
        this.overlay.setAttribute('aria-hidden', 'true');
        document.body.appendChild(this.overlay);

        this.overlay.addEventListener('click', () => this._closeMobileSidebar());
    }

    toggleSidebar() {
        this._sidebarCollapsed = !this._sidebarCollapsed;

        if (this._sidebarCollapsed) {
            this.sidebar.classList.add('collapsed');
        } else {
            this.sidebar.classList.remove('collapsed');
        }

        try {
            localStorage.setItem('mira_admin_sidebar', this._sidebarCollapsed ? 'collapsed' : 'expanded');
        } catch (_) { /* storage unavailable */ }
    }

    _restoreSidebarState() {
        try {
            const stored = localStorage.getItem('mira_admin_sidebar');
            if (stored === 'collapsed') {
                this._sidebarCollapsed = true;
                this.sidebar.classList.add('collapsed');
            }
        } catch (_) { /* storage unavailable */ }
    }

    _openMobileSidebar() {
        this.sidebar.classList.add('mobile-open');
        this.overlay.classList.add('visible');
        document.body.style.overflow = 'hidden';

        // Trap focus within sidebar
        const firstLink = this.sidebar.querySelector('.admin-nav-link');
        if (firstLink) firstLink.focus();
    }

    _closeMobileSidebar() {
        this.sidebar.classList.remove('mobile-open');
        this.overlay.classList.remove('visible');
        document.body.style.overflow = '';

        if (this.mobileToggle) this.mobileToggle.focus();
    }

    _isMobileViewport() {
        return window.matchMedia('(max-width: 768px)').matches;
    }


    /* ═════════════════════════════════════════════════════════
       THEME
       ═════════════════════════════════════════════════════════ */

    toggleTheme() {
        const current = document.body.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';

        document.body.setAttribute('data-theme', next);
        document.documentElement.setAttribute('data-theme', next);

        try {
            localStorage.setItem('mira_admin_theme', next);
        } catch (_) { /* storage unavailable */ }
    }

    _restoreTheme() {
        try {
            const stored = localStorage.getItem('mira_admin_theme');
            if (stored && (stored === 'light' || stored === 'dark')) {
                document.body.setAttribute('data-theme', stored);
                document.documentElement.setAttribute('data-theme', stored);
            }
        } catch (_) { /* storage unavailable */ }
    }

    async _initSecurityLayer() {
        const routeGuard = AdminRouteGuard.getInstance();
        
        routeGuard.setCallbacks({
            onRequireLogin: () => this._showLoginScreen(),
            onAccessGranted: (user) => {
                this._hideLoginScreen();
                const avatar = document.querySelector('.admin-profile-avatar');
                if (avatar && user && user.displayName) {
                    avatar.textContent = user.displayName.charAt(0).toUpperCase();
                }

                // Initialize RBAC role context from user data
                const roleContext = RoleContext.getInstance();
                roleContext.initFromUser(user);

                // Apply RBAC visibility to sidebar and dashboard
                this._applyRBACPermissions();

                this._handleInitialRoute();
            },
            onSessionExpired: () => {
                // Clear RBAC state on session expiry
                RoleContext.getInstance().clearRole();
                if (this._uiAccess) this._uiAccess.clearAll();
                this._dashboardLayout.unmount();
                MediaManager.getInstance().unmount();
                this._showLoginScreen();
            }
        });

        // Initialize session event bus binding (read-only observer)
        SessionEventBus.getInstance().bindToAuthState();

        await routeGuard.initialize();
    }

    _showLoginScreen() {
        const appContainer = document.getElementById('mira-admin-app');
        if (appContainer) {
            appContainer.style.display = 'none';
        }

        if (this.loginWrapper) {
            this.loginWrapper.remove();
        }

        this.loginWrapper = document.createElement('div');
        this.loginWrapper.className = 'admin-login-wrapper';
        document.body.appendChild(this.loginWrapper);

        const sessionManager = SessionManager.getInstance();
        const authState = AdminAuthState.getInstance();
        
        this.loginView = new AdminLoginView(this.loginWrapper, sessionManager, authState);
        this.loginView.setOnLoginSuccess((user) => {
            const guard = AdminRouteGuard.getInstance();
            guard.handleLoginSuccess(user);
        });
        
        this.loginView.render();
    }

    _hideLoginScreen() {
        if (this.loginView) {
            this.loginView.destroy();
            this.loginView = null;
        }

        if (this.loginWrapper) {
            this.loginWrapper.remove();
            this.loginWrapper = null;
        }

        const appContainer = document.getElementById('mira-admin-app');
        if (appContainer) {
            appContainer.style.display = '';
        }
    }

    /**
     * Apply RBAC permissions to sidebar and dashboard UI elements.
     * Called after role is initialized and on role change.
     */
    _applyRBACPermissions() {
        this._uiAccess = UIAccessLayer.getInstance();

        // Apply sidebar visibility based on role permissions
        if (this.sidebar) {
            this._uiAccess.applySidebarPermissions(this.sidebar);
        }

        // Apply to any RBAC-annotated elements in the main content area
        const appContainer = document.getElementById('mira-admin-app');
        if (appContainer) {
            this._uiAccess.applyPermissions(appContainer);
        }

        // Subscribe to role changes for dynamic re-application
        const roleContext = RoleContext.getInstance();
        roleContext.subscribe('admin-shell', () => {
            if (this.sidebar) {
                this._uiAccess.applySidebarPermissions(this.sidebar);
            }
        });
    }


    /* ═════════════════════════════════════════════════════════
       ADMIN ROUTING (Page Shell Switching)
       ═════════════════════════════════════════════════════════ */

    _handleInitialRoute() {
        const routeGuard = AdminRouteGuard.getInstance();

        // Check for a deep link that was captured before the login redirect
        const deepLink = routeGuard.consumeDeepLink();
        if (deepLink && this._pages[deepLink]) {
            this._navigateToPage(deepLink, false);
            return;
        }

        const path = window.location.pathname;
        const pageName = this._extractPageFromPath(path);
        this._navigateToPage(pageName, false);
    }

    _extractPageFromPath(path) {
        // Normalize: /admin/products -> products, /admin or /admin/ -> dashboard
        const cleaned = path.replace(/^\/admin\/?/, '').replace(/\/$/, '') || 'dashboard';
        return this._pages[cleaned] ? cleaned : 'dashboard';
    }

    _navigateToPage(pageName, pushState = true) {
        if (!this._pages[pageName]) pageName = 'dashboard';

        // Route protection gate — block navigation if session is invalid
        const routeGuard = AdminRouteGuard.getInstance();
        if (!routeGuard.canNavigate(pageName)) return;

        this._currentPage = pageName;
        const pageConfig = this._pages[pageName];

        // Update active nav state
        this.navLinks.forEach(link => {
            const item = link.closest('.admin-nav-item');
            if (!item) return;

            if (link.dataset.page === pageName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update breadcrumb
        this._updateBreadcrumb(pageConfig.breadcrumb);

        // Update document title
        document.title = `${pageConfig.title} | Mira Jewellers Admin`;

        // Render page shell content
        this._renderPageShell(pageName);

        // Push history
        if (pushState) {
            const url = pageName === 'dashboard' ? '/admin' : `/admin/${pageName}`;
            window.history.pushState({ page: pageName }, '', url);
        }

        // Close mobile sidebar
        if (this._isMobileViewport()) {
            this._closeMobileSidebar();
        }
    }

    _updateBreadcrumb(crumbs) {
        if (!this.breadcrumbList) return;

        this.breadcrumbList.innerHTML = crumbs.map((crumb, idx) => {
            if (idx === crumbs.length - 1) {
                return `<li><span class="admin-breadcrumb__current">${crumb}</span></li>`;
            }
            return `<li><a href="/admin" class="admin-breadcrumb__link">${crumb}</a></li>`;
        }).join('');
    }

    _renderPageShell(pageName) {
        if (!this.content) return;

        // Dashboard is already in the HTML, hide it when navigating away
        const dashboardEl = this.content.querySelector('.admin-dashboard[data-page="dashboard"]');

        // Always clean up media manager instances when transitioning routes
        MediaManager.getInstance().unmount();

        if (pageName === 'dashboard') {
            // Show dashboard, remove any injected shells
            if (dashboardEl) {
                dashboardEl.style.display = '';
                this._dashboardLayout.mount(dashboardEl);
            }
            const injected = this.content.querySelector('.admin-page-shell--injected');
            if (injected) injected.remove();
            return;
        }

        // Unmount dashboard widgets when leaving the dashboard page
        this._dashboardLayout.unmount();

        // Hide dashboard
        if (dashboardEl) dashboardEl.style.display = 'none';

        // Remove previous injected shell
        const prevInjected = this.content.querySelector('.admin-page-shell--injected');
        if (prevInjected) prevInjected.remove();

        // Generate shell container
        const pageConfig = this._pages[pageName];
        const shell = document.createElement('div');
        shell.className = 'admin-page-shell admin-page-shell--injected active';
        shell.style.animation = 'admin-fade-in 0.35s ease-out';

        if (pageName === 'media') {
            // Mount full enterprise Media Manager
            this.content.appendChild(shell);
            MediaManager.getInstance().mount(shell);
        } else {
            // Generate standard placeholder shell for other pages
            shell.innerHTML = this._generatePagePlaceholder(pageName, pageConfig);
            this.content.appendChild(shell);
        }
    }

    _generatePagePlaceholder(pageName, config) {
        const iconMap = {
            products: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
            collections: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>',
            media: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>',
            orders: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>',
            appointments: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
            customers: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
            analytics: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
            settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>'
        };

        const descriptionMap = {
            products: 'Manage your product catalog, pricing, and inventory. Product CRUD operations will be available in the next sprint.',
            collections: 'Organize products into curated collections. Collection management will be enabled in future sprints.',
            media: 'Upload and manage product images, lifestyle photography, and brand assets. Media storage will be configured later.',
            orders: 'Track and manage customer orders, returns, and refunds. Order processing requires database and payment integration.',
            appointments: 'Manage showroom appointments and private viewings. Scheduling will be connected to the booking system.',
            customers: 'View customer profiles, purchase history, and preferences. Customer data requires database integration.',
            analytics: 'Monitor revenue, traffic, and conversion metrics. Analytics requires backend data pipelines.',
            settings: 'Configure store settings, themes, payment methods, and integrations. Settings management is coming soon.'
        };

        const svgIcon = iconMap[pageName] || '';
        const description = descriptionMap[pageName] || 'This section will be available in a future sprint.';

        return `
            <div class="admin-page-shell__header">
                <h1 class="admin-page-shell__title">${config.title}</h1>
            </div>
            <div class="admin-page-shell__empty">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">${svgIcon}</svg>
                <h2 class="admin-page-shell__empty-title">${config.title} — Coming Soon</h2>
                <p class="admin-page-shell__empty-desc">${description}</p>
            </div>
        `;
    }


    /* ═════════════════════════════════════════════════════════
       EVENTS
       ═════════════════════════════════════════════════════════ */

    _bindEvents() {
        // Sidebar collapse toggle (desktop)
        if (this.collapseBtn) {
            this.collapseBtn.addEventListener('click', () => this.toggleSidebar());
        }

        // Mobile sidebar toggle
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => {
                if (this.sidebar.classList.contains('mobile-open')) {
                    this._closeMobileSidebar();
                } else {
                    this._openMobileSidebar();
                }
            });
        }

        // Theme toggle
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Navigation link interception
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageName = link.dataset.page;
                if (pageName) {
                    this._navigateToPage(pageName);
                }
            });
        });

        // Handle browser back/forward with route protection
        window.addEventListener('popstate', (e) => {
            const routeGuard = AdminRouteGuard.getInstance();

            // If user is not authenticated, block back-navigation to protected pages
            if (!routeGuard.isAuthorized()) {
                const adminPrefix = '/admin';
                window.history.replaceState(null, '', adminPrefix);
                if (this._onRequireLogin) this._showLoginScreen();
                return;
            }

            const pageName = e.state?.page || this._extractPageFromPath(window.location.pathname);
            this._navigateToPage(pageName, false);
        });

        // Keyboard: Escape closes mobile sidebar
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.sidebar.classList.contains('mobile-open')) {
                this._closeMobileSidebar();
            }
        });

        // Responsive: close mobile sidebar on resize above breakpoint
        window.addEventListener('resize', () => {
            if (!this._isMobileViewport() && this.sidebar.classList.contains('mobile-open')) {
                this._closeMobileSidebar();
            }
        });

        // Logout button handler
        const logoutBtn = document.getElementById('admin-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                // Clear RBAC state before logout
                RoleContext.getInstance().clearRole();
                if (this._uiAccess) this._uiAccess.clearAll();
                this._dashboardLayout.unmount();
                MediaManager.getInstance().unmount();
                const session = SessionManager.getInstance();
                await session.logout();
            });
        }
    }
}


/* ═══════════════════════════════════════════════════════════════
   BOOTSTRAP
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    MiraAdminShell.init();
});

export { MiraAdminShell };
