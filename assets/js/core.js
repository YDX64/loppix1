/**
*
* Ugurcan Omur <hi@ugurcanomur.com>
*
*/

$(function(){

    /* header animate
    ----------------------------------------*/
    $(window).on('scroll', function(){
        if($(window).scrollTop() > 50) {
            $('.fixed-header').addClass('active');
        } else {
            $('.fixed-header').removeClass('active');
        }
    });

    /* header toggle
    ----------------------------------------*/    
    $('.fixed-header .search .form-toggle').click(function(){
        $('.fixed-header .search .form-detail').stop().slideToggle();
    });
	
	/* custom selectbox
	----------------------------------------*/
	$('.page-header .search #location-select').ddslick();
	$('.page-header .search #category-select').ddslick();

	
	/* homepage carousel
	----------------------------------------*/	
	$('.homepage-content .chance-adverts .advert-carousel').owlCarousel({
        items: 2,
        autoPlay: 5000,
        navigation: true,
        itemsCustom : false,
        itemsDesktop : [1199,2],
        itemsDesktopSmall : [980,2],
        itemsTablet: [768,2],
        itemsTabletSmall: false,
        itemsMobile : [479,1],
    		navigationText: [
    			'',
    			''
    		]
	});

	$('.homepage-content .faster-adverts .fade-carousel').bxSlider({
        mode : 'fade',
        auto: true
    });	

	$('.homepage-content .shops .shops-carousel').owlCarousel({
        items: 3,
        autoPlay: 3000,
        navigation: true,
        itemsCustom : false,
        itemsDesktop : [1199,3],
        itemsDesktopSmall : [980,3],
        itemsTablet: [768,2],
        itemsTabletSmall: false,
        itemsMobile : [479,1],
    		navigationText: [
    			'',
    			''
    		]
	});		


});