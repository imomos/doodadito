(function(){
  var els=document.querySelectorAll('.card,.soon,.custom-inner');
  if(!('IntersectionObserver' in window)){return;}
  els.forEach(function(e){e.classList.add('reveal');});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:0.12});
  els.forEach(function(e){io.observe(e);});
})();
