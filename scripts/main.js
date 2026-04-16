// ========== 모바일 메뉴 토글 ==========

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');

    // 햄버거 버튼 애니메이션
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = mobileMenu.classList.contains('hidden') ? '' : 'rotate(45deg) translate(10px, 10px)';
    spans[1].style.opacity = mobileMenu.classList.contains('hidden') ? '1' : '0';
    spans[2].style.transform = mobileMenu.classList.contains('hidden') ? '' : 'rotate(-45deg) translate(7px, -6px)';
});

// 모바일 메뉴 링크 클릭 시 닫기
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    });
});

// ========== 네비게이션 스크롤 효과 ==========

const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // 스크롤 시 네비게이션 배경 추가
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // 현재 섹션 활성화
    updateActiveNavLink();
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ========== 네비게이션 활성 링크 업데이트 ==========

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ========== Intersection Observer - Fade-in 애니메이션 ==========

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// fade-in-element 클래스 추가 (섹션 제목, 카드 등)
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// 스킬 및 프로젝트 카드도 관찰
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    observer.observe(card);
});

// ========== 스무스 스크롤 ==========

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // 네비게이션 활성 상태 즉시 업데이트
            setTimeout(updateActiveNavLink, 500);
        }
    });
});

// ========== 타이핑 애니메이션 (선택) ==========

const roles = ['풀스택 개발자', 'Full Stack Developer', '엔지니어'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleElement = document.querySelector('.typing-cursor').parentElement;

function typeRole() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    // 커서 제외한 텍스트 업데이트
    const textContent = currentRole.substring(0, charIndex);
    roleElement.querySelector('span:first-child').textContent = textContent;

    let typeSpeed = 100;

    if (isDeleting) {
        typeSpeed = 50;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 1000; // 다음 역할로 전환하기 전 대기 시간
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeRole, typeSpeed);
}

// 초기화
if (roleElement) {
    typeRole();
}

// ========== 연락처 폼 제출 ==========

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 간단한 폼 검증
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('border-red-500');
            } else {
                input.classList.remove('border-red-500');
            }
        });

        if (isValid) {
            // 사용자에게 피드백 제공
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;

            submitButton.textContent = '메시지가 전송되었습니다!';
            submitButton.disabled = true;
            submitButton.classList.add('opacity-50');

            // 폼 초기화
            setTimeout(() => {
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                submitButton.classList.remove('opacity-50');
            }, 2000);

            // 실제 구현 시 서버로 전송
            console.log('폼 제출:', {
                name: inputs[0].value,
                email: inputs[1].value,
                message: inputs[2].value
            });
        }
    });
}

// ========== 페이지 로드 시 초기화 ==========

window.addEventListener('load', () => {
    // 초기 활성 네비게이션 링크 설정
    updateActiveNavLink();

    // 이미 보이는 요소들에 visible 클래스 추가
    document.querySelectorAll('section').forEach(section => {
        if (section.getBoundingClientRect().top < window.innerHeight) {
            section.classList.add('visible');
        }
    });
});

// ========== 추가 유틸리티 함수 ==========

// 부드러운 스크롤 to top 함수
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 외부 링크 새 탭에서 열기
document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
});