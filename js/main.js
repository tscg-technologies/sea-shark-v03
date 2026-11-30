/**
 * ============================================================================
 * SEA SHARK IMPORT AND EXPORT PRIVATE LIMITED
 * Main Application Script (main.js)
 * Clean, modular Vanilla JavaScript for navigation, sticky header, WhatsApp
 * & Centralised Configuration
 * ============================================================================
 */

(function () {
  'use strict';

  // 1. Centralised Business Configuration (Easy to update for client)
  window.SEA_SHARK_CONFIG = {
    companyName: 'SEA SHARK IMPORT AND EXPORT PRIVATE LIMITED',
    tagline: 'International Trade & Air Cargo Transportation',
    phoneDisplay: '+91 90592 74422',
    phoneRaw: '+919059274422', // Dialable international digits
    whatsappNumber: '919059374422', // International format e.g. 919059374422
    whatsappDisplay: '+91 90593 74422',
    whatsappDefaultMessage: 'Hi Sea Shark, I would like to enquire about your services. Please share details.',
    email: 'info@seashark.example.com',
    address: 'H NO 57-314/1, Dattathreya Nagar, Quthbullapur, Telangana - 500054, India',
    workingHours: 'Monday - Saturday: 9:00 AM - 6:00 PM IST',
    socials: {
      linkedin: '#',
      twitter: '#'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMobileNav();
    initActiveNavLinks();
    initFloatingWhatsApp();
    initScrollReveal();
    initFaqAccordion();
    initCategoryFilters();
  });

  /**
   * Sticky Header Elevation on Scroll
   */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /**
   * Mobile Hamburger Menu
   */
  function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navDrawer = document.querySelector('.nav-menu-wrapper');
    if (!toggleBtn || !navDrawer) return;

    function toggleNav() {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', !isExpanded);
      toggleBtn.classList.toggle('is-active');
      navDrawer.classList.toggle('is-open');

      if (!isExpanded) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    toggleBtn.addEventListener('click', toggleNav);

    // Close when clicking a nav link
    const navLinks = navDrawer.querySelectorAll('.nav-link, .nav-actions .btn');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navDrawer.classList.contains('is-open')) {
          toggleNav();
        }
      });
    });

    // Close on window resize if resizing to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 992 && navDrawer.classList.contains('is-open')) {
        toggleNav();
      }
    });
  }

  /**
   * Set Active Navigation Link based on current page
   */
  function initActiveNavLinks() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Floating WhatsApp Action Button
   */
  function initFloatingWhatsApp() {
    const whatsappBtn = document.querySelector('.floating-whatsapp');
    if (!whatsappBtn) return;

    whatsappBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const cfg = window.SEA_SHARK_CONFIG;
      const encodedMsg = encodeURIComponent(cfg.whatsappDefaultMessage);
      const url = `https://wa.me/${cfg.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedMsg}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  /**
   * Scroll Reveal Animation using IntersectionObserver
   */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      }, {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
      });

      reveals.forEach(el => observer.observe(el));
    } else {
      // Fallback for older browsers
      reveals.forEach(el => el.classList.add('is-revealed'));
    }
  }

  /**
   * FAQ Accordion Interaction
   * Single-expanded accordion: opening one collapses others; clicking open question collapses it.
   */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
      item.addEventListener('toggle', function () {
        if (this.open) {
          faqItems.forEach(otherItem => {
            if (otherItem !== this && otherItem.open) {
              otherItem.removeAttribute('open');
            }
          });
        }
      });
    });
  }

  /**
   * Portfolio Category Filter Tabs
   * Handles filtering on products.html (portfolio-category-block)
   * and index.html (home products grid)
   */
  function initCategoryFilters() {
    // 1. Products Page Filter Buttons
    const productCategoryBtns = document.querySelectorAll('.category-filter-nav [data-filter]');
    const categoryBlocks = document.querySelectorAll('.portfolio-category-block');

    if (productCategoryBtns.length && categoryBlocks.length) {
      productCategoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
          const filter = this.getAttribute('data-filter');

          // Update active state
          productCategoryBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          this.classList.add('active');
          this.setAttribute('aria-selected', 'true');

          // Filter category blocks
          categoryBlocks.forEach(block => {
            const blockCat = block.getAttribute('data-category');
            if (filter === 'all' || blockCat === filter) {
              block.classList.remove('is-hidden');
              block.style.opacity = '0';
              setTimeout(() => {
                block.style.opacity = '1';
              }, 30);
            } else {
              block.classList.add('is-hidden');
            }
          });
        });
      });
    }

    // 2. Home Page Filter Buttons
    const homeFilterBtns = document.querySelectorAll('.category-filter-nav [data-home-filter]');
    const homeCards = document.querySelectorAll('#homeProductsGrid .product-card');

    if (homeFilterBtns.length && homeCards.length) {
      homeFilterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
          const filter = this.getAttribute('data-home-filter');

          // Update active button
          homeFilterBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          this.classList.add('active');
          this.setAttribute('aria-selected', 'true');

          // Filter product cards
          homeCards.forEach(card => {
            const cardCat = card.getAttribute('data-home-category');
            if (filter === 'all' || cardCat === filter) {
              card.classList.remove('is-hidden');
              card.style.opacity = '0';
              setTimeout(() => {
                card.style.opacity = '1';
              }, 30);
            } else {
              card.classList.add('is-hidden');
            }
          });
        });
      });
    }
  }

})();
