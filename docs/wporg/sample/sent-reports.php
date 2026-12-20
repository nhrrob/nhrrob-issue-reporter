<?php
/**
 * Sample sent reports and a made-up token, for `wp eval-file` on the
 * throwaway site the listing screenshots are taken on.
 *
 * @package NHRRob\IssueReporter
 */

update_option( 'nhrrob_issue_reporter_token', 'sample', false );

$nhrrob_issue_reporter_rows = [];

foreach (
	[
		[ 'Harbour Bookings', 'bookings', 31, 'Confirmation email shows the wrong time zone', 'open', 1, 2 ],
		[ 'Harbour Menu', 'menu', 18, 'Allergen icons overlap on small screens', 'open', 1, 0 ],
		[ 'Harbour Gift Cards', 'gift-cards', 22, 'Gift card balance does not update after a refund', 'closed', 3, 1 ],
		[ 'Harbour Bookings', 'bookings', 27, 'Cannot book for more than eight people', 'closed', 5, 0 ],
		[ 'Harbour Menu', 'menu', 9, 'Menu prints without prices', 'open', 8, 0 ],
	] as list( $nhrrob_issue_reporter_name, $nhrrob_issue_reporter_repo, $nhrrob_issue_reporter_number, $nhrrob_issue_reporter_title, $nhrrob_issue_reporter_state, $nhrrob_issue_reporter_days, $nhrrob_issue_reporter_comments )
) {
	$nhrrob_issue_reporter_row = [
		'plugin'  => $nhrrob_issue_reporter_name,
		'repo'    => 'harbour-kitchen/' . $nhrrob_issue_reporter_repo,
		'number'  => $nhrrob_issue_reporter_number,
		'url'     => 'https://github.com/harbour-kitchen/' . $nhrrob_issue_reporter_repo . '/issues/' . $nhrrob_issue_reporter_number,
		'title'   => $nhrrob_issue_reporter_title,
		'time'    => time() - $nhrrob_issue_reporter_days * DAY_IN_SECONDS,
		'state'   => $nhrrob_issue_reporter_state,
		'checked' => time(),
	];

	if ( $nhrrob_issue_reporter_comments ) {
		$nhrrob_issue_reporter_row['comments'] = $nhrrob_issue_reporter_comments;
	}

	$nhrrob_issue_reporter_rows[] = $nhrrob_issue_reporter_row;
}

update_option( 'nhrrob_issue_reporter_reports', $nhrrob_issue_reporter_rows, false );
