function goto(page){
        window.location.href=page;
    }


function toggleText() {
  var m=document.getElementById("moreText");
  var btn=document.querySelector("button");

  if(m.style.display == "none"){
    m.style.display = "block";
    btn.innerHTML = "Read Less";
  } else {
    m.style.display = "none";
    btn.innerHTML = "Read More";
  }
}
