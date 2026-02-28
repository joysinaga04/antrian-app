// ============================================
// Antrian.js — Queue Management Logic
// ============================================

const Antrian = {
    ambilAntrian(pasienId, poliId) {
        const poli = Utils.findPoli(poliId);
        if (!poli) return { success: false, message: 'Poli tidak ditemukan' };
        const dokterList = Utils.get('dokter').filter(d => d.poli_id === poliId);
        if (dokterList.length === 0) return { success: false, message: 'Tidak ada dokter di poli ini' };
        const tanggal = Utils.today();
        const nomor = Utils.getNextQueueNumber(poli.kode_poli, tanggal);
        const entry = {
            id: Utils.genId(), nomor, pasien_id: pasienId, poli_id: poliId, kode_poli: poli.kode_poli,
            dokter_id: dokterList[0].id, tanggal, waktu_daftar: Utils.now(),
            waktu_panggil: null, waktu_selesai: null, status: 'menunggu'
        };
        const all = Utils.get('antrian');
        const exists = all.find(a => a.pasien_id === pasienId && a.tanggal === tanggal && (a.status === 'menunggu' || a.status === 'dipanggil'));
        if (exists) return { success: false, message: 'Anda sudah memiliki antrian aktif hari ini' };
        all.push(entry);
        Utils.set('antrian', all);
        return { success: true, antrian: entry, poli };
    },

    panggilNext(poliId) {
        const all = Utils.get('antrian');
        const tanggal = Utils.today();
        const waiting = all.filter(a => a.poli_id === poliId && a.tanggal === tanggal && a.status === 'menunggu')
            .sort((a, b) => a.nomor.localeCompare(b.nomor));
        if (waiting.length === 0) return { success: false, message: 'Tidak ada antrian menunggu' };
        const next = waiting[0];
        next.status = 'dipanggil';
        next.waktu_panggil = Utils.now();
        Utils.set('antrian', all);
        return { success: true, antrian: next };
    },

    mulaiLayani(antrianId) {
        const all = Utils.get('antrian');
        const item = all.find(a => a.id === antrianId);
        if (!item) return { success: false, message: 'Antrian tidak ditemukan' };
        item.status = 'dilayani';
        Utils.set('antrian', all);
        return { success: true, antrian: item };
    },

    selesai(antrianId) {
        const all = Utils.get('antrian');
        const item = all.find(a => a.id === antrianId);
        if (!item) return { success: false, message: 'Antrian tidak ditemukan' };
        item.status = 'selesai';
        item.waktu_selesai = Utils.now();
        Utils.set('antrian', all);
        return { success: true, antrian: item };
    },

    batal(antrianId) {
        const all = Utils.get('antrian');
        const item = all.find(a => a.id === antrianId);
        if (!item) return { success: false, message: 'Antrian tidak ditemukan' };
        item.status = 'batal';
        Utils.set('antrian', all);
        return { success: true, antrian: item };
    },

    getByTanggal(tanggal, poliId) {
        let all = Utils.get('antrian').filter(a => a.tanggal === tanggal);
        if (poliId) all = all.filter(a => a.poli_id === poliId);
        return all.sort((a, b) => a.nomor.localeCompare(b.nomor));
    },

    getByStatus(status, poliId) {
        const tanggal = Utils.today();
        return Utils.get('antrian').filter(a => a.tanggal === tanggal && a.status === status && (!poliId || a.poli_id === poliId))
            .sort((a, b) => a.nomor.localeCompare(b.nomor));
    },

    getCurrentCalled(poliId) {
        const tanggal = Utils.today();
        return Utils.get('antrian').filter(a => a.tanggal === tanggal && (a.status === 'dipanggil' || a.status === 'dilayani') && (!poliId || a.poli_id === poliId));
    },

    getStatsToday(poliId) {
        const all = this.getByTanggal(Utils.today(), poliId);
        return {
            total: all.length,
            menunggu: all.filter(a => a.status === 'menunggu').length,
            dipanggil: all.filter(a => a.status === 'dipanggil').length,
            dilayani: all.filter(a => a.status === 'dilayani').length,
            selesai: all.filter(a => a.status === 'selesai').length,
            batal: all.filter(a => a.status === 'batal').length,
        };
    },

    getForPasien(pasienId) {
        return Utils.get('antrian').filter(a => a.pasien_id === pasienId).sort((a, b) => b.tanggal.localeCompare(a.tanggal));
    },

    getActive(pasienId) {
        const tanggal = Utils.today();
        return Utils.get('antrian').find(a => a.pasien_id === pasienId && a.tanggal === tanggal && ['menunggu', 'dipanggil', 'dilayani'].includes(a.status));
    }
};
