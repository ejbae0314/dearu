$(function () {
  $(".m_menu_btn").on("click", function () {
    $(".m_menu_wrap").addClass("active");
  });
  $(".m_close_btn").on("click", function () {
    $(".m_menu_wrap").removeClass("active");
  });

  var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    speed: 800,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  // section con01

  function win() {
    let w = $(window).width();
    console.log(w);
    if (w >= 1200) {
      $("#con01 ul li").on("click", function () {
        $(this).addClass("on");

        $(this).find(".arr").hide();
        $(this).find(".txt2").show();
      });
      $("#con01 li").on("mouseleave", function () {
        $(this).removeClass("on");

        $(this).find(".arr").show();
        $(this).find(".txt2").hide();
      });
    } else if (w >= 768 && w < 1200) {
    } else {
    }
  }

  win();
  $(window).resize(win);

  //   section co02
  let i = 0;
  $("#co02 .right .arrows .rght").on("click", function () {
    $(".picks")
      .stop()
      .animate({ "margin-left": "-389px" }, function () {
        $(".picks li:first-child").appendTo(".picks");
        $(".picks").css({ "margin-left": "0px" });
      });

    if (i == 4) {
      i = 0;
    } else {
      i++;
    }

    $(".pages .dots li").css({ color: "black" });
    $(".pages .dots li").eq(i).css({ color: "#cda6c8" });
  });

  $("#co02 .right .arrows .lft").on("click", function () {
    $(".picks")
      .stop()
      .animate({ "margin-left": "0px" }, function () {
        $(".picks li:last-child").prependTo(".picks");
        $(".picks").css({ "margin-left": "-389px" });
        $(".picks").stop().animate({ "margin-left": "0px" });
      });

    if (i == 0) {
      i = 4;
    } else {
      i--;
    }

    $(".pages .dots li").css({ color: "black" });
    $(".pages .dots li").eq(i).css({ color: "#cda6c8" });
  });

  //   section con03

  let slide = setInterval(move, 3500);

  function move() {
    $(".con03-fnb").animate({ "margin-left": "-20%" }, function () {
      $(".con03-fnb li:first-child").appendTo(".con03-fnb");
      $(".con03-fnb").css({ "margin-left": "0" });
    });
  }
  // hover하면 멈춤
  $(".con03-fnb li").mouseenter(function () {
    clearInterval(slide);
  });

  // hover 끝나면 다시 시작
  $(".con03-fnb li").mouseleave(function () {
    slide = setInterval(move, 3500);
  });
});

// 반응형 01
// $(function () {
//   let slide;

//   function startSlide() {
//     clearInterval(slide);

//     const isMobile = $(window).width() <= 767;

//     if (isMobile) {
//       slide = setInterval(moveVertical, 3000);
//     } else {
//       slide = setInterval(moveHorizontal, 3000);
//     }
//   }

//   // PC / 태블릿 (가로 슬라이드)
//   function moveHorizontal() {
//     let itemWidth = $(".con03-fnb li").outerWidth(true);

//     $(".con03-fnb").animate({ marginLeft: -itemWidth }, 500, function () {
//       $(".con03-fnb li:first-child").appendTo(".con03-fnb");
//       $(".con03-fnb").css({ marginLeft: 0 });
//     });
//   }

//   // 모바일 (세로 슬라이드)
//   function moveVertical() {
//     let itemHeight = $(".con03-fnb li").outerHeight(true);

//     $(".con03-fnb").animate({ marginTop: -itemHeight }, 500, function () {
//       $(".con03-fnb li:first-child").appendTo(".con03-fnb");
//       $(".con03-fnb").css({ marginTop: 0 });
//     });
//   }

//   // hover 시 멈춤
//   $(".con03-fnb li").on("mouseenter", function () {
//     clearInterval(slide);
//   });

//   $(".con03-fnb li").on("mouseleave", function () {
//     startSlide();
//   });

//   // 시작
//   startSlide();

//   // 화면 크기 변경 대응
//   $(window).on("resize", function () {
//     startSlide();
//   });
// });
$(function () {
  function mobileTab() {
    if ($(window).width() <= 767) {
      $(".con03-thumb li")
        .off()
        .on("click", function () {
          let i = $(this).index();

          // 큰 이미지 변경
          $(".con03-large li").fadeOut();
          $(".con03-large li").eq(i).fadeIn();

          // 버튼 활성화
          $(".con03-thumb li").removeClass("on");
          $(this).addClass("on");
        });
    } else {
      $(".con03-thumb li").off();
    }
  }

  mobileTab();

  $(window).on("resize", function () {
    mobileTab();
  });
});
