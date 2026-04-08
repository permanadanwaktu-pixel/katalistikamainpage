let currentLang = 'ID';
let activeCharts = [];

const dictionary = {
    'ID': { tag: 'Target Kerja Presisi Tinggi', auth: 'Autentikasi Internal', forgot: 'Lupa Password?', help: 'Bantuan', btn: 'Akses Aman', m1: 'Ikhtisar Utama', m2: 'Penjualan & Pemasaran', m3: 'SDM & Keamanan', m4: 'Keuangan', logout: 'Keluar Sistem', viewProf: 'Lihat Detail', amtTitle: 'Pelacakan Live AMT (GPS)' },
    'EN': { tag: 'High Precision Work Target', auth: 'Internal Authentication', forgot: 'Forgot Password?', help: 'Help Center', btn: 'Secure Access', m1: 'Executive Overview', m2: 'Sales & Marketing', m3: 'Human Resources', m4: 'Finance', logout: 'Exit System', viewProf: 'View Details', amtTitle: 'Live AMT Tracking (GPS)' },
    'JP': { tag: '高精度作業目標', auth: '内部認証', forgot: 'パスワードを忘れ', help: 'ヘルプ', btn: '安全なアクセス', m1: 'エグゼクティブ概要', m2: '販売とマーケティング', m3: '人事とセキュリティ', m4: '財務管理', logout: 'ログアウト', viewProf: '詳細を見る', amtTitle: 'ライブAMT追跡' },
    'CN': { tag: '高精度工作目标', auth: '内部身份验证', forgot: '忘记密码？', help: '帮助中心', btn: '安全访问', m1: '执行概况', m2: '销售与市场', m3: '人力资源与安全', m4: '财务管理', logout: '登出系统', viewProf: '查看详情', amtTitle: '实时AMT追踪' },
    'KR': { tag: '고정밀 작업 목표', auth: '내부 인증', forgot: '비밀번호 찾기', help: '도움말', btn: '안전한 액세스', m1: '임원 개요', m2: '영업 및 마케팅', m3: '인사 및 보안', m4: '재무 관리', logout: '시스템 종료', viewProf: '세부 정보', amtTitle: '실시간 AMT 추적' },
    'AR': { tag: 'هدف عمل عالي الدقة', auth: 'المصادقة الداخلية', forgot: 'فقدت كلمة المرور؟', help: 'مساعدة', btn: 'دخول آمن', m1: 'نظرة عامة تنفيذية', m2: 'المبيعات والتسويق', m3: 'الموارد البشرية والأمن', m4: 'المالية والمحاسبة', logout: 'خروج', viewProf: 'عرض التفاصيل', amtTitle: 'تتبع AMT المباشr' },
    'FR': { tag: 'Objectif de Travail de Haute Précision', auth: 'Authentification Interne', forgot: 'Mot de passe oublié?', help: 'Aide', btn: 'Accès Sécurisé', m1: 'Aperçu Exécutif', m2: 'Ventes et Marketing', m3: 'Ressources Humaines', m4: 'Finance et Comptabilité', logout: 'Déconnexion', viewProf: 'Voir Détails', amtTitle: 'Suivi AMT en Direct' }
};

function changeLang(lang) {
    currentLang = lang;
    const d = dictionary[lang];
    document.getElementById('tagline').innerText = d.tag;
    document.getElementById('lbl-auth').innerText = d.auth;
    document.getElementById('btn-forgot').innerText = d.forgot;
    document.getElementById('btn-help').innerText = d.help;
    document.getElementById('loginBtn').innerText = d.btn;
    document.querySelector('[data-key="m1"]').innerText = d.m1;
    document.querySelector('[data-key="m2"]').innerText = d.m2;
    document.querySelector('[data-key="m3"]').innerText = d.m3;
    document.querySelector('[data-key="m4"]').innerText = d.m4;
    document.getElementById('btn-logout').innerText = d.logout;
    document.getElementById('view-prof').innerText = d.viewProf;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.className = btn.innerText === lang ? "lang-btn px-4 py-1.5 bg-white text-pertamina-darkest rounded-full text-[10px] font-black shadow-xl" : "lang-btn px-4 py-1.5 glass-card text-white rounded-full text-[10px] font-black border border-white/20";
    });
    
    if (!document.getElementById('dashboard').classList.contains('hidden')) {
        const activeNav = document.querySelector('.nav-link.bg-pertamina-blue');
        const modId = activeNav.id.replace('nav-', '');
        const modMap = { 'ov': 'overview', 'sl': 'sales', 'hr': 'hr', 'fn': 'finance' };
        switchModule(modMap[modId], activeNav);
    }
}

function updateProfileImg(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => document.getElementById('profileImg').src = e.target.result;
        reader.readAsDataURL(input.files[0]);
    }
}

function login() {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    switchModule('overview', document.getElementById('nav-ov'));
}

function clearCharts() { activeCharts.forEach(c => c.destroy()); activeCharts = []; }

function switchModule(mod, el) {
    const content = document.getElementById('moduleContent');
    const title = document.getElementById('moduleTitle');
    const d = dictionary[currentLang];
    clearCharts();

    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.remove('bg-pertamina-blue', 'text-white');
        l.classList.add('text-white/50');
    });
    el.classList.add('bg-pertamina-blue', 'text-white');
    el.classList.remove('text-white/50');

    if(mod === 'overview') {
        title.innerText = d.m1;
        content.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Revenue Trend</p><canvas id="ov1"></canvas></div>
            <div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Throughput Volume</p><canvas id="ov2"></canvas></div>
            <div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Stock Capacity</p><canvas id="ov3"></canvas></div>
            <div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Distribution Area</p><canvas id="ov4"></canvas></div>
            <div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">KPI Performance</p><canvas id="ov5"></canvas></div>
            <div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Profit Projection</p><canvas id="ov6"></canvas></div>
        </div>`;
        activeCharts.push(new Chart(document.getElementById('ov1'), { type: 'line', data: { labels: ['S','M','T','W','T','F'], datasets: [{label:'Rev', data:[40,52,48,61,59,70], borderColor:'#003D7A', tension:0.4}] } }));
        activeCharts.push(new Chart(document.getElementById('ov2'), { type: 'bar', data: { labels: ['3kg','12kg','Bulk'], datasets: [{data:[300,200,400], backgroundColor:['#007A2E','#003D7A','#F59E0B']}] } }));
        activeCharts.push(new Chart(document.getElementById('ov3'), { type: 'doughnut', data: { labels: ['Filled','Empty'], datasets: [{data:[75,25], backgroundColor:['#007A2E','#F1F5F9']}] } }));
        activeCharts.push(new Chart(document.getElementById('ov4'), { type: 'polarArea', data: { labels: ['A','B','C'], datasets: [{data:[80,65,90], backgroundColor:['#003D7A','#007A2E','#C4161C']}] } }));
        activeCharts.push(new Chart(document.getElementById('ov5'), { type: 'radar', data: { labels: ['Safe','Fill','Fleet','Fin','HR'], datasets: [{label:'Score', data:[90,80,95,85,75], borderColor:'#003D7A'}] } }));
        activeCharts.push(new Chart(document.getElementById('ov6'), { type: 'line', data: { labels: ['Jan','Feb','Mar'], datasets: [{label:'Profit', data:[20,25,30], borderColor:'#007A2E'}] } }));
    } 
    else if(mod === 'sales') {
        title.innerText = d.m2;
        content.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${Array(6).fill(0).map((_, i) => `<div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Sales Analytic ${i+1}</p><canvas id="sl${i}"></canvas></div>`).join('')}
        </div>`;
        for(let i=0; i<6; i++) activeCharts.push(new Chart(document.getElementById('sl'+i), { type: i%2==0?'bar':'line', data: { labels: ['W1','W2','W3','W4'], datasets: [{label:'Value', data:[10,50,40,70], backgroundColor:'#003D7A', borderColor:'#007A2E'}] } }));
    }
    else if(mod === 'hr') {
        title.innerText = d.m3;
        content.innerHTML = `
            <div class="bg-white p-8 rounded-3xl shadow-sm mb-8 border-l-8 border-pertamina-green">
                <h5 class="text-[10px] font-black uppercase text-pertamina-blue mb-4 tracking-widest flex items-center gap-2">
                    <span class="w-2 h-2 bg-red-500 rounded-full animate-ping"></span> ${d.amtTitle}
                </h5>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="p-4 bg-slate-50 rounded-2xl border flex items-center gap-4">
                        <div class="w-10 h-10 bg-pertamina-blue rounded-full flex items-center justify-center text-white font-bold text-xs">BS</div>
                        <div><p class="text-xs font-black">Budi Santoso</p><p class="text-[9px] text-slate-500">📍 KM 57 Tol Japek</p></div>
                    </div>
                    <div class="p-4 bg-slate-50 rounded-2xl border flex items-center gap-4">
                        <div class="w-10 h-10 bg-pertamina-green rounded-full flex items-center justify-center text-white font-bold text-xs">AF</div>
                        <div><p class="text-xs font-black">Ahmad Fauzi</p><p class="text-[9px] text-slate-500">📍 Gate SPPBE</p></div>
                    </div>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${Array(6).fill(0).map((_, i) => `<div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">HR Performance ${i+1}</p><canvas id="hr${i}"></canvas></div>`).join('')}
            </div>`;
        for(let i=0; i<6; i++) activeCharts.push(new Chart(document.getElementById('hr'+i), { type: i%3==0?'doughnut':'bar', data: { labels: ['Active','Off','Leave'], datasets: [{data:[40,5,2], backgroundColor:['#007A2E','#003D7A','#C4161C']}] } }));
    }
    else if(mod === 'finance') {
        title.innerText = d.m4;
        content.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${Array(6).fill(0).map((_, i) => `<div class="bg-white p-6 rounded-3xl shadow-sm"><p class="text-[9px] font-black uppercase text-slate-400 mb-4 text-center">Finance Matrix ${i+1}</p><canvas id="fn${i}"></canvas></div>`).join('')}
        </div>`;
        for(let i=0; i<6; i++) activeCharts.push(new Chart(document.getElementById('fn'+i), { type: i%2==0?'line':'pie', data: { labels: ['Q1','Q2','Q3'], datasets: [{label:'Financial', data:[500,700,600], backgroundColor:['#003D7A','#007A2E','#F59E0B'], borderColor:'#003D7A'}] } }));
    }
}
document.getElementById('dateDisplay').innerText = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });