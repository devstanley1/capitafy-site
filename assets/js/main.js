(function(){
  var WA="5586999846614";
  var state={servico:"um site para o meu negócio",negocio:"clínica/saúde",empresa:""};
  var bubble=document.getElementById("bubble"),send=document.getElementById("sendWa"),floatBtn=document.getElementById("waFloat");
  function message(){
    var msg="Olá! Vim pelo site da Capitafy e quero uma prévia gratuita de "+state.servico+".";
    msg+="\nMeu negócio é de "+state.negocio+".";
    if(state.empresa.trim())msg+="\nEmpresa: "+state.empresa.trim()+".";
    msg+="\nPode me mostrar como ficaria?";
    return msg;
  }
  function render(){
    var msg=message();
    bubble.textContent=msg;
    var url="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
    send.href=url;floatBtn.href=url;
  }
  document.querySelectorAll(".options").forEach(function(group){
    group.addEventListener("click",function(e){
      var btn=e.target.closest(".opt");if(!btn)return;
      group.querySelectorAll(".opt").forEach(function(b){b.classList.remove("sel")});
      btn.classList.add("sel");
      state[group.dataset.group]=btn.dataset.value;
      render();
    });
  });
  document.getElementById("empresa").addEventListener("input",function(e){state.empresa=e.target.value;render()});
  render();
  var moreBtn=document.getElementById("moreBtn"),moreProjects=document.getElementById("moreProjects");
  moreBtn.addEventListener("click",function(){
    var open=moreProjects.hidden;
    moreProjects.hidden=!open;
    if(open){requestAnimationFrame(function(){moreProjects.classList.add("show")})}
    else{moreProjects.classList.remove("show")}
    moreBtn.setAttribute("aria-expanded",open?"true":"false");
    moreBtn.firstChild.textContent=open?"Ver menos projetos ":"Ver mais projetos ";
  });
  var burger=document.getElementById("burger"),menu=document.getElementById("menu");
  burger.addEventListener("click",function(){
    var open=menu.classList.toggle("open");
    burger.setAttribute("aria-expanded",open?"true":"false");
    burger.textContent=open?"✕":"☰";
  });
  menu.addEventListener("click",function(e){
    if(e.target.tagName==="A"){menu.classList.remove("open");burger.textContent="☰";burger.setAttribute("aria-expanded","false")}
  });
  var track=document.getElementById("marquee");
  track.innerHTML+=track.innerHTML;
  document.getElementById("year").textContent=new Date().getFullYear();
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}});
    },{threshold:.12});
    document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
  }else{
    document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in")});
  }
})();
