<?php
/**
 * Must-use plugin for the throwaway site the listing screenshots are taken on:
 * answers the plugin's requests to GitHub, so nothing leaves the machine.
 * Never use it on a real site.
 *
 * @package NHRRob\IssueReporter
 */

add_filter( 'pre_http_request', 'nhrrob_issue_reporter_sample_github', 10, 3 );

/**
 * Answer as GitHub would.
 *
 * @param mixed  $pre  Ignored.
 * @param array  $args Request arguments.
 * @param string $url  Address.
 * @return array|\WP_Error
 */
function nhrrob_issue_reporter_sample_github( $pre, $args, $url ) {
	$data = [ 'state' => 'open' ];

	if ( false !== strpos( $url, 'github.com/login/device/code' ) ) {
		$data = [
			'device_code'      => 'sample',
			'user_code'        => 'WDJB-MJHT',
			'verification_uri' => 'https://github.com/login/device',
			'expires_in'       => 900,
			'interval'         => 5,
		];
	} elseif ( false !== strpos( $url, 'github.com/login/oauth' ) ) {
		$data = [ 'error' => 'authorization_pending' ];
	} elseif ( false !== strpos( $url, 'api.github.com/search' ) ) {
		$data = [ 'items' => [] ];
	} elseif ( false === strpos( $url, 'api.github.com' ) ) {
		return new WP_Error( 'offline', 'No outside requests on the sample site.' );
	}

	return [
		'headers'  => [],
		'body'     => wp_json_encode( $data ),
		'response' => [
			'code'    => 200,
			'message' => 'OK',
		],
		'cookies'  => [],
		'filename' => null,
	];
}
