// 视频播放控制
function initVideoControls() {
    // 英雄区域视频控制
    const heroVideo = document.querySelector('#home video');
    if (heroVideo) {
        // 检查是否支持自动播放
        const playPromise = heroVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log('视频自动播放失败，等待用户交互:', error);
                // 可以在这里添加一个播放按钮
                addPlayButton(heroVideo);
            });
        }
    }

    // YouTube iframe 控制
    const youtubeIframe = document.querySelector('iframe[src*="youtube.com"]');
    if (youtubeIframe) {
        // 添加加载完成事件
        youtubeIframe.addEventListener('load', () => {
            console.log('YouTube视频已加载');
        });
    }
}

// 为视频添加播放按钮
function addPlayButton(videoElement) {
    const videoContainer = videoElement.closest('.video-container');
    if (videoContainer) {
        const playButton = document.createElement('button');
        playButton.innerHTML = '<i class="fa fa-play text-4xl"></i>';
        playButton.className = 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary/80 text-white w-20 h-20 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary transition-colors z-10';
        
        playButton.addEventListener('click', () => {
            videoElement.play().then(() => {
                playButton.style.display = 'none';
            }).catch(error => {
                console.log('播放失败:', error);
            });
        });
        
        videoContainer.appendChild(playButton);
    }
}

// 图片查看器功能
function initImageViewer() {
    const galleryImages = document.querySelectorAll('#gallery img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            // 创建图片查看器
            const viewer = document.createElement('div');
            viewer.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4';
            
            const imgContainer = document.createElement('div');
            imgContainer.className = 'relative max-w-6xl max-h-[90vh]';
            
            const viewerImg = document.createElement('img');
            viewerImg.src = img.src;
            viewerImg.className = 'max-w-full max-h-[90vh] object-contain rounded-lg';
            
            const closeButton = document.createElement('button');
            closeButton.innerHTML = '<i class="fa fa-times text-3xl"></i>';
            closeButton.className = 'absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors';
            
            closeButton.addEventListener('click', () => {
                viewer.remove();
                document.body.style.overflow = 'auto';
            });
            
            viewer.addEventListener('click', (e) => {
                if (e.target === viewer) {
                    viewer.remove();
                    document.body.style.overflow = 'auto';
                }
            });
            
            imgContainer.appendChild(viewerImg);
            imgContainer.appendChild(closeButton);
            viewer.appendChild(imgContainer);
            document.body.appendChild(viewer);
            
            // 防止背景滚动
            document.body.style.overflow = 'hidden';
        });
    });
}

// 视差滚动效果
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        
        // 为英雄区域背景添加视差效果
        const heroBg = document.querySelector('#home .video-container');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
        
        // 为其他元素添加视差效果
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach(el => {
            const speed = el.dataset.speed || 0.2;
            el.style.transform = `translateY(${scrollPosition * speed}px)`;
        });
    });
}

// 平滑滚动优化
function optimizeSmoothScroll() {
    // 增强版平滑滚动，处理动画和性能
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 使用更高级的平滑滚动
                const startPosition = window.scrollY;
                const targetPosition = targetElement.offsetTop - 80;
                const distance = targetPosition - startPosition;
                const duration = 800; // 滚动持续时间
                let startTime = null;
                
                function animation(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const progress = easeInOutQuad(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, progress);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }
                
                // 缓动函数
                function easeInOutQuad(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t + b;
                    t--;
                    return -c / 2 * (t * (t - 2) - 1) + b;
                }
                
                requestAnimationFrame(animation);
            }
        });
    });
}

// 页面加载动画
function initPageAnimations() {
    // 为重要元素添加进入动画
    const animatedElements = document.querySelectorAll('h2, .card-hover, .arch-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// 表单验证增强
function enhanceFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');
        
        // 添加输入验证
        nameInput.addEventListener('input', () => {
            validateField(nameInput, nameInput.value.trim() !== '');
        });
        
        emailInput.addEventListener('input', () => {
            const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
            validateField(emailInput, isValidEmail);
        });
        
        phoneInput.addEventListener('input', () => {
            const isValidPhone = /^1[3-9]\d{9}$/.test(phoneInput.value.replace(/\D/g, ''));
            validateField(phoneInput, isValidPhone);
        });
        
        messageInput.addEventListener('input', () => {
            validateField(messageInput, messageInput.value.trim().length >= 10);
        });
        
        // 表单提交前验证
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isNameValid = nameInput.value.trim() !== '';
            const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
            const isPhoneValid = /^1[3-9]\d{9}$/.test(phoneInput.value.replace(/\D/g, ''));
            const isMessageValid = messageInput.value.trim().length >= 10;
            
            validateField(nameInput, isNameValid);
            validateField(emailInput, isEmailValid);
            validateField(phoneInput, isPhoneValid);
            validateField(messageInput, isMessageValid);
            
            if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
                // 模拟表单提交
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                
                submitButton.disabled = true;
                submitButton.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i> 提交中...';
                
                setTimeout(() => {
                    // 显示成功消息
                    const successMessage = document.createElement('div');
                    successMessage.className = 'fixed top-20 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
                    successMessage.innerHTML = '<i class="fa fa-check mr-2"></i> 感谢您的留言，我们会尽快与您联系！';
                    document.body.appendChild(successMessage);
                    
                    // 重置表单
                    contactForm.reset();
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalText;
                    
                    // 3秒后移除成功消息
                    setTimeout(() => {
                        successMessage.style.opacity = '0';
                        successMessage.style.transition = 'opacity 0.5s ease';
                        setTimeout(() => {
                            successMessage.remove();
                        }, 500);
                    }, 3000);
                }, 1500);
            }
        });
    }
}

// 验证字段并显示相应样式
function validateField(inputElement, isValid) {
    if (isValid) {
        inputElement.classList.remove('border-red-500');
        inputElement.classList.add('border-green-500');
        
        // 移除错误提示
        const errorElement = inputElement.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.remove();
        }
    } else {
        inputElement.classList.remove('border-green-500');
        inputElement.classList.add('border-red-500');
        
        // 添加错误提示
        let errorElement = inputElement.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains('error-message')) {
            errorElement = document.createElement('p');
            errorElement.className = 'error-message text-red-500 text-sm mt-1';
            inputElement.parentNode.appendChild(errorElement);
        }
        
        // 设置错误消息
        if (inputElement.id === 'name') errorElement.textContent = '请输入您的姓名';
        else if (inputElement.id === 'email') errorElement.textContent = '请输入有效的邮箱地址';
        else if (inputElement.id === 'phone') errorElement.textContent = '请输入有效的手机号码';
        else if (inputElement.id === 'message') errorElement.textContent = '留言内容至少需要10个字符';
    }
}

// 移动端优化
function optimizeMobileExperience() {
    // 触摸事件优化
    document.querySelectorAll('.card-hover, button, a').forEach(element => {
        element.style.touchAction = 'manipulation';
        
        // 添加触摸反馈
        element.addEventListener('touchstart', () => {
            element.style.opacity = '0.8';
        });
        
        element.addEventListener('touchend', () => {
            setTimeout(() => {
                element.style.opacity = '1';
            }, 100);
        });
    });
    
    // 视频在移动端的优化
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        if (window.innerWidth < 768) {
            // 在移动端，默认不自动播放
            video.pause();
            video.autoplay = false;
            addPlayButton(video);
        }
    });
}

// 页面加载完成后初始化所有功能
window.addEventListener('DOMContentLoaded', () => {
    initVideoControls();
    initImageViewer();
    initParallax();
    optimizeSmoothScroll();
    initPageAnimations();
    enhanceFormValidation();
    optimizeMobileExperience();
    
    console.log('湖心岛展示网页初始化完成');
});

// 窗口大小改变时重新优化
window.addEventListener('resize', () => {
    optimizeMobileExperience();
});