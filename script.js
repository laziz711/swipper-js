document.addEventListener('DOMContentLoaded', () => {
    const swiper = document.querySelector('.mySwiper').swiper;
    const body = document.querySelector('body');
    
    const colors = [
        'linear-gradient(135deg, #F4A764, #FFDEC2)', 
        'linear-gradient(135deg, #ADB0B0, #E1E1E1)', 
        'linear-gradient(135deg, #30A357, #75E39A)', 
        'linear-gradient(135deg, #F24F4F, #FFA895)',    
    ];
    
    swiper.on('slideChange', () => {
        body.style.background = colors[swiper.activeIndex % colors.length];
    });
    
    body.style.background = colors[0];
}); 