/**
 * مدیریت محتوای تعاملی و انیمیشن‌های بصری
 */

const dataMap = {
    chancellor: {
        fa: 'سرپرست پژوهشگاه',
        en: 'CHANCELLOR',
        desc: 'عالی‌ترین مقام تصمیم‌گیری سازمان که مسئولیت هدایت راهبردی، تایید نهایی خروجی‌های علمی و رسانه‌ای و برقراری ارتباط با نهادهای عالی حاکمیتی را بر عهده دارد.'
    },
    executive: {
        fa: 'تیم اجرایی (حوزه ریاست)',
        en: 'EXECUTIVE OFFICE',
        desc: 'این واحد به عنوان بازوی عملیاتی، مدیریت امور جاری، مالی و اداری را بر عهده دارد تا بخش‌های تخصصی بر مأموریت‌های علمی خود تمرکز کنند.'
    },
    advisor: {
        fa: 'مشاور سرپرست',
        en: 'STRATEGIC ADVISOR',
        desc: 'واحد مشورتی جهت ارائه تحلیل‌های کلان و پایش انطباق عملکرد سازمان با اهداف استراتژیک بلندمدت.'
    },
    research: {
        fa: 'معاونت پژوهش و محتوا',
        en: 'RESEARCH & CONTENT',
        desc: 'هسته علمی سازمان که وظیفه استخراج نیازها، تولید متون علمی و مدیریت دانش را بر عهده دارد.'
    },
    media: {
        fa: 'معاونت رسانه و فناوری',
        en: 'MEDIA & TECHNOLOGY',
        desc: 'مسئول تبدیل دانش به هنر. این واحد مفاهیم پیچیده پژوهشی را در قالب تصویر، فیلم و پلتفرم‌های دیجیتال بصری‌سازی می‌کند.'
    },
    academy: {
        fa: 'معاونت آموزش و آکادمی',
        en: 'ACADEMY & AI',
        desc: 'مرکز توسعه انسانی و فناوری‌های لبه؛ تمرکز بر هوش مصنوعی، تربیت نیروی متخصص و نقد علمی رسانه.'
    },
    outreach: {
        fa: 'معاونت تعاملات و مشارکت',
        en: 'GLOBAL OUTREACH',
        desc: 'پل ارتباطی با جامعه نخبگان، حوزه‌های علمیه و مجامع بین‌المللی جهت شبکه‌سازی و صدور دستاوردها.'
    },
    innovation: {
        fa: 'معاونت R&D و نوآوری',
        en: 'INNOVATION HUB',
        desc: 'واحد تحقیق و توسعه با تمرکز بر معماری پلتفرم‌های نوین و شناسایی استعدادهای برتر برای آینده سازمان.'
    },
    ai: {
        fa: 'دپارتمان هوش مصنوعی',
        en: 'AI DIVISION',
        desc: 'پیشران پروژه‌های هوشمندسازی و مدیریت دپارتمان‌های تخصصی آینده‌پژوهی در حوزه فناوری.'
    },
    path: {
        fa: 'طرح مسیر',
        en: 'PATH PROJECT',
        desc: 'نقشه راه رشد نخبگان دینی در فضای مجازی از طریق رویدادها و سفرهای علمی آموزشی.'
    }
};

// نمایش مودال با انیمیشن
function showData(key) {
    const item = dataMap[key] || { fa: 'در حال بروزرسانی', en: 'UPDATING', desc: 'اطلاعات این بخش به زودی تکمیل خواهد شد.' };

    document.getElementById('m-fa').innerText = item.fa;
    document.getElementById('m-en').innerText = item.en;
    document.getElementById('m-desc').innerText = item.desc;

    const modal = document.getElementById('info-modal');
    modal.classList.add('modal-active');
}

// بستن مودال
function closeModal() {
    document.getElementById('info-modal').classList.remove('modal-active');
}

/**
 * سیستم پس‌زمینه زنده (Neural Network Animation)
 */
const canvas = document.getElementById('network-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];

    // تعداد ذرات بر اساس عرض صفحه برای عملکرد بهتر در موبایل
    const particleCount = window.innerWidth < 768 ? 30 : 70;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        // حرکت ذرات
        p.x += p.vx;
        p.y += p.vy;

        // برخورد با دیواره‌ها
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // رسم ذره
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
        ctx.fill();

        // رسم خطوط اتصال
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

            if (dist < 180) {
                const opacity = 1 - (dist / 180);
                ctx.strokeStyle = `rgba(37, 99, 235, ${opacity * 0.15})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(animate);
}

// مدیریت تغییر سایز صفحه
window.addEventListener('resize', () => {
    init();
});

// شروع اجرا
init();
animate();