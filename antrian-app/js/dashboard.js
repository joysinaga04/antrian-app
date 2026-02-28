// ============================================
// Dashboard.js — Admin CRUD & Dashboard Logic
// ============================================

const Dashboard = {
    // --- Poli CRUD ---
    loadPoli() {
        return Utils.get('poli');
    },
    savePoli(data) {
        const all = Utils.get('poli');
        if (data.id) {
            const idx = all.findIndex(p => p.id === data.id);
            if (idx !== -1) all[idx] = { ...all[idx], ...data };
        } else {
            data.id = Utils.genId();
            all.push(data);
        }
        Utils.set('poli', all);
        return data;
    },
    deletePoli(id) {
        Utils.set('poli', Utils.get('poli').filter(p => p.id !== id));
    },

    // --- Dokter CRUD ---
    loadDokter() {
        return Utils.get('dokter');
    },
    saveDokter(data) {
        const all = Utils.get('dokter');
        if (data.id) {
            const idx = all.findIndex(d => d.id === data.id);
            if (idx !== -1) all[idx] = { ...all[idx], ...data };
        } else {
            data.id = Utils.genId();
            // Also create a user account for new dokter
            const users = Utils.get('users');
            const username = data.nama.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '');
            const userId = Utils.genId();
            users.push({ id: userId, nama: data.nama, role: 'dokter', username, password: Utils.hash('dokter123') });
            Utils.set('users', users);
            data.user_id = userId;
            all.push(data);
        }
        Utils.set('dokter', all);
        return data;
    },
    deleteDokter(id) {
        const dok = Utils.get('dokter').find(d => d.id === id);
        if (dok && dok.user_id) {
            Utils.set('users', Utils.get('users').filter(u => u.id !== dok.user_id));
        }
        Utils.set('dokter', Utils.get('dokter').filter(d => d.id !== id));
    },

    // --- Pasien ---
    loadPasien() { return Utils.get('pasien'); },
    findPasienByNik(nik) { return Utils.get('pasien').find(p => p.nik === nik); },
    savePasien(data) {
        const all = Utils.get('pasien');
        if (data.id) {
            const idx = all.findIndex(p => p.id === data.id);
            if (idx !== -1) all[idx] = { ...all[idx], ...data };
        } else {
            data.id = Utils.genId();
            all.push(data);
        }
        Utils.set('pasien', all);
        return data;
    },

    // --- Report ---
    getReport(tanggal, poliId) {
        const antrian = Antrian.getByTanggal(tanggal, poliId);
        const poliList = Utils.get('poli');
        const byPoli = {};
        poliList.forEach(p => { byPoli[p.id] = { poli: p, total: 0, selesai: 0, batal: 0 }; });
        antrian.forEach(a => {
            if (byPoli[a.poli_id]) {
                byPoli[a.poli_id].total++;
                if (a.status === 'selesai') byPoli[a.poli_id].selesai++;
                if (a.status === 'batal') byPoli[a.poli_id].batal++;
            }
        });
        return { antrian, byPoli, total: antrian.length, selesai: antrian.filter(a => a.status === 'selesai').length };
    }
};
