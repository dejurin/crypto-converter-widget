<?php
/**
 * Settings page for the local shortcode generator.
 *
 * @version 3.4.0
 */

if (!defined('ABSPATH')) {
    exit;
}

$ccw_options = [
    'rounded'   => [__('Rounded', 'crypto-converter-widget'), true],
    'shadow'    => [__('Shadow', 'crypto-converter-widget'), true],
    'border'    => [__('Border', 'crypto-converter-widget'), true],
    'symbol'    => [__('Symbol', 'crypto-converter-widget') . ' ($)', false],
    'stat'      => [__('Stats', 'crypto-converter-widget'), false],
    'streaming' => [__('Live updates', 'crypto-converter-widget'), true],
];
?>
<div class="wrap" id="ccw-admin-settings">
    <h1 class="wp-heading-inline"><?php echo esc_html(CCW_NAME); ?></h1>
    <span class="ccw-version">v<?php echo esc_html(CCW_VERSION); ?></span>
    <hr class="wp-header-end">
    <div class="ccw-workspace">
        <form id="widget-settings" class="ccw-panel" autocomplete="off" novalidate>
            <section class="ccw-section" aria-labelledby="ccw-settings-heading">
                <h2 id="ccw-settings-heading"><?php esc_html_e('Settings', 'crypto-converter-widget'); ?></h2>
                <div class="ccw-pair">
                    <div class="ccw-field">
                        <label id="ccw-base-label" for="base"><?php esc_html_e('Base', 'crypto-converter-widget'); ?></label>
                        <select id="base" name="base"><option value="BTC" selected>BTC</option></select>
                    </div>
                    <button type="button" class="button ccw-swap" id="ccw-swap" aria-label="<?php esc_attr_e('Swap base and quote', 'crypto-converter-widget'); ?>" title="<?php esc_attr_e('Swap base and quote', 'crypto-converter-widget'); ?>">
                        <span aria-hidden="true" class="dashicons dashicons-randomize"></span>
                    </button>
                    <div class="ccw-field">
                        <label id="ccw-quote-label" for="quote"><?php esc_html_e('Quote', 'crypto-converter-widget'); ?></label>
                        <select id="quote" name="quote"><option value="USD" selected>USD</option></select>
                    </div>
                </div>
                <p class="description ccw-asset-help" id="ccw-asset-help"><?php esc_html_e('Search by symbol, name or ID. The shortcode includes an ID only when needed.', 'crypto-converter-widget'); ?></p>
                <div class="ccw-fields">
                    <div class="ccw-field">
                        <label for="amount"><?php esc_html_e('Amount', 'crypto-converter-widget'); ?></label>
                        <input id="amount" name="amount" value="1" type="text" inputmode="decimal" maxlength="512" aria-describedby="ccw-amount-error">
                        <span id="ccw-amount-error" class="ccw-error" hidden><?php esc_html_e('Enter a valid amount.', 'crypto-converter-widget'); ?></span>
                    </div>
                    <div class="ccw-field">
                        <label for="tax"><?php esc_html_e('Tax/Fee', 'crypto-converter-widget'); ?> (%)</label>
                        <input id="tax" name="tax" value="0" type="text" inputmode="decimal" maxlength="48" aria-describedby="ccw-tax-error">
                        <span id="ccw-tax-error" class="ccw-error" hidden><?php esc_html_e('Enter a percentage greater than −100%.', 'crypto-converter-widget'); ?></span>
                    </div>
                    <div class="ccw-field">
                        <label for="decimal"><?php esc_html_e('Decimal places', 'crypto-converter-widget'); ?> <output id="decimal-value" for="decimal">4</output></label>
                        <input type="range" name="decimal" id="decimal" min="0" max="8" value="4" step="1">
                    </div>
                    <div class="ccw-field">
                        <label for="locale"><?php esc_html_e('Locale', 'crypto-converter-widget'); ?></label>
                        <select name="locale" id="locale">
                            <option value="auto" selected><?php esc_html_e('Auto', 'crypto-converter-widget'); ?></option>
                            <?php foreach ($this->locales as $ccw_key => $ccw_label) : ?>
                                <option value="<?php echo esc_attr($ccw_key); ?>"><?php echo esc_html($ccw_label); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>
            </section>
            <section class="ccw-section" aria-labelledby="ccw-appearance-heading">
                <h2 id="ccw-appearance-heading"><?php esc_html_e('Appearance', 'crypto-converter-widget'); ?></h2>
                <div class="ccw-fields">
                    <div class="ccw-field">
                        <label for="theme"><?php esc_html_e('Theme', 'crypto-converter-widget'); ?></label>
                        <select name="theme" id="theme">
                            <option value="auto" selected><?php esc_html_e('Auto', 'crypto-converter-widget'); ?></option>
                            <option value="light"><?php esc_html_e('Light', 'crypto-converter-widget'); ?></option>
                            <option value="dark"><?php esc_html_e('Dark', 'crypto-converter-widget'); ?></option>
                        </select>
                    </div>
                    <div class="ccw-field">
                        <label id="ccw-gradient-label" for="gradient"><?php esc_html_e('Gradient', 'crypto-converter-widget'); ?></label>
                        <select id="gradient" name="gradient">
                            <option value=""><?php esc_html_e('None', 'crypto-converter-widget'); ?></option>
                            <?php foreach ($this->gradients as $ccw_gradient) : ?>
                                <option value="<?php echo esc_attr($ccw_gradient['name']); ?>" data-colors="<?php echo esc_attr(implode(',', $ccw_gradient['hex'])); ?>" <?php selected('Amin', $ccw_gradient['name']); ?>><?php echo esc_html($ccw_gradient['name']); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="ccw-field">
                        <label for="background-color"><?php esc_html_e('Color', 'crypto-converter-widget'); ?></label>
                        <div class="ccw-color-row">
                            <input type="color" id="ccw-color-swatch" value="#8e2de2" aria-label="<?php esc_attr_e('Choose a background color', 'crypto-converter-widget'); ?>">
                            <input id="background-color" name="background-color" type="text" value="#8E2DE2" placeholder="#RRGGBB" maxlength="7" spellcheck="false" aria-describedby="ccw-color-error">
                            <button type="button" id="ccw-clear-color" class="button-link" aria-label="<?php esc_attr_e('Clear background', 'crypto-converter-widget'); ?>" title="<?php esc_attr_e('Clear background', 'crypto-converter-widget'); ?>"><span aria-hidden="true" class="dashicons dashicons-no-alt"></span></button>
                        </div>
                        <span id="ccw-color-error" class="ccw-error" hidden><?php esc_html_e('Use a hex color such as #2271b1.', 'crypto-converter-widget'); ?></span>
                    </div>
                    <div class="ccw-field">
                        <label for="deg"><?php esc_html_e('Degrees', 'crypto-converter-widget'); ?> <output id="deg-value" for="deg">120°</output></label>
                        <input type="range" name="deg" id="deg" min="0" max="360" value="120" step="1">
                    </div>
                </div>
                <div class="ccw-actions">
                    <button type="button" class="button" id="random-color" name="random-color"><?php esc_html_e('Random color', 'crypto-converter-widget'); ?></button>
                    <button type="button" class="button" id="random-gradient" name="random-gradient"><?php esc_html_e('Random gradient', 'crypto-converter-widget'); ?></button>
                </div>
            </section>
            <section class="ccw-section" aria-labelledby="ccw-options-heading">
                <h2 id="ccw-options-heading"><?php esc_html_e('Options', 'crypto-converter-widget'); ?></h2>
                <div class="ccw-options">
                    <?php foreach ($ccw_options as $ccw_key => $ccw_option) : ?>
                        <label>
                            <input class="checkbox-options" name="<?php echo esc_attr($ccw_key); ?>" value="true" type="checkbox" <?php checked($ccw_option[1]); ?>
                                <?php if (in_array($ccw_key, ['stat', 'streaming'], true)) : ?>aria-describedby="ccw-<?php echo esc_attr($ccw_key); ?>-hint"<?php endif; ?>>
                            <?php echo esc_html($ccw_option[0]); ?>
                        </label>
                    <?php endforeach; ?>
                </div>
                <p id="ccw-stat-hint" class="description"><?php esc_html_e('Stats show the 24-hour change and trading volume when available.', 'crypto-converter-widget'); ?></p>
                <p id="ccw-streaming-hint" class="description"><?php esc_html_e('Live updates use Kraken for supported assets. Regular price updates continue when this option is off.', 'crypto-converter-widget'); ?></p>
            </section>
        </form>
        <div class="ccw-result">
            <section class="ccw-panel" aria-labelledby="ccw-preview-heading">
                <div class="ccw-section">
                    <h2 id="ccw-preview-heading"><?php esc_html_e('Preview', 'crypto-converter-widget'); ?></h2>
                    <div class="ccw-preview">
                        <crypto-converter-widget></crypto-converter-widget>
                        <div class="ccw-attribution ccw-attribution--admin">
                            <span class="ccw-attribution__label"><?php esc_html_e('Source:', 'crypto-converter-widget'); ?></span>
                            <a class="ccw-attribution__link" href="https://currencyrate.today/" target="_blank" rel="noopener noreferrer">CurrencyRate</a>
                        </div>
                    </div>
                </div>
                <div class="ccw-section ccw-shortcode">
                    <label for="widget-shortcode"><?php esc_html_e('Shortcode', 'crypto-converter-widget'); ?></label>
                    <textarea id="widget-shortcode" rows="5" readonly dir="ltr" spellcheck="false"></textarea>
                    <pre id="widget-htmlcode" hidden></pre>
                    <div class="ccw-copy-row">
                        <span role="status" id="ccw-copy-status"></span>
                        <button type="button" class="button button-primary copy-button" id="ccw-copy" disabled>
                            <span aria-hidden="true" class="dashicons dashicons-admin-page"></span>
                            <?php esc_html_e('Copy shortcode', 'crypto-converter-widget'); ?>
                        </button>
                    </div>
                </div>
            </section>
            <section class="ccw-panel ccw-help" aria-labelledby="ccw-help-heading">
                <h2 id="ccw-help-heading"><?php esc_html_e('Resources and documentation', 'crypto-converter-widget'); ?></h2>
                <ul>
                    <li>
                        <a href="https://co-w.io/" target="_blank" rel="noopener noreferrer">
                            <span class="dashicons dashicons-admin-site-alt3" aria-hidden="true"></span>
                            <span><?php esc_html_e('Official website', 'crypto-converter-widget'); ?></span>
                            <span class="dashicons dashicons-external" aria-hidden="true"></span>
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/dejurin/crypto-converter-widget/blob/master/list.md" target="_blank" rel="noopener noreferrer">
                            <span class="dashicons dashicons-editor-ul" aria-hidden="true"></span>
                            <span><?php esc_html_e('Crypto ID list', 'crypto-converter-widget'); ?></span>
                            <span class="dashicons dashicons-external" aria-hidden="true"></span>
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/dejurin/crypto-converter-widget" target="_blank" rel="noopener noreferrer">
                            <span class="dashicons dashicons-editor-code" aria-hidden="true"></span>
                            <span>GitHub</span>
                            <span class="dashicons dashicons-external" aria-hidden="true"></span>
                        </a>
                    </li>
                    <li>
                        <a href="https://wordpress.org/plugins/cryptocurrency-price-widget/" target="_blank" rel="noopener noreferrer">
                            <span class="dashicons dashicons-screenoptions" aria-hidden="true"></span>
                            <span><span class="ccw-resource-note"><?php esc_html_e('You might also like', 'crypto-converter-widget'); ?> · </span>Cryptocurrency Price Widget</span>
                            <span class="dashicons dashicons-external" aria-hidden="true"></span>
                        </a>
                    </li>
                    <li>
                        <a href="https://currencyrate.today/" target="_blank" rel="noopener noreferrer">
                            <span class="dashicons dashicons-heart" aria-hidden="true"></span>
                            <span><span class="ccw-resource-note"><?php esc_html_e('Supported by', 'crypto-converter-widget'); ?> </span>CurrencyRate</span>
                            <span class="dashicons dashicons-external" aria-hidden="true"></span>
                        </a>
                    </li>
                </ul>
            </section>
        </div>
    </div>
    <div class="ccw-community">
        <section class="ccw-card ccw-support" aria-labelledby="ccw-support-heading">
            <svg class="ccw-card-art" viewBox="0 0 152 126" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M90 82c-7 3-15 5-24 5l-24 16 1-20C27 77 16 65 16 50c0-21 22-37 50-37s50 16 50 37c0 3 0 6-1 9"/>
                <path d="M111 58c19 0 34 11 34 26 0 10-7 18-18 23l1 14-17-11c-19 0-34-12-34-26s15-26 34-26Z"/>
                <path d="M49 49h.1m16 0h.1m16 0h.1" stroke-width="9"/>
                <path d="m101 84 7 7 13-15M128 19h14m-7-7v14M8 94h10m-5-5v10"/>
            </svg>
            <span class="ccw-reply"><?php esc_html_e('We reply quickly', 'crypto-converter-widget'); ?></span>
            <h2 id="ccw-support-heading"><?php esc_html_e('Need help?', 'crypto-converter-widget'); ?></h2>
            <p><?php esc_html_e('Have a question or need help setting up your widget? Ask us on the WordPress support forum.', 'crypto-converter-widget'); ?></p>
            <a class="ccw-card-link" href="<?php echo esc_url(CCW_Crypto_Converter_Widget::SUPPORT_URL); ?>" target="_blank" rel="noopener noreferrer">
                <?php esc_html_e('Contact support', 'crypto-converter-widget'); ?>
                <span class="dashicons dashicons-external" aria-hidden="true"></span>
            </a>
        </section>
        <section class="ccw-card ccw-review" aria-labelledby="ccw-review-heading">
            <svg class="ccw-card-art" viewBox="0 0 152 126" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M82 113C40 88 20 67 20 45a30 30 0 0 1 56-15 30 30 0 0 1 57 12c1 23-16 47-51 71Z"/>
                <path d="M37 44q0-12 12-14M126 80q1 15 16 16-15 1-16 16-1-15-16-16 15-1 16-16ZM9 84h14m-7-7v14M132 14h12m-6-6v12"/>
            </svg>
            <span class="ccw-rating" aria-hidden="true">
                <?php for ($ccw_star = 0; $ccw_star < 5; $ccw_star++) : ?>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M11 2.7a1.1 1.1 0 0 1 2 0l2.7 5.5 6 .9a1.1 1.1 0 0 1 .6 1.9L18 15.2l1 6a1.1 1.1 0 0 1-1.6 1.1L12 19.5l-5.4 2.8A1.1 1.1 0 0 1 5 21.2l1-6L1.7 11a1.1 1.1 0 0 1 .6-1.9l6-.9Z"/></svg>
                <?php endfor; ?>
            </span>
            <h2 id="ccw-review-heading"><?php esc_html_e('Enjoying the widget?', 'crypto-converter-widget'); ?></h2>
            <p><?php esc_html_e('Your feedback helps us improve the plugin, build new features and keep it free for everyone.', 'crypto-converter-widget'); ?></p>
            <a class="ccw-card-link" href="<?php echo esc_url(CCW_Crypto_Converter_Widget::REVIEW_URL); ?>" target="_blank" rel="noopener noreferrer">
                <?php esc_html_e('Leave a review', 'crypto-converter-widget'); ?>
                <span class="dashicons dashicons-external" aria-hidden="true"></span>
            </a>
        </section>
    </div>
</div>
