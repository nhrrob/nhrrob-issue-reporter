// Takes the listing's screens on the sample site into docs/wporg/screens/
// (not in git), at 2x. render.mjs then frames them.
// Usage: SITE=http://localhost:8899 WP_PATH=<wordpress folder> node docs/wporg/capture.mjs
// The admin's name and password are both "admin". CHROME may name a browser to use.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname( fileURLToPath( import.meta.url ) );
const out = path.join( here, 'screens' );
const { SITE, WP_PATH, CHROME } = process.env;
const P = '.nhrrob-issue-reporter-';
const APP = SITE + '/wp-admin/tools.php?page=nhrrob-issue-reporter';
// The part of a 1440px wide screen that fills the frame's window.
const ADMIN = { x: 160, y: 32, width: 1280, height: 668 };

mkdirSync( out, { recursive: true } );
const browser = await chromium.launch( { executablePath: CHROME } );

async function login( user ) {
	const context = await browser.newContext( {
		viewport: { width: 1440, height: 752 },
		deviceScaleFactor: 2,
	} );
	const page = await context.newPage();
	await page.goto( SITE + '/wp-login.php' );
	await page.fill( '#user_login', user );
	await page.fill( '#user_pass', user );
	await Promise.all( [
		page.waitForURL( /wp-admin/ ),
		page.click( '#wp-submit' ),
	] );
	return page;
}

const admin = await login( 'admin' );

// The listing shows the free plugin only: stop when a Pro add-on is active.
await admin.goto( SITE + '/wp-admin/plugins.php' );
const pro = await admin
	.locator( 'tr.active[data-plugin]' )
	.evaluateAll( ( rows ) =>
		rows
			.map( ( row ) => row.dataset.plugin )
			.filter( ( file ) => /-pro\//.test( file ) )
	);
if ( pro.length ) {
	throw new Error( 'Deactivate first: ' + pro.join( ', ' ) );
}

const nav = ( name ) =>
	admin
		.locator( `${ P }app nav, ${ P }app aside` )
		.first()
		.getByText( name, { exact: true } )
		.click();

async function save( name ) {
	await admin.mouse.move( 1436, 700 );
	await admin.evaluate( () => {
		document.activeElement.blur();
		window.scrollTo( 0, 0 );
	} );
	await admin.waitForTimeout( 500 ); // Hover and theme transitions.
	await admin.screenshot( { path: path.join( out, name ), clip: ADMIN } );
}

async function openApp() {
	await admin.goto( APP );
	await admin.getByRole( 'heading', { name: 'New report' } ).waitFor();
}

// 5: Connect GitHub, before a token exists.
await openApp();
await nav( 'Settings' );
await admin.getByRole( 'button', { name: /Connect GitHub/ } ).click();
await admin.getByText( 'WDJB-MJHT' ).waitFor();
await save( '5.png' );

// The widget on, then the sample reports.
await admin.getByText( /Client widget/ ).first().click();
await admin.getByRole( 'switch' ).first().click();
await Promise.all( [
	admin.waitForResponse( ( r ) => r.url().includes( '/settings' ) && r.ok() ),
	admin.getByRole( 'button', { name: 'Save', exact: true } ).click(),
] );
execFileSync(
	'wp',
	[ 'eval-file', path.join( here, 'sample', 'sent-reports.php' ) ],
	{ cwd: WP_PATH, stdio: 'ignore' }
);

// 1: an editor marks the booking page and sends it.
const sara = await login( 'sara' );
await sara.addInitScript( () => {
	if ( location.pathname !== '/book/' ) {
		return;
	}
	addEventListener( 'load', () => {
		const error = new TypeError(
			"Cannot read properties of null (reading 'addEventListener')"
		);
		error.stack = `${ error.name }: ${ error.message } at booking.js:42`;
		dispatchEvent( new ErrorEvent( 'error', { message: error.message, filename: 'booking.js', lineno: 42, error } ) );
	} );
} );

async function openWidget() {
	await sara.goto( SITE + '/book/' );
	await sara.waitForLoadState( 'networkidle' );
	await sara.locator( '#wpadminbar' ).getByText( 'Report an issue' ).click();
	await sara.locator( 'textarea' ).waitFor();
}
async function sendWidget() {
	await sara.getByRole( 'button', { name: 'Send', exact: true } ).click();
	await sara.getByText( 'Thanks! Your feedback was sent.' ).waitFor();
}

for ( const [ text, kind ] of [
	[ 'Can the logo be bigger on phones? It is hard to read.', 'Question' ],
	[ 'Prices on this page should include VAT, like on the menu.', 'Change' ],
] ) {
	await openWidget();
	await sara.locator( 'textarea' ).fill( text );
	await sara.getByText( kind, { exact: true } ).first().click();
	await sendWidget();
}

await sara.goto( SITE + '/book/' );
const button = await sara.locator( '#booknow' ).boundingBox();
await openWidget();
const stage = await sara.locator( 'canvas' ).first().boundingBox();
const at = ( x, y ) => [
	stage.x + ( x * stage.width ) / 1440,
	stage.y + ( y * stage.width ) / 1440,
];
async function drag( from, to ) {
	await sara.mouse.move( ...at( ...from ) );
	await sara.mouse.down();
	await sara.mouse.move( ...at( ...to ), { steps: 4 } );
	await sara.mouse.up();
}
const right = button.x + button.width;
const bottom = button.y + button.height;
await drag( [ button.x - 10, button.y - 8 ], [ right + 10, bottom + 8 ] );
await sara.getByRole( 'button', { name: 'Arrow' } ).click();
await drag( [ right + 260, button.y + 120 ], [ right + 18, bottom - 4 ] );
await sara.getByRole( 'button', { name: 'Text', exact: true } ).click();
await sara.mouse.click( ...at( right + 270, button.y + 128 ) );
await sara.keyboard.type( 'Nothing happens' );
await sara.keyboard.press( 'Enter' );
await sara.getByRole( 'button', { name: 'Box' } ).click();
await sara
	.locator( 'textarea' )
	.fill( 'The "Book now" button does nothing when I click it. It should open the booking form.' );
await sara.waitForTimeout( 300 );
await sara.screenshot( { path: path.join( out, '1.png' ) } );
await sendWidget();

// 3: New report.
await openApp();
const pick = async ( scope ) => {
	await admin.locator( `${ scope }${ P }picker__btn` ).click();
	await admin
		.locator( `${ P }picker__list` )
		.getByText( 'Harbour Bookings' )
		.first()
		.click();
};
await pick( '' );
await admin
	.locator( `${ P }input--title` )
	.fill( 'Booking form does not open on phones' );
await admin
	.locator( `${ P }editor__area` )
	.fill( 'Tapping "Book now" does nothing on a phone. On a laptop the form opens.' );
await admin
	.locator( `textarea${ P }input` )
	.first()
	.fill( '1. Open /book/ on a phone\n2. Tap "Book now"\n3. Nothing happens' );
await admin.getByText( /No open issue has a similar title/ ).waitFor();
await save( '3.png' );

// 4, 6: Sent and the widget's settings.
await nav( 'Sent' );
await admin.getByText( 'Sent reports' ).first().waitFor();
await save( '4.png' );
await nav( 'Settings' );
await admin.getByText( /Client widget/ ).first().click();
await admin.getByText( 'Who sees it' ).waitFor();
await save( '6.png' );

// 2, 7: the Inbox, light and dark.
await nav( 'Inbox' );
await admin.locator( `${ P }inbox__shot img` ).waitFor();
await save( '2.png' );
await admin.getByRole( 'button', { name: /dark theme/i } ).click();
await save( '7.png' );

await browser.close();
