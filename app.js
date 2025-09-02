
// document.addEventListener('DOMContentLoaded', function() {

//     // --- 1. Password Visibility Toggle ---
//     const togglePassword = document.getElementById('togglePassword');
//     if (togglePassword) {
//         togglePassword.addEventListener('click', function () {
//             const passwordInput = document.getElementById('password');
//             const icon = this.querySelector('i');

//             // Toggle the type attribute
//             const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
//             passwordInput.setAttribute('type', type);
            
//             // Toggle the eye icon
//             icon.classList.toggle('fa-eye');
//             icon.classList.toggle('fa-eye-slash');
//         });
//     }

//     const planningCarouselElement = document.querySelector('#planningCarousel');
//     if (planningCarouselElement) {
//         const planningCarousel = new bootstrap.Carousel(planningCarouselElement, {
//             interval: 5000, // Time to wait before automatically sliding (in milliseconds)
//             wrap: true,     // Whether the carousel should cycle continuously or stop at the end
//             pause: 'hover'  // Pauses the cycling of the carousel on mouseenter and resumes on mouseleave
//         });
//     }

// });```



  document.addEventListener('DOMContentLoaded', function() {
            console.log('🚀 Zoho Backstage Website Loaded');

            // --- 1. Enhanced Password Visibility Toggle ---
            const togglePassword = document.getElementById('togglePassword');
            const passwordInput = document.getElementById('password');
            
            if (togglePassword && passwordInput) {
                togglePassword.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const icon = this.querySelector('i');
                    const isPassword = passwordInput.getAttribute('type') === 'password';
                    
                    // Toggle password visibility
                    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
                    
                    // Toggle icon with smooth animation
                    icon.style.transform = 'scale(0.8)';
                    
                    setTimeout(() => {
                        icon.classList.toggle('fa-eye');
                        icon.classList.toggle('fa-eye-slash');
                        icon.style.transform = 'scale(1)';
                    }, 100);
                    
                    // Update aria-label for accessibility
                    this.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
                });
            }

            // --- 2. Enhanced Form Validation & Submission ---
            const signupForm = document.getElementById('signupForm');
            const signupBtn = document.getElementById('signupBtn');
            
            if (signupForm && signupBtn) {
                // Real-time validation feedback
                const inputs = signupForm.querySelectorAll('input[required]');
                
                inputs.forEach(input => {
                    input.addEventListener('blur', function() {
                        validateField(this);
                    });
                    
                    input.addEventListener('input', function() {
                        if (this.classList.contains('is-invalid')) {
                            validateField(this);
                        }
                    });
                });
                
                // Form submission with loading state
                signupForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Validate all fields
                    let isValid = true;
                    inputs.forEach(input => {
                        if (!validateField(input)) {
                            isValid = false;
                        }
                    });
                    
                    if (isValid) {
                        // Show loading state
                        const btnText = signupBtn.querySelector('.btn-text');
                        const btnLoader = signupBtn.querySelector('.btn-loader');
                        
                        btnText.classList.add('d-none');
                        btnLoader.classList.remove('d-none');
                        signupBtn.disabled = true;
                        
                        // Simulate API call
                        setTimeout(() => {
                            showSuccessMessage();
                            resetForm();
                        }, 2000);
                    }
                });
            }
            
            // --- 3. Enhanced Carousel with Better UX ---
            const planningCarouselElement = document.querySelector('#planningCarousel');
            let planningCarousel;
            
            if (planningCarouselElement) {
                planningCarousel = new bootstrap.Carousel(planningCarouselElement, {
                    interval: 6000,
                    wrap: true,
                    pause: 'hover',
                    touch: true
                });
                
                // Add keyboard navigation
                document.addEventListener('keydown', function(e) {
                    if (e.key === 'ArrowLeft') {
                        planningCarousel.prev();
                    } else if (e.key === 'ArrowRight') {
                        planningCarousel.next();
                    }
                });
                
                // Add slide change animation effects
                planningCarouselElement.addEventListener('slide.bs.carousel', function(e) {
                    const activeSlide = e.relatedTarget;
                    const textElements = activeSlide.querySelectorAll('.text-content');
                    
                    textElements.forEach((element, index) => {
                        element.style.opacity = '0';
                        element.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            element.style.transition = 'all 0.6s ease';
                            element.style.opacity = '1';
                            element.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                });
            }

            // --- 4. Smooth Scrolling for Navigation Links ---
            const navLinks = document.querySelectorAll('a[href^="#"]');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    if (href !== '#' && href.length > 1) {
                        e.preventDefault();
                        const target = document.querySelector(href);
                        if (target) {
                            target.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        }
                    }
                });
            });

            // --- 5. Intersection Observer for Animations ---
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe event cards for scroll animations
            const eventCards = document.querySelectorAll('.event-card');
            eventCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });

            // --- 6. Enhanced Floating Demo Button ---
            const floatDemoBtn = document.querySelector('.float-demo-btn');
            if (floatDemoBtn) {
                floatDemoBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    // Add ripple effect
                    createRippleEffect(e, this);
                    
                    // Simulate demo request
                    setTimeout(() => {
                        showNotification('Demo request sent! We\'ll contact you soon.', 'success');
                    }, 300);
                });
            }

            // --- 7. Performance Optimizations ---
            // Lazy load images
            const images = document.querySelectorAll('img[data-src]');
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));

            // --- Utility Functions ---
            function validateField(field) {
                const value = field.value.trim();
                let isValid = true;
                let errorMessage = '';

                // Remove existing validation classes
                field.classList.remove('is-valid', 'is-invalid');

                // Basic required field validation
                if (field.hasAttribute('required') && !value) {
                    isValid = false;
                    errorMessage = 'This field is required';
                } else if (field.type === 'email' && value) {
                    // Email validation
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid email address';
                    }
                } else if (field.type === 'tel' && value) {
                    // Phone validation (basic)
                    const phoneRegex = /^[0-9]{10}$/;
                    if (!phoneRegex.test(value.replace(/\s+/g, ''))) {
                        isValid = false;
                        errorMessage = 'Please enter a valid 10-digit phone number';
                    }
                } else if (field.type === 'password' && value) {
                    // Password strength validation
                    if (value.length < 8) {
                        isValid = false;
                        errorMessage = 'Password must be at least 8 characters long';
                    }
                }

                // Apply validation styling
                field.classList.add(isValid ? 'is-valid' : 'is-invalid');
                
                // Show/hide error message
                let errorDiv = field.parentNode.querySelector('.invalid-feedback');
                if (!isValid) {
                    if (!errorDiv) {
                        errorDiv = document.createElement('div');
                        errorDiv.className = 'invalid-feedback';
                        field.parentNode.appendChild(errorDiv);
                    }
                    errorDiv.textContent = errorMessage;
                } else if (errorDiv) {
                    errorDiv.remove();
                }

                return isValid;
            }

            function showSuccessMessage() {
                const formContainer = document.querySelector('.form-container');
                const successHtml = `
                    <div class="text-center py-4">
                        <i class="fas fa-check-circle text-success" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                        <h3 class="text-success">Welcome to Zoho Backstage!</h3>
                        <p class="text-muted">Your account has been created successfully. Check your email for next steps.</p>
                        <button class="btn btn-primary mt-3" onclick="resetForm()">Create Another Account</button>
                    </div>
                `;
                formContainer.innerHTML = successHtml;
            }

            function resetForm() {
                const formContainer = document.querySelector('.form-container');
                location.reload(); // Simple reset - in production, you'd rebuild the form
            }

            function createRippleEffect(event, element) {
                const rect = element.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = event.clientX - rect.left - size / 2;
                const y = event.clientY - rect.top - size / 2;
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                element.style.position = 'relative';
                element.style.overflow = 'hidden';
                element.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            }

            function showNotification(message, type = 'info') {
                const notification = document.createElement('div');
                notification.className = `alert alert-${type} position-fixed`;
                notification.style.cssText = `
                    top: 20px;
                    right: 20px;
                    z-index: 9999;
                    min-width: 300px;
                    animation: slideInRight 0.3s ease;
                `;
                notification.innerHTML = `
                    ${message}
                    <button type="button" class="btn-close" aria-label="Close"></button>
                `;
                
                document.body.appendChild(notification);
                
                // Auto remove after 5 seconds
                setTimeout(() => {
                    notification.style.animation = 'slideOutRight 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }, 5000);
                
                // Manual close
                notification.querySelector('.btn-close').addEventListener('click', () => {
                    notification.style.animation = 'slideOutRight 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                });
            }

            // --- 8. Performance Monitoring ---
            // Simple performance tracking
            window.addEventListener('load', function() {
                const loadTime = performance.now();
                console.log(`⚡ Page loaded in ${Math.round(loadTime)}ms`);
                
                // Track Core Web Vitals if needed
                if ('web-vitals' in window) {
                    // Would integrate with web-vitals library in production
                }
            });
        });

        // --- CSS Animations (added via JavaScript for dynamic loading) ---
        // const style = document.createElement('style');
        // style.textContent = `
        //     @keyframes ripple {
        //         to {
        //             transform: scale(2);
        //             opacity: 0;
        //         }