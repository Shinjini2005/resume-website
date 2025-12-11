$(document).ready(function() {
    $("h1").hide().fadeIn(1500);  // Header animation

    $("nav a").hover(function() {
        $(this).css("color", "yellow");
    }, function() {
        $(this).css("color", "#00eaff");
    });
});
