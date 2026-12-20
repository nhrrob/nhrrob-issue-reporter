// Renders the WordPress.org icon, banners and framed screenshots into
// .wordpress-org/. Needs Playwright: node docs/wporg/render.mjs
// The screens come from capture.mjs. CHROME may name a browser to use.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname( fileURLToPath( import.meta.url ) );
const out = path.join( here, '..', '..', '.wordpress-org' );
const url = ( file ) => pathToFileURL( path.join( here, file ) ).href;
const ADMIN = 'wp-admin › Report Issue';

// In the order of == Screenshots == in readme.txt.
const SCREENS = [
	[ 'Mark the Problem on the Screenshot', 'Box, arrow, text or blur. The page and browser are added for you.', 'yoursite.com/book' ],
	[ 'Every Report in One Inbox', 'Read it, set how serious it is, and send it on when you’re ready.', ADMIN ],
	[ 'Write a Clear Report', 'Four short steps, with a live preview of what will be sent.', ADMIN ],
	[ 'Follow Every Issue You Sent', 'See what’s open, what’s closed, and add a comment.', ADMIN ],
	[ 'Connect GitHub with a Short Code', 'One button and a code. No token to create by hand.', ADMIN ],
	[ 'You Choose Who Can Report', 'Pick the roles. Visitors never see the button.', ADMIN ],
	[ 'Light or Dark', 'The whole app has a dark theme, one click away.', ADMIN ],
];

const browser = await chromium.launch( { executablePath: process.env.CHROME } );

async function shoot( file, selector, name, deviceScaleFactor, fill ) {
	const page = await browser.newPage( {
		viewport: { width: 1600, height: 800 },
		deviceScaleFactor,
	} );
	await page.goto( url( file ) );
	if ( fill ) {
		await page.evaluate( async ( [ title, line, address, src ] ) => {
			document.querySelector( 'h1' ).textContent = title;
			document.querySelector( 'p' ).textContent = line;
			document.querySelector( '.bar span' ).textContent = address;
			const img = document.querySelector( 'img' );
			img.src = src;
			await img.decode();
		}, fill );
	}
	await page.evaluate( () => document.fonts.ready );
	await page
		.locator( selector )
		.screenshot( { path: path.join( out, name ), omitBackground: true } );
	await page.close();
}

const jobs = [
	shoot( 'icon.html', '.icon', 'icon-128x128.png', 0.5 ),
	shoot( 'icon.html', '.icon', 'icon-256x256.png', 1 ),
	shoot( 'banner.html', '.banner', 'banner-772x250.png', 0.5 ),
	shoot( 'banner.html', '.banner', 'banner-1544x500.png', 1 ),
];
SCREENS.forEach( ( text, index ) => {
	const screen = `screens/${ index + 1 }.png`;
	if ( existsSync( path.join( here, screen ) ) ) {
		jobs.push( shoot( 'frame.html', '.frame', `screenshot-${ index + 1 }.png`, 2, [ ...text, url( screen ) ] ) );
	} else {
		console.warn( `No ${ screen }: run capture.mjs first. Its screenshot is unchanged.` );
	}
} );
await Promise.all( jobs );
await browser.close();
