// ============================================
// Display.js — Monitor Display for TV/Lobby
// 1 card per active poli for simultaneous calling
// ============================================

const POLI_COLORS = [
    { accent: '#38bdf8', bg: 'rgba(56,189,248,.10)', glow: 'rgba(56,189,248,.25)' },   // sky
    { accent: '#a78bfa', bg: 'rgba(167,139,250,.10)', glow: 'rgba(167,139,250,.25)' },  // violet
    { accent: '#34d399', bg: 'rgba(52,211,153,.10)', glow: 'rgba(52,211,153,.25)' },    // emerald
    { accent: '#fb923c', bg: 'rgba(251,146,60,.10)', glow: 'rgba(251,146,60,.25)' },    // orange
    { accent: '#f472b6', bg: 'rgba(244,114,182,.10)', glow: 'rgba(244,114,182,.25)' },  // pink
    { accent: '#facc15', bg: 'rgba(250,204,21,.10)', glow: 'rgba(250,204,21,.25)' },    // yellow
    { accent: '#2dd4bf', bg: 'rgba(45,212,191,.10)', glow: 'rgba(45,212,191,.25)' },    // teal
    { accent: '#818cf8', bg: 'rgba(129,140,248,.10)', glow: 'rgba(129,140,248,.25)' },  // indigo
];

const Display = {
    refreshInterval: null,

    init() {
        this.render();
        this.startClock();
        this.refreshInterval = setInterval(() => this.render(), 5000);
    },

    startClock() {
        const updateClock = () => {
            const now = new Date();
            const timeEl = document.getElementById('clock-time');
            const dateEl = document.getElementById('clock-date');
            if (timeEl) timeEl.textContent = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            if (dateEl) dateEl.textContent = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        };
        updateClock();
        setInterval(updateClock, 1000);
    },

    render() {
        const poliList = Utils.get('poli').filter(p => p.status === 'aktif');
        const tanggal = Utils.today();
        const allAntrian = Utils.get('antrian').filter(a => a.tanggal === tanggal);
        const container = document.getElementById('poli-monitors');
        if (!container) return;

        // Set grid columns based on poli count
        const count = poliList.length;
        let cols = count;
        if (count > 4) cols = Math.ceil(count / 2); // 2 rows if > 4
        container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

        container.innerHTML = poliList.map((poli, idx) => {
            const color = POLI_COLORS[idx % POLI_COLORS.length];
            const called = allAntrian.filter(a => a.poli_id === poli.id && (a.status === 'dipanggil' || a.status === 'dilayani'))
                .sort((a, b) => b.nomor.localeCompare(a.nomor));
            const waiting = allAntrian.filter(a => a.poli_id === poli.id && a.status === 'menunggu')
                .sort((a, b) => a.nomor.localeCompare(b.nomor));

            const hasCalled = called.length > 0;
            const currentNum = hasCalled ? called[0].nomor : '—';
            const pasien = hasCalled ? Utils.findPasien(called[0].pasien_id) : null;
            const currentName = pasien ? pasien.nama : '';

            return `<div class="poli-monitor-card" style="--accent:${color.accent};--accent-bg:${color.bg};--accent-glow:${color.glow}">
                <div class="pmc-header">
                    <h3>${poli.nama_poli}</h3>
                    <span class="pmc-badge">${waiting.length} menunggu</span>
                </div>
                <div class="pmc-serving">
                    <div class="pmc-label">${hasCalled ? 'NOMOR ANTRIAN' : 'MENUNGGU'}</div>
                    <div class="pmc-number ${hasCalled ? 'active' : 'idle'}">${currentNum}</div>
                    ${currentName ? `<div class="pmc-name">${currentName}</div>` : '<div class="pmc-name idle-text">Belum ada panggilan</div>'}
                </div>
                <div class="pmc-queue">
                    ${waiting.length > 0 ? waiting.slice(0, 5).map(w => {
                const p = Utils.findPasien(w.pasien_id);
                return `<div class="pmc-queue-row">
                            <span class="pmc-qnum">${w.nomor}</span>
                            <span class="pmc-qname">${p?.nama || '-'}</span>
                            <span class="pmc-qstatus">Menunggu</span>
                        </div>`;
            }).join('') : '<div class="pmc-empty">Tidak ada antrian</div>'}
                    ${waiting.length > 5 ? `<div class="pmc-more">+${waiting.length - 5} antrian lagi</div>` : ''}
                </div>
            </div>`;
        }).join('');
    }
};
