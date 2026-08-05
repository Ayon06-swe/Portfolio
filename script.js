(function(){
    var avatarBtn = document.getElementById('avatarBtn');
    var pop = document.getElementById('contactPop');

    function closePop(){
      pop.classList.remove('open');
      avatarBtn.setAttribute('aria-expanded','false');
    }
    function togglePop(e){
      e.stopPropagation();
      var isOpen = pop.classList.toggle('open');
      avatarBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    avatarBtn.addEventListener('click', togglePop);
    document.addEventListener('click', function(e){
      if(!pop.contains(e.target) && e.target !== avatarBtn){ closePop(); }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ closePop(); }
    });

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.tabnav'));
    var sections = navLinks.map(function(a){
      return document.querySelector(a.getAttribute('href'));
    });

    function setActive(id){
      navLinks.forEach(function(a){
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }

    if('IntersectionObserver' in window){
      var navObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){ setActive(entry.target.id); }
        });
      }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
      sections.forEach(function(s){ if(s) navObserver.observe(s); });

      var fadeEls = document.querySelectorAll('.fade');
      var fadeObserver = new IntersectionObserver(function(entries, obs){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            entry.target.classList.add('in');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      fadeEls.forEach(function(el){ fadeObserver.observe(el); });
    } else {
      document.querySelectorAll('.fade').forEach(function(el){ el.classList.add('in'); });
    }

    navLinks.forEach(function(a){
      a.addEventListener('click', function(e){
        var target = document.querySelector(a.getAttribute('href'));
        if(target){
          e.preventDefault();
          var top = target.getBoundingClientRect().top + window.pageYOffset - 58;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  })();