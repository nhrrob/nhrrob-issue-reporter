#!/usr/bin/env bash
# Turns a new, throwaway WordPress into the sample site for the screenshots.
# Usage: docs/wporg/sample/setup.sh <wordpress folder> <plugin zip, or nhrrob-issue-reporter for the WordPress.org release>
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
cd "$1"

wp plugin install "$2" --activate
mkdir -p wp-content/mu-plugins
cp "$here/github-stub.php" wp-content/mu-plugins/

sample() {
	mkdir -p "wp-content/plugins/$1"
	printf '<?php\n/**\n * Plugin Name: %s\n * Version: %s\n * GitHub Plugin URI: harbour-kitchen/%s\n */\n' "$2" "$3" "$4" > "wp-content/plugins/$1/$1.php"
}
sample harbour-bookings "Harbour Bookings" 2.4.0 bookings
sample harbour-menu "Harbour Menu" 1.8.1 menu
sample harbour-gift-cards "Harbour Gift Cards" 1.1.0 gift-cards
wp plugin activate harbour-bookings harbour-menu harbour-gift-cards

wp rewrite structure '/%postname%/'
wp user create sara sara@example.com --role=editor --display_name=Sara --user_pass=sara
wp post create --post_type=page --post_status=publish --post_title='Book a table' --post_name=book --post_content='<!-- wp:paragraph --><p>Dinner for two, a birthday or the whole team: tell us when, and we keep a table for you.</p><!-- /wp:paragraph --><!-- wp:paragraph --><p>Open every day from 12:00 to 23:00. Tables are held for 15 minutes.</p><!-- /wp:paragraph --><!-- wp:buttons --><div class="wp-block-buttons"><!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" id="booknow">Book now</a></div><!-- /wp:button --><!-- wp:button {"className":"is-style-outline"} --><div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button">See the menu</a></div><!-- /wp:button --></div><!-- /wp:buttons -->'
