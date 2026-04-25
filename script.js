/* =============================================
   SENTRY-INSPIRED DESIGN SYSTEM SCRIPTS
   Engineer Learning Hub
   ============================================= */

// Mobile Menu Toggle && Initialization
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Toggle
    const hamburgerBtns = document.querySelectorAll('.navbar__hamburger');
    
    hamburgerBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mobileMenuId = btn.id.replace('hamburger', 'mobile-menu').replace('hamburger-btn', 'mobile-menu');
        const menu = document.getElementById(mobileMenuId) || document.querySelector('.mobile-menu');
        
        if (menu) {
          menu.classList.toggle('open');
          
          // Animate hamburger to X
          const spans = btn.querySelectorAll('span');
          if (menu.classList.contains('open')) {
            spans[0].style.transform = 'translateY(7px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
          } else {
            spans[0].style.transform = 'translateY(0) rotate(0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'translateY(0) rotate(0)';
          }
        }
      });
    });

    // 2. Auto-close mobile menu on link click
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.mobile-menu.open').forEach(menu => {
                menu.classList.remove('open');
                // Reset corresponding hamburger button
                const btnId = menu.id.replace('mobile-menu', 'hamburger').replace('mobile-menu', 'hamburger-btn');
                const btn = document.getElementById(btnId) || document.querySelector('.navbar__hamburger');
                if (btn) {
                    const spans = btn.querySelectorAll('span');
                    spans[0].style.transform = 'translateY(0) rotate(0)';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'translateY(0) rotate(0)';
                }
            });
        });
    });

    // 3. Initialize Progress Tracking (Local Storage)
    const checkboxes = document.querySelectorAll('.progress-check');
    if (checkboxes.length > 0) {
        const completedLessons = JSON.parse(localStorage.getItem('engHubProgress')) || [];
        
        checkboxes.forEach(cb => {
            const lessonId = `${cb.dataset.course}-${cb.dataset.lesson}`;
            if (completedLessons.includes(lessonId)) {
                cb.checked = true;
            }
            
            cb.addEventListener('change', (e) => {
                const completed = JSON.parse(localStorage.getItem('engHubProgress')) || [];
                if (e.target.checked) {
                    if (!completed.includes(lessonId)) completed.push(lessonId);
                } else {
                    const index = completed.indexOf(lessonId);
                    if (index > -1) completed.splice(index, 1);
                }
                localStorage.setItem('engHubProgress', JSON.stringify(completed));
            });
        });
    }

    // 4. Render Dashboard Progress
    renderDashboardProgress();
});

function renderDashboardProgress() {
    const dashProgress = document.getElementById('dashboard-progress');
    if (!dashProgress) return;

    // Hardcoded total lessons per track (3 each for now)
    const courseTotals = { 'web': 3, 'cyber': 3, 'dsa': 3 };
    const completedLessons = JSON.parse(localStorage.getItem('engHubProgress')) || [];
    
    let courseCounts = { 'web': 0, 'cyber': 0, 'dsa': 0 };
    completedLessons.forEach(lesson => {
        if (lesson.startsWith('web-')) courseCounts['web']++;
        else if (lesson.startsWith('cyber-')) courseCounts['cyber']++;
        else if (lesson.startsWith('dsa-')) courseCounts['dsa']++;
    });

    // Update the DOM progress bars dynamically
    ['web', 'cyber', 'dsa'].forEach(course => {
        const el = document.getElementById(`prog-${course}`);
        const textEl = document.getElementById(`prog-text-${course}`);
        if(el && textEl) {
            let percentage = Math.round((courseCounts[course] / courseTotals[course]) * 100);
            // Cap at 100 just in case
            if(percentage > 100) percentage = 100;
            
            el.style.width = `${percentage}%`;
            textEl.innerText = `${percentage}%`;
            
            // Add a completion highlight effect if 100%
            if (percentage === 100) {
                textEl.style.color = "var(--accent-lime)";
                textEl.style.fontWeight = "700";
            }
        }
    });
}

  
  /* LOGIN SYSTEM */
  function login() {
    const userEl = document.getElementById("user");
    const passEl = document.getElementById("pass");
    const msgEl = document.getElementById("auth-msg");
    
    if (!userEl || !passEl || !msgEl) return;
    
    const u = userEl.value;
    const p = passEl.value;
  
    // Add loading state
    const btn = document.getElementById("login-submit-btn");
    const oldText = btn.innerHTML;
    btn.innerHTML = "Authenticating...";
    btn.style.opacity = 0.8;
  
    setTimeout(() => {
      if(u === "admin" && p === "1234") {
        msgEl.style.color = "var(--accent-lime)";
        msgEl.innerText = "Login successful! Redirecting...";
        setTimeout(() => {
          window.location = "dashboard.html";
        }, 600);
      } else {
        msgEl.style.color = "var(--accent-pink)";
        msgEl.innerHTML = "Wrong Login ❌ <span style='font-size:0.75rem;opacity:0.8;display:block;margin-top:4px;'>Hint: try admin / 1234</span>";
        btn.innerHTML = oldText;
        btn.style.opacity = 1;
        
        // Shake effect
        const card = document.querySelector('.auth-card');
        card.style.transform = "translateX(5px)";
        setTimeout(()=>card.style.transform = "translateX(-5px)", 50);
        setTimeout(()=>card.style.transform = "translateX(5px)", 100);
        setTimeout(()=>card.style.transform = "none", 150);
      }
    }, 500);
  }
  
  /* PREMIUM UNLOCK */
  function unlock() {
    const lockedEl = document.getElementById("cyber-locked") || document.getElementById("dash-premium");
    const unlockedEl = document.getElementById("cyber-content");
    
    // Check if we are on dashboard or cyber page
    if (lockedEl && !unlockedEl) {
      // Dashboard unlock behavior
      const btn = lockedEl.querySelector('button');
      btn.innerHTML = "Processing...";
      setTimeout(() => {
        lockedEl.innerHTML = `
          <div style="font-size:2rem;margin-bottom:12px;">✅</div>
          <div class="premium-card__title">Unlocked Successfully!</div>
          <div class="premium-card__desc">You now have access to advanced hacking techniques on the Cyber Security track.</div>
          <a href="cyber.html" class="btn-primary" style="margin-top:16px;">Go to Cyber Track →</a>
        `;
        lockedEl.style.background = "linear-gradient(135deg, rgba(31,22,51,0.8), rgba(194,239,78,0.15))";
        lockedEl.style.borderColor = "rgba(194,239,78,0.4)";
      }, 700);
      return;
    }
  
    if (lockedEl && unlockedEl) {
      // Cyber page behavior
      const btn = document.getElementById("cyber-unlock-btn");
      if(btn) btn.innerHTML = "Processing...";
      
      setTimeout(() => {
        lockedEl.style.opacity = "0";
        lockedEl.style.transform = "scale(0.95)";
        
        setTimeout(() => {
          lockedEl.style.display = "none";
          unlockedEl.style.display = "block";
          
          // Animate new content in
          unlockedEl.style.opacity = "0";
          unlockedEl.style.transform = "translateY(20px)";
          
          // Trigger reflow
          void unlockedEl.offsetWidth;
          
          unlockedEl.style.transition = "all 0.5s ease-out";
          unlockedEl.style.opacity = "1";
          unlockedEl.style.transform = "translateY(0)";
        }, 300);
      }, 800);
    }
  }
  
  // Submit login on Enter key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      const userEl = document.getElementById("user");
      const passEl = document.getElementById("pass");
      if (document.activeElement === userEl || document.activeElement === passEl) {
        login();
      }
    }
  });