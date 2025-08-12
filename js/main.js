
$(".gnb>li").mouseenter(function () {
    $(this).find(".depth2").stop().fadeIn();
});
$(".gnb>li").mouseleave(function () {
    $(this).find(".depth2").stop().fadeOut();
});



//search
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});

//ham
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" });
});
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" });
});


const visual_list = new Swiper(".visual_list", {
    navigation: {//슬라이드 방향 버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드
    },
    pagination: { //슬라이드 아래 동그라미 (슬라이드 갯수만큼 자동 생성)
        el: ".swiper-pagination", //여기까지만 넣으면 동그라미
        type: "fraction", //숫자로 변경 기본:bullets(동그라미)/ progressbar
        clicable: true, //버튼클릭여부
    },
    loop: true,
});


const info_list = new Swiper(".info_list", {
    slidesPerView: 1,
    breakpoints: {
        800: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 3,
        },
    },
    navigation: {//슬라이드 방향 버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드
    },
    centeredSlides: true,
    loop: true,
});


const slide_txt = new Swiper(".slide_txt", {
    fadeEffect: { //배경이 투명할 경우 세부 옵션 추가
        crossFade: true
    },
    loop: true,
});
const slide_img = new Swiper(".slide_img", {
    pagination: { //슬라이드 아래 동그라미 (슬라이드 갯수만큼 자동 생성)
        el: ".swiper-pagination", //여기까지만 넣으면 동그라미
    },
    autoplay: {},
});

slide_txt.controller.control = slide_img
slide_img.controller.control = slide_txt


$(".gallery_list li").click(function () {
    $(this).addClass("active");
    $(this).siblings().removeClass("active");
});

$(".gallery_list li:nth-child(1)").addClass("active");






