/**
 * MIRA JEWELLERS — PENDING REVIEWS MODERATION WIDGET
 * Sprint 6.5 — Moderation Feed & Review Rating Stars
 */

import { BaseWidget } from './base-widget.js';
import { CustomerService } from '../services/customer-service.js';

class PendingReviewsWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._customerService = CustomerService.getInstance();
    }

    render() {
        super.render();
        // Simulate Loading State
        setTimeout(() => {
            try {
                this._reviews = this._customerService.getPendingReviews();
                this.transitionTo(this._reviews.length === 0 ? 'empty' : 'live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 250);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-reviews-panel" aria-labelledby="reviews-heading">
                <div class="admin-panel__header">
                    <h2 id="reviews-heading" class="admin-panel__title">Pending Feedback Queue</h2>
                    <span class="admin-badge admin-badge--warning" aria-label="${this._reviews.length} reviews pending">${this._reviews.length} pending</span>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-reviews-list">
                        ${this._reviews.map(rev => this._generateReviewCard(rev)).join('')}
                    </div>
                </div>
            </section>
        `;

        this._bindEvents();
    }

    renderEmpty() {
        this.container.innerHTML = `
            <section class="admin-panel admin-reviews-panel" aria-labelledby="reviews-heading">
                <div class="admin-panel__header">
                    <h2 id="reviews-heading" class="admin-panel__title">Pending Feedback Queue</h2>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-empty-state" tabindex="0">
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                            <circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path>
                        </svg>
                        <p class="admin-empty-state__title">Queue is clear</p>
                        <span class="admin-empty-state__desc">All customer ratings have been moderated.</span>
                    </div>
                </div>
            </section>
        `;
    }

    _generateReviewCard(rev) {
        const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
        return `
            <div class="admin-review-card animate-fade-in" tabindex="0" aria-label="Review by ${rev.customer} for ${rev.product}">
                <div class="admin-review-card__header">
                    <div>
                        <span class="admin-review-card__stars" aria-label="${rev.rating} stars">${stars}</span>
                        <h4 class="admin-review-card__author">${rev.customer}</h4>
                    </div>
                    <span class="admin-review-card__date">${rev.date}</span>
                </div>
                <div class="admin-review-card__body">
                    <span class="admin-review-card__product">product: ${rev.product}</span>
                    <p class="admin-review-card__text">&ldquo;${rev.text}&rdquo;</p>
                </div>
                <div class="admin-review-card__actions">
                    <button type="button" class="admin-btn admin-btn--mini admin-btn--outline admin-review-reply-btn" data-review-id="${rev.id}">Reply Placeholder</button>
                    <button type="button" class="admin-btn admin-btn--mini admin-review-reject" data-review-id="${rev.id}">Reject</button>
                    <button type="button" class="admin-btn admin-btn--mini admin-review-approve" data-review-id="${rev.id}">Approve</button>
                </div>
            </div>
        `;
    }

    _bindEvents() {
        // Approve Click
        const approveBtns = this.container.querySelectorAll('.admin-review-approve');
        approveBtns.forEach(btn => {
            const id = btn.dataset.reviewId;
            this.addTrackedListener(btn, 'click', () => {
                this._customerService.removeReview(id);
                this.render();
            });
        });

        // Reject Click
        const rejectBtns = this.container.querySelectorAll('.admin-review-reject');
        rejectBtns.forEach(btn => {
            const id = btn.dataset.reviewId;
            this.addTrackedListener(btn, 'click', () => {
                this._customerService.removeReview(id);
                this.render();
            });
        });

        // Reply Click Placeholder
        const replyBtns = this.container.querySelectorAll('.admin-review-reply-btn');
        replyBtns.forEach(btn => {
            this.addTrackedListener(btn, 'click', () => {
                alert('Review reply window placeholder triggered (Sprint 6.7 integration target).');
            });
        });
    }
}

export { PendingReviewsWidget };
