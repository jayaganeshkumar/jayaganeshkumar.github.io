/*!
    * Start Bootstrap - Creative v6.0.3 (https://startbootstrap.com/themes/creative)
    * Copyright 2013-2020 Start Bootstrap
    * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-creative/blob/master/LICENSE)
    */
    // Modern smooth scrolling, navbar behavior, and dark mode for Bootstrap 5

    document.addEventListener('DOMContentLoaded', () => {
      // Smooth scrolling for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          const targetId = this.getAttribute('href').slice(1);
          const target = document.getElementById(targetId);
          if (target) {
            e.preventDefault();
            window.scrollTo({
              top: target.offsetTop - 72,
              behavior: 'smooth'
            });
          }
        });
      });

      // Collapse responsive navbar when a link is clicked
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          const navbarCollapse = document.getElementById('navbarResponsive');
          if (navbarCollapse.classList.contains('show')) {
            new bootstrap.Collapse(navbarCollapse).hide();
          }
        });
      });

      // Navbar scroll effect
      const mainNav = document.getElementById('mainNav');
      const navbarCollapse = () => {
        if (window.scrollY > 100) {
          mainNav.classList.add('navbar-scrolled');
        } else {
          mainNav.classList.remove('navbar-scrolled');
        }
      };
      navbarCollapse();
      window.addEventListener('scroll', navbarCollapse);

      // Dark mode toggle
      const themeToggle = document.getElementById('theme-toggle');
      const html = document.documentElement;
      const icon = themeToggle.querySelector('i');

      // Check for saved theme preference or default to system preference
      const savedTheme = localStorage.getItem('theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      const currentTheme = savedTheme ? savedTheme : (systemDark ? 'dark' : 'light');

      if (currentTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        html.removeAttribute('data-theme');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }

      themeToggle.addEventListener('click', () => {
        const theme = html.getAttribute('data-theme');
        if (theme === 'dark') {
          html.removeAttribute('data-theme');
          localStorage.setItem('theme', 'light');
          icon.classList.remove('fa-sun');
          icon.classList.add('fa-moon');
        } else {
          html.setAttribute('data-theme', 'dark');
          localStorage.setItem('theme', 'dark');
          icon.classList.remove('fa-moon');
          icon.classList.add('fa-sun');
        }
      });

      // Intersection Observer for animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0s';
            entry.target.style.animationPlayState = 'running';
          }
        });
      }, observerOptions);

      // Observe page sections for animations
      document.querySelectorAll('.page-section').forEach(section => {
        observer.observe(section);
      });

      // Typing effect for hero text
      const heroText = document.querySelector('.masthead p');
      if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        let i = 0;
        const typeWriter = () => {
          if (i < text.length) {
            heroText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
          }
        };
        setTimeout(typeWriter, 1000);
      }
    });
