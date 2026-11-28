if (location.search.indexOf("edit") > -1) document.body.classList.add("pv");
var WA_NUMBER = "201018696507";
document.querySelectorAll("[data-wa]").forEach(function(a){
  a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
  a.target = "_blank"; a.rel = "noopener";
});
var s = document.getElementById("f-send");
if (s) s.addEventListener("click", function(){
  var t = "أهلاً زومانتك، أنا " + (document.getElementById("f-name").value || "") + "\nالخدمة: " + document.getElementById("f-svc").value + "\n" + document.getElementById("f-msg").value;
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t), "_blank");
});
