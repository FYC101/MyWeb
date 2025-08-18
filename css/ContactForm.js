document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('info-form');
    const successMessage = document.getElementById('success-message');
    const resetBtn = document.getElementById('reset-btn');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 重置错误信息
        document.querySelectorAll('.error-message').forEach(el => {
            el.style.display = 'none';
        });
        
        // 获取表单值
        const name = document.getElementById('name').value.trim();
        const contact = document.getElementById('contact').value.trim();
        const email = document.getElementById('email').value.trim();
        const address = document.getElementById('address').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // 验证必填字段
        let isValid = true;
        
        if (!name) {
            document.getElementById('name-error').style.display = 'block';
            isValid = false;
        }
        
        if (!contact) {
            document.getElementById('contact-error').style.display = 'block';
            isValid = false;
        }

        // 验证联系方式格式
        if (contact && !/^1[3-9]\d{9}$/.test(contact)) {
            document.getElementById('contact-error').textContent = '请输入有效的手机号码';
            document.getElementById('contact-error').style.display = 'block';
            isValid = false;
        }
        
        if (!address) {
            document.getElementById('address-error').style.display = 'block';
            isValid = false;
        }
        
        if (!message) {
            document.getElementById('message-error').style.display = 'block';
            isValid = false;
        }
        
        // 验证邮箱格式（如果填写）
        if (email && !validateEmail(email)) {
            document.getElementById('email-error').style.display = 'block';
            isValid = false;
        }
        
        if (!isValid) return;

        // 模拟提交成功效果
        simulateSubmission();
    });
    
    resetBtn.addEventListener('click', function() {
        successMessage.classList.remove('active');
        form.reset();
    });
    
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    
    function simulateSubmission() {
        // 显示加载效果
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 提交中...';
        submitBtn.disabled = true;

        // 模拟网络请求延迟
        setTimeout(() => {
            // 恢复按钮状态
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // 显示成功消息
            successMessage.classList.add('active');
            
            // 在实际应用中，这里应该发送数据到服务器
            // 服务器端会生成Excel文件并发送邮件
            console.log("表单数据提交成功");
            console.log("姓名:", name);
            console.log("联系方式:", contact);
            console.log("邮箱:", email || "未填写");
            console.log("地址:", address);
            console.log("合作意向:", message);
        }, 1500);
    }

    // 添加输入框验证
    document.getElementById('contact').addEventListener('input', function() {
        if (this.value && !/^1[3-9]\d{0,9}$/.test(this.value)) {
            document.getElementById('contact-error').textContent = '请输入有效的手机号码';
            document.getElementById('contact-error').style.display = 'block';
        } else {
            document.getElementById('contact-error').style.display = 'none';
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            const screenSize = document.getElementById('screenSize');
            const menuStateText = document.getElementById('menuStateText');
            const menuStatus = document.getElementById('menuStatus');
            const navLinks = document.querySelectorAll('.nav-menu a');
            
 // 更新屏幕尺寸指示器
            function updateScreenSize() {
                const width = window.innerWidth;
                if (width >= 1200) {
                    screenSize.textContent = '超大屏幕 (≥1200px)';
                    menuStatus.style.display = 'none';
                } else if (width >= 992) {
                    screenSize.textContent = '大屏幕 (≥992px)';
                    menuStatus.style.display = 'none';
                } else if (width >= 768) {
                    screenSize.textContent = '中等屏幕 (≥768px)';
                    menuStatus.style.display = 'inline';
                } else if (width >= 576) {
                    screenSize.textContent = '小屏幕 (≥576px)';
                    menuStatus.style.display = 'inline';
                } else {
                    screenSize.textContent = '超小屏幕 (<576px)';
                    menuStatus.style.display = 'inline';
                }
            }

            // 切换菜单状态
            function toggleMenu() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                menuStateText.textContent = navMenu.classList.contains('active') ? '打开' : '关闭';
            }
            
            // 关闭菜单
            function closeMenu() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                menuStateText.textContent = '关闭';
            }
            
            // 汉堡菜单点击事件
            hamburger.addEventListener('click', toggleMenu);

            // 汉堡菜单点击事件
            hamburger.addEventListener('click', toggleMenu);
            
            // 菜单项点击事件 - 点击后关闭菜单
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    // 移除所有活动状态
                    navLinks.forEach(l => l.classList.remove('active'));
                    
                    // 设置当前活动状态
                    this.classList.add('active');
                    
                    // 如果是移动端，点击后关闭菜单
                    if (window.innerWidth < 768) {
                        closeMenu();
                    }
                    
                    // 在实际应用中，这里可能会有导航跳转
                    // e.preventDefault();
                });
            });
            // 初始化和监听窗口大小变化
            updateScreenSize();
            window.addEventListener('resize', updateScreenSize);
            
            // 点击页面其他区域关闭菜单
            document.addEventListener('click', function(e) {
                if (window.innerWidth < 768 && 
                    navMenu.classList.contains('active') && 
                    !hamburger.contains(e.target) && 
                    !navMenu.contains(e.target)) {
                    closeMenu();
                }
            });
        });