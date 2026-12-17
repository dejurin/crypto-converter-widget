<?php

/**
 * @version 3.4.2
 */

// Exit if accessed directly.
if (!defined('ABSPATH')) {
    exit;
} // Exit if accessed directly


if (!class_exists('CCW_Admin_Notices')) {

    class CCW_Admin_Notices
    {
        private static $_instance;
        private $admin_notices;
        const TYPES = 'error,warning,info,success';

        private function __construct()
        {
            $this->admin_notices = new stdClass();
            foreach (explode(',', self::TYPES) as $type) {
                $this->admin_notices->{$type} = [];
            }

            add_action('admin_notices', [$this, 'CCW_admin_notice']);
            add_action('wp_ajax_CCW_admin_hide_notice', [$this, 'CCW_admin_hide_notice']);
        }

        public static function get_instance()
        {
            if (!(self::$_instance instanceof self)) {
                self::$_instance = new self();
            }
            return self::$_instance;
        }

        public function CCW_admin_hide_notice()
        {
            check_ajax_referer(
                CCW_PLUGIN_SLUG . '-notify-nonce',
                'security'
            );

            if ( ! current_user_can( 'manage_options' ) ) {
                $this->CCW_send_json_response(false, 'Unauthorized', 403);
            }

            $user_id = get_current_user_id();

            update_user_meta($user_id, 'CCW_admin_hide_notice', time());
            $this->CCW_send_json_response(true);
        }

        private function CCW_send_json_response($success, $data = null, $status_code = null)
        {
            $function = $success ? 'wp_send_json_success' : 'wp_send_json_error';

            if (function_exists($function)) {
                call_user_func($function, $data, $status_code);
            }

            if ($status_code && function_exists('status_header')) {
                status_header($status_code);
            }

            header('Content-Type: application/json; charset=' . get_option('blog_charset'));
            echo json_encode([
                'success' => (bool) $success,
                'data' => $data,
            ]);
            wp_die();
        }

        public function CCW_admin_notice()
        {
            // These screens already provide a review link.
            $screen = get_current_screen();
            if ($screen && in_array($screen->id, ['plugins', 'plugins-network', 'settings_page_' . CCW_PLUGIN_SLUG], true)) {
                return;
            }

            $user_id = get_current_user_id();
            $hide_notice = get_user_meta($user_id, 'CCW_admin_hide_notice', true);

            if ($hide_notice && (time() - $hide_notice < WEEK_IN_SECONDS)) {
                return;
            }

            CCW_Crypto_Converter_Widget::get_instance()->CCW_admin_notify_scripts();
            echo '<div class="notice notice-info is-dismissible" id="crypto-converter-widget-notice">
                <div style="display:flex;padding:10px 0;">
                    <div style="margin-right:15px;">
                        <span class="ccw-icon" role="img" aria-label="'.esc_html(CCW_NAME).'"></span>
                    </div>
                    <div>
                        <h2>🥰 '.esc_html__('Please rate our free', 'crypto-converter-widget').' &laquo;'.esc_html(CCW_NAME).'&raquo;</h2>
                        <hr>
                        <p>'.esc_html__('Your valuable feedback will help us improve.', 'crypto-converter-widget').'<br>'.esc_html__('It will only take a few minutes', 'crypto-converter-widget').': <a href="'.esc_url(CCW_Crypto_Converter_Widget::REVIEW_URL).'" rel="noopener noreferrer" target="_blank">'.esc_html__('Rate it now', 'crypto-converter-widget').'</a> 👍</p>
                        <p class="ccw-admin-notice">
                            <a href="'.esc_url(CCW_Crypto_Converter_Widget::REVIEW_URL).'"
                                target="_blank" rel="noopener">
                                <span class="ccw-stars" role="img" aria-label="'.esc_attr__('Rating', 'crypto-converter-widget').'"></span>
                            </a>
                        </p>
                    </div>
                </div>
            </div>';
        }

        public function info($message, $dismiss_option = false)
        {
            $this->notice('info', $message, $dismiss_option);
        }

        private function notice($type, $message, $dismiss_option)
        {
            $notice = new stdClass();
            $notice->message = $message;
            $notice->dismiss_option = $dismiss_option;

            $this->admin_notices->{$type}[] = $notice;
        }
    }
}
