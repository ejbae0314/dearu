$(function () {
  // header

  $(".m_menu_btn").on("click", function () {
    $(".m_menu_wrap").addClass("active");
  });
  $(".m_close_btn").on("click", function () {
    $(".m_menu_wrap").removeClass("active");
  });

  $(".visual .fan .card").on("mouseenter", function () {
    $(this).find("img").addClass("on");
  });
  $(".visual .fan .card").on("mouseleave", function () {
    $(this).find("img").removeClass("on");
  });

  /* co01 */

  $("#container .co01 ul li").on("mouseenter", function () {
    $(this).find("div").stop().animate({ right: "0%" }, 500);
  });

  $("#container .co01 ul li").on("mouseleave", function () {
    $(this).find("div").stop().animate({ right: "-50%" }, 500);
  });

  let i = 0;

  setInterval(function () {
    $("#container .co01 ul").animate(
      { "margin-left": -50 * (i + 1) + "%" },

      function () {
        $("#container .co01 li:first-child").appendTo("#container .co01 ul");

        $("#container .co01 ul").css({ "margin-left": "0" });
      },
    );
  }, 5000);

  /* co02 */

  $("#container .co02 ul li").on("mouseenter", function () {
    $(this).find("p").addClass("on");
  });

  $("#container .co02 ul li").on("mouseleave", function () {
    $(this).find("p").removeClass("on");
  });

  $(window).on("scroll", function () {
    let scrollTop = $(window).scrollTop();
    let co02Top = $(".co02").offset().top;
    let windowHeight = $(window).height();

    if (scrollTop > co02Top - windowHeight * 0.8) {
      $(".co02 .firstpage li").addClass("move");

      triggered = true;
    }
  });
});
