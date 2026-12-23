# Task Context: Dashboard Light Green Theme

Session ID: 2026-12-22-dashboard-light-green
Status: completed

## Current Request
Ubah dashboard EcoTherma AI menjadi warna dasar terang dengan kombinasi hijau.

## Approved Plan
- Palet dari ui-ux-pro-max "Sustainable Energy / Climate Tech": bg #ECFDF5, card #FFFFFF, foreground #064E3B, muted #E8F1F3, muted-fg #475569, border #A7F3D0, primary #047857, accent #10B981, ring #059669, destructive #DC2626.
- Ganti token @theme + class gelap sisa di src/index.css.
- Ganti class gelap hardcoded di src/App.jsx ke tema terang hijau; warna status semantik (rose/amber/cyan) dipertahankan dalam shade aman latar terang.
- Logika MQTT, layout, animasi, teks tidak diubah.

## Context Files
- Tidak ada .opencode/context di project (ContextScout).

## Reference Files
- src/App.jsx
- src/index.css

## Exit Criteria
- [x] Tidak ada sisa kelas dark slate-950/slate-900/fuchsia/indigo di App.jsx & index.css
- [x] Kontras teks utama >= 4.5:1
- [x] npm run build sukses
