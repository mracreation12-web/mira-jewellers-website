/**
 * MIRA JEWELLERS — UI ACCESS LAYER
 * Sprint 6.4 — Permission-Driven UI Visibility Controller
 *
 * Centralized authorization layer that applies show/hide/disable/readonly
 * logic to DOM elements based on the current user's permissions.
 *
 * Modes:
 *   'full'     — Element visible, interactive
 *   'readonly' — Element visible, non-interactive (disabled inputs, no links)
 *   'disabled' — Element visible but greyed out and non-interactive
 *   'hidden'   — Element removed from visual flow (display:none)
 *
 * Usage:
 *   Uses data attributes on DOM elements:
 *     data-rbac-permission="products.view"
 *     data-rbac-edit-permission="products.edit"
 *     data-rbac-page="products"
 *
 * Integration:
 *   Depends on: RoleContext
 *   Called by: admin.js after authentication and on role change
 *
 * Does NOT:
 *   - Modify RBAC definitions
 *   - Access storage or network
 *   - Replace route guard checks (defense-in-depth)
 */

import { RoleContext } from './role-context.js';

/**
 * CSS class names applied by the UI access layer.
 * Allows styling hooks without inline styles.
 */
const ACCESS_CLASSES = Object.freeze({
    HIDDEN:    'rbac-hidden',
    DISABLED:  'rbac-disabled',
    READONLY:  'rbac-readonly',
    GRANTED:   'rbac-granted'
});

class UIAccessLayer {
    static _instance = null;

    static getInstance() {
        if (!UIAccessLayer._instance) {
            UIAccessLayer._instance = new UIAccessLayer();
        }
        return UIAccessLayer._instance;
    }

    constructor() {
        if (UIAccessLayer._instance) {
            throw new Error('UIAccessLayer is a singleton. Use getInstance().');
        }

        this._roleContext = RoleContext.getInstance();
        this._appliedElements = new Set();
    }

    // ─── BULK APPLICATION ─────────────────────────────────────────

    /**
     * Apply permission-based visibility to all RBAC-annotated elements
     * within a container (or the entire document).
     * @param {HTMLElement} [root=document.body] — Container to scan
     */
    applyPermissions(root = document.body) {
        if (!root) return;

        // Process elements with data-rbac-permission
        const permElements = root.querySelectorAll('[data-rbac-permission]');
        permElements.forEach(el => this._applyPermissionToElement(el));

        // Process elements with data-rbac-page (sidebar nav items)
        const pageElements = root.querySelectorAll('[data-rbac-page]');
        pageElements.forEach(el => this._applyPageAccessToElement(el));
    }

    /**
     * Apply permission-based visibility specifically to sidebar navigation.
     * @param {HTMLElement} sidebar — The admin sidebar element
     */
    applySidebarPermissions(sidebar) {
        if (!sidebar) return;

        const navLinks = sidebar.querySelectorAll('.admin-nav-link[data-page]');
        navLinks.forEach(link => {
            const pageName = link.dataset.page;
            if (!pageName) return;

            const navItem = link.closest('.admin-nav-item');
            if (!navItem) return;

            const canView = this._roleContext.canView(pageName);
            this._setElementMode(navItem, canView ? 'full' : 'hidden');
        });
    }

    /**
     * Apply permission-based visibility to dashboard widgets/cards.
     * @param {HTMLElement} container — Dashboard content area
     */
    applyDashboardPermissions(container) {
        if (!container) return;

        // Quick action buttons
        const quickActions = container.querySelectorAll('.admin-quick-action[data-rbac-page]');
        quickActions.forEach(btn => {
            const pageName = btn.dataset.rbacPage;
            if (!pageName) return;
            const canView = this._roleContext.canView(pageName);
            this._setElementMode(btn, canView ? 'full' : 'hidden');
        });

        // Stat cards with permission requirements
        const statCards = container.querySelectorAll('.admin-stat-card[data-rbac-permission]');
        statCards.forEach(card => this._applyPermissionToElement(card));
    }

    // ─── ELEMENT-LEVEL CONTROLS ───────────────────────────────────

    /**
     * Apply access mode to a single element based on its data attributes.
     * @param {HTMLElement} element
     */
    _applyPermissionToElement(element) {
        const viewPerm = element.dataset.rbacPermission;
        const editPerm = element.dataset.rbacEditPermission;

        if (!viewPerm) return;

        const mode = this._roleContext.getAccessMode(viewPerm, editPerm);
        this._setElementMode(element, mode);
    }

    /**
     * Apply page-level access to an element.
     * @param {HTMLElement} element
     */
    _applyPageAccessToElement(element) {
        const pageName = element.dataset.rbacPage;
        if (!pageName) return;

        const canView = this._roleContext.canView(pageName);
        this._setElementMode(element, canView ? 'full' : 'hidden');
    }

    /**
     * Set the access mode on an element.
     * @param {HTMLElement} element
     * @param {'full'|'readonly'|'disabled'|'hidden'} mode
     */
    _setElementMode(element, mode) {
        // Clear all access classes first
        element.classList.remove(
            ACCESS_CLASSES.HIDDEN,
            ACCESS_CLASSES.DISABLED,
            ACCESS_CLASSES.READONLY,
            ACCESS_CLASSES.GRANTED
        );

        switch (mode) {
            case 'hidden':
                element.classList.add(ACCESS_CLASSES.HIDDEN);
                element.setAttribute('aria-hidden', 'true');
                break;

            case 'disabled':
                element.classList.add(ACCESS_CLASSES.DISABLED);
                element.removeAttribute('aria-hidden');
                if (element.tagName === 'BUTTON' || element.tagName === 'INPUT') {
                    element.disabled = true;
                }
                element.setAttribute('tabindex', '-1');
                break;

            case 'readonly':
                element.classList.add(ACCESS_CLASSES.READONLY);
                element.removeAttribute('aria-hidden');
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.readOnly = true;
                }
                break;

            case 'full':
            default:
                element.classList.add(ACCESS_CLASSES.GRANTED);
                element.removeAttribute('aria-hidden');
                if (element.tagName === 'BUTTON' || element.tagName === 'INPUT') {
                    element.disabled = false;
                }
                element.removeAttribute('tabindex');
                break;
        }

        this._appliedElements.add(element);
    }

    // ─── CONVENIENCE HELPERS ──────────────────────────────────────

    /**
     * Show an element only if the user has the given permission.
     * @param {HTMLElement} element
     * @param {string} permission
     */
    showIf(element, permission) {
        if (!element) return;
        const has = this._roleContext.hasPermission(permission);
        this._setElementMode(element, has ? 'full' : 'hidden');
    }

    /**
     * Enable an element only if the user has the given permission.
     * Element remains visible but disabled if permission is missing.
     * @param {HTMLElement} element
     * @param {string} permission
     */
    enableIf(element, permission) {
        if (!element) return;
        const has = this._roleContext.hasPermission(permission);
        this._setElementMode(element, has ? 'full' : 'disabled');
    }

    /**
     * Make an element read-only if the user lacks the edit permission.
     * @param {HTMLElement} element
     * @param {string} viewPermission
     * @param {string} editPermission
     */
    readonlyUnless(element, viewPermission, editPermission) {
        if (!element) return;
        const mode = this._roleContext.getAccessMode(viewPermission, editPermission);
        this._setElementMode(element, mode);
    }

    // ─── CLEANUP ──────────────────────────────────────────────────

    /**
     * Remove all RBAC classes from previously processed elements.
     * Called before re-applying or on logout.
     */
    clearAll() {
        for (const el of this._appliedElements) {
            try {
                el.classList.remove(
                    ACCESS_CLASSES.HIDDEN,
                    ACCESS_CLASSES.DISABLED,
                    ACCESS_CLASSES.READONLY,
                    ACCESS_CLASSES.GRANTED
                );
                el.removeAttribute('aria-hidden');
            } catch (_) {
                // Element may have been removed from DOM
            }
        }
        this._appliedElements.clear();
    }

    // ─── LIFECYCLE ────────────────────────────────────────────────

    /** Destroy singleton */
    static destroy() {
        if (UIAccessLayer._instance) {
            UIAccessLayer._instance.clearAll();
            UIAccessLayer._instance = null;
        }
    }
}

export { UIAccessLayer, ACCESS_CLASSES };
