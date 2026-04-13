// $(function () {});

$(function () {
  function win() {
    let w = $(window).width();
    console.log(w);
    if (w >= 1200) {
      setTimeout(function () {
        $(".building").addClass("active");
      }, 100);

      var swiper = new Swiper(".mySwiper", {
        slidesPerView: 2.5,
        spaceBetween: 0,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });

      let i = 0;

      setInterval(function () {
        let imgs = $(".building img");

        imgs.eq(i).stop().animate({ opacity: 0 }, 1000);

        i++;
        if (i >= imgs.length) i = 0;

        imgs.eq(i).stop().animate({ opacity: 1 }, 1000);
      }, 3000);

      setInterval(function () {
        $(".sec04_1st").animate({ "margin-left": "-22%" }, 800, function () {
          $(this).stop().append($(".sec04_1st li:first-child"));
          $(this).css({ "margin-left": "0px" });
        });
      }, 3000);

      $(".year_click").on("click", function () {
        $(this).find(".longtext").stop().slideToggle(700);
        // $(this).find("h4").css({ color: "#111" });
      });
    } else if (w >= 768 && w < 1200) {
      var swiper = new Swiper(".mySwiper", {
        slidesPerView: 2.5,
        spaceBetween: 0,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });

      let i = 0;
      setInterval(function () {
        if (i == 2) {
          i = 0;
        } else {
          i++;
        }
        $(".building img").stop().fadeOut(2000);
        $(".building img").eq(i).fadeIn(2000);
      }, 2500);

      setInterval(function () {
        $(".sec04_1st").animate({ "margin-left": "-22%" }, 800, function () {
          $(this).stop().append($(".sec04_1st li:first-child"));
          $(this).css({ "margin-left": "0px" });
        });
      }, 3000);

      $(".year_click").on("click", function () {
        $(this).find(".longtext").stop().slideToggle(700);
        // $(this).find("h4").css({ color: "#111" });
      });
    } else {
      let i = 0;
      setInterval(function () {
        if (i == 2) {
          i = 0;
        } else {
          i++;
        }
        $(".building img").stop().fadeOut(2000);
        $(".building img").eq(i).fadeIn(2000);
      }, 2500);

      setInterval(function () {
        $(".sec04_1st").animate({ "margin-left": "-25%" }, 800, function () {
          $(this).stop().append($(".sec04_1st li:first-child"));
          $(this).css({ "margin-left": "0px" });
        });
      }, 3000);

      $(".year_click").on("click", function () {
        $(this).find(".longtext").stop().slideToggle(700);
        // $(this).find("h4").css({ color: "#111" });
      });

      var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 0,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });
    }
  }

  win();
  $(window).resize(win);
});
