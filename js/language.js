
// Language Management
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('ninty-lang') || 'ar';
        this.translations = this.getTranslations();
        this.init();
    }
    
    init() {
        this.setLanguage(this.currentLang);
        this.setupEventListeners();
    }
    
    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('ninty-lang', lang);
        
        // Update HTML lang attribute and direction
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update all translatable elements
        this.updateContent();
    }
    
    setupEventListeners() {
        // Language options are handled in main.js
    }

    
    updateContent() {
        // Update text content
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            if (this.translations[key] && this.translations[key][this.currentLang]) {
                element.textContent = this.translations[key][this.currentLang];
            }
        });
        
        // Update placeholders
        document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
            const key = element.getAttribute('data-translate-placeholder');
            if (this.translations[key] && this.translations[key][this.currentLang]) {
                element.placeholder = this.translations[key][this.currentLang];
            }
        });
        
        // Update alt texts
        document.querySelectorAll('[data-translate-alt]').forEach(element => {
            const key = element.getAttribute('data-translate-alt');
            if (this.translations[key] && this.translations[key][this.currentLang]) {
                element.alt = this.translations[key][this.currentLang];
            }
        });
    }
    
    getTranslations() {
        return {
            // Navigation
            'nav.home': {
                ar: 'الرئيسية',
                en: 'Home'
            },
            'nav.about': {
                ar: 'من نحن',
                en: 'About'
            },
            'nav.services': {
                ar: 'خدماتنا',
                en: 'Services'
            },
            'nav.projects': {
                ar: 'مشاريعنا',
                en: 'Projects'
            },
            'nav.contact': {
                ar: 'اتصل بنا',
                en: 'Contact'
            },

            // About Page Translations
            'about.heroTitle': {
                ar: 'نحن نحول الخيال إلى واقع',
                en: 'We Turn Imagination into Reality'
            },
            'about.heroSubtitle': {
                ar: 'مع خيالك، نحن معك حتى النهاية. لا تدع شيئًا يوقفك',
                en: 'With your imagination, we are with you until the end. Let nothing stop you'
            },
            'about.projects': {
                ar: 'مشروع مكتمل',
                en: 'Completed Projects'
            },
            'about.experience': {
                ar: 'سنة خبرة',
                en: 'Years Experience'
            },
            'about.clients': {
                ar: 'عميل راضٍ',
                en: 'Satisfied Clients'
            },
            'about.teamImage': {
                ar: 'فريق Ninty Angel',
                en: 'Ninty Angel Team'
            },
            'about.storyTitle': {
                ar: 'قصتنا',
                en: 'Our Story'
            },
            'about.storyText1': {
                ar: 'تأسست Ninty Angel برؤية واضحة: تحويل الأحلام المعمارية إلى واقع ملموس. نحن نؤمن بأن كل مساحة تحمل قصة، وكل تصميم يعبر عن هوية.',
                en: 'Ninty Angel was founded with a clear vision: transforming architectural dreams into tangible reality. We believe that every space carries a story, and every design expresses an identity.'
            },
            'about.storyText2': {
                ar: 'بدأنا رحلتنا بمجموعة صغيرة من المهندسين المتحمسين، واليوم نملك فريقًا متكاملًا من الخبراء في مختلف التخصصات المعمارية والهندسية.',
                en: 'We started our journey with a small group of passionate engineers, and today we have a complete team of experts in various architectural and engineering disciplines.'
            },
            'about.mission': {
                ar: 'رسالتنا',
                en: 'Our Mission'
            },
            'about.missionText': {
                ar: 'تقديم حلول معمارية إبداعية تجمع بين الجمال والوظيفية والاستدامة',
                en: 'Providing creative architectural solutions that combine beauty, functionality, and sustainability'
            },
            'about.vision': {
                ar: 'رؤيتنا',
                en: 'Our Vision'
            },
            'about.visionText': {
                ar: 'أن نكون الشركة الرائدة في تقديم الحلول المعمارية المبتكرة في المنطقة',
                en: 'To be the leading company in providing innovative architectural solutions in the region'
            },
            'about.timeline1Title': {
                ar: 'التأسيس',
                en: 'Foundation'
            },
            'about.timeline1Desc': {
                ar: 'بداية الرحلة بمشاريع سكنية صغيرة',
                en: 'Beginning the journey with small residential projects'
            },
            'about.timeline2Title': {
                ar: 'التوسع',
                en: 'Expansion'
            },
            'about.timeline2Desc': {
                ar: 'الدخول في مشاريع تجارية وحديثة',
                en: 'Entering commercial and modern projects'
            },
            'about.timeline3Title': {
                ar: 'الريادة',
                en: 'Leadership'
            },
            'about.timeline3Desc': {
                ar: 'تصميم مشاريع ضخمة ومتطورة',
                en: 'Designing massive and advanced projects'
            },
            'about.valuesTitle': {
                ar: 'قيمنا',
                en: 'Our Values'
            },
            'about.valuesSubtitle': {
                ar: 'المبادئ التي نؤمن بها ونسير عليها في كل مشروع',
                en: 'The principles we believe in and follow in every project'
            },
            'value1.title': {
                ar: 'الإلتزام',
                en: 'Commitment'
            },
            'value1.desc': {
                ar: 'نلتزم بمواعيد التسليم ونحافظ على وعودنا مع العملاء',
                en: 'We commit to delivery deadlines and keep our promises to clients'
            },
            'value2.title': {
                ar: 'الدقة',
                en: 'Precision'
            },
            'value2.desc': {
                ar: 'نهتم بأصغر التفاصيل لضمان الجودة والكمال',
                en: 'We care about the smallest details to ensure quality and perfection'
            },
            'value3.title': {
                ar: 'الإبداع',
                en: 'Creativity'
            },
            'value3.desc': {
                ar: 'نبتكر حلولاً فريدة تتحدى التوقعات التقليدية',
                en: 'We create unique solutions that challenge traditional expectations'
            },
            'value4.title': {
                ar: 'العمل الجماعي',
                en: 'Teamwork'
            },
            'value4.desc': {
                ar: 'نعمل كفريق متكامل لتحقيق أفضل النتائج',
                en: 'We work as an integrated team to achieve the best results'
            },
            'value5.title': {
                ar: 'الاستدامة',
                en: 'Sustainability'
            },
            'value5.desc': {
                ar: 'نصمم لمستقبل أفضل مع الحفاظ على البيئة',
                en: 'We design for a better future while preserving the environment'
            },
            'value6.title': {
                ar: 'التميز',
                en: 'Excellence'
            },
            'value6.desc': {
                ar: 'نسعى للتميز في كل ما نقدمه من خدمات',
                en: 'We strive for excellence in all the services we provide'
            },
            'about.teamTitle': {
                ar: 'فريقنا',
                en: 'Our Team'
            },
            'about.teamSubtitle': {
                ar: 'خبراء متخصصون يجمعون بين الإبداع والخبرة',
                en: 'Specialized experts combining creativity and experience'
            },
            'team.member1Name': {
                ar: 'المهندس عبدالله الشمري',
                en: 'Eng. Abdullah Al-Shammari'
            },
            'team.member1Role': {
                ar: 'المدير التنفيذي ومهندس معماري',
                en: 'CEO and Architect'
            },
            'team.member1Desc': {
                ar: 'بخبرة تزيد عن 15 عاماً في التصميم المعماري والإشراف على المشاريع الكبرى',
                en: 'With over 15 years of experience in architectural design and supervision of major projects'
            },
            'team.member2Name': {
                ar: 'المهندسة فاطمة العتيبي',
                en: 'Eng. Fatima Al-Otaibi'
            },
            'team.member2Role': {
                ar: 'رئيسة قسم التصميم الداخلي',
                en: 'Head of Interior Design Department'
            },
            'team.member2Desc': {
                ar: 'متخصصة في تصميم المساحات السكنية والتجارية مع التركيز على الجماليات والوظيفية',
                en: 'Specialized in designing residential and commercial spaces with focus on aesthetics and functionality'
            },
            'team.member3Name': {
                ar: 'المهندس محمد الحربي',
                en: 'Eng. Mohammed Al-Harbi'
            },
            'team.member3Role': {
                ar: 'خبير تصميم المناظر الطبيعية',
                en: 'Landscape Design Expert'
            },
            'team.member3Desc': {
                ar: 'مختص في تصميم المساحات الخارجية والحدائق مع الاهتمام بالاستدامة البيئية',
                en: 'Specialized in designing outdoor spaces and gardens with focus on environmental sustainability'
            },
            'team.skill1': {
                ar: 'التصميم المعماري',
                en: 'Architectural Design'
            },
            'team.skill2': {
                ar: 'إدارة المشاريع',
                en: 'Project Management'
            },
            'team.skill3': {
                ar: 'التخطيط الاستراتيجي',
                en: 'Strategic Planning'
            },
            'team.skill4': {
                ar: 'التصميم الداخلي',
                en: 'Interior Design'
            },
            'team.skill5': {
                ar: 'تنسيق الألوان',
                en: 'Color Coordination'
            },
            'team.skill6': {
                ar: 'اختيار المواد',
                en: 'Material Selection'
            },
            'team.skill7': {
                ar: 'تصميم الحدائق',
                en: 'Garden Design'
            },
            'team.skill8': {
                ar: 'الاستدامة',
                en: 'Sustainability'
            },
            'team.skill9': {
                ar: 'التخطيط الحضري',
                en: 'Urban Planning'
            },
            'about.ctaTitle': {
                ar: 'لنبدأ رحلتك المعمارية معًا',
                en: 'Let\'s Start Your Architectural Journey Together'
            },
            'about.ctaSubtitle': {
                ar: 'اتصل بنا اليوم وناقش رؤيتك مع فريقنا المتخصص',
                en: 'Contact us today and discuss your vision with our specialized team'
            },
            'about.ctaButton1': {
                ar: 'اتصل بنا',
                en: 'Contact Us'
            },
            'about.ctaButton2': {
                ar: 'شاهد أعمالنا',
                en: 'View Our Work'
            },

            // Contact Page Translations
            'contact.title': {
                ar: 'اتصل بنا',
                en: 'Contact Us'
            },
            'contact.subtitle': {
                ar: 'نحن هنا لمساعدتك في تحقيق رؤيتك المعمارية',
                en: 'We are here to help you achieve your architectural vision'
            },
            'contact.phoneTitle': {
                ar: 'اتصل بنا',
                en: 'Call Us'
            },
            'contact.phoneDesc': {
                ar: 'متاح 24/7',
                en: 'Available 24/7'
            },
            'contact.emailTitle': {
                ar: 'البريد الإلكتروني',
                en: 'Email'
            },
            'contact.emailDesc': {
                ar: 'سنرد خلال 24 ساعة',
                en: 'We will respond within 24 hours'
            },
            'contact.locationTitle': {
                ar: 'الموقع',
                en: 'Location'
            },
            'contact.location': {
                ar: 'المملكة العربية السعودية',
                en: 'Saudi Arabia'
            },
            'contact.locationDesc': {
                ar: 'زيارة المكتب بموعد مسبق',
                en: 'Office visit by appointment'
            },
            'contact.hoursTitle': {
                ar: 'ساعات العمل',
                en: 'Working Hours'
            },
            'contact.workDays': {
                ar: 'الأحد - الخميس',
                en: 'Sunday - Thursday'
            },
            'contact.friday': {
                ar: 'الجمعة',
                en: 'Friday'
            },
            'contact.saturday': {
                ar: 'السبت',
                en: 'Saturday'
            },
            'contact.off': {
                ar: 'إجازة',
                en: 'Day Off'
            },
            'contact.heading': {
                ar: 'فكر في التغيير!',
                en: 'Think About Change!'
            },
            'contact.text': {
                ar: 'اتصل بنا اليوم لمناقشة مشروعك واستشارة مجانية من فريقنا المتخصص',
                en: 'Contact us today to discuss your project and get a free consultation from our specialized team'
            },
            'contact.formName': {
                ar: 'الاسم الكامل',
                en: 'Full Name'
            },
            'contact.namePlaceholder': {
                ar: 'أدخل اسمك الكامل',
                en: 'Enter your full name'
            },
            'contact.formEmail': {
                ar: 'البريد الإلكتروني',
                en: 'Email'
            },
            'contact.emailPlaceholder': {
                ar: 'أدخل بريدك الإلكتروني',
                en: 'Enter your email'
            },
            'contact.formPhone': {
                ar: 'رقم الهاتف',
                en: 'Phone Number'
            },
            'contact.phonePlaceholder': {
                ar: 'أدخل رقم هاتفك',
                en: 'Enter your phone number'
            },
            'contact.formService': {
                ar: 'نوع الخدمة المطلوبة',
                en: 'Required Service Type'
            },
            'contact.selectService': {
                ar: 'اختر الخدمة',
                en: 'Select Service'
            },
            'contact.formMessage': {
                ar: 'الرسالة',
                en: 'Message'
            },
            'contact.messagePlaceholder': {
                ar: 'أدخل رسالتك هنا...',
                en: 'Enter your message here...'
            },
            'contact.formButton': {
                ar: 'إرسال الرسالة',
                en: 'Send Message'
            },
            'contact.nameError': {
                ar: 'يرجى إدخال الاسم الكامل',
                en: 'Please enter your full name'
            },
            'contact.emailError': {
                ar: 'يرجى إدخال البريد الإلكتروني',
                en: 'Please enter your email'
            },
            'contact.phoneError': {
                ar: 'يرجى إدخال رقم الهاتف',
                en: 'Please enter your phone number'
            },
            'contact.serviceError': {
                ar: 'يرجى اختيار نوع الخدمة',
                en: 'Please select service type'
            },
            'contact.messageError': {
                ar: 'يرجى كتابة رسالتك',
                en: 'Please write your message'
            },
            'contact.successTitle': {
                ar: 'تم إرسال رسالتك بنجاح!',
                en: 'Your message has been sent successfully!'
            },
            'contact.successMessage': {
                ar: 'سنقوم بالرد عليك في أقرب وقت ممكن. شكراً لتواصلك معنا.',
                en: 'We will respond to you as soon as possible. Thank you for contacting us.'
            },

            // Projects Page Translations
            'projects.title': {
                ar: 'مشاريعنا',
                en: 'Our Projects'
            },
            'projects.subtitle': {
                ar: 'استعرض مجموعة من أبرز مشاريعنا التي نفخر بها',
                en: 'Browse a collection of our most prominent projects we are proud of'
            },
            'projects.filterAll': {
                ar: 'جميع المشاريع',
                en: 'All Projects'
            },
            'projects.filterResidential': {
                ar: 'سكني',
                en: 'Residential'
            },
            'projects.filterCommercial': {
                ar: 'تجاري',
                en: 'Commercial'
            },
            'projects.filterInterior': {
                ar: 'ديكور داخلي',
                en: 'Interior'
            },
            'projects.filterLandscape': {
                ar: 'مناظر طبيعية',
                en: 'Landscape'
            },
            'projects.project1Title': {
                ar: 'فيلا سكنية فاخرة',
                en: 'Luxury Residential Villa'
            },
            'projects.project1Desc': {
                ar: 'تصميم فيلا سكنية تجمع بين الفخامة والوظيفية',
                en: 'Residential villa design combining luxury and functionality'
            },
            'projects.project2Title': {
                ar: 'مركز تجاري حديث',
                en: 'Modern Commercial Center'
            },
            'projects.project2Desc': {
                ar: 'تصميم مركز تجاري يجمع بين الجمال والوظيفية',
                en: 'Commercial center design combining beauty and functionality'
            },
            'projects.project3Title': {
                ar: 'مطبخ عصري',
                en: 'Modern Kitchen'
            },
            'projects.project3Desc': {
                ar: 'تصميم ديكور داخلي لمطبخ عصري',
                en: 'Interior decoration design for a modern kitchen'
            },
            'projects.project4Title': {
                ar: 'حديقة منزلية',
                en: 'Home Garden'
            },
            'projects.project4Desc': {
                ar: 'تصميم حديقة منزلية مع مساحات للاسترخاء',
                en: 'Home garden design with relaxation areas'
            },
            'projects.project5Title': {
                ar: 'شقة سكنية عصرية',
                en: 'Modern Residential Apartment'
            },
            'projects.project5Desc': {
                ar: 'تصميم شقة سكنية تجمع بين الأناقة والعمليّة',
                en: 'Residential apartment design combining elegance and practicality'
            },
            'projects.project6Title': {
                ar: 'صالة معيشة فاخرة',
                en: 'Luxury Living Room'
            },
            'projects.project6Desc': {
                ar: 'تصميم ديكور داخلي لصالة معيشة عصرية',
                en: 'Interior decoration design for a modern living room'
            },
            'projects.viewDetails': {
                ar: 'عرض التفاصيل',
                en: 'View Details'
            },
            'projects.modal1Title': {
                ar: 'فيلا سكنية فاخرة',
                en: 'Luxury Residential Villa'
            },
            'projects.modal1Desc': {
                ar: 'تصميم معماري مبتكر لفيلا سكنية فاخرة تتكون من 3 طوابق مع حديقة خاصة ومسابح. تم التركيز على توفير الخصوصية مع الاستفادة القصوى من المساحات والإضاءة الطبيعية.',
                en: 'Innovative architectural design for a luxury residential villa consisting of 3 floors with private garden and swimming pools. Focus was on providing privacy while maximizing space utilization and natural lighting.'
            },
            'projects.features': {
                ar: 'مميزات المشروع:',
                en: 'Project Features:'
            },
            'projects.modal1Feature1': {
                ar: 'تصميم عصري يجمع بين الفخامة والوظيفية',
                en: 'Modern design combining luxury and functionality'
            },
            'projects.modal1Feature2': {
                ar: 'استغلال أمثل للمساحات والإضاءة الطبيعية',
                en: 'Optimal utilization of spaces and natural lighting'
            },
            'projects.modal1Feature3': {
                ar: 'حديقة خاصة مع مسابح ومناطق للاسترخاء',
                en: 'Private garden with swimming pools and relaxation areas'
            },
            'projects.modal1Feature4': {
                ar: 'مواد بناء عالية الجودة وصديقة للبيئة',
                en: 'High-quality and environmentally friendly building materials'
            },
            'projects.ctaTitle': {
                ar: 'مستعد لبدء مشروعك القادم؟',
                en: 'Ready to Start Your Next Project?'
            },
            'projects.ctaSubtitle': {
                ar: 'لنعمل معاً على تحويل رؤيتك إلى واقع ملموس',
                en: 'Let\'s work together to transform your vision into tangible reality'
            },
            'projects.ctaButton': {
                ar: 'ابدأ مشروعك الآن',
                en: 'Start Your Project Now'
            },

            // Hero Section
            'hero.title': {
                ar: 'مكتب عاونية Ninty Angel للتصاميم المعمارية الاحترافية',
                en: 'Ninty Angel Office for Professional Architectural Designs'
            },
            'hero.subtitle': {
                ar: 'نصنع لك أعمال وحلول إبداعية وعصرية تليق بذوقك وتحترم مساحتك. يشرف على مشروعك مجموعة من المهندسين المحترفين والشفوفين لإنتاج لوحة فنية وحلول إبداعية ترضيك وتخاطب خيالك.',
                en: 'We create creative and modern works and solutions that suit your taste and respect your space. Your project is supervised by a group of professional and passionate engineers to produce an artistic painting and creative solutions that satisfy you and address your imagination.'
            },
            'hero.button1': {
                ar: 'خدماتنا',
                en: 'Our Services'
            },
            'hero.button2': {
                ar: 'اتصل بنا',
                en: 'Contact Us'
            },
            'hero.image': {
                ar: 'تصميم معماري',
                en: 'Architectural Design'
            },
            
            // Features Section
            'features.title': {
                ar: 'لماذا تختار Ninty Angel؟',
                en: 'Why Choose Ninty Angel?'
            },
            'features.subtitle': {
                ar: 'نتميز بمجموعة من المزايا التي تجعلنا الخيار الأمثل لمشاريعك',
                en: 'We are distinguished by a set of advantages that make us the ideal choice for your projects'
            },
            'feature1.title': {
                ar: 'فريق محترف',
                en: 'Professional Team'
            },
            'feature1.desc': {
                ar: 'فريق من المهندسين المحترفين مختلفي الخبرات والأذواق، أصحاب شغف وطموح عالي',
                en: 'A team of professional engineers with different experiences and tastes, with passion and high ambition'
            },
            'feature2.title': {
                ar: 'الاهتمام بالتفاصيل',
                en: 'Attention to Detail'
            },
            'feature2.desc': {
                ar: 'نعتمد بالتفاصيل الصغيرة جداً ونؤمن أنها السر الذي يجعل من عملنا مميز',
                en: 'We rely on very small details and believe that they are the secret that makes our work distinctive'
            },
            'feature3.title': {
                ar: 'الالتزام بالمواعيد',
                en: 'Commitment to Deadlines'
            },
            'feature3.desc': {
                ar: 'لا نقلق من الإلتزام بالمواعيد فنحن حريصون جداً على تسليم الأعمال في مواعيدها',
                en: 'We do not worry about meeting deadlines because we are very keen to deliver work on time'
            },
            'feature4.title': {
                ar: 'إبداع خارج الصندوق',
                en: 'Out-of-the-Box Creativity'
            },
            'feature4.desc': {
                ar: 'نفكر خارج الصندوق وتحترم الصندوق أيضاً، ندمج خيال العميل مع احترافية الفريق',
                en: 'We think outside the box and respect the box as well, we combine the client\'s imagination with the team\'s professionalism'
            },
            
            // CTA Section
            'cta.title': {
                ar: 'مستعد لبدء مشروعك؟',
                en: 'Ready to Start Your Project?'
            },
            'cta.subtitle': {
                ar: 'لنتحدث عن رؤيتك ونحولها إلى واقع ملموس',
                en: 'Let\'s talk about your vision and turn it into tangible reality'
            },
            'cta.button': {
                ar: 'ابدأ مشروعك الآن',
                en: 'Start Your Project Now'
            },
            
            // Footer
            'footer.about': {
                ar: 'مكتب عاونية للتصاميم المعمارية الاحترافية، نتميز بالحلول المعمارية الإبداعية الكلاسيكية والحديثة.',
                en: 'A cooperative office for professional architectural designs, we excel in creative classical and modern architectural solutions.'
            },
            'footer.links1': {
                ar: 'روابط سريعة',
                en: 'Quick Links'
            },
            'footer.links2': {
                ar: 'خدماتنا',
                en: 'Our Services'
            },
            'footer.contact': {
                ar: 'معلومات الاتصال',
                en: 'Contact Information'
            },
            'footer.copyright': {
                ar: 'جميع الحقوق محفوظة &copy; 2023 Ninty Angel',
                en: 'All Rights Reserved &copy; 2023 Ninty Angel'
            },
            // أضف هذه الترجمات في كائن translations داخل language.js

// Services Page Translations
'services.title': {
    ar: 'خدماتنا',
    en: 'Our Services'
},
'services.subtitle': {
    ar: 'نقدم مجموعة متنوعة من الخدمات المعمارية والهندسية لتلبية جميع احتياجاتك',
    en: 'We offer a variety of architectural and engineering services to meet all your needs'
},
'services.ctaTitle': {
    ar: 'مستعد لبدء مشروعك؟',
    en: 'Ready to Start Your Project?'
},
'services.ctaSubtitle': {
    ar: 'اتصل بنا اليوم للحصول على استشارة مجانية',
    en: 'Contact us today for a free consultation'
},
'services.ctaButton': {
    ar: 'احصل على استشارة مجانية',
    en: 'Get Free Consultation'
},

// Process Section Translations
'process.title': {
    ar: 'كيف نعمل',
    en: 'How We Work'
},
'process.subtitle': {
    ar: 'خطوات واضحة لتحقيق رؤيتك المعمارية',
    en: 'Clear steps to achieve your architectural vision'
},
'process.step1': {
    ar: 'الاستشارة',
    en: 'Consultation'
},
'process.step1Desc': {
    ar: 'نستمع إلى أفكارك ومتطلباتك ونقدم الاستشارة المناسبة',
    en: 'We listen to your ideas and requirements and provide appropriate consultation'
},
'process.step2': {
    ar: 'التصميم',
    en: 'Design'
},
'process.step2Desc': {
    ar: 'نطور التصاميم الأولية والتفصيلية بناءً على احتياجاتك',
    en: 'We develop preliminary and detailed designs based on your needs'
},
'process.step3': {
    ar: 'المراجعة',
    en: 'Review'
},
'process.step3Desc': {
    ar: 'نراجع التصاميم معك ونجري التعديلات اللازمة',
    en: 'We review designs with you and make necessary modifications'
},
'process.step4': {
    ar: 'التنفيذ',
    en: 'Implementation'
},
'process.step4Desc': {
    ar: 'نشرف على تنفيذ المشروع مع الالتزام بالجودة والمواصفات',
    en: 'We supervise project implementation while adhering to quality and specifications'
},
          // أضف هذه الترجمات في كائن translations داخل language.js

// Service 1 - Building Design
'service1.title': {
    ar: 'تصميم المباني والمشآت',
    en: 'Building and Facility Design'
},
'service1.desc': {
    ar: 'نقدم خدمات تصميم معمارية مبتكرة تناسب مع متطلبات العملاء وأنواعهم وتتماشى مع البيئة المحيطة، سواء كانت بنيات سكنية تجارية، ترفيهية صناعية أو غيرها.',
    en: 'We provide innovative architectural design services that suit customer requirements and types, and are compatible with the surrounding environment, whether they are residential, commercial, entertainment, industrial or other structures.'
},
'service1.feature1': {
    ar: 'تصميم المباني السكنية',
    en: 'Residential Building Design'
},
'service1.feature2': {
    ar: 'تصميم المباني التجارية',
    en: 'Commercial Building Design'
},
'service1.feature3': {
    ar: 'تصميم المنشآت العامة',
    en: 'Public Facilities Design'
},
'service1.feature4': {
    ar: 'الرسومات التنفيذية',
    en: 'Executive Drawings'
},

// Service 2 - Interior Planning
'service2.title': {
    ar: 'تخطيط المساحات الداخلية',
    en: 'Interior Space Planning'
},
'service2.desc': {
    ar: 'نعتمد بتصميم وتنظيم المساحات الداخلية للمباني بطريقة تجمع بين الراحة والفعالية للمستخدمين، مع الأخذ في الاعتبار الجوانب الجمالية والوظيفية.',
    en: 'We design and organize the interior spaces of buildings in a way that combines comfort and efficiency for users, taking into account aesthetic and functional aspects.'
},
'service2.feature1': {
    ar: 'تخطيط المساحات السكنية',
    en: 'Residential Space Planning'
},
'service2.feature2': {
    ar: 'تخطيط المساحات التجارية',
    en: 'Commercial Space Planning'
},
'service2.feature3': {
    ar: 'دراسة تدفق الحركة',
    en: 'Movement Flow Study'
},
'service2.feature4': {
    ar: 'تحسين استغلال المساحات',
    en: 'Space Utilization Optimization'
},

// Service 3 - Interior Design
'service3.title': {
    ar: 'تصميم الديكور الداخلي',
    en: 'Interior Decoration Design'
},
'service3.desc': {
    ar: 'نوفر خدمات تصميم الديكور الداخلي بأسلوب مبتكر وفريد يعكس ذوق العميل ويخلق أجواء مريحة وجذابة داخل المباني.',
    en: 'We provide interior decoration design services in an innovative and unique style that reflects the client\'s taste and creates comfortable and attractive atmospheres inside buildings.'
},
'service3.feature1': {
    ar: 'تصميم ديكور المساكن',
    en: 'Residential Decoration Design'
},
'service3.feature2': {
    ar: 'تصميم ديكور المكاتب',
    en: 'Office Decoration Design'
},
'service3.feature3': {
    ar: 'اختيار الألوان والمواد',
    en: 'Color and Material Selection'
},
'service3.feature4': {
    ar: 'تنسيق الأثاث والإضاءة',
    en: 'Furniture and Lighting Coordination'
},

// Service 4 - Landscape Design
'service4.title': {
    ar: 'تصميم اللاندسكيب والمساحات الخارجية',
    en: 'Landscape and Exterior Spaces Design'
},
'service4.desc': {
    ar: 'نقدم خدمات تصميم المناظر الطبيعية والمساحات الخارجية بما يتناسب مع التصميم المعماري للمباني ويعزز جماليات البيئة المحيطة.',
    en: 'We provide landscape and exterior space design services that are compatible with the architectural design of buildings and enhance the aesthetics of the surrounding environment.'
},
'service4.feature1': {
    ar: 'تصميم الحدائق المنزلية',
    en: 'Home Garden Design'
},
'service4.feature2': {
    ar: 'تصميم المساحات العامة',
    en: 'Public Spaces Design'
},
'service4.feature3': {
    ar: 'أنظمة الري المتطورة',
    en: 'Advanced Irrigation Systems'
},
'service4.feature4': {
    ar: 'اختيار النباتات المناسبة',
    en: 'Suitable Plant Selection'
},

// Service 5 - Project Management
'service5.title': {
    ar: 'إدارة المشاريع',
    en: 'Project Management'
},
'service5.desc': {
    ar: 'نقدم خدمات إدارة المشاريع بكفاءة عالية لضمان تنفيذ المشاريع في الوقت المحدد وبتكلفة معقولة دون التأثير على جودة التنفيذ.',
    en: 'We provide highly efficient project management services to ensure projects are executed on time and at reasonable cost without compromising execution quality.'
},
'service5.feature1': {
    ar: 'التخطيط للمشاريع',
    en: 'Project Planning'
},
'service5.feature2': {
    ar: 'إدارة الجودة',
    en: 'Quality Management'
},
'service5.feature3': {
    ar: 'مراقبة التكاليف',
    en: 'Cost Control'
},
'service5.feature4': {
    ar: 'متابعة التنفيذ',
    en: 'Execution Follow-up'
},

// Service 6 - Technical Consultation
'service6.title': {
    ar: 'استشارات تقنية ومهندسية',
    en: 'Technical and Engineering Consultations'
},
'service6.desc': {
    ar: 'نقدم استشارات تقنية ومهندسية متخصصة للمساعدة في تحليل وتقييم المشاريع المعمارية وتقديم الحلول المناسبة.',
    en: 'We provide specialized technical and engineering consultations to help analyze and evaluate architectural projects and provide appropriate solutions.'
},
'service6.feature1': {
    ar: 'الدراسات الفنية',
    en: 'Technical Studies'
},
'service6.feature2': {
    ar: 'الاستشارات الإنشائية',
    en: 'Structural Consultations'
},
'service6.feature3': {
    ar: 'دراسات الجدوى',
    en: 'Feasibility Studies'
},
'service6.feature4': {
    ar: 'المراجعة الهندسية',
    en: 'Engineering Review'
},

// Services Page Translations
'services.title': {
    ar: 'خدماتنا',
    en: 'Our Services'
},
'services.subtitle': {
    ar: 'نقدم مجموعة متنوعة من الخدمات المعمارية والهندسية لتلبية جميع احتياجاتك',
    en: 'We offer a variety of architectural and engineering services to meet all your needs'
},
'services.ctaTitle': {
    ar: 'مستعد لبدء مشروعك؟',
    en: 'Ready to Start Your Project?'
},
'services.ctaSubtitle': {
    ar: 'اتصل بنا اليوم للحصول على استشارة مجانية',
    en: 'Contact us today for a free consultation'
},
'services.ctaButton': {
    ar: 'احصل على استشارة مجانية',
    en: 'Get Free Consultation'
},

// Process Section
'process.title': {
    ar: 'كيف نعمل',
    en: 'How We Work'
},
'process.subtitle': {
    ar: 'خطوات واضحة لتحقيق رؤيتك المعمارية',
    en: 'Clear steps to achieve your architectural vision'
},
'process.step1': {
    ar: 'الاستشارة',
    en: 'Consultation'
},
'process.step1Desc': {
    ar: 'نستمع إلى أفكارك ومتطلباتك ونقدم الاستشارة المناسبة',
    en: 'We listen to your ideas and requirements and provide appropriate consultation'
},
'process.step2': {
    ar: 'التصميم',
    en: 'Design'
},
'process.step2Desc': {
    ar: 'نطور التصاميم الأولية والتفصيلية بناءً على احتياجاتك',
    en: 'We develop preliminary and detailed designs based on your needs'
},
'process.step3': {
    ar: 'المراجعة',
    en: 'Review'
},
'process.step3Desc': {
    ar: 'نراجع التصاميم معك ونجري التعديلات اللازمة',
    en: 'We review designs with you and make necessary modifications'
},
'process.step4': {
    ar: 'التنفيذ',
    en: 'Implementation'
},
'process.step4Desc': {
    ar: 'نشرف على تنفيذ المشروع مع الالتزام بالجودة والمواصفات',
    en: 'We supervise project implementation while adhering to quality and specifications'
}
        };
    }
}

// Initialize language manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});
