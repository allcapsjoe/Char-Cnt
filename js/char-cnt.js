$(document).ready(function () {
  $(document).foundation();

  var url = $.url();
  theAnch = url.attr("anchor");
  var thelipsum =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus faucibus ultricies nisl a fermentum. Etiam vestibulum posuere nisi et bibendum. Morbi ultricies risus condimentum massa venenatis interdum. Quisque nec ultrices sem, at egestas turpis. Nulla nec condimentum odio, in ornare erat. Maecenas ac condimentum justo. Nulla facilisi. Donec iaculis vehicula lectus, in commodo tellus porta nec. Cras iaculis, felis in congue feugiat, dolor mi placerat neque, eget imperdiet orci massa et quam. Etiam ante leo, scelerisque in luctus eget, volutpat sit amet diam. Sed ipsum nibh, mollis ";

  if (theAnch > 0) {
    var loremblob = thelipsum.substr(0, theAnch);
    $("#thebox").text(loremblob);
    $("#counter").text($("#thebox").val().length);
  }

  $("#thebox").keyup(function () {
    $("#counter").text($(this).val().length);
  });

  $("#thebox").bind("paste", function () {
    $("#counter").text($(this).val().length);
  });

  $(".toggle-nav").click(function () {
    $("#site-wrapper").toggleClass("show-nav");
  });
});
