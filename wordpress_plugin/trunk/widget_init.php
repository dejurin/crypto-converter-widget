<?php

/**
 * @version 3.4.0
 */

/*
Plugin Name: Crypto Converter ⚡ Widget
Plugin URI: https://co-w.io/
Description: Add a live crypto converter to your site. 14,000+ assets. Gutenberg block or shortcode. No API key required.
Version: 3.4.0
Requires at least: 6.3
Requires PHP: 7.0
Author: CurrencyRate.today
Author URI: https://currencyrate.today/
License: GPLv2 or later
Text Domain: crypto-converter-widget
Domain Path: /languages
 */

// Exit if accessed directly.
if (!defined('ABSPATH')) {
    exit;
} // Exit if accessed directly

define('CCW_NAME', 'Crypto Converter ⚡ Widget');
define('CCW_VERSION', '3.4.0');
define('CCW_WIDGET_VERSION', '3.4.0');
define('CCW_PLUGIN_SLUG', 'crypto-converter-widget');

class CCW_Crypto_Converter_Widget
{
    const SUPPORT_URL = 'https://wordpress.org/support/plugin/crypto-converter-widget/';
    const REVIEW_URL = 'https://wordpress.org/support/plugin/crypto-converter-widget/reviews/#new-post';

    protected static $_instance = null;

    protected $handler = 'crypto-converter-widget';
    protected $gradients;
    protected $locales;
    protected $allowed_attr = [
        'base', 'quote', 'base-id', 'quote-id', 'amount', 'decimal', 'theme',
        'locale', 'tax', 'background', 'background-color',
        'rounded', 'shadow', 'symbol', 'stat', 'border', 'streaming'
    ];

    public static function get_instance()
    {
        if (!self::$_instance) {
            self::$_instance = new self();
        }

        return self::$_instance;
    }

    private function __construct()
    {
        $this->CCW_load_textdomain();
        add_action('init', [$this, 'CCW_register_public_script'], 5);
        add_action('init', [$this, 'CCW_register_block'], 10);
        add_shortcode(CCW_PLUGIN_SLUG, [$this, 'CCW_shortcode']);

        if (!is_admin()) {
            return;
        }
        add_action('admin_init', [$this, 'CCW_admin_notice_show'], 5);
        add_action('admin_menu', [$this, 'CCW_add_plugin_page']);
        add_action('admin_enqueue_scripts', [$this, 'CCW_enqueue_admin_assets']);
        add_action('enqueue_block_editor_assets', [$this, 'CCW_block_editor_data']);
        add_filter('plugin_action_links_' . plugin_basename(__FILE__), [$this, 'CCW_plugin_action_links'], 10, 1);
        add_filter('plugin_row_meta', [$this, 'CCW_plugin_row_meta'], 10, 2);
    }

    private function CCW_prepare_editor_options()
    {
        $this->gradients = $this->CCW_load_json_file(__DIR__ . '/assets/public/gradient.json');
        $this->locales = [
            'en-US' => 'English (US)',
            'en-GB' => 'English (UK)',
            'en-CA' => 'English (Canada)',
            'en-AU' => 'English (Australia)',
            'fr-FR' => 'Français (France)',
            'de-DE' => 'Deutsch (Deutschland)',
            'es-ES' => 'Español (España)',
            'it-IT' => 'Italiano (Italia)',
            'ja-JP' => '日本語 (日本)',
            'zh-CN' => '简体中文 (中国)',
            'pl-PL' => 'Polski (Polska)',
            'uk-UA' => 'Українська (Україна)',
            'ru-RU' => 'Русский (Россия)',
            'pt-BR' => 'Português (Brasil)',
            'he-IL' => 'עברית (ישראל)',
            'fa-IR' => 'فارسی (ایران)',
            'ar-SA' => 'العربية (السعودية)',
            'ar-EG' => 'العربية (مصر)',
            'hi-IN' => 'हिन्दी (भारत)',
            'ko-KR' => '한국어 (대한민국)',
            'nl-NL' => 'Nederlands (Nederland)',
            'sv-SE' => 'Svenska (Sverige)',
            'da-DK' => 'Dansk (Danmark)',
            'fi-FI' => 'Suomi (Suomi)',
            'ro-RO' => 'Română (România)',
            'bg-BG' => 'Български (България)',
            'th-TH' => 'ไทย (ประเทศไทย)',
            'cs-CZ' => 'čeština (Česká republika)',
            'tr-TR' => 'Türkçe (Türkiye)',
            'es-MX' => 'Español (México)',
        ];
    }

    /**
     * Register bundled translations for on-demand loading before WordPress 6.8.
     *
     * @return void
     */
    public function CCW_load_textdomain()
    {
        // WordPress 6.8+ registers the Domain Path header automatically.
        if (isset($GLOBALS['wp_textdomain_registry']) && version_compare($GLOBALS['wp_version'], '6.8', '<')) {
            $GLOBALS['wp_textdomain_registry']->set_custom_path(CCW_PLUGIN_SLUG, __DIR__ . '/languages');
        }
    }

    /**
     * Registration alone does not add files to the page.
     *
     * @return void
     */
    public function CCW_register_public_script()
    {
        wp_register_script(
            $this->handler,
            plugins_url(
                is_admin()
                    ? 'assets/public/crypto-converter-widget-loader.js'
                    : 'assets/public/' . CCW_WIDGET_VERSION . '.min.js',
                __FILE__
            ),
            [],
            CCW_VERSION,
            [
                'strategy' => 'async',
                'in_footer' => true,
            ]
        );

        wp_register_style(
            $this->handler . '-frontend',
            plugins_url('assets/public/frontend.css', __FILE__),
            [],
            CCW_VERSION,
            'all'
        );
    }

    private function CCW_enqueue_widget_assets()
    {
        wp_enqueue_script($this->handler);
        wp_enqueue_style($this->handler . '-frontend');
    }

    /**
     * Registers the block type for the plugin.
     *
     * @return void
     */
    public function CCW_register_block()
    {
        if (function_exists('register_block_type')) {
            register_block_type(__DIR__ . '/block.json', [
                'render_callback' => [$this, 'CCW_render_block'],
            ]);
        }

        if (!is_admin()) {
            return;
        }

        // Search is shared with the settings page and runs entirely in the browser.
        wp_register_script(
            $this->handler . '-catalog',
            plugins_url('assets/admin/js/ccw-catalog.js', __FILE__),
            [$this->handler],
            CCW_VERSION,
            true
        );
        wp_localize_script($this->handler . '-catalog', 'ccwCatalogMessages', [
            'unavailable' => __('Asset list unavailable. Reopen the selector to retry.', 'crypto-converter-widget'),
            'outdated'    => __('An older widget is already loaded. Save your work and reload the page.', 'crypto-converter-widget'),
        ]);
        wp_register_script(
            $this->handler . '-block-editor',
            plugins_url('block.js', __FILE__),
            [$this->handler . '-catalog', 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-i18n'],
            CCW_VERSION,
            true
        );
    }

    public function CCW_block_editor_data()
    {
        $this->CCW_prepare_editor_options();
        wp_localize_script($this->handler . '-block-editor', 'blockData', [
            'locale' => get_locale(),
            'handler' => $this->handler,
            'iconUrl' => plugins_url('assets/public/icons-' . CCW_WIDGET_VERSION . '/', __FILE__),
            'cold' => $this->CCW_load_json_file(__DIR__ . '/includes/block-icons.json'),
            'legacy' => $this->CCW_legacy_assets(),
            'gradients' => $this->gradients,
            'locales'   => $this->locales,
            'i18n' => [
                'amount' => esc_html__('Amount', 'crypto-converter-widget'),
                'title' => esc_html__('Crypto Converter ⚡ Widget', 'crypto-converter-widget'),
                'description' => esc_html__('A simple block for displaying Crypto Converter ⚡ Widget.', 'crypto-converter-widget'),
                'container' => esc_html__('Container', 'crypto-converter-widget'),
                'shadow' => esc_html__('Shadow', 'crypto-converter-widget'),
                'decimalPlaces' => esc_html__('Decimal Places', 'crypto-converter-widget'),
                'backgroundColor' => esc_html__('Background Color', 'crypto-converter-widget'),
                'style' => esc_html__('Style', 'crypto-converter-widget'),
                'color' => esc_html__('Color', 'crypto-converter-widget'),
                'border' => esc_html__('Border', 'crypto-converter-widget'),
                'options' => esc_html__('Options', 'crypto-converter-widget'),
                'display' => esc_html__('Display', 'crypto-converter-widget'),
                'fiat' => esc_html__('Fiat money', 'crypto-converter-widget'),
                'symbol' => esc_html__('Fiat symbol', 'crypto-converter-widget'),
                'fontFamily' => esc_html__('Font Family', 'crypto-converter-widget'),
                'about' => esc_html__('About', 'crypto-converter-widget'),
                'shortcode' => __('Shortcode', 'crypto-converter-widget'),
                'ratePlugin' => esc_html__('❤️ Rate plugin ★★★★★', 'crypto-converter-widget'),
                'widget' => esc_html__('Widget', 'crypto-converter-widget'),
                'demoPlugin' => esc_html__('DEMO 👀', 'crypto-converter-widget'),
                'none' => esc_html__('None', 'crypto-converter-widget'),
                'converter' => esc_html__('Converter', 'crypto-converter-widget'),
                'crypto' => esc_html__('Crypto', 'crypto-converter-widget'),
                'live' => esc_html__('Live', 'crypto-converter-widget'),
                'clearColors' => esc_html__('Clear Colors', 'crypto-converter-widget'),
                'locale' => esc_html__('Locale', 'crypto-converter-widget'),
                'rounded' => esc_html__('Rounded', 'crypto-converter-widget'),
                'stat' => esc_html__('Stats', 'crypto-converter-widget'),
                'base' => esc_html__('Base', 'crypto-converter-widget'),
                'quote' => esc_html__('Quote', 'crypto-converter-widget'),
                'from' => __('From', 'crypto-converter-widget'),
                'to' => __('To', 'crypto-converter-widget'),
                'streaming' => __('Live price updates', 'crypto-converter-widget'),
                'unresolved' => __('This saved asset could not be identified. Select a replacement.', 'crypto-converter-widget'),
                'invalid' => __('Check the amount, fee and appearance settings.', 'crypto-converter-widget'),
                'tax' => esc_html__('Tax/Fee', 'crypto-converter-widget'),
                'theme' => esc_html__('Theme', 'crypto-converter-widget'),
                'auto' => __('Auto', 'crypto-converter-widget'),
                'light' => __('Light', 'crypto-converter-widget'),
                'dark' => __('Dark', 'crypto-converter-widget'),
                'gradient' => esc_html__('Gradient', 'crypto-converter-widget'),
                'degrees' => esc_html__('Degrees', 'crypto-converter-widget'),
                'source' => esc_html__('Source:', 'crypto-converter-widget'),
            ],
        ]);
    }

    private function CCW_legacy_assets()
    {
        static $assets;
        if (null === $assets) {
            $assets = $this->CCW_load_json_file(__DIR__ . '/includes/legacy-assets.json');
        }
        return $assets;
    }

    // WordPress supplies the current defaults even for a block saved by 2.x.
    private function CCW_legacy_block($attrs, $raw, $first_format)
    {
        $legacy = $this->CCW_legacy_assets();
        foreach (['base' => ['crypto', 'bitcoin'], 'quote' => ['fiat', 'united-states-dollar']] as $side => $source) {
            $slug = array_key_exists($source[0], $raw) ? $raw[$source[0]] : $source[1];
            $entry = is_string($slug) && isset($legacy[$slug]) ? $legacy[$slug] : [];
            $attrs[$side] = isset($entry[0]) ? $entry[0] : '';
            unset($attrs[$side . 'Id']);
            if (isset($entry[1])) {
                $attrs[$side . 'Id'] = $entry[1];
            }
        }
        // In 2.0 the amount was numeric and the shadow flag was a string.
        if ($first_format) {
            if (isset($raw['amount']) && (is_int($raw['amount']) || is_float($raw['amount']))) {
                $attrs['amount'] = (string) $raw['amount'];
            }
            $attrs['shadow'] = !empty($raw['shadow']);
        }
        $attrs['decimal'] = isset($raw['decimalPlaces']) ? $raw['decimalPlaces'] : 2;
        $attrs['streaming'] = !isset($raw['live']) || true === $raw['live'];
        $attrs['rounded'] = !isset($raw['borderRadius']) || (is_string($raw['borderRadius']) && (float) $raw['borderRadius'] > 0);
        $attrs['gradient'] = '';
        $attrs['background'] = '';
        return $attrs;
    }

    private function CCW_block_number($value)
    {
        $number = preg_replace('/^([+-]?)\./', '${1}0.', str_replace(',', '.', trim($value)));
        if (strlen($number) > 512 || !preg_match('/^[+-]?\d+(?:\.\d*)?(?:e[+-]?\d{1,3})?$/iD', $number)
            || !is_finite((float) $number)) {
            return null;
        }
        return $number;
    }

    // Render from the comment's typed attributes only. A filtered or translated
    // historical HTML body must never replace a setting or be echoed as markup.
    public function CCW_render_block($attrs, $content, $block)
    {
        $raw = $block->parsed_block['attrs'];
        $old_keys = ['crypto', 'fiat', 'live', 'borderRadius', 'decimalPlaces', 'fontFamily'];
        $old_markup = preg_match('/<crypto-converter-widget\s[^>]*\b(?:crypto|fiat|decimal-places|border-radius)=/i', $content);
        // A filtered author post may retain only the old comment types.
        $first_format = !array_intersect(['base', 'quote', 'crypto', 'fiat'], array_keys($raw)) && (
            ($old_markup && false === strpos($content, 'fiat='))
            || (isset($raw['amount']) && (is_int($raw['amount']) || is_float($raw['amount'])))
            || (isset($raw['shadow']) && is_string($raw['shadow']))
        );
        $legacy = $first_format || $old_markup || array_intersect($old_keys, array_keys($raw));
        if ($legacy) {
            $attrs = $this->CCW_legacy_block($attrs, $raw, $first_format);
        }
        $widget = [];
        foreach (['base', 'quote'] as $side) {
            $id = $side . 'Id';
            if (isset($attrs['legacy' . ucfirst($side)]) || !preg_match('/^[\p{L}\p{N}_.-]{1,32}$/uD', $attrs[$side])
                || (!$legacy && array_key_exists($side, $raw) && $raw[$side] !== $attrs[$side])
                || (array_key_exists($id, $raw) && (!isset($attrs[$id]) || $raw[$id] !== $attrs[$id]))) {
                return esc_html__('This saved asset could not be identified. Select a replacement.', 'crypto-converter-widget');
            }
            $widget[$side] = $attrs[$side];
            if (isset($attrs[$id])) {
                $widget[$side . '-id'] = $attrs[$id];
            }
        }
        // The static 3.x serializer omitted these fields when cleared.
        $widget['amount'] = '' === $attrs['amount'] ? '1' : $this->CCW_block_number($attrs['amount']);
        $widget['tax'] = '' === $attrs['tax'] ? '0' : $this->CCW_block_number($attrs['tax']);
        $color = '#(?:[a-f0-9]{3}|[a-f0-9]{6})';
        if (null === $widget['amount'] || null === $widget['tax'] || (float) $widget['tax'] <= -100
            || !in_array($attrs['theme'], ['auto', 'dark', 'light'], true)
            || !preg_match('/^[a-zA-Z0-9-]{1,32}$/D', $attrs['locale'])
            || !is_int($attrs['decimal']) || $attrs['decimal'] < 0 || $attrs['decimal'] > 8
            || ($attrs['backgroundColor'] !== '' && !preg_match('/^' . $color . '$/iD', $attrs['backgroundColor']))
            || ($attrs['gradient'] && $attrs['background'] && (!preg_match('/^' . $color . '(?:,' . $color . ')+$/iD', $attrs['background'])
                || !is_int($attrs['deg']) || $attrs['deg'] < 0 || $attrs['deg'] > 360))) {
            return esc_html__('Check the amount, fee and appearance settings.', 'crypto-converter-widget');
        }
        foreach (['decimal', 'locale', 'theme'] as $key) {
            $widget[$key] = $attrs[$key];
        }
        foreach (['rounded', 'border'] as $key) {
            $widget[$key] = $attrs[$key] ? 'true' : 'false';
        }
        foreach (['symbol', 'stat', 'shadow'] as $key) {
            if ($attrs[$key]) {
                $widget[$key] = 'true';
            }
        }
        if (!$attrs['streaming']) {
            $widget['streaming'] = 'false';
        }
        if ($attrs['backgroundColor']) {
            $widget['background-color'] = $attrs['backgroundColor'];
        }
        if ($attrs['gradient'] && $attrs['background']) {
            $widget['background'] = sprintf('linear-gradient(%ddeg,%s)', $attrs['deg'], $attrs['background']);
        }
        $wrapper = function_exists('get_block_wrapper_attributes')
            ? get_block_wrapper_attributes()
            : 'class="wp-block-crypto-converter-widget-widget-block"';
        return '<div ' . $wrapper . '>' . $this->CCW_shortcode($widget) . '</div>';
    }

    /**
     * Load the generator and its live preview on the settings screen only.
     *
     * @param string $hook_suffix The current admin page.
     */
    public function CCW_enqueue_admin_assets($hook_suffix)
    {
        if (! current_user_can('manage_options') || $hook_suffix !== 'settings_page_' . CCW_PLUGIN_SLUG) {
            return;
        }

        $this->CCW_enqueue_widget_assets();
        wp_register_style($this->handler.'-settings', plugins_url('assets/admin/css/style.css', __FILE__), null, CCW_VERSION . '-resources-2', 'all');
        wp_register_style($this->handler.'-select2', plugins_url('assets/select2/css/select2.min.css', __FILE__), null, '4.0.13', 'all');
        wp_register_script($this->handler.'-select2', plugins_url('assets/select2/js/select2.min.js', __FILE__), ['jquery'], '4.0.13', true);

        wp_enqueue_style($this->handler.'-select2');
        wp_enqueue_style($this->handler.'-settings');

        wp_enqueue_script($this->handler.'-select2');
        wp_enqueue_script(
            $this->handler.'-settings',
            plugins_url('assets/admin/js/ccw-settings.js', __FILE__),
            ['jquery', $this->handler.'-select2', $this->handler.'-catalog'],
            CCW_VERSION,
            true
        );

        wp_localize_script($this->handler.'-settings', 'ccwData', [
            'widgetUrl'     => plugins_url('assets/public/' . CCW_WIDGET_VERSION . '.min.js', __FILE__),
            'iconUrl'       => plugins_url('assets/public/icons-' . CCW_WIDGET_VERSION . '/', __FILE__),
            'allowed_attr'  => $this->allowed_attr,
            'messages'      => [
                'search'    => __('Search by symbol, name or ID', 'crypto-converter-widget'),
                'searching' => __('Searching…', 'crypto-converter-widget'),
                'more'      => __('Loading more results…', 'crypto-converter-widget'),
                'empty'     => __('No matching assets.', 'crypto-converter-widget'),
                'invalid'   => __('Correct the highlighted fields to generate a shortcode.', 'crypto-converter-widget'),
                'copied'    => __('Shortcode copied.', 'crypto-converter-widget'),
                'manual'    => __('The shortcode is selected. Copy it manually.', 'crypto-converter-widget'),
            ],
        ]);
    }

    /**
     * Show admin notice if not dismissed.
     *
     * @return void
     */
    public function CCW_admin_notice_show()
    {
        if (! current_user_can('manage_options')) {
            return;
        }

        if (file_exists(plugin_dir_path(__FILE__).'includes/ccw-admin-notices.php')) {
            require_once(plugin_dir_path(__FILE__).'includes/ccw-admin-notices.php');
            CCW_Admin_Notices::get_instance()->info(__('Rate', 'crypto-converter-widget'), 'rate');
        }
    }

    /**
     * Enqueue admin notification dismiss script.
     *
     * @return void
     */
    public function CCW_admin_notify_scripts()
    {
        if (! current_user_can('manage_options')) {
            return;
        }
        wp_enqueue_script($this->handler . '-notify', plugins_url('assets/admin/js/ccw-notify.js', __FILE__), ['jquery'], CCW_VERSION, true);
        wp_localize_script($this->handler . '-notify', 'cryptoConverterWidgetAjax', [
            'ajaxurl' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce($this->handler.'-notify-nonce')
        ]);
    }

    /**
     * Settings page.
     *
     * @return void
     */
    public function CCW_admin_settings_page()
    {
        if (! current_user_can('manage_options')) {
            return;
        }

        if (file_exists(plugin_dir_path(__FILE__).'includes/ccw-admin-settings.php')) {
            $this->CCW_prepare_editor_options();
            require_once plugin_dir_path(__FILE__).'includes/ccw-admin-settings.php';
        }
    }


    /**
     * Shortcode.
     *
     * @param array $attr The attributes.
     *
     * @return string
     */
    public function CCW_shortcode($attr)
    {
        // Resolve old CoinCap slugs only for sides without a modern code or ID.
        if (is_array($attr)) {
            foreach (['crypto' => 'base', 'fiat' => 'quote'] as $old => $side) {
                $id = $side . '-id';
                if (!isset($attr[$old]) || isset($attr[$side]) || isset($attr[$id])) {
                    continue;
                }
                $slug = is_string($attr[$old]) ? trim($attr[$old]) : '';
                $assets = $this->CCW_legacy_assets();
                if (!isset($assets[$slug])) {
                    return esc_html__('This saved asset could not be identified. Select a replacement.', 'crypto-converter-widget');
                }
                $attr[$side] = $assets[$slug][0];
                if (isset($assets[$slug][1])) {
                    $attr[$id] = $assets[$slug][1];
                }
            }
            foreach (['decimal-places' => 'decimal', 'live' => 'streaming'] as $old => $key) {
                if (isset($attr[$old]) && !isset($attr[$key])) {
                    $attr[$key] = $attr[$old];
                }
            }
            if (!isset($attr['rounded']) && isset($attr['border-radius']) && is_string($attr['border-radius'])) {
                $attr['rounded'] = (float) $attr['border-radius'] > 0 ? 'true' : 'false';
            }
        }

        // A malformed explicit ID must never silently resolve to another asset.
        foreach (['base', 'quote'] as $side) {
            $key = $side . '-id';
            if (is_array($attr) && array_key_exists($key, $attr)) {
                if (!is_scalar($attr[$key]) || !preg_match('/^[1-9][0-9]{0,8}$/D', (string) $attr[$key])
                    || !isset($attr[$side]) || !is_string($attr[$side]) || '' === sanitize_text_field($attr[$side])) {
                    return esc_html__('Invalid asset identifier.', 'crypto-converter-widget');
                }
            }
        }

        // Both the dynamic block and shortcodes reach this point only after validation.
        $this->CCW_enqueue_widget_assets();

        $output = '<!-- Crypto Converter ⚡ Widget -->';
        $output .= '<crypto-converter-widget ';
        if (is_array($attr)) {
            foreach ($attr as $key => $value) {
                if (in_array($key, $this->allowed_attr, true)) {
                    // sanitize & escape each value
                    $sanitized = sanitize_text_field($value);
                    $escaped   = esc_attr($sanitized);
                    $output   .= sprintf('%s="%s" ', $key, $escaped);
                }
            }
        }
        $output = rtrim($output) . '></crypto-converter-widget>';

        $allowed = [
            'crypto-converter-widget' => array_fill_keys($this->allowed_attr, []),
            'div' => [
                'style' => [],
                'class' => [],
            ],
            'span' => [
                'class' => [],
            ],
            'a' => [
                'href' => [],
                'target' => [],
                'rel' => [],
                'class' => [],
            ],
        ];

        return wp_kses($output . $this->CCW_attribution_markup(), $allowed);
    }

    /**
     * Product attribution shown below the widget.
     *
     * @return string
     */
    private function CCW_attribution_markup()
    {
        return sprintf(
            '<div class="ccw-attribution"><span class="ccw-attribution__label">%1$s</span> <a class="ccw-attribution__link" href="%2$s" target="_blank" rel="noopener noreferrer">%3$s</a></div>',
            esc_html__('Source:', 'crypto-converter-widget'),
            esc_url('https://currencyrate.today/'),
            esc_html('CurrencyRate')
        );
    }

    /**
     * Plugin action links.
     *
     * @param array $links The links.
     *
     * @return array
     */
    public function CCW_plugin_action_links($links)
    {
        $settings_url = admin_url('admin.php?page=' . CCW_PLUGIN_SLUG);
        $settings_link = '<a href="' . esc_url($settings_url) . '">⚙️ '
                       . esc_html__('Settings', 'crypto-converter-widget')
                       . '</a>';

        array_unshift($links, $settings_link);

        return $links;
    }

    /**
     * Append links to this plugin's metadata without changing activation actions.
     *
     * @param string[] $links Existing metadata.
     * @param string   $file Relative plugin file.
     * @return string[]
     */
    public function CCW_plugin_row_meta($links, $file)
    {
        if (plugin_basename(__FILE__) !== $file) {
            return $links;
        }

        $links[] = '<a href="' . esc_url(self::SUPPORT_URL) . '" target="_blank" rel="noopener noreferrer">'
            . '<span class="dashicons dashicons-format-chat" aria-hidden="true"></span> '
            . esc_html__('Need help? (We reply quickly)', 'crypto-converter-widget') . '</a>';
        $links[] = '<a href="' . esc_url(self::REVIEW_URL) . '" target="_blank" rel="noopener noreferrer">'
            . '<span class="dashicons dashicons-star-filled" aria-hidden="true"></span> '
            . esc_html__('Leave a review', 'crypto-converter-widget') . '</a>';

        return $links;
    }

    /**
     * Add plugin page.
     *
     * @return void
     */
    public function CCW_add_plugin_page()
    {
        add_options_page(
            esc_html__('Crypto Converter Settings', 'crypto-converter-widget'),
            '⚡ Crypto Converter',
            'manage_options',
            CCW_PLUGIN_SLUG,
            [$this, 'CCW_admin_settings_page']
        );
    }

    /**
     * Load JSON file.
     *
     * @param string $file The file path.
     *
     * @return array
     */
    private function CCW_load_json_file($file)
    {
        if (! file_exists($file)) {
            return [];
        }

        $raw = file_get_contents($file);
        if (false === $raw) {
            return [];
        }

        $data = json_decode($raw, true);
        if (JSON_ERROR_NONE !== json_last_error() || ! is_array($data)) {
            return [];
        }

        return $data;
    }

}

add_action('plugins_loaded', ['CCW_Crypto_Converter_Widget', 'get_instance']);
