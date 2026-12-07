<?php
// Indlæser vores egen CSS og JS på hele sitet.
// filemtime() giver filens ændringstidspunkt som version,
// så browseren altid henter den nyeste udgave efter en ændring.
add_action( 'wp_enqueue_scripts', function () {
	$dir = get_stylesheet_directory();
	$uri = get_stylesheet_directory_uri();

	wp_enqueue_style(
		'soi-main',
		$uri . '/assets/css/main.css',
		[],
		filemtime( $dir . '/assets/css/main.css' )
	);

	wp_enqueue_script(
		'soi-main',
		$uri . '/assets/js/main.js',
		[],
		filemtime( $dir . '/assets/js/main.js' ),
		true
	);
} );

add_shortcode('soi_meaning', function () {
    $terms = get_the_terms(get_the_ID(), 'pa_meaning');
    if (!$terms || is_wp_error($terms)) return '';
    return '<p class="soi-meaning">' . esc_html($terms[0]->name) . '</p>';
});