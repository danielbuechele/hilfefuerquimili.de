$(function(){

	// On small screens, letters (PDF/HTML in an iframe) are hard to read inside
	// a lightbox, so open them directly instead. Photos still use the lightbox.
	var isSmallScreen = window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
	var $links = isSmallScreen ? $(".fancybox").not(".iframe") : $(".fancybox");

	$links.fancybox({
      minHeight: 400
    });

});
