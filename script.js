// Wait for DOM layout to load
document.addEventListener("DOMContentLoaded", () => {
  
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // trigger when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add visible class to trigger CSS transitions/animations
        entry.target.classList.add('visible');
        
        // Unobserve after animating once to improve performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select all elements that need animation
  const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .stagger-item');
  animatedElements.forEach(el => observer.observe(el));

  // Add subtle mouse move effect to cards
  const glassPanels = document.querySelectorAll('.glass-panel');
  glassPanels.forEach(panel => {
    panel.addEventListener('mousemove', (e) => {
      const rect = panel.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element.
      const y = e.clientY - rect.top;  // y position within the element.
      
      // Calculate rotation based on mouse position
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5; // Max 5 deg rotation
      const rotateY = ((x - centerX) / centerX) * 5;
      
      panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    panel.addEventListener('mouseleave', () => {
      // Reset transform when mouse leaves
      panel.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
      panel.style.transition = 'transform 0.5s ease';
      
      // Remove inline transition after animation completes
      setTimeout(() => {
        panel.style.transition = '';
      }, 500);
    });
  });

  // --- Form Validation Logic ---
  
  // Login Form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Prevent default form submission
      
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      
      const emailError = document.getElementById('emailError');
      const passwordError = document.getElementById('passwordError');
      const loginMsg = document.getElementById('loginMsg');
      
      // Reset previous error messages
      emailError.textContent = '';
      passwordError.textContent = '';
      loginMsg.innerHTML = '';
      
      let isValid = true;
      
      // Validate Email
      if (!email) {
        emailError.textContent = 'Email address is required.';
        isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
      }
      
      // Validate Password
      if (!password) {
        passwordError.textContent = 'Password is required.';
        isValid = false;
      }
      
      // Handle Success or Failure
      if (isValid) {
        // Simulate a successful login 
        loginMsg.innerHTML = '<div class="success-msg">Login successful! Redirecting to dashboard...</div>';
        setTimeout(() => {
          // Redirect to the home page (you can change this to a dashboard page)
          window.location.href = 'Index.html';
        }, 1500);
      } else {
        loginMsg.innerHTML = '<div class="error-msg">Please fix the highlighted errors before continuing.</div>';
      }
    });
  }

  // Signup Form
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Prevent default form submission
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();
      
      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const passwordError = document.getElementById('passwordError');
      const confirmPasswordError = document.getElementById('confirmPasswordError');
      const signupMsg = document.getElementById('signupMsg');
      
      // Reset previous error messages
      nameError.textContent = '';
      emailError.textContent = '';
      passwordError.textContent = '';
      confirmPasswordError.textContent = '';
      signupMsg.innerHTML = '';
      
      let isValid = true;
      
      // Validate Name
      if (!name) {
        nameError.textContent = 'Full name is required.';
        isValid = false;
      }
      
      // Validate Email
      if (!email) {
        emailError.textContent = 'Email address is required.';
        isValid = false;
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
      }
      
      // Validate Password
      if (!password) {
        passwordError.textContent = 'Password is required.';
        isValid = false;
      } else if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters.';
        isValid = false;
      }
      
      // Validate Confirm Password
      if (password !== confirmPassword) {
        confirmPasswordError.textContent = 'Passwords do not match.';
        isValid = false;
      }
      
      // Handle Success or Failure
      if (isValid) {
        // Simulate a successful registration
        signupMsg.innerHTML = '<div class="success-msg">Account created successfully! Redirecting to login...</div>';
        
        // Disable the button to prevent multiple submissions
        const submitBtn = signupForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
          // Redirect to login page
          window.location.href = 'login.html';
        }, 2000);
      } else {
        signupMsg.innerHTML = '<div class="error-msg">Please fix the highlighted errors before continuing.</div>';
      }
    });
  }

});
