/**
 * MIRA JEWELLERS — PRODUCT PRICING ENGINE (MODULE 07)
 * Centralized enterprise pricing engine. Handles tax, making charges, discounts, currency conversions, and formatting.
 * Strictly no price calculation inside UI components.
 */

export class ProductPricingEngine {
    /**
     * Supported Currencies & Exchange Rate Config
     */
    static CURRENCY_MAP = Object.freeze({
        INR: { symbol: '₹', locale: 'en-IN', rate: 1.0, precision: 0 },
        USD: { symbol: '$', locale: 'en-US', rate: 0.012, precision: 2 },
        EUR: { symbol: '€', locale: 'de-DE', rate: 0.011, precision: 2 },
        GBP: { symbol: '£', locale: 'en-GB', rate: 0.0095, precision: 2 },
        AED: { symbol: 'AED ', locale: 'ar-AE', rate: 0.044, precision: 2 }
    });

    /**
     * Compute comprehensive financial price breakdown for a product.
     * @param {Object} product 
     * @param {Object} [options] { targetCurrency, applyOffer, quantity }
     * @returns {Object} Calculated pricing metrics
     */
    static calculatePrice(product, options = {}) {
        if (!product) throw new Error('[ProductPricingEngine] Product entity is required.');

        const currencyCode = (options.targetCurrency || product.currency || 'INR').toUpperCase();
        const currencyConfig = ProductPricingEngine.CURRENCY_MAP[currencyCode] || ProductPricingEngine.CURRENCY_MAP.INR;
        const rate = currencyConfig.rate;

        const baseMrp = Number(product.mrp || product.sellingPrice || 0);
        const baseSellingPrice = Number(product.sellingPrice || baseMrp);
        const baseOfferPrice = Number(product.offerPrice ?? baseSellingPrice);
        const makingCharge = Number(product.makingCharge || 0);
        const gstRatePercent = Number(product.gst ?? 3); // 3% Indian GST

        const finalUnitPrice = options.applyOffer !== false && baseOfferPrice ? baseOfferPrice : baseSellingPrice;
        const discountAmount = Math.max(0, baseMrp - finalUnitPrice);
        const discountPercentage = baseMrp > 0 ? Math.round((discountAmount / baseMrp) * 100) : 0;

        const netBeforeTax = finalUnitPrice + makingCharge;
        const gstAmount = Math.round((netBeforeTax * gstRatePercent) / 100);
        const totalPriceWithTax = netBeforeTax + gstAmount;

        const qty = Math.max(1, Number(options.quantity || 1));

        return {
            mrpRaw: baseMrp * rate * qty,
            sellingPriceRaw: baseSellingPrice * rate * qty,
            offerPriceRaw: baseOfferPrice * rate * qty,
            finalPriceRaw: totalPriceWithTax * rate * qty,
            makingChargeRaw: makingCharge * rate * qty,
            gstAmountRaw: gstAmount * rate * qty,
            savingsAmountRaw: discountAmount * rate * qty,
            discountPercentage,
            hasDiscount: discountPercentage > 0,
            currency: currencyCode,
            currencySymbol: currencyConfig.symbol,
            formatted: {
                mrp: ProductPricingEngine.formatCurrency(baseMrp * rate * qty, currencyCode),
                sellingPrice: ProductPricingEngine.formatCurrency(baseSellingPrice * rate * qty, currencyCode),
                offerPrice: ProductPricingEngine.formatCurrency(baseOfferPrice * rate * qty, currencyCode),
                finalPrice: ProductPricingEngine.formatCurrency(totalPriceWithTax * rate * qty, currencyCode),
                makingCharge: ProductPricingEngine.formatCurrency(makingCharge * rate * qty, currencyCode),
                gstAmount: ProductPricingEngine.formatCurrency(gstAmount * rate * qty, currencyCode),
                savings: ProductPricingEngine.formatCurrency(discountAmount * rate * qty, currencyCode),
                discountTag: discountPercentage > 0 ? `${discountPercentage}% OFF` : ''
            }
        };
    }

    /**
     * Format a raw numeric value into a localized currency string.
     * @param {number} amount 
     * @param {string} [currencyCode='INR'] 
     * @returns {string} e.g. "₹1,45,000" or "$1,740.00"
     */
    static formatCurrency(amount, currencyCode = 'INR') {
        const code = String(currencyCode).toUpperCase();
        const config = ProductPricingEngine.CURRENCY_MAP[code] || ProductPricingEngine.CURRENCY_MAP.INR;
        const num = Number(amount || 0);

        try {
            return new Intl.NumberFormat(config.locale, {
                style: 'currency',
                currency: code,
                maximumFractionDigits: config.precision,
                minimumFractionDigits: config.precision
            }).format(num);
        } catch (e) {
            return `${config.symbol}${num.toLocaleString()}`;
        }
    }
}
