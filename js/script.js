// ========================================
// الأكيل - Restaurant Website JavaScript
// ========================================

// ========== Menu Data (with sizes) ==========
const menuData = [

    // ===== حلوي الكنافة =====
    {
        id: 'K1',
        name: 'كــنـــافـــة بـالـقـشـطـة',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'القشطة المميزة',
        image: 'imgs/الكنافة K/K1.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 6 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 12 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K2',
        name: 'كـنـافـة بـالــعـسـل',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'عــســـل',
        image: 'imgs/الكنافة K/K2.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 7 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 12 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K3',
        name: 'كــنـــافـــة  جــوز الـهـنـد',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بجوز الهند',
        image: 'imgs/الكنافة K/K3.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 7 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 12 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K4',
        name: 'كــنـــافـــة  بالـجـبـن',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالجبنة',
        image: 'imgs/الكنافة K/K4.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 30 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K5',
        name: 'كــنـــافـــة  جـبـن قـشـطـة',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة جبن وقشة',
        image: 'imgs/الكنافة K/K5.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 30 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K6',
        name: 'كــنـــافـــة  بـالأوريــو',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالأوريو',
        image: 'imgs/الكنافة K/K6.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 30 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K7',
        name: 'كــنـــافـــة  بالنــوتـيـلا',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالنوتيلا',
        image: 'imgs/الكنافة K/K7.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 30 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K8',
        name: 'كــنـــافـــة  بالمكسرات',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالمكسرات',
        image: 'imgs/الكنافة K/K8.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 30 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 60 },
        ]
    },
    {
        id: 'K9',
        name: 'كــنـــافـــة  بالمكسرات',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالتويكس',
        image: 'imgs/الكنافة K/K9.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 60 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K10',
        name: 'كــنـــافـــة  بالــكــتـــكـــات',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالتويكس',
        image: 'imgs/الكنافة K/K10.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 60 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K11',
        name: 'كــنـــافـــة  بالـمـارس',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالـمـارس',
        image: 'imgs/الكنافة K/K11.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 60 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K12',
        name: 'كــنـــافـــة  بالـسـنـيـكـرز',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالـسـنـيـكـرز',
        image: 'imgs/الكنافة K/K12.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 8 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 60 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K13',
        name: 'كــنـــافـــة  بالــكـــنــدر',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالــكـــنــدر',
        image: 'imgs/الكنافة K/K13.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 10 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 60 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K14',
        name: 'كــنـــافـــة  بالـلـوتــس',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالـلـوتــس',
        image: 'imgs/الكنافة K/K14.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 10 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 70 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 90 },
        ]
    },
    {
        id: 'K15',
        name: 'كــنـــافـــة  بـســتــاشــو',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بـســتــاشــو',
        image: 'imgs/الكنافة K/K15.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 10 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 70 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 90 },
        ]
    },
    {
        id: 'K16',
        name: 'كــنـــافـــة  جـ،بـن كــيــري',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة جـ،بـن كــيــري',
        image: 'imgs/الكنافة K/K16.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 10 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 70 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 90 },
        ]
    },
    {
        id: 'K17',
        name: 'كــنـــافـــة  بالـجـلا كــســي',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنافة بالـجـلا كــســي',
        image: 'imgs/الكنافة K/K17.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 10 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 65 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K18',
        name: 'كــنـــافـــة  نــوتــيــلا مع أوريــو',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كــنـــافـــة  نــوتــيــلا مع أوريــو',
        image: 'imgs/الكنافة K/K18.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 10 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 15 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 35 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 45 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 65 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 80 },
        ]
    },
    {
        id: 'K19',
        name: 'كـــــنــــــفــــــاتـــــــــــــي',
        category: 'Kunafa_dessert',
        categoryName: 'حلوي الكنافة',
        description: 'كنفاتي الأصلي',
        image: 'imgs/الكنافة K/K19.png',
        sizes: [
            { label: 'صغير (8 قطع)',   short: 'S',  price: 12 },
            { label: 'وسط (12 قطعة)',  short: 'M',  price: 20 },
            { label: 'كبير (16 قطعة)', short: 'L',  price: 25 },
            { label: 'كبير (16 قطعة)', short: 'xL',  price: 40 },
            { label: 'كبير (16 قطعة)', short: 'xxL',  price: 50 },
            { label: 'كبير (16 قطعة)', short: 'xxxL',  price: 70 },
            { label: 'كبير (16 قطعة)', short: 'xxxxL',  price: 100 },
        ]
    },

    // ===== وجبات البرجر =====
    {
        id: 'B1',
        name: 'وجــبـــة بـــرجـــر دجـــاج عـادي',
        category: 'Brgar_Meals',
        categoryName: 'وجبة برجر',
        description: 'برجر – دجاج – كاتشب – خس - جبن',
        image: 'imgs/الوجبات برجر B/B1.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 7 }
        ]
    },
    {
        id: 'B2',
        name: 'بــرجـــر دجـــاج',
        category: 'Brgar_Meals',
        categoryName: 'وجبة برجر',
        description: 'برجر – دجاج – كاتشب – خس – بطاطس –المشروب "بيبسي',
        image: 'imgs/الوجبات برجر B/B2.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 10 }
        ]
    },
    {
        id: 'B3',
        name: 'بـــرجـــر حـــراق',
        category: 'Brgar_Meals',
        categoryName: 'وجبة برجر',
        description: 'برجر – دجاج – كاتشب – شطة – خس – جبن – بطاطس',
        image: 'imgs/الوجبات برجر B/B3.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 7 }
        ]
    },
    {
        id: 'B4',
        name: 'وجــبـــة بـــرجـــر دبـــل',
        category: 'Brgar_Meals',
        categoryName: 'وجبة برجر',
        description: 'برجر – دبل دجاج – كاتشب – خس – جبن – بطاطس –المشروب "بيبسي',
        image: 'imgs/الوجبات برجر B/B3.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 14 }
        ]
    },
    {
        id: 'B5',
        name: 'بـــرجـــر تــشــيــز',
        category: 'Brgar_Meals',
        categoryName: 'وجبة برجر',
        description: 'برجر – دجاج – كاتشب – خس – جبنتين – بطاطس',
        image: 'imgs/الوجبات برجر B/B3.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 8 }
        ]
    },

    // ===== المطبق =====
    {
        id: 'M1',
        name: 'مــطــبــق دجـــاج',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على كراث و بيض و دجاج',
        image: 'imgs/M المطبق/M1.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 6 }
        ]
    },
    {
        id: 'M2',
        name: 'مــطــبــق جـــبــن',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'مطبق بالجبن',
        image: 'imgs/M المطبق/M2.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 7 }
        ]
    },
    {
        id: 'M3',
        name: 'مــطــبــق خــضــار',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على كراث و بيض',
        image: 'imgs/M المطبق/M3.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 5 }
        ]
    },
    {
        id: 'M4',
        name: 'مــطــبــق حـــالــــي',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على كراث و بيض',
        image: 'imgs/M المطبق/M4.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 8 }
        ]
    },
    {
        id: 'M5',
        name: 'مــطــبــق مــشــكــل',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على كراث و بيض و دجاج وجبن',
        image: 'imgs/M المطبق/M5.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 9 }
        ]
    },
    {
        id: 'M6',
        name: 'مــطــبــق جـــبــن خـــضــار',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على جبن وبيض و كراث',
        image: 'imgs/M المطبق/M6.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 8 }
        ]
    },
    {
        id: 'M7',
        name: 'مــطــبــق جـــبــن بــيــض',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على جبن وبيض',
        image: 'imgs/M المطبق/M7.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 8 }
        ]
    },
    {
        id: 'M8',
        name: 'مــطــبــق جــبــنــتــيــن',
        category: 'Almtabaq',
        categoryName: 'مطبق',
        description: 'يحتوي على جن شيدر و جبن سائل',
        image: 'imgs/ذرة C/M8.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 10 }
        ]
    },
    
 // ===== كوب الكنافة =====
    {
        id: 'CU1',
        name: 'كــوب كــنـــافـــة  كــيــري',
        category: 'KunafaCup',
        categoryName: 'ذكوب كنافةة',
        description: 'كوب ذرة زبدة و ملح و ليمون',
        image: 'imgs/كـوب كــنـــافـــة  CU/CU1.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 25 }
        ]
    },
    {
        id: 'CU2',
        name: 'كــوب كــنـــافـــة  مــشــكــل على حسب الطلب',
        category: 'KunafaCup',
        categoryName: 'ذكوب كنافةة',
        description: 'جلاكسي – كندر – سنكرز ... 24 حبة – 36 حبة – 48 حبة',
        image: 'imgs/كـوب كــنـــافـــة  CU/CU2.png',
        sizes: [
            { label: 'صغير (24 قطع)',   short: 'S',  price: 25 },
            { label: 'وسط (36 قطعة)',  short: 'M',  price: 38 },
            { label: 'كبير (48 قطعة)', short: 'L',  price: 50 },

        ]
    },
  

    // ===== الذرة =====
    {
        id: 'C1',
        name: 'كــوب ذرة بالـلــيمــون',
        category: 'Alzura',
        categoryName: 'ذرة',
        description: 'كوب ذرة زبدة و ملح و ليمون',
        image: 'imgs/ذرة C/C1.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 5 }
        ]
    },
    {
        id: 'C2',
        name: 'كــوب ذرة بالـفـلـفـل الأسـود',
        category: 'Alzura',
        categoryName: 'ذرة',
        description: 'كــوب ذرة بالـفـلـفـل الأسـود...',
        image: 'imgs/ذرة C/C2.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 10 }
        ]
    },
    {
        id: 'C3',
        name: 'كــوب ذرة بالــزبــدة',
        category: 'Alzura',
        categoryName: 'ذرة',
        description: 'كوب ذرة بالملح والزبدة',
        image: 'imgs/ذرة C/C3.png',
        sizes: [
            { label: 'الـــســعــر : ', short: '', price: 10 }
        ]
    },
  

    // ===== المشروبات =====
    {
        id: 'R1',
        name: 'عصير الـقـبـطـان بـرتـقـال',
        category: 'drinks',
        categoryName: 'عصير',
        description: '',
        image: 'imgs/R المشروبات/R1.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
    {
        id: 'R2',
        name: 'عصير ربـيـع بـرتـقـال',
        category: 'drinks',
        categoryName: 'عصير',
        description: '',
        image: 'imgs/R المشروبات/R2.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
    {
        id: 'R3',
        name: 'بـيـبـسي صـغـيـر',
        category: 'drinks',
        categoryName: 'بيبسي',
        description: '',
        image: 'imgs/R المشروبات/R3.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
   {
        id: 'R4',
        name: 'بـيـبـسي صـغـيـر دايــت',
        category: 'drinks',
        categoryName: 'بيبسي',
        description: '',
        image: 'imgs/R المشروبات/R4.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 1.5 }
        ]
    },
    {
        id: 'R5',
        name: 'ميراندا برتقال صـغـيـر',
        category: 'drinks',
        categoryName: 'ميراندا',
        description: '',
        image: 'imgs/R المشروبات/R5.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
    {
        id: 'R6',
        name: 'ميراندا ليمون صـغـيـر',
        category: 'drinks',
        categoryName: 'ميراندا',
        description: '',
        image: 'imgs/R المشروبات/R6.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
    {
        id: 'R7',
        name: 'سيفن آب صـغـيـر',
        category: 'drinks',
        categoryName: 'سيفن آب',
        description: '',
        image: 'imgs/R المشروبات/R7.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
    {
        id: 'R8',
        name: 'سيفن آب دايــت صـغـيـر',
        category: 'drinks',
        categoryName: 'سيفن آب',
        description: '',
        image: 'imgs/R المشروبات/R8.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 1.5 }
        ]
    },
    {
        id: 'R9',
        name: 'مـاونـتـيـن ديــــو صـغـيـر',
        category: 'drinks',
        categoryName: 'ديو',
        description: '',
        image: 'imgs/R المشروبات/R9.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 2 }
        ]
    },
    {
        id: 'R10',
        name: 'سـوبـيـا الـشـعـيـر طـبـيـعـي',
        category: 'drinks',
        categoryName: 'سوبيا',
        description: '',
        image: 'imgs/R المشروبات/R10.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 20 }
        ]
    },
    {
        id: 'R11',
        name: 'مـيـاه كـبـيـر',
        category: 'drinks',
        categoryName: 'مياه',
        description: '',
        image: 'imgs/R المشروبات/R11.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 1 }
        ]
    },
    {
        id: 'R12',
        name: 'مـيـاه صـغـيـر',
        category: 'drinks',
        categoryName: 'مياه',
        description: '',
        image: 'imgs/R المشروبات/R12.png',
        sizes: [
            { label: 'الـــســعــر', short: '', price: 0.5 }
        ]
    },

];

// ========== Initialize AOS ==========
AOS.init({ duration: 1000, once: true, offset: 100 });

// ========== Navbar Scroll Effect ==========
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    navbar.classList.toggle('scrolled', window.scrollY > 100);
});

// ========== Active Navigation Link ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.pageYOffset >= section.offsetTop - 200) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) link.classList.add('active');
    });
});

// ========== Smooth Scrolling ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({ top: target.offsetTop - document.querySelector('.navbar').offsetHeight, behavior: 'smooth' });
            const nc = document.querySelector('.navbar-collapse');
            if (nc.classList.contains('show')) nc.classList.remove('show');
        }
    });
});

// ========== Render Menu Items ==========
function renderMenuItems(items) {
    const menuGrid  = document.getElementById('menuGrid');
    const noResults = document.getElementById('noResults');
    menuGrid.innerHTML = '';

    if (items.length === 0) { noResults.style.display = 'block'; return; }
    noResults.style.display = 'none';

    items.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'menu-item';
        el.setAttribute('data-aos', 'fade-up');
        el.setAttribute('data-aos-delay', (index % 6) * 100);

        const defaultSize = item.sizes[0];
        const hasMulti    = item.sizes.length > 1;

        const sizeCells = item.sizes.map((s, i) =>
            `<div class="size-cell ${i === 0 ? 'selected' : ''}"
                  onclick="selectSize(this, '${item.name}', '${s.label}', ${s.price})"
                  title="${s.label}"
                  data-name="${item.name}" data-size="${s.label}" data-price="${s.price}">
                <span class="sc-short">${s.short || s.label}</span>
                <span class="sc-price">${s.price}<span class="sc-unit">﷼</span></span>
             </div>`
        ).join('');

        el.innerHTML = `
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="menu-item-code">كود: ${item.id}</span>
                <span class="menu-item-category">${item.categoryName}</span>
            </div>
            <div class="menu-item-content">
                <h4 class="menu-item-title">${item.name}</h4>
                <p class="menu-item-description">${item.description}</p>

                <div class="sizes-grid">${sizeCells}</div>

                
                    
                    
                    
            </div>`;

        menuGrid.appendChild(el);
    });

    AOS.refresh();
}

// ========== Select Size ==========
function selectSize(cell, itemName, sizeLabel, price) {
    cell.closest('.sizes-grid').querySelectorAll('.size-cell').forEach(c => c.classList.remove('selected'));
    cell.classList.add('selected');
    const btn = cell.closest('.menu-item').querySelector('.order-btn');
    btn.dataset.name  = itemName;
    btn.dataset.size  = sizeLabel;
    btn.dataset.price = price;
}

// ========== Order via WhatsApp ==========
function orderSelectedItem(btn) {
    const msg = `مرحباً، أود طلب:\n• ${btn.dataset.name} - ${btn.dataset.size}\n• السعر: ${btn.dataset.price} ريال`;
    window.open(`https://wa.me/966570595003?text=${encodeURIComponent(msg)}`, '_blank');
}

function orderItem(itemName, price) {
    const msg = `مرحباً، أود طلب: ${itemName} بسعر ${price} ريال`;
    window.open(`https://wa.me/966570595003?text=${encodeURIComponent(msg)}`, '_blank');
}

// ========== Filter & Search ==========
let currentFilter = 'all';

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        currentFilter = this.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        applyFilterAndSearch();
    });
});

document.getElementById('menuSearch').addEventListener('input', applyFilterAndSearch);

function applyFilterAndSearch() {
    const term = document.getElementById('menuSearch').value.toLowerCase();
    let filtered = currentFilter === 'all' ? menuData : menuData.filter(i => i.category === currentFilter);
    if (term) filtered = filtered.filter(i => i.name.toLowerCase().includes(term) || i.description.toLowerCase().includes(term));
    renderMenuItems(filtered);
}

// ========== Back to Top ==========
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTopBtn.classList.toggle('show', window.pageYOffset > 300));
backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ========== Init ==========
document.addEventListener('DOMContentLoaded', function() {
    renderMenuItems(menuData);
    new bootstrap.Carousel(document.getElementById('heroCarousel'), { interval: 5000, pause: 'hover' });
});

// ========== Lazy Load ==========
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    document.querySelectorAll('img[loading="lazy"]').forEach(img => obs.observe(img));
}

console.log('%c🍽️ مرحباً بك في موقع الأكيل! 🍽️', 'color: #dc3545; font-size: 20px; font-weight: bold;');
