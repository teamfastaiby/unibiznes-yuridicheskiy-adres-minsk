(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$(".bg"), nav=$(".nav");
  if(bg&&nav){bg.addEventListener("click",function(){nav.classList.toggle("open")});
    $$(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});}

  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},
      {rootMargin:"0px 0px -8% 0px",threshold:.05});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  $$(".fq__q").forEach(function(b){
    b.addEventListener("click",function(){
      var box=b.parentNode, a=$(".fq__a",box), open=box.classList.toggle("on");
      a.style.maxHeight=open?(a.scrollHeight+"px"):"0px";
      b.setAttribute("aria-expanded",open?"true":"false");
    });
  });

  /* документы пакета */
  var DOCS=[
    ["Договор субаренды","Договор субаренды помещения с правом использовать адрес как юридический. Официальное оформление с письменного согласия собственника помещения.","Договор\nсубаренды"],
    ["Гарантийное письмо","Гарантийное письмо для регистрации компании и для банка: подтверждает, что адрес предоставлен и действует.","Гарантийное\nписьмо"],
    ["Согласие собственника","Копия договора аренды с письменным согласием собственника помещения — то, что обычно просят при регистрации и смене адреса.","Согласие\nсобственника"],
    ["Акт приёма-передачи","Акт приёма-передачи помещения: фиксирует, что место предоставлено.","Акт\nприёма-передачи"],
    ["Почтовое обслуживание","Приём корреспонденции в день доставки, уведомление и отправка сканов в мессенджер или на e-mail.","Почта\nи сканы"],
    ["Хранение документов","Место для хранения учредительных документов и книги замечаний и предложений.","Хранение\nдокументов"]
  ];
  var dtabs=$$(".dtab"), dTitle=$("#docTitle"), dMeta=$("#docMeta"), dText=$("#docText"), stamp=$(".stamp");
  function setDoc(i){
    dtabs.forEach(function(b,k){
      b.classList.toggle("on",k===i);
      b.setAttribute("aria-selected",k===i?"true":"false");
    });
    if(dTitle) dTitle.textContent=DOCS[i][0];
    if(dMeta) dMeta.textContent="пакет документов";
    if(dText) dText.textContent=DOCS[i][1];
    if(stamp){
      stamp.classList.remove("on");
      stamp.innerHTML=DOCS[i][2].replace("\n","<br>")+"<br>УНИБИЗНЕС";
      setTimeout(function(){stamp.classList.add("on")},120);
    }
  }
  dtabs.forEach(function(b,i){ b.addEventListener("click",function(){setDoc(i)}); });
  if(dtabs.length) setDoc(0);

  /* срок оплаты */
  var TERMS=[{m:1,label:"1 месяц",price:140,total:140},
             {m:6,label:"6 месяцев",price:90,total:540},
             {m:12,label:"12 месяцев",price:90,total:1080}];
  var tb=$$(".term__sw button"), tBig=$("#termPrice"), tSub=$("#termSub"), tSave=$("#termSave");
  function setTerm(i){
    tb.forEach(function(b,k){b.classList.toggle("on",k===i);b.setAttribute("aria-pressed",k===i?"true":"false")});
    var t=TERMS[i];
    if(tBig) tBig.innerHTML="от "+t.price+" <small>BYN / мес</small>";
    if(tSub) tSub.textContent="За "+t.label.toLowerCase()+" — от "+t.total+" BYN. Коммунальные и почтовые расходы включены.";
    if(tSave) tSave.textContent = i===0 ? "Помесячная оплата" : "Выгода до "+((140-t.price)*t.m)+" BYN за срок";
  }
  tb.forEach(function(b,i){b.addEventListener("click",function(){setTerm(i)})});
  if(tb.length) setTerm(0);
})();
