/**
 * MIRA JEWELLERS — LOGIN VIEW
 * Phase 6.2 — Admin Login Page Renderer
 *
 * Renders the complete login UI:
 *   - Email & Password fields with validation
 *   - Show/Hide password toggle
 *   - Remember Me checkbox
 *   - Forgot Password placeholder
 *   - Loading, Error, and Success states
 *   - ARIA labels & keyboard navigation
 *   - Dark/Light theme support
 *
 * Zero business logic — delegates to SessionManager.
 */

class AdminLoginView {
    constructor(containerEl, sessionManager, authState) {
        if (!containerEl || !sessionManager || !authState) {
            throw new Error('AdminLoginView requires containerEl, sessionManager, and authState');
        }
        this._container = containerEl;
        this._sessionManager = sessionManager;
        this._authState = authState;
        this._abortController = new AbortController();
        this._isSubmitting = false;
        this._onLoginSuccess = null;
    }

    /**
     * Set callback for successful login.
     */
    setOnLoginSuccess(callback) {
        this._onLoginSuccess = callback;
    }

    /**
     * Render the login view into the container.
     */
    render() {
        this._container.innerHTML = this._getTemplate();
        this._bindEvents();
        this._focusEmailField();
    }

    /**
     * Remove the login view and clean up.
     */
    destroy() {
        this._abortController.abort();
        this._container.innerHTML = '';
    }

    /** Focus the email input after render */
    _focusEmailField() {
        requestAnimationFrame(() => {
            const emailInput = this._container.querySelector('#login-email');
            if (emailInput) emailInput.focus();
        });
    }

    /**
     * Get the full login page HTML template.
     */
    _getTemplate() {
        return `
        <div class="admin-login" role="main" aria-labelledby="login-heading">
            <div class="admin-login__card">
                <!-- Logo -->
                <div class="admin-login__logo" aria-hidden="true">
                    <span class="admin-login__logo-mark">M</span>
                </div>

                <h1 id="login-heading" class="admin-login__title">Admin Portal</h1>
                <p class="admin-login__subtitle">Sign in to manage your jewellery store</p>

                <!-- Error Banner -->
                <div id="login-error" class="admin-login__error" role="alert" aria-live="polite" hidden>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                    <span id="login-error-text"></span>
                </div>

                <!-- Success Banner -->
                <div id="login-success" class="admin-login__success" role="status" aria-live="polite" hidden>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    <span>Authentication successful. Redirecting&hellip;</span>
                </div>

                <!-- Login Form -->
                <form id="login-form" class="admin-login__form" novalidate autocomplete="on">
                    <!-- Email Field -->
                    <div class="admin-login__field">
                        <label for="login-email" class="admin-login__label">Email Address</label>
                        <div class="admin-login__input-wrap">
                            <svg class="admin-login__input-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            <input
                                type="email"
                                id="login-email"
                                name="email"
                                class="admin-login__input"
                                placeholder="admin@mirajewellers.com"
                                autocomplete="email"
                                required
                                aria-required="true"
                                aria-describedby="email-validation"
                                spellcheck="false"
                            />
                        </div>
                        <span id="email-validation" class="admin-login__validation" role="alert" aria-live="polite"></span>
                    </div>

                    <!-- Password Field -->
                    <div class="admin-login__field">
                        <label for="login-password" class="admin-login__label">Password</label>
                        <div class="admin-login__input-wrap">
                            <svg class="admin-login__input-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            <input
                                type="password"
                                id="login-password"
                                name="password"
                                class="admin-login__input admin-login__input--password"
                                placeholder="Enter your password"
                                autocomplete="current-password"
                                required
                                aria-required="true"
                                aria-describedby="password-validation"
                                minlength="6"
                            />
                            <button
                                type="button"
                                id="toggle-password"
                                class="admin-login__password-toggle"
                                aria-label="Show password"
                                title="Show password"
                                tabindex="0"
                            >
                                <svg class="eye-open" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                <svg class="eye-closed" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" style="display:none;"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                            </button>
                        </div>
                        <span id="password-validation" class="admin-login__validation" role="alert" aria-live="polite"></span>
                    </div>

                    <!-- Remember Me & Forgot Password -->
                    <div class="admin-login__options">
                        <label class="admin-login__remember" for="login-remember">
                            <input type="checkbox" id="login-remember" name="remember" />
                            <span class="admin-login__checkbox-mark"></span>
                            <span>Remember me</span>
                        </label>
                        <button type="button" id="forgot-password-btn" class="admin-login__forgot" tabindex="0">
                            Forgot password?
                        </button>
                    </div>

                    <!-- Submit Button -->
                    <button type="submit" id="login-submit" class="admin-login__submit">
                        <span class="admin-login__submit-text">Sign In</span>
                        <span class="admin-login__submit-loader" hidden aria-hidden="true">
                            <span class="admin-login__spinner"></span>
                            <span>Authenticating&hellip;</span>
                        </span>
                    </button>
                </form>

                <!-- Footer -->
                <div class="admin-login__footer">
                    <p>&copy; 2026 Mira Jewellers. Admin access only.</p>
                </div>
            </div>

            <!-- Background decorative elements -->
            <div class="admin-login__bg-pattern" aria-hidden="true"></div>
        </div>
        `;
    }

    /**
     * Bind all form events.
     */
    _bindEvents() {
        const signal = this._abortController.signal;

        const form = this._container.querySelector('#login-form');
        const emailInput = this._container.querySelector('#login-email');
        const passwordInput = this._container.querySelector('#login-password');
        const togglePassword = this._container.querySelector('#toggle-password');
        const forgotBtn = this._container.querySelector('#forgot-password-btn');

        // Form submission
        form?.addEventListener('submit', (e) => this._handleSubmit(e), { signal });

        // Password visibility toggle
        togglePassword?.addEventListener('click', () => this._togglePasswordVisibility(), { signal });

        // Real-time field validation on blur
        emailInput?.addEventListener('blur', () => this._validateEmail(), { signal });
        passwordInput?.addEventListener('blur', () => this._validatePassword(), { signal });

        // Clear errors on input
        emailInput?.addEventListener('input', () => this._clearFieldError('email'), { signal });
        passwordInput?.addEventListener('input', () => this._clearFieldError('password'), { signal });

        // Forgot password
        forgotBtn?.addEventListener('click', () => this._handleForgotPassword(), { signal });

        // Keyboard: Enter submits from password field
        passwordInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                form?.requestSubmit();
            }
        }, { signal });
    }

    /**
     * Handle form submission.
     */
    async _handleSubmit(e) {
        e.preventDefault();

        if (this._isSubmitting) return;

        // Validate all fields
        const emailValid = this._validateEmail();
        const passwordValid = this._validatePassword();

        if (!emailValid || !passwordValid) return;

        const email = this._container.querySelector('#login-email').value.trim();
        const password = this._container.querySelector('#login-password').value;
        const remember = this._container.querySelector('#login-remember')?.checked || false;

        // Enter loading state
        this._setLoadingState(true);
        this._hideError();

        try {
            const result = await this._sessionManager.login(email, password, remember);

            if (result.success) {
                this._showSuccess();

                // Brief delay for UX — show success before transitioning
                setTimeout(() => {
                    if (this._onLoginSuccess) {
                        this._onLoginSuccess(this._authState.user);
                    }
                }, 800);
            } else {
                this._showError(result.error || 'Invalid credentials.');
                this._setLoadingState(false);

                // Focus the email field for retry
                const emailInput = this._container.querySelector('#login-email');
                if (emailInput) emailInput.focus();
            }
        } catch (err) {
            this._showError('An unexpected error occurred.');
            this._setLoadingState(false);
        }
    }

    /**
     * Toggle password field visibility.
     */
    _togglePasswordVisibility() {
        const input = this._container.querySelector('#login-password');
        const btn = this._container.querySelector('#toggle-password');
        if (!input || !btn) return;

        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';

        // Toggle icons
        const eyeOpen = btn.querySelector('.eye-open');
        const eyeClosed = btn.querySelector('.eye-closed');
        if (eyeOpen) eyeOpen.style.display = isPassword ? 'none' : 'block';
        if (eyeClosed) eyeClosed.style.display = isPassword ? 'block' : 'none';

        btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        btn.setAttribute('title', isPassword ? 'Hide password' : 'Show password');
    }

    /**
     * Validate email field.
     */
    _validateEmail() {
        const input = this._container.querySelector('#login-email');
        const validation = this._container.querySelector('#email-validation');
        if (!input || !validation) return false;

        const value = input.value.trim();

        if (!value) {
            this._setFieldError(input, validation, 'Email address is required.');
            return false;
        }

        // Basic email pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            this._setFieldError(input, validation, 'Please enter a valid email address.');
            return false;
        }

        this._clearFieldErrorElements(input, validation);
        return true;
    }

    /**
     * Validate password field.
     */
    _validatePassword() {
        const input = this._container.querySelector('#login-password');
        const validation = this._container.querySelector('#password-validation');
        if (!input || !validation) return false;

        const value = input.value;

        if (!value) {
            this._setFieldError(input, validation, 'Password is required.');
            return false;
        }

        if (value.length < 6) {
            this._setFieldError(input, validation, 'Password must be at least 6 characters.');
            return false;
        }

        this._clearFieldErrorElements(input, validation);
        return true;
    }

    /** Set field-level error */
    _setFieldError(input, validation, message) {
        input.classList.add('admin-login__input--error');
        input.setAttribute('aria-invalid', 'true');
        validation.textContent = message;
        validation.classList.add('admin-login__validation--visible');
    }

    /** Clear field-level error */
    _clearFieldErrorElements(input, validation) {
        input.classList.remove('admin-login__input--error');
        input.removeAttribute('aria-invalid');
        validation.textContent = '';
        validation.classList.remove('admin-login__validation--visible');
    }

    /** Clear field error by field name */
    _clearFieldError(fieldName) {
        const input = this._container.querySelector(`#login-${fieldName}`);
        const validation = this._container.querySelector(`#${fieldName}-validation`);
        if (input && validation) {
            this._clearFieldErrorElements(input, validation);
        }
        this._hideError();
    }

    /** Show global error banner */
    _showError(message) {
        const errorEl = this._container.querySelector('#login-error');
        const errorText = this._container.querySelector('#login-error-text');
        if (errorEl && errorText) {
            errorText.textContent = message;
            errorEl.hidden = false;
        }
    }

    /** Hide global error banner */
    _hideError() {
        const errorEl = this._container.querySelector('#login-error');
        if (errorEl) errorEl.hidden = true;
    }

    /** Show success banner */
    _showSuccess() {
        const successEl = this._container.querySelector('#login-success');
        if (successEl) successEl.hidden = false;

        const errorEl = this._container.querySelector('#login-error');
        if (errorEl) errorEl.hidden = true;
    }

    /** Set loading state on form */
    _setLoadingState(loading) {
        this._isSubmitting = loading;

        const submitBtn = this._container.querySelector('#login-submit');
        const submitText = this._container.querySelector('.admin-login__submit-text');
        const submitLoader = this._container.querySelector('.admin-login__submit-loader');
        const emailInput = this._container.querySelector('#login-email');
        const passwordInput = this._container.querySelector('#login-password');

        if (submitBtn) {
            submitBtn.disabled = loading;
            submitBtn.classList.toggle('admin-login__submit--loading', loading);
        }
        if (submitText) submitText.hidden = loading;
        if (submitLoader) {
            submitLoader.hidden = !loading;
            submitLoader.setAttribute('aria-hidden', !loading ? 'true' : 'false');
        }
        if (emailInput) emailInput.disabled = loading;
        if (passwordInput) passwordInput.disabled = loading;
    }

    /**
     * Handle forgot password click.
     */
    _handleForgotPassword() {
        const emailInput = this._container.querySelector('#login-email');
        const email = emailInput?.value.trim() || '';

        // Show inline message
        this._showError(
            email
                ? `Password reset for "${email}" will be available when email service is configured.`
                : 'Enter your email address above, then click "Forgot password?" to reset.'
        );

        // Style as info rather than error
        const errorEl = this._container.querySelector('#login-error');
        if (errorEl) {
            errorEl.classList.add('admin-login__error--info');
            setTimeout(() => errorEl.classList.remove('admin-login__error--info'), 5000);
        }
    }
}

export { AdminLoginView };
