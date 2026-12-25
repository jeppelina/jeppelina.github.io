/* The scoring, the optimiser and the checks of the seating tool, running in the browser.
   Same model as the original bord.py: higher is better, penalties are negative. Everything is kept in localStorage. */
(() => {
  "use strict";
  const NYCKEL = "bordsplacering", ska = g => g && g.med !== false && !g.utesluten, SLUMP = n => Math.floor(Math.random() * n);

  function byggPlatser(bord) {
    const ut = [];
    for (const b of bord) {
      if ((b.typ || "lang") === "lang") { for (const s of ["A", "B"]) for (let i = 0; i < +b.per_sida; i++) ut.push({ id: `${b.id}:${s}${i + 1}`, bord: b.id, sida: s, pos: i, n: +b.per_sida, lang: true }); }
      else for (let i = 0; i < +b.platser; i++) ut.push({ id: `${b.id}:${i + 1}`, bord: b.id, sida: "", pos: i, n: +b.platser, lang: false });
    }
    return ut;
  }
  // Nearness from 0 to 1. NARA is beside, opposite or diagonal.
  const SAMMA = { 1: 1, 2: 0.45, 3: 0.2 }, MOT = { 0: 0.9, 1: 0.75, 2: 0.35, 3: 0.15 }, NARA = 0.75;
  function narhet(p, q) {
    if (p.bord !== q.bord || p.id === q.id) return 0;
    let d = Math.abs(p.pos - q.pos);
    if (p.lang) return p.sida === q.sida ? SAMMA[d] ?? 0.05 : MOT[d] ?? 0.05;
    d = Math.min(d, p.n - d); return SAMMA[d] ?? 0.1;
  }
  function steg(p, q) {
    if (p.bord !== q.bord) return null;
    const d = Math.abs(p.pos - q.pos);
    return p.lang ? d + (p.sida !== q.sida ? 1 : 0) : Math.min(d, p.n - d);
  }
  const parnyckel = (a, b) => [a, b].sort().join("+");
  const beskrivParkrav = k => { const t = k.krav || "max"; return t === "max" ? `högst ${k.steg ?? 2} steg ifrån varandra` : { mittemot: "mittemot varandra", bredvid: "bredvid varandra", fritt: "inget krav" }[t]; };

  class Modell {
    constructor(lage, altNamn, profil = "standard") {
      this.platser = byggPlatser(lage.bord); this.S = this.platser.length;
      this.pidx = new Map(this.platser.map((p, i) => [p.id, i]));
      this.P = this.platser.map(p => this.platser.map(q => narhet(p, q)));
      this.bordidx = new Map(lage.bord.map((b, i) => [b.id, i])); this.T = lage.bord.length;
      this.platsbord = this.platser.map(p => this.bordidx.get(p.bord)); this.bordkant = lage.bord.map(b => b.kant || "bada");
      this.kap = Array(this.T).fill(0); this.platsbord.forEach(t => this.kap[t]++); this.totkap = this.S || 1;
      this.gaster = lage.gaster.filter(ska); this.N = this.gaster.length; this.gidx = new Map(this.gaster.map((g, i) => [g.id, i]));
      const a = lage.alternativ[altNamn] || {}, plac = a.platser || {};
      this.pos = this.gaster.map(g => this.pidx.get(plac[g.id]) ?? -1);
      this.last = new Set((a.last || []).filter(x => this.gidx.has(x)).map(x => this.gidx.get(x)));
      this.gruppnamn = [...new Set(this.gaster.map(g => g.grupp).filter(Boolean))].sort(); this.grupp = this.gaster.map(g => this.gruppnamn.indexOf(g.grupp));
      const kluster = new Map(lage.kluster.map(k => [k.id, k]));
      const los = r => kluster.has(r) ? [...new Set(kluster.get(r).medlemmar)].filter(x => this.gidx.has(x)).map(x => this.gidx.get(x)) : this.gidx.has(r) ? [this.gidx.get(r)] : [];
      const parvikt = +(lage.meta?.parvikt ?? 8), sett = new Set(); this.komp = []; this.globala = [];
      const lagg = (typ, m, data, vikt, extra) => this.komp.push({ typ, m: [...new Set(m)], data, vikt, extra });
      this.gaster.forEach((g, i) => {
        const j = this.gidx.get(g.partner); if (j === undefined || j === i) return;
        const n = parnyckel(g.id, g.partner); if (sett.has(n)) return; sett.add(n);
        const krav = (lage.parkrav || {})[n] || {}; if (krav.krav !== "fritt") lagg("par", [i, j], [Math.min(i, j), Math.max(i, j)], +(krav.vikt ?? parvikt), krav);
      });
      for (const k of lage.kluster) { const m = los(k.id); if (m.length >= 2) lagg("kluster", m, m, +(k.vikt ?? 1), k.id); }
      for (const r of lage.regler) {
        if (r.aktiv === false) continue;
        const v = +(r.vikt ?? 1), A = los(r.a), B = los(r.b);
        if (r.typ === "blanda_grupper") this.globala.push([r.typ, v * (profil === "blanda" ? 4 : 1)]);
        else if (r.typ === "jamn") this.globala.push([r.typ, v]);
        else if (r.typ === "mittemot") { if (A.length && B.length) lagg(r.typ, [A[0], B[0]], [A[0], B[0]], v, r); }
        else if (r.typ === "granne") { if (A.length && B.length && A[0] !== B[0]) lagg(r.typ, [A[0], B[0]], [A[0], B[0]], v, r); }
        else if (r.typ === "samma_bord" || r.typ === "inte_samma_bord") { if (A.length && B.length) lagg(r.typ, [...A, ...B], [A, B], v, r); }
        else if (r.typ === "bord") { if (A.length && this.bordidx.has(r.bord)) lagg(r.typ, A, [A, this.bordidx.get(r.bord)], v, r); }
        else if (r.typ === "mitten" || r.typ === "kant") { if (A.length) lagg(r.typ, A, A, v, r); }
      }
      for (let i = 0; i < this.N; i++) lagg("kompakt", [i], [i], 0.02, null);
      this.gkomp = Array.from({ length: this.N }, () => []); this.komp.forEach(c => c.m.forEach(g => this.gkomp[g].push(c)));
      this.forbered();
    }
    forbered() {
      this.ps = Array(this.S).fill(-1);
      this.pos.forEach((s, g) => { if (s >= 0) { if (this.ps[s] >= 0) this.pos[g] = -1; else this.ps[s] = g; } });
      this.cnt = Array(this.T).fill(0); this.gcnt = Array.from({ length: this.T }, () => Array(this.gruppnamn.length).fill(0));
      this.pos.forEach((s, g) => { if (s >= 0) this.rakna(g, this.platsbord[s], 1); });
    }
    rakna(g, t, d) { if (t < 0) return; this.cnt[t] += d; if (this.grupp[g] >= 0) this.gcnt[t][this.grupp[g]] += d; }
    bordFor(g) { return this.pos[g] >= 0 ? this.platsbord[this.pos[g]] : -1; }
    varde(c) {
      const { pos, P } = this, v = c.vikt, r = c.extra;
      switch (c.typ) {
        case "par": case "granne": {
          const [i, j] = c.data; if (pos[i] < 0 || pos[j] < 0) return -v;
          const p = this.platser[pos[i]], q = this.platser[pos[j]], st = steg(p, q); if (st === null) return -v;
          const art = r.krav || "max"; let miss;
          if (art === "mittemot") miss = p.lang ? st - 1 + (p.sida !== q.sida ? 0 : 2) : Math.floor(p.n / 2) - st;
          else if (art === "bredvid") miss = st - 1 + (p.lang && p.sida !== q.sida ? 2 : 0);
          else miss = st - (r.steg ?? 2);
          return miss <= 0 ? 0 : -v * Math.min(1, 0.3 + 0.15 * miss);
        }
        case "kluster": {
          const m = c.data, k = m.length, basta = Array(k).fill(0); let summa = 0;
          for (let x = 0; x < k; x++) { if (pos[m[x]] < 0) continue; const rad = P[pos[m[x]]]; for (let y = x + 1; y < k; y++) { if (pos[m[y]] < 0) continue; const p = rad[pos[m[y]]]; summa += p; if (p > basta[x]) basta[x] = p; if (p > basta[y]) basta[y] = p; } }
          let b = 0; for (const x of basta) b += x;
          return v * (0.6 * b / k + 0.4 * summa / (k * (k - 1) / 2));
        }
        case "mittemot": {
          const [i, j] = c.data; if (pos[i] < 0 || pos[j] < 0) return -v;
          const p = this.platser[pos[i]], q = this.platser[pos[j]]; if (p.bord !== q.bord) return -v;
          const lo = +(r.min ?? 1), hi = +(r.max ?? 2); let d = Math.abs(p.pos - q.pos), miss;
          if (p.lang) { if (p.sida !== q.sida && lo <= d && d <= hi) return 0; miss = (p.sida === q.sida ? 2 : 0) + Math.max(0, lo - d, d - hi); }
          else { d = Math.min(d, p.n - d); const halv = Math.floor(p.n / 2); if (halv - hi <= d && d <= halv - lo) return 0; miss = Math.max(0, halv - hi - d, d - (halv - lo)); }
          return -v * Math.min(1, 0.3 + 0.2 * miss);
        }
        case "samma_bord": case "inte_samma_bord": {
          const [A, B] = c.data; let n = 0, samma = 0;
          for (const a of A) { const ta = this.bordFor(a); for (const b of B) if (a !== b) { n++; if (ta >= 0 && ta === this.bordFor(b)) samma++; } }
          return n ? (c.typ === "samma_bord" ? -v * (1 - samma / n) : -v * samma / n) : 0;
        }
        case "bord": { const [A, t] = c.data; let fel = 0; for (const a of A) if (this.bordFor(a) !== t) fel++; return -v * fel / A.length; }
        case "mitten": {
          const tol = +(r.tolerans ?? 2); let s = 0;
          for (const a of c.data) { if (pos[a] < 0) { s += 3; continue; } const p = this.platser[pos[a]]; if (p.lang) s += Math.max(0, Math.abs(p.pos - (p.n - 1) / 2) - tol); }
          return -v * s / c.data.length;
        }
        case "kant": {
          const tol = +(r.tolerans ?? 3); let s = 0;
          for (const a of c.data) {
            if (pos[a] < 0) { s += 1; continue; }
            const p = this.platser[pos[a]]; if (!p.lang) continue;
            const kant = this.bordkant[this.platsbord[pos[a]]], avst = [];
            if (kant === "bada" || kant === "start") avst.push(p.pos); if (kant === "bada" || kant === "slut") avst.push(p.n - 1 - p.pos);
            if (!avst.length) { s += 1; continue; }
            const over = Math.min(...avst) - (tol - 1); if (over > 0) s += Math.min(1, 0.3 + 0.1 * over);
          }
          return -v * s / c.data.length;
        }
        case "kompakt": { const s = pos[c.data[0]]; if (s < 0) return 0; const p = this.platser[s]; return !p.lang || p.n < 2 ? 0 : -v * Math.abs(p.pos - (p.n - 1) / 2) / (p.n - 1); }
      }
      return 0;
    }
    globalt() {
      let v = 0; const n = this.cnt.reduce((a, b) => a + b, 0);
      for (const [typ, vikt] of this.globala) {
        if (typ === "jamn") { for (let t = 0; t < this.T; t++) v -= vikt * 0.1 * (this.cnt[t] - n * this.kap[t] / this.totkap) ** 2; }
        else for (let g = 0; g < this.gruppnamn.length; g++) { let ng = 0; for (let t = 0; t < this.T; t++) ng += this.gcnt[t][g]; if (ng < 2) continue; for (let t = 0; t < this.T; t++) v -= vikt * (this.gcnt[t][g] - ng * this.kap[t] / this.totkap) ** 2 / ng; }
      }
      return v;
    }
    total() { let v = this.globalt(); for (const c of this.komp) v += this.varde(c); return v; }
    // Swap what is on two seats. Returns the change in score.
    byt(s1, s2) {
      const g1 = this.ps[s1], g2 = this.ps[s2]; if (g1 < 0 && g2 < 0) return 0;
      const ber = new Set(); if (g1 >= 0) this.gkomp[g1].forEach(c => ber.add(c)); if (g2 >= 0) this.gkomp[g2].forEach(c => ber.add(c));
      const t1 = this.platsbord[s1], t2 = this.platsbord[s2], glob = t1 !== t2 && this.globala.length > 0;
      let d = glob ? -this.globalt() : 0; for (const c of ber) d -= this.varde(c);
      this.ps[s1] = g2; this.ps[s2] = g1;
      if (g1 >= 0) { this.pos[g1] = s2; if (t1 !== t2) { this.rakna(g1, t1, -1); this.rakna(g1, t2, 1); } }
      if (g2 >= 0) { this.pos[g2] = s1; if (t1 !== t2) { this.rakna(g2, t2, -1); this.rakna(g2, t1, 1); } }
      if (glob) d += this.globalt(); for (const c of ber) d += this.varde(c);
      return d;
    }
    placeringar() { const ut = {}; this.pos.forEach((s, i) => { if (s >= 0) ut[this.gaster[i].id] = this.platser[s].id; }); return ut; }
  }

  // Simulated annealing with swaps of one seat, two neighbours or two facing each other. Pauses so that the page stays alive.
  async function optimera(m, sekunder) {
    if (m.N > m.S) throw new Error(`${m.N} gäster men bara ${m.S} platser. Lägg till platser först.`);
    m.last = new Set([...m.last].filter(g => m.pos[g] >= 0));
    const lediga = m.ps.map((g, s) => g < 0 ? s : -1).filter(s => s >= 0); for (let i = lediga.length - 1; i > 0; i--) { const j = SLUMP(i + 1); [lediga[i], lediga[j]] = [lediga[j], lediga[i]]; }
    for (let g = 0; g < m.N; g++) if (m.pos[g] < 0) m.pos[g] = lediga.pop(); m.forbered();
    const fasta = new Set([...m.last].map(g => m.pos[g])), ror = m.platser.map((_, s) => s).filter(s => !fasta.has(s)); if (ror.length < 2) return;
    const hitta = id => { const s = m.pidx.get(id); return s === undefined || fasta.has(s) ? -1 : s; };
    const hoger = m.platser.map(p => hitta(p.lang ? `${p.bord}:${p.sida}${p.pos + 2}` : `${p.bord}:${(p.pos + 1) % p.n + 1}`)), mitt = m.platser.map(p => p.lang ? hitta(`${p.bord}:${p.sida === "A" ? "B" : "A"}${p.pos + 1}`) : -1);
    let poang = m.total(), basta = poang, bastaPos = m.pos.slice(), start = performance.now(), paus = start, T = 2;
    for (let it = 0; ; it++) {
      if (it % 200 === 0) { const nu = performance.now(), f = (nu - start) / 1000 / sekunder; if (f >= 1) break; T = 2 * Math.pow(0.005, f); if (nu - paus > 30) { await new Promise(r => setTimeout(r)); paus = performance.now(); } }
      const s1 = ror[SLUMP(ror.length)], s2 = ror[SLUMP(ror.length)]; if (s1 === s2) continue;
      const r = Math.random(), byten = [[s1, s2]];
      if (r >= 0.7) { const nb = r < 0.85 ? hoger : mitt, a = nb[s1], b = nb[s2]; if (a < 0 || b < 0 || new Set([s1, s2, a, b]).size < 4) continue; byten.push([a, b]); }
      let d = 0; for (const [x, y] of byten) d += m.byt(x, y);
      if (d >= 0 || Math.random() < Math.exp(d / T)) { poang += d; if (poang > basta + 1e-9) { basta = poang; bastaPos = m.pos.slice(); } }
      else for (const [x, y] of byten.reverse()) m.byt(x, y);
    }
    m.pos = bastaPos; m.forbered();
  }

  const PROFILER = { standard: "klustren först", blanda: "mer blandade grupper", nya: "samma regler, ny slump" };
  async function forslag(lage, fran, till, sekunder) {
    const kalla = lage.alternativ[fran]; if (!kalla) throw new Error(`Alternativ ${fran} finns inte.`);
    const skydd = till.filter(t => lage.alternativ[t]?.skyddad); if (skydd.length) throw new Error(`Alternativ ${skydd.join(", ")} är skyddat och skrivs inte över. Välj en annan bokstav eller lås upp det först.`);
    const bas = JSON.parse(JSON.stringify(lage));
    for (const [k, namn] of till.entries()) {
      const profil = ["standard", "blanda", "nya"][k % 3], m = new Modell(bas, fran, profil); await optimera(m, sekunder);
      const plac = m.placeringar(), nu = new Date(), tva = x => String(x).padStart(2, "0");
      lage.alternativ[namn] = { namn: `Förslag ${namn}`, beskrivning: `Från ${fran}, ${PROFILER[profil]}, ${tva(nu.getDate())}/${tva(nu.getMonth() + 1)} ${tva(nu.getHours())}:${tva(nu.getMinutes())}`, platser: plac, last: (kalla.last || []).filter(g => g in plac) };
    }
  }

  // ---- checks
  function namnPa(lage, ref) {
    const g = lage.gaster.find(x => x.id === ref); if (g) return g.namn;
    const k = lage.kluster.find(x => x.id === ref); if (!k) return String(ref); if (k.namn) return `klustret "${k.namn}"`;
    const m = k.medlemmar.map(x => (lage.gaster.find(g => g.id === x)?.namn || "?").split(" ")[0]); return `klustret "${m.slice(0, 3).join(", ")}${m.length > 3 ? ` +${m.length - 3}` : ""}"`;
  }
  function beskrivRegel(lage, r) {
    const a = namnPa(lage, r.a), b = namnPa(lage, r.b);
    return { mittemot: `${a} mittemot ${b}, förskjuten ${r.min ?? 1} till ${r.max ?? 2}`, samma_bord: `${a} vid samma bord som ${b}`, inte_samma_bord: `${a} inte vid samma bord som ${b}`, bord: `${a} vid ${lage.bord.find(x => x.id === r.bord)?.namn || r.bord}`, kant: `${a} nära kanten (bland de ${r.tolerans ?? 3} yttersta platserna)`, granne: `${a} och ${b} ${beskrivParkrav(r)}`, mitten: `${a} nära mitten av bordet` }[r.typ] || r.typ;
  }
  function visaPlats(lage, sid) { const [bid, rest] = sid.split(":"), n = lage.bord.find(b => b.id === bid)?.namn || bid; return /^[AB]/.test(rest) ? `${n}, sida ${rest[0]} plats ${rest.slice(1)}` : `${n}, plats ${rest}`; }
  function kontrollera(lage, alt) {
    const plac = lage.alternativ[alt].platser || {}, m = new Modell(lage, alt), med = lage.gaster.filter(ska), fel = [], varningar = [], upptagen = {};
    if (med.length > m.S) fel.push(`${med.length} gäster men bara ${m.S} platser.`);
    for (const [gid, sid] of Object.entries(plac)) {
      const g = lage.gaster.find(x => x.id === gid), namn = g ? g.namn : gid;
      if (!g) { fel.push(`Okänd gäst ${gid} har en plats.`); continue; }
      if (!ska(g)) fel.push(`${namn} har en plats men ska inte placeras.`);
      if (!m.pidx.has(sid)) fel.push(`${namn} sitter på ${sid}, en plats som inte finns längre.`);
      else if (upptagen[sid]) fel.push(`${visaPlats(lage, sid)} har två gäster: ${upptagen[sid]} och ${namn}.`); else upptagen[sid] = namn;
    }
    const saknas = med.filter(g => !(g.id in plac)).map(g => g.namn); if (saknas.length) fel.push(`${saknas.length} saknar plats: ${saknas.slice(0, 10).join(", ")}${saknas.length > 10 ? " med flera." : "."}`);
    const per_bord = lage.bord.map(b => ({ id: b.id, namn: b.namn, gaster: Object.keys(upptagen).filter(s => s.split(":")[0] === b.id).length, platser: m.platser.filter(p => p.bord === b.id).length }));
    let parOk = 0, parAlla = 0; const regler = [], kluster = {};
    for (const c of m.komp) {
      if (c.typ === "kompakt") continue; const v = m.varde(c);
      if (c.typ === "par") { parAlla++; if (v > -1e-9) parOk++; else varningar.push(`${m.gaster[c.data[0]].namn} och ${m.gaster[c.data[1]].namn} sitter inte ${beskrivParkrav(c.extra)}.`); }
      else if (c.typ === "kluster") { const mm = c.data; kluster[c.extra] = { av: mm.length, nara: mm.filter(x => m.pos[x] >= 0 && mm.some(y => y !== x && m.pos[y] >= 0 && m.P[m.pos[x]][m.pos[y]] >= NARA)).length }; }
      else { const ok = v > -1e-9; regler.push({ id: c.extra.id, ok }); if (!ok) varningar.push(`Regeln ${beskrivRegel(lage, c.extra)} är inte uppfylld.`); }
    }
    const kl = Object.values(kluster), sum = f => kl.reduce((a, k) => a + k[f], 0);
    return { ok: !fel.length, fel, varningar, antal: { placeras: med.length, kanske: med.filter(g => g.kanske).length, placerade: Object.keys(upptagen).length, platser: m.S }, per_bord, par: { ok: parOk, alla: parAlla }, kluster, kluster_sammanlagt: { nara: sum("nara"), av: sum("av") }, regler, poang: Math.round(m.total() * 100) / 100 };
  }
  const allaKontroller = l => Object.fromEntries(Object.keys(l.alternativ).map(k => [k, kontrollera(l, k)]));

  // ---- an example with invented guests
  function exempel() {
    const gaster = [], id = {}, G = (namn, grupp, partner) => { const i = "g" + (gaster.length + 1); id[namn.split(" ")[0]] = i; gaster.push({ id: i, namn, svar: "", partner: null, grupp, kanske: false, med: true, utesluten: false, kalla: "hand" }); if (partner) { const j = id[partner]; gaster.at(-1).partner = j; gaster.find(g => g.id === j).partner = i; } };
    [["Anna Andersson", "Släkten"], ["Bengt Bengtsson", "Släkten", "Anna"], ["Cecilia Carlsson", "Jobbet"], ["David Danielsson", "Studietiden"], ["Eva Eriksson", "Studietiden", "David"], ["Fredrik Fransson", "Släkten"], ["Gunilla Gustafsson", "Släkten"], ["Hans Henriksson", "Grannarna"], ["Ingrid Isaksson", "Jobbet"], ["Johan Johansson", "Jobbet", "Ingrid"], ["Karin Karlsson", "Studietiden"], ["Lars Larsson", "Jobbet"], ["Maria Magnusson", "Kören"], ["Nils Nilsson", "Studietiden"], ["Olivia Olsson", "Kören"], ["Per Persson", "Studietiden"], ["Rebecka Rosén", "Studietiden", "Per"], ["Sven Svensson", "Grannarna"], ["Tove Torstensson", "Kören"], ["Ulf Ulriksson", "Jobbet"], ["Vera Viklund", "Jobbet"], ["Wilma Wallin", "Grannarna"], ["Yngve Yngvesson", "Grannarna", "Wilma"], ["Zara Zetterlund", "Kören"], ["Åke Åkesson", "Släkten"], ["Ärla Ärlebrand", "Släkten"], ["Örjan Öberg", "Jobbet"], ["Britta Berg", "Grannarna"], ["Clara Claesson", "Studietiden"], ["Didrik Dahl", "Studietiden", "Clara"], ["Ebba Ek", "Kören"], ["Filip Forsberg", "Studietiden"], ["Greta Grahn", "Jobbet"], ["Hugo Holm", "Kören"]].forEach(a => G(...a));
    const kluster = [["Anna Bengt Hans Örjan Sven", 1], ["Cecilia Maria Per Rebecka Ebba Karin", 1], ["David Eva Ingrid Johan Greta", 1], ["Lars Ulf Hugo Nils Filip Sven", 1], ["Karin Vera Olivia Clara Didrik", 2], ["Fredrik Åke Ärla Britta Gunilla", 1], ["Ebba Tove Zara Hugo", 1]].map(([m, vikt], i) => ({ id: "k" + (i + 1), namn: "", vikt, medlemmar: m.split(" ").map(n => id[n]) }));
    const regler = [{ typ: "granne", a: id.Wilma, b: id.Zara, krav: "bredvid", vikt: 16 }, { typ: "mittemot", a: id.Anna, b: id.Gunilla, min: 1, max: 2, vikt: 10 }, { typ: "inte_samma_bord", a: id.Nils, b: id.Fredrik, vikt: 5 }, { typ: "kant", a: "k6", tolerans: 3, vikt: 3 }, { typ: "blanda_grupper", vikt: 0.5 }, { typ: "jamn", vikt: 0.5 }].map((r, i) => ({ id: "r" + (i + 1), aktiv: true, ...r }));
    const bord = [1, 2].map(i => ({ id: "b" + i, namn: `Långbord ${i}`, typ: "lang", per_sida: 9 })), ps = byggPlatser(bord), platser = {};
    gaster.forEach((g, i) => { platser[g.id] = ps[i * 11 % ps.length].id; });
    return { meta: { parvikt: 8 }, gaster, kluster, bord, regler, parkrav: {}, alternativ: { A: { namn: "Utan plan", beskrivning: "Alla på måfå", platser, last: [] } }, aktivt: "A" };
  }

  // ---- stands in for the small server the original tool talked to
  let minne = null;
  const las = () => { let t = null; try { t = localStorage.getItem(NYCKEL); } catch {} if (t) try { const d = JSON.parse(t); if (d.lage) return minne = d; } catch {} return minne = minne || { version: "1", lage: exempel() }; };
  const skriv = lage => { minne = { version: Date.now() + "-" + SLUMP(1e6), lage }; try { localStorage.setItem(NYCKEL, JSON.stringify(minne)); } catch {} return minne.version; };
  const svar = (status, d) => ({ status, ok: status < 400, json: async () => JSON.parse(JSON.stringify(d)) });
  window.bordAterstall = () => { try { localStorage.removeItem(NYCKEL); } catch {} minne = null; };
  window.bordFetch = async (vag, opt) => {
    const nu = las();
    if (vag === "/version") return svar(200, { version: nu.version });
    if (vag === "/lage") return svar(200, { ...nu, kontroll: allaKontroller(nu.lage) });
    const data = JSON.parse(opt.body); if (data.version !== nu.version) return svar(409, { fel: "Läget har ändrats sedan sidan läste det.", ...nu, kontroll: allaKontroller(nu.lage) });
    try {
      if (vag === "/spara") {
        for (const [n, a] of Object.entries(nu.lage.alternativ)) { if (!a.skyddad) continue; const ny = data.lage.alternativ[n]; if (!ny) throw new Error(`Alternativ ${n} är skyddat och kan inte tas bort. Lås upp det först.`); }
        const kontroll = allaKontroller(data.lage); return svar(200, { version: skriv(data.lage), kontroll });
      }
      const lage = JSON.parse(JSON.stringify(nu.lage)); await forslag(lage, data.fran, data.till, +data.sekunder); return svar(200, { version: skriv(lage), lage, kontroll: allaKontroller(lage) });
    } catch (e) { return svar(400, { fel: e.message }); }
  };
})();
