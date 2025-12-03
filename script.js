// === CONFIG: replace placeholders ===
// Put your WhatsApp number here in international format WITHOUT '+' or dashes, e.g., 923001234567
const WHATSAPP_NUMBER = '923341024347'; // Kashif Ahmed's WhatsApp

// Optional: your public profile links (replace later)
const GITHUB_URL = 'https://github.com/Kashif-ahmed64';
const LINKEDIN_URL = '#';
const EMAIL = 'replace_this_email@example.com';

// Project data
const PROJECTS = {
  'skill-link': {
    title: 'Skill Link Mobile App',
    subtitle: 'Mobile Marketplace for Skilled Professionals',
    tech: ['Kotlin', 'Firebase', 'Google Maps API', 'Location Services', 'Android SDK'],
    description: `A mobile-first marketplace app that bridges the gap between skilled workers and service seekers. The app enables users to find, book, and review professionals based on location, service type, availability, and ratings.`,
    problem: 'In many towns and cities, skilled workers remain underutilized due to lack of visibility and reach. On the other hand, individuals often struggle to find reliable, verified, and available professionals for day-to-day tasks.',
    objective: 'To develop a mobile-first marketplace (app) where service seekers can easily find, book, and review skilled professionals based on location, service type, availability, and user ratings.',
    features: [
      'Real-time location-based service discovery',
      'Professional verification and rating system',
      'In-app booking and payment integration',
      'Push notifications for booking updates',
      'Review and feedback system',
      'Service category filtering',
      'Professional profile management',
      'Availability scheduling'
    ],
    images: ['assets/sample-1.png', 'assets/sample-2.png', 'assets/sample-3.png']
  },
  'dialmind': {
    title: 'DialMind Emergency AI Assistant',
    subtitle: 'AI-Powered Emergency Response System',
    tech: ['Python', 'Speech-to-Text', 'AI/ML', 'GSM API', 'Web Interface', 'DTMF'],
    description: `DialMind is an AI-powered emergency call assistant developed to streamline emergency detection, classification, and dispatch coordination, particularly within linguistically diverse and resource-constrained regions like Pakistan.`,
    problem: 'Emergency response systems often struggle with language barriers, manual classification delays, and inefficient dispatch coordination in diverse regions.',
    objective: 'To develop an AI-powered system that can automatically detect, classify, and coordinate emergency responses through voice-based interactions and automated dispatch.',
    features: [
      'Voice-based emergency reporting',
      'AI-powered emergency classification (Medical, Police, Fire, Multi-departmental)',
      'Automatic information extraction from voice input',
      'Automated call routing to appropriate departments',
      'DTMF-based availability confirmation',
      'SMS notification system for emergency details',
      'Multi-language support for diverse regions',
      'Real-time emergency tracking'
    ],
    images: ['assets/sample-2.png', 'assets/sample-1.png', 'assets/sample-3.png']
  },
  'get-it-done': {
    title: 'Get It Done Landing Page',
    subtitle: 'Professional FYP Services Website',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Responsive Design'],
    description: `A professional landing page for FYP assistance services targeting Sukkur IBA University students. Features comprehensive service information, pricing packages, and seamless WhatsApp integration for lead generation.`,
    problem: 'Students need a professional platform to learn about FYP assistance services, understand pricing, and easily contact service providers.',
    objective: 'To create an engaging, professional landing page that showcases FYP services, pricing, and facilitates easy communication with potential clients.',
    features: [
      'Responsive design for all devices',
      'Interactive project brief form with validation',
      'WhatsApp integration for lead generation',
      'Currency toggle (PKR/USD)',
      'Project showcase with detailed modals',
      'Professional service packages',
      'FAQ section for common questions',
      'Mobile-optimized navigation'
    ],
    images: ['assets/sample-3.png', 'assets/sample-1.png', 'assets/sample-2.png']
  },
  'portfolio': {
    title: 'Personal Portfolio',
    subtitle: 'Professional Developer Portfolio',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    description: `A modern, responsive portfolio website showcasing professional skills, projects, and experience. Built with React and TypeScript for optimal performance and maintainability.`,
    problem: 'Developers need a professional online presence to showcase their work and attract opportunities.',
    objective: 'To create a modern, interactive portfolio that effectively presents skills, projects, and professional experience.',
    features: [
      'Responsive design with modern animations',
      'Interactive project showcase',
      'Skills and experience sections',
      'Contact form integration',
      'Dark/light mode toggle',
      'Performance optimized',
      'SEO friendly',
      'Cross-browser compatibility'
    ],
    images: ['assets/sample-1.png', 'assets/sample-2.png', 'assets/sample-3.png']
  },
  'task-manager': {
    title: 'Task Management App',
    subtitle: 'Productivity and Organization Tool',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
    description: `A comprehensive task management application that helps users organize, prioritize, and track their daily tasks and projects with an intuitive interface.`,
    problem: 'People struggle to organize and track their tasks effectively, leading to missed deadlines and reduced productivity.',
    objective: 'To develop a user-friendly task management system that improves productivity and organization.',
    features: [
      'Task creation and editing',
      'Priority levels and categories',
      'Due date management',
      'Progress tracking',
      'Local data persistence',
      'Search and filter functionality',
      'Responsive design',
      'Drag and drop interface'
    ],
    images: ['assets/sample-2.png', 'assets/sample-1.png', 'assets/sample-3.png']
  }
};

// Build WhatsApp deep links
function buildWaLink(presetText='') {
  const msg = encodeURIComponent(presetText);
  return `https://wa.me/${WHATSAPP_NUMBER}${msg ? `?text=${msg}` : ''}`;
}

// Slider functionality
function wireSliders() {
  // Project slider
  const projectSlider = document.querySelector('.projects-slider');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (projectSlider && prevBtn && nextBtn) {
    let currentIndex = 0;
    const cardWidth = 320; // Approximate card width including gap
    const maxIndex = Math.max(0, projectSlider.children.length - 3); // Show 3 cards at a time
    
    function updateSlider() {
      const translateX = -currentIndex * cardWidth;
      projectSlider.style.transform = `translateX(${translateX}px)`;
      
      // Update button states
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;
      
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    }
    
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });
    
    nextBtn.addEventListener('click', () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      }
    });
    
    // Initialize slider
    updateSlider();
    
    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    projectSlider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });
    
    projectSlider.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0 && currentIndex < maxIndex) {
          // Swipe left - next
          currentIndex++;
          updateSlider();
        } else if (diff < 0 && currentIndex > 0) {
          // Swipe right - previous
          currentIndex--;
          updateSlider();
        }
      }
    });
  }
  
  // Review slider (auto-scroll)
  const reviewSlider = document.querySelector('.reviews-slider');
  if (reviewSlider) {
    let reviewIndex = 0;
    const reviewCards = reviewSlider.children;
    const reviewCardWidth = 400; // Approximate card width
    
    function autoScrollReviews() {
      reviewIndex = (reviewIndex + 1) % Math.max(1, reviewCards.length - 2);
      const translateX = -reviewIndex * reviewCardWidth;
      reviewSlider.style.transform = `translateX(${translateX}px)`;
    }
    
    // Auto-scroll every 5 seconds
    setInterval(autoScrollReviews, 5000);
  }
}

// Project modal functionality
function wireProjectModal() {
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const closeModal = document.getElementById('closeModal');
  const projectCards = document.querySelectorAll('.proj-card');

  function openModal(projectId) {
    const project = PROJECTS[projectId];
    if (!project) return;

    modalTitle.textContent = project.title;
    
    modalContent.innerHTML = `
      <div class="space-y-6">
        <div>
          <h3 class="text-lg font-semibold text-slate-600 mb-2">${project.subtitle}</h3>
          <p class="text-slate-700 leading-relaxed">${project.description}</p>
        </div>

        <div>
          <h4 class="font-semibold text-lg mb-3">Problem Statement</h4>
          <p class="text-slate-700 bg-slate-50 p-4 rounded-lg border-l-4 border-brand-500">${project.problem}</p>
        </div>

        <div>
          <h4 class="font-semibold text-lg mb-3">Objective</h4>
          <p class="text-slate-700 bg-slate-50 p-4 rounded-lg border-l-4 border-brand-500">${project.objective}</p>
        </div>

        <div>
          <h4 class="font-semibold text-lg mb-3">Technology Stack</h4>
          <div class="tech-stack">
            ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
        </div>

        <div>
          <h4 class="font-semibold text-lg mb-3">Key Features</h4>
          <ul class="feature-list">
            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-lg mb-3">Project Gallery</h4>
          <div class="project-gallery">
            ${project.images.map(img => `
              <img src="${img}" alt="Project screenshot" class="w-full h-48 object-cover">
            `).join('')}
          </div>
        </div>

        <div class="flex gap-3 pt-4">
          <a href="${buildWaLink(`Hi! I'm interested in learning more about your ${project.title} project. Can you share more details?`)}" 
             target="_blank" 
             class="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-xl transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.37 0 .02 5.37.02 12.01c0 2.12.55 4.17 1.6 5.98L0 24l6.2-1.6a12 12 0 0 0 5.8 1.48h.01c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.49-8.4ZM12 21.33h-.01a9.34 9.34 0 0 1-4.77-1.31l-.34-.2-3.68.95.98-3.58-.22-.37a9.32 9.32 0 1 1 8.04 4.51Zm5.36-7.03c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.63.14-.18.29-.72.94-.88 1.13-.16.19-.33.22-.62.07-.29-.14-1.24-.46-2.37-1.47-.87-.77-1.45-1.72-1.62-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.43-.5.14-.17.18-.29.27-.48.09-.19.05-.36-.02-.5-.07-.14-.63-1.52-.87-2.08-.23-.55-.47-.47-.63-.47h-.54c-.17 0-.45.06-.68.34-.23.29-.9.87-.9 2.13s.92 2.47 1.05 2.64c.13.17 1.82 2.79 4.41 3.91.62.27 1.1.43 1.48.55.62.2 1.18.17 1.63.1.5-.07 1.53-.62 1.75-1.23.22-.6.22-1.12.15-1.23-.06-.1-.26-.17-.56-.31Z"/>
            </svg>
            Ask About This Project
          </a>
          <a href="${GITHUB_URL}" 
             target="_blank" 
             class="inline-flex items-center gap-2 border border-slate-200 hover:bg-slate-50 px-6 py-3 rounded-xl transition">
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View GitHub
          </a>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeModalHandler() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  }

  // Event listeners
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      openModal(projectId);
    });
  });

  closeModal.addEventListener('click', closeModalHandler);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModalHandler();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModalHandler();
    }
  });
}

// Form validation and submission
function wireProjectBriefForm() {
  const form = document.getElementById('briefForm');
  const waButton = document.getElementById('waFromBrief');
  const resetButton = form.querySelector('button[type="reset"]');
  
  // Form fields
  const fields = {
    name: document.getElementById('name'),
    dept: document.getElementById('dept'),
    uni: document.getElementById('uni'),
    pkg: document.getElementById('pkg'),
    idea: document.getElementById('idea')
  };

  // Validation function
  function validateForm() {
    let isValid = true;
    const errors = {};

    // Clear previous error states
    Object.values(fields).forEach(field => {
      field.classList.remove('error');
      const errorMsg = field.parentNode.querySelector('.error-message');
      if (errorMsg) errorMsg.remove();
    });

    // Validate required fields
    if (!fields.name.value.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    }

    if (!fields.dept.value.trim()) {
      errors.dept = 'Department is required';
      isValid = false;
    }

    if (!fields.uni.value.trim()) {
      errors.uni = 'University is required';
      isValid = false;
    }

    if (!fields.idea.value.trim()) {
      errors.idea = 'Project idea is required';
      isValid = false;
    } else if (fields.idea.value.trim().length < 10) {
      errors.idea = 'Please provide more details about your project idea (at least 10 characters)';
      isValid = false;
    }

    // Show errors
    Object.keys(errors).forEach(fieldName => {
      const field = fields[fieldName];
      field.classList.add('error');
      
      const errorDiv = document.createElement('div');
      errorDiv.className = 'error-message';
      errorDiv.textContent = errors[fieldName];
      errorDiv.style.cssText = 'color: #dc2626; font-size: 0.75rem; margin-top: 0.25rem;';
      
      field.parentNode.appendChild(errorDiv);
    });

    return isValid;
  }

  // Enhanced WhatsApp submission
  function submitToWhatsApp() {
    if (!validateForm()) {
      // Show error feedback
      waButton.textContent = 'Please fix errors above';
      waButton.classList.add('error-state');
      setTimeout(() => {
        waButton.textContent = 'Send Project Brief';
        waButton.classList.remove('error-state');
      }, 2000);
      return;
    }

    // Show loading state
    const originalText = waButton.textContent;
    waButton.textContent = 'Opening WhatsApp...';
    waButton.disabled = true;

    // Prepare message
    const name = fields.name.value.trim();
    const dept = fields.dept.value.trim();
    const uni = fields.uni.value.trim();
    const pkg = fields.pkg.value;
    const idea = fields.idea.value.trim();
    
    const preset = `Assalam-o-Alaikum! 👋

I'm interested in FYP assistance services.

📋 *Project Brief:*
• Name: ${name}
• Department: ${dept}
• University: ${uni}
• Selected Package: ${pkg}

💡 *Project Idea:*
${idea}

Please let me know the next steps and timeline. Thank you!`;

    // Open WhatsApp
    const waLink = buildWaLink(preset);
    window.open(waLink, '_blank');

    // Reset button state after a delay
    setTimeout(() => {
      waButton.textContent = originalText;
      waButton.disabled = false;
      
      // Show success feedback
      showSuccessMessage();
    }, 1000);
  }

  // Success message
  function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
      <div style="background: #dcfce7; border: 1px solid #22c55e; border-radius: 12px; padding: 12px; margin-top: 12px; display: flex; align-items: center; gap: 8px;">
        <svg style="width: 16px; height: 16px; color: #22c55e;" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
        <span style="color: #166534; font-size: 0.875rem; font-weight: 500;">
          WhatsApp opened! Please send the message to start your project.
        </span>
      </div>
    `;
    
    form.appendChild(successDiv);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
      if (successDiv.parentNode) {
        successDiv.remove();
      }
    }, 5000);
  }

  // Event listeners
  waButton.addEventListener('click', submitToWhatsApp);
  
  // Real-time validation on input
  Object.values(fields).forEach(field => {
    field.addEventListener('blur', validateForm);
    field.addEventListener('input', () => {
      // Remove error state when user starts typing
      if (field.classList.contains('error')) {
        field.classList.remove('error');
        const errorMsg = field.parentNode.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
      }
    });
  });

  // Reset form
  resetButton.addEventListener('click', () => {
    setTimeout(() => {
      // Clear any error states after reset
      Object.values(fields).forEach(field => {
        field.classList.remove('error');
        const errorMsg = field.parentNode.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
      });
      
      // Remove success message if present
      const successMsg = form.querySelector('.success-message');
      if (successMsg) successMsg.remove();
    }, 100);
  });

  // Enter key submission
  form.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      submitToWhatsApp();
    }
  });
}

// Wire all WhatsApp anchors (removed header-wa)
function wireWhatsAppAnchors() {
  const ids = ['cta-wa','contact-wa','footer-wa','float-wa'];
  ids.forEach(id => {
    const el = document.getElementById(id) || document.querySelector(`#${id}`);
    if(!el) return;
    el.setAttribute('href', buildWaLink());
    el.setAttribute('target','_blank');
  });
}

// Price currency toggle
function wireCurrencyToggle() {
  const select = document.getElementById('currency');
  const values = document.querySelectorAll('.price-value');
  function update() {
    const cur = select.value;
    values.forEach(v => {
      const pkr = v.getAttribute('data-pkr');
      const usd = v.getAttribute('data-usd');
      v.textContent = cur==='USD' ? `$ ${usd}` : `Rs. ${pkr}`;
    });
  }
  select.addEventListener('change', update);
  update();
}

// Mobile menu
function wireMobileMenu() {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mobileNav');
  btn?.addEventListener('click', () => {
    nav.classList.toggle('hidden');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  wireWhatsAppAnchors();
  wireProjectBriefForm();
  wireProjectModal();
  wireSliders();
  wireCurrencyToggle();
  wireMobileMenu();
});
