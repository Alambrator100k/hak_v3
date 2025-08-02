// عرض التنبيه عند التحميل
window.onload = function() {
    document.getElementById('disclaimerModal').style.display = 'flex';
    typeInitialTerminalLines();
};

// إغلاق النوافذ المنبثقة
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const userId = document.getElementById('userId').value.trim();
    
    if (!userId) {
        document.getElementById('loginError').textContent = 'الرجاء إدخال معرف المستخدم';
        return;
    }
    
    // في تطبيق حقيقي، يجب التحقق من الخادم
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('mainMenu').style.display = 'block';
    document.getElementById('terminal').style.display = 'block';
    document.getElementById('loginError').textContent = '';
    
    addTerminalLine(`تم الدخول كـ: ${userId}`, 'success');
});

// كتابة الأسطر الأولية في الطرفية
function typeInitialTerminalLines() {
    const lines = [
        { text: "فحص أمن النظام...", delay: 100 },
        { text: "التحقق من الثغرات...", delay: 200 },
        { text: "تحميل قاعدة بيانات الأهداف...", delay: 300 },
        { text: "الاتصال بالخوادم السرية...", delay: 400 },
        { text: "تهيئة أدوات الاختراق...", delay: 500 },
        { text: "النظام جاهز للاستخدام", delay: 600, class: "success" }
    ];
    
    const terminalOutput = document.getElementById('terminalOutput');
    
    lines.forEach((line, index) => {
        setTimeout(() => {
            const lineElement = document.createElement('div');
            lineElement.className = `terminal-line ${line.class || ''}`;
            lineElement.innerHTML = `<span class="prompt">root@h4ck3r:~$</span> ${line.text}`;
            terminalOutput.appendChild(lineElement);
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }, line.delay);
    });
}

// معالجة الأوامر
document.getElementById('terminalInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.trim();
        this.value = '';
        
        if (command) {
            processCommand(command);
        }
    }
});

function runCommand(command) {
    document.getElementById('terminalInput').value = command;
    processCommand(command);
}

function processCommand(command) {
    const terminalOutput = document.getElementById('terminalOutput');
    const promptLine = document.createElement('div');
    promptLine.className = 'terminal-line';
    promptLine.innerHTML = `<span class="prompt">root@h4ck3r:~$</span> ${command}`;
    terminalOutput.appendChild(promptLine);
    
    // معالجة الأوامر
    let response = '';
    let responseClass = '';
    
    if (command === 'help' || command === 'مساعدة') {
        response = `الأوامر المتاحة:
        - scan ip [عنوان]: مسح عنوان IP
        - track phone [رقم]: تتبع رقم هاتف
        - ddos start [رابط]: بدء هجوم DDoS
        - decrypt files: فك تشفير الملفات
        - bruteforce: اختراق كلمات السر
        - social scan [اسم مستخدم]: مسح وسائل التواصل
        - summon emperor: استدعاء الإمبراطور
        - start spy: بدء التجسس
        - activate worm: تفعيل الدودة
        - clear: مسح الشاشة
        - help: عرض هذه المساعدة`;
    } 
    else if (command.startsWith('scan ip')) {
        const ip = command.split(' ')[2] || '192.168.1.1';
        response = `جاري مسح العنوان ${ip}...
        [✓] تم اكتشاف الثغرات: 3
        [✓] نقاط الدخول المحتملة: 2
        [✓] أنظمة التشغيل المكتشفة: Linux, Windows
        [✓] الوقت المستغرق: 2.4 ثانية`;
        responseClass = 'success';
    }
    else if (command.startsWith('track phone')) {
        const phone = command.split(' ')[2] || '+20123456789';
        response = `جاري تتبع الرقم ${phone}...
        [✓] الموقع: القاهرة، مصر
        [✓] المشغل: فودافون
        [✓] جهة الاتصال: محمد أحمد
        [✓] آخر موقع معروف: 30.0444° N, 31.2357° E`;
        responseClass = 'success';
    }
    else if (command.startsWith('ddos start')) {
        const url = command.split(' ')[2] || 'example.com';
        response = `بدء هجوم DDoS على ${url}...
        [✓] تم إرسال 1245 طلب في الثانية
        [✓] استجابة الخادم: 503 Service Unavailable
        [✓] الوقت المستغرق: 5.7 ثانية
        [!] تحذير: هذا الهجوم قد يكون غير قانوني في بعض الدول`;
        responseClass = 'warning';
        
        simulateDDoS();
    }
    else if (command === 'decrypt files') {
        response = `جاري فك تشفير الملفات...
        [✓] تم فك تشفير 14 ملف
        [✓] الملفات المتاحة الآن في /downloads/decrypted
        [!] تحذير: بعض الملفات قد تكون محمية بحقوق الملكية`;
        responseClass = 'success';
    }
    else if (command === 'bruteforce') {
        response = `بدء هجوم القوة الغاشمة...
        [✓] اختبار 245 كلمة سر في الثانية
        [✓] كلمة السر المكتشفة: 'password123'
        [✓] الوقت المستغرق: 12.3 ثانية
        [!] تحذير: هذا الهجوم غير قانوني بدون إذن`;
        responseClass = 'warning';
    }
    else if (command.startsWith('social scan')) {
        const username = command.split(' ')[2] || 'johndoe';
        response = `جاري مسح وسائل التواصل لـ ${username}...
        [✓] Facebook: https://facebook.com/${username}
        [✓] Twitter: https://twitter.com/${username}
        [✓] Instagram: https://instagram.com/${username}
        [✗] LinkedIn: غير موجود
        [✓] تم جمع 14 صورة و 32 منشور`;
        responseClass = 'success';
    }
    else if (command === 'summon emperor' || command === 'استدعاء الامبراطور') {
        response = `تفعيل رابط الإمبراطورية...
        [✓] تم فتح الرابط في نافذة جديدة
        [✓] الرابط: https://alambrator100k.github.io/as/
        [✓] مستوى الوصول: IMPERIAL`;
        responseClass = 'info';
        
        showEmperorModal();
        
        setTimeout(() => {
            window.open('https://alambrator100k.github.io/as/', '_blank');
        }, 1000);
    }
    else if (command === 'start spy' || command === 'بدء التجسس') {
        response = `تفعيل نظام التجسس...
        [✓] تم اختراق الجهاز المستهدف
        [✓] جاري عرض لوحة التحكم
        [✓] استخدام الأسهم للتحكم في الجهاز`;
        responseClass = 'warning';
        
        showControlPanel();
    }
    else if (command === 'activate worm' || command === 'تفعيل الدودة') {
        response = `تفعيل دودة الاختراق...
        [✓] جاري نشر الدودة في الشبكة
        [✓] الأجهزة المصابة: 14
        [✓] جاري سرقة البيانات...
        [!] تحذير: هذه العملية غير قانونية بدون إذن`;
        responseClass = 'error';
        
        simulateWorm();
    }
    else if (command === 'clear') {
        terminalOutput.innerHTML = '';
        return;
    }
    else {
        response = `خطأ: الأمر '${command}' غير معروف. اكتب 'help' لرؤية الأوامر المتاحة`;
        responseClass = 'error';
    }
    
    if (response) {
        const responseLines = response.split('\n');
        responseLines.forEach((line, index) => {
            setTimeout(() => {
                const lineElement = document.createElement('div');
                lineElement.className = `terminal-line ${responseClass}`;
                lineElement.textContent = line.trim();
                terminalOutput.appendChild(lineElement);
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
            }, index * 100);
        });
    }
}

// عرض لوحة التحكم
function showControlPanel() {
    const panel = document.getElementById('controlPanel');
    panel.classList.add('visible');
    addTerminalLine('لوحة التحكم في الجهاز المستهدف جاهزة للاستخدام', 'info');
}

function hideControlPanel() {
    const panel = document.getElementById('controlPanel');
    panel.classList.remove('visible');
    addTerminalLine('تم إغلاق لوحة التحكم في الجهاز المستهدف', 'success');
}

// تحريك الهاتف
function movePhone(direction) {
    const directions = {
        'up': 'أعلى',
        'down': 'أسفل',
        'left': 'يسار',
        'right': 'يمين'
    };
    
    addTerminalLine(`جاري التحرك إلى ${directions[direction]} في الجهاز المستهدف...`, 'info');
}

function openPhoneApp(app) {
    const apps = {
        'messages': 'الرسائل',
        'gallery': 'المعرض',
        'contacts': 'جهات الاتصال',
        'social': 'وسائل التواصل'
    };
    
    addTerminalLine(`جاري فتح تطبيق ${apps[app]} في الجهاز المستهدف...`, 'info');
    
    setTimeout(() => {
        addTerminalLine(`[✓] تم فتح تطبيق ${apps[app]} بنجاح`, 'success');
    }, 1000);
}

// عرض نافذة الإمبراطور
function showEmperorModal() {
    document.getElementById('emperorModal').style.display = 'flex';
}

// محاكاة هجوم DDoS
function simulateDDoS() {
    let requests = 0;
    let success = 0;
    let failed = 0;
    
    const interval = setInterval(() => {
        requests += Math.floor(Math.random() * 100) + 50;
        success += Math.floor(Math.random() * 80) + 40;
        failed = requests - success;
        
        addTerminalLine(`[DDoS] الطلبات: ${requests} | الناجحة: ${success} | الفاشلة: ${failed}`, 'info');
    }, 1000);
    
    setTimeout(() => {
        clearInterval(interval);
        addTerminalLine('[DDoS] تم إيقاف الهجوم تلقائياً بعد 10 ثواني', 'warning');
    }, 10000);
}

// محاكاة تأثير الدودة
function simulateWorm() {
    let infected = 14;
    const interval = setInterval(() => {
        infected += Math.floor(Math.random() * 5);
        addTerminalLine(`[WORM] الأجهزة المصابة: ${infected} | البيانات المسروقة: ${infected * 2.3} GB`, 'error');
        
        if (infected > 50) {
            clearInterval(interval);
            addTerminalLine('[WORM] تم إيقاف الدودة تلقائياً لتجنب الكشف', 'warning');
        }
    }, 1500);
}

// دالة مساعدة لإضافة سطر جديد للطرفية
function addTerminalLine(text, className = '') {
    const terminalOutput = document.getElementById('terminalOutput');
    const lineElement = document.createElement('div');
    lineElement.className = `terminal-line ${className}`;
    lineElement.innerHTML = `<span class="prompt">root@h4ck3r:~$</span> ${text}`;
    terminalOutput.appendChild(lineElement);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}