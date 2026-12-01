// ==================== UTILITAS MATEMATIKA ====================
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

function normAngle(a) {
    let res = a % (2 * Math.PI);
    return res < 0 ? res + 2 * Math.PI : res;
}

function ptOnCircle(cx, cy, r, ang) {
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
}

function dist(p1, p2) {
    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}

function angleBetween(v1, v2) {
    const m1 = Math.hypot(v1.x, v1.y);
    const m2 = Math.hypot(v2.x, v2.y);
    if (m1 < 1e-6 || m2 < 1e-6) return 0;
    let cos = (v1.x * v2.x + v1.y * v2.y) / (m1 * m2);
    cos = Math.max(-1, Math.min(1, cos));
    return Math.acos(cos) * DEG;
}

// ==================== TAB NAVIGATION ====================
function switchTab(tabName) {
    document.querySelectorAll(".nav-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
        p.classList.toggle("active", p.id === "tab-" + tabName);
    });
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// ==================== TAB 0: MULAI DARI NOL (UNSUR LINGKARAN) ====================
const CIRCLE_PARTS = [
    {
        id: "pusat",
        label: "Titik Pusat (O)",
        plain: "Titik yang berada tepat di tengah-tengah lingkaran. Jarak dari titik pusat ke seluruh tepi lingkaran selalu sama.",
        analogy: "Analogi: Bayangkan titik tengah poros roda sepeda atau jarum jam pada jam dinding.",
        fact: "Fakta Penting: Sudut yang titik sudutnya berada di O disebut Sudut Pusat (misalnya ∠AOB).",
    },
    {
        id: "jari",
        label: "Jari-Jari (r)",
        plain: "Garis lurus yang menghubungkan titik pusat (O) ke satu titik di tepi lingkaran.",
        analogy: "Analogi: Seperti satu batang ruji sepeda dari tengah ke pelek ban.",
        fact: "Fakta Penting: Semua jari-jari dalam satu lingkaran panjangnya sama, sehingga segitiga dengan 2 sisi jari-jari (ΔOAB) selalu sama kaki!",
    },
    {
        id: "diameter",
        label: "Diameter (d)",
        plain: "Garis lurus yang menghubungkan dua titik di tepi lingkaran dan wajib melewati titik pusat O.",
        analogy: "Analogi: Garis tengah yang membelah pizza tepat sama rata menjadi dua setengah lingkaran.",
        fact: "Fakta Penting: Panjang diameter selalu 2 kali jari-jari (d = 2r), dan sudut keliling yang menghadap diameter selalu 90° (Teorema Thales).",
    },
    {
        id: "tali_busur",
        label: "Tali Busur",
        plain: "Garis lurus yang menghubungkan dua titik di tepi lingkaran, tetapi tidak harus melewati titik pusat.",
        analogy: "Analogi: Seperti senar busur panah yang membentang lurus dari ujung ke ujung.",
        fact: "Fakta Penting: Diameter sebenarnya adalah tali busur yang paling panjang!",
    },
    {
        id: "busur",
        label: "Busur Lingkaran",
        plain: "Garis lengkung yang merupakan bagian dari tepi/keliling lingkaran di antara dua titik.",
        analogy: "Analogi: Bagian kulit pinggiran yang melengkung pada sepotong pizza.",
        fact: "Fakta Penting: Dua sudut yang menghadap busur lengkung yang sama memiliki hubungan khusus (Sudut Pusat = 2 × Sudut Keliling).",
    },
    {
        id: "juring",
        label: "Juring",
        plain: "Daerah luas di dalam lingkaran yang dibatasi oleh dua jari-jari dan satu busur lengkung.",
        analogy: "Analogi: Satu potong utuh pizza berbentuk segitiga melengkung dari pusat ke pinggir.",
        fact: "Fakta Penting: Luas juring sebanding dengan besar sudut pusatnya: (θ / 360°) × πr².",
    },
    {
        id: "tembereng",
        label: "Tembereng",
        plain: "Daerah kecil di pinggir lingkaran yang dibatasi oleh tali busur (garis lurus) dan busur (garis lengkung).",
        analogy: "Analogi: Bagian pinggiran kue bulat yang terpotong lurus oleh pisau tanpa melewati titik tengah.",
        fact: "Fakta Penting: Luas tembereng = Luas Juring − Luas Segitiga.",
    },
    {
        id: "garis_singgung",
        label: "Garis Singgung",
        plain: "Garis lurus di luar lingkaran yang hanya menyentuh/menyerempet tepi lingkaran di tepat satu titik (titik singgung).",
        analogy: "Analogi: Jalan raya datar yang disentuh oleh roda mobil di bagian paling bawah ban.",
        fact: "Fakta Penting: Garis singgung selalu membentuk sudut siku-siku 90° dengan jari-jari di titik sentuhnya.",
    },
    {
        id: "sekan",
        label: "Sekan (Garis Potong)",
        plain: "Garis lurus yang menembus dan memotong lingkaran di dua titik berbeda (kelanjutan dari tali busur ke luar lingkaran).",
        analogy: "Analogi: Tusuk sate yang menembus bakso bulat dari sisi satu sampai tembus ke sisi lainnya.",
        fact: "Fakta Penting: Kalau garis sekan ditarik dari titik luar P menembus A dan B, berlaku rumus panjang dari P: PA × PB!",
    },
    {
        id: "keliling",
        label: "Keliling Lingkaran",
        plain: "Panjang seluruh garis tepi/lengkung yang mengelilingi lingkaran satu putaran penuh.",
        analogy: "Analogi: Panjang tali yang dibutuhkan untuk melilit pinggiran piring tepat satu kali.",
        fact: "Fakta Penting: Rumus keliling adalah 2πr atau πd. Panjang busur hanyalah sebagian pecahan dari keliling ini.",
    },
    {
        id: "subtended",
        label: "Menghadap Busur (Subtended)",
        plain: "Sudut yang kedua kaki garisnya berujung di dua titik tepi suatu busur (misal busur AB).",
        analogy: "Analogi: Seperti dua tangan yang merentang menunjuk ujung kiri dan ujung kanan sebuah layar/lengkungan.",
        fact: "Fakta Penting: Kunci hampir semua teorema sudut lingkaran adalah mengecek apakah dua sudut menghadap busur yang sama!",
    },
];

let selectedPart = "pusat";

function renderBasicParts() {
    const btnWrap = document.getElementById("parts-btns");
    btnWrap.innerHTML = "";
    CIRCLE_PARTS.forEach((p) => {
        const b = document.createElement("button");
        b.className = "part-btn" + (p.id === selectedPart ? " active" : "");
        b.textContent = p.label;
        b.onclick = () => {
            selectedPart = p.id;
            renderBasicParts();
        };
        btnWrap.appendChild(b);
    });

    const cur = CIRCLE_PARTS.find((p) => p.id === selectedPart);
    document.getElementById("part-badge").textContent = "Unsur Dasar Lingkaran";
    document.getElementById("part-title").textContent = cur.label;
    document.getElementById("part-plain").textContent = cur.plain;
    document.getElementById("part-analogy").textContent = cur.analogy;
    document.getElementById("part-fact").textContent = cur.fact;

    const hl = (id) => selectedPart === id;
    const svg = `
    <svg width="390" height="310" viewBox="0 0 390 310">
        <!-- Lingkaran utama (sorot keliling jika dipilih) -->
        <circle cx="175" cy="150" r="110" fill="#ffffff"
                stroke="${hl("keliling") ? "#0969da" : "#334155"}"
                stroke-width="${hl("keliling") ? "5" : "2.2"}"/>
        ${hl("keliling") ? `<text x="175" y="28" font-size="11" font-weight="bold" fill="#0969da" text-anchor="middle">Keliling (2πr)</text>` : ""}

        <!-- Sudut menghadap busur (subtended) jika dipilih -->
        ${hl("subtended") ? `
        <path d="M 105 235 A 110 110 0 0 0 245 235" fill="none" stroke="#1a7f37" stroke-width="5"/>
        <line x1="175" y1="40" x2="105" y2="235" stroke="#1a7f37" stroke-width="2.4"/>
        <line x1="175" y1="40" x2="245" y2="235" stroke="#1a7f37" stroke-width="2.4"/>
        <text x="175" y="75" font-size="11" font-weight="bold" fill="#1a7f37" text-anchor="middle">Sudut menghadap busur</text>
        ` : ""}

        <!-- Juring (slice atas-kanan) -->
        <path d="M 175 150 L 285 150 A 110 110 0 0 0 230 55 Z"
              fill="${hl("juring") ? "rgba(9,105,218,0.28)" : "rgba(148,163,184,0.10)"}"
              stroke="${hl("juring") ? "#0969da" : "none"}" stroke-width="2"/>
        <text x="235" y="122" font-size="11" font-weight="bold" fill="${hl("juring") ? "#0969da" : "#94a3b8"}">Juring</text>

        <!-- Tembereng (slice kiri-bawah) -->
        <path d="M 80 205 A 110 110 0 0 0 175 260 Z"
              fill="${hl("tembereng") ? "rgba(26,127,55,0.28)" : "rgba(148,163,184,0.12)"}"
              stroke="${hl("tembereng") ? "#1a7f37" : "none"}" stroke-width="2"/>
        <text x="108" y="236" font-size="11" font-weight="bold" fill="${hl("tembereng") ? "#1a7f37" : "#94a3b8"}">Tembereng</text>

        <!-- Diameter (horizontal lewat O) -->
        <line x1="65" y1="150" x2="285" y2="150"
              stroke="${hl("diameter") ? "#cf222e" : "#cbd5e1"}"
              stroke-width="${hl("diameter") ? "3.5" : "1.8"}"
              stroke-dasharray="${hl("diameter") ? "none" : "4 3"}"/>
        <text x="90" y="141" font-size="11" font-weight="bold" fill="${hl("diameter") ? "#cf222e" : "#94a3b8"}">Diameter (d)</text>

        <!-- Tali busur -->
        <line x1="80" y1="205" x2="175" y2="260"
              stroke="${hl("tali_busur") ? "#b56500" : "#94a3b8"}"
              stroke-width="${hl("tali_busur") ? "3.5" : "1.8"}"/>
        <text x="136" y="216" font-size="11" font-weight="bold" fill="${hl("tali_busur") ? "#b56500" : "#94a3b8"}">Tali Busur</text>

        <!-- Busur (lengkung atas-kanan) -->
        <path d="M 285 150 A 110 110 0 0 0 230 55" fill="none"
              stroke="${hl("busur") ? "#8250df" : "#94a3b8"}"
              stroke-width="${hl("busur") ? "5.5" : "2"}"/>
        <text x="276" y="88" font-size="11" font-weight="bold" fill="${hl("busur") ? "#8250df" : "#94a3b8"}">Busur</text>

        <!-- Jari-jari -->
        <line x1="175" y1="150" x2="230" y2="55"
              stroke="${hl("jari") ? "#0969da" : "#94a3b8"}"
              stroke-width="${hl("jari") ? "3.5" : "1.8"}"/>
        <text x="188" y="96" font-size="11" font-weight="bold" fill="${hl("jari") ? "#0969da" : "#94a3b8"}">r</text>

        <!-- Garis sekan (memotong di dua titik atas-kiri) -->
        <line x1="40" y1="95" x2="215" y2="25"
              stroke="${hl("sekan") ? "#0969da" : "#94a3b8"}"
              stroke-width="${hl("sekan") ? "3.2" : "1.8"}"
              stroke-dasharray="${hl("sekan") ? "none" : "5 4"}"/>
        <text x="58" y="68" font-size="11" font-weight="bold" fill="${hl("sekan") ? "#0969da" : "#94a3b8"}">Sekan</text>

        <!-- Garis singgung tepat menyinggung titik (230, 245.26) pada sudut 60 deg -->
        <line x1="156.4" y1="287.8" x2="303.6" y2="202.8"
              stroke="${hl("garis_singgung") ? "#cf222e" : "#94a3b8"}"
              stroke-width="${hl("garis_singgung") ? "3.2" : "1.8"}"/>
        <circle cx="230" cy="245.26" r="${hl("garis_singgung") ? "5" : "3.5"}" fill="${hl("garis_singgung") ? "#cf222e" : "#64748b"}"/>
        <text x="278" y="256" font-size="11" font-weight="bold" fill="${hl("garis_singgung") ? "#cf222e" : "#94a3b8"}">Garis Singgung</text>

        <!-- Titik pusat O -->
        <circle cx="175" cy="150" r="${hl("pusat") ? "6.5" : "4"}" fill="${hl("pusat") ? "#0969da" : "#334155"}"/>
        <text x="163" y="166" font-size="12" font-weight="bold" fill="${hl("pusat") ? "#0969da" : "#334155"}">O</text>
    </svg>`;
    document.getElementById("parts-svg-wrap").innerHTML = svg;
}

document.getElementById("btn-start-sim").addEventListener("click", () => {
    switchTab("simulasi");
});

// ==================== CANVAS SETUP (HIGH DPI) ====================
const canvas = document.getElementById("geo-canvas");
const ctx = canvas.getContext("2d");
const LOGICAL_W = 560;
const LOGICAL_H = 460;
const CX = 280;
const CY = 230;
const R = 155;

function setupHiDPI() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
setupHiDPI();

// ==================== STATE SIMULASI ====================
let currentMod = "central";
let draggingPoint = null;

const state = {
    central: {
        a: 2.35, // ~135 deg
        b: 0.78, // ~45 deg
        p: 4.5,  // top arc
        q: 5.3,  // second inscribed point
        showQ: false,
    },
    cyclic: {
        // Ordered angles clockwise on screen
        angles: [2.4, 3.8, 5.1, 0.55],
    },
    tangent: {
        px: 485,
        py: 230,
    },
    alternate: {
        t: Math.PI / 2, // bottom tangent point (fixed or draggable)
        a: 5.45,
        b: 3.45,
    },
    power: {
        mode: "inside", // "inside" | "outside" | "secants"
        // inside: 4 points in alternating order A, C, B, D around circle
        a: 2.6,
        c: 4.0,
        b: 5.8,
        d: 0.9,
        // outside: external P and secant direction offsets
        px: 495,
        py: 230,
        secantOffset: 0.24,
        secantOffset2: -0.22,
    },
    chord: {
        ang: 0.95, // controls symmetric chord AB around bottom
        showEqual: false,
    },
};

// ==================== HELPER GAMBAR CANVAS ====================
function drawBaseCircle() {
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Subtle grid
    ctx.strokeStyle = "#f1f5f9";
    ctx.lineWidth = 1;
    for (let x = 20; x < LOGICAL_W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, LOGICAL_H);
        ctx.stroke();
    }
    for (let y = 20; y < LOGICAL_H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(LOGICAL_W, y);
        ctx.stroke();
    }

    // Circle
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(CX, CY, R, 0, 2 * Math.PI);
    ctx.stroke();

    // Center O
    ctx.fillStyle = "#334155";
    ctx.beginPath();
    ctx.arc(CX, CY, 4, 0, 2 * Math.PI);
    ctx.fill();
    drawLabel("O", CX - 14, CY + 14, "#334155");
}

function drawLine(p1, p2, color = "#475569", width = 1.8, dashed = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.restore();
}

function drawHandle(p, label, color = "#0969da", labelOffset = null) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (label) {
        const dx = labelOffset ? labelOffset.x : (p.x - CX >= 0 ? 14 : -16);
        const dy = labelOffset ? labelOffset.y : (p.y - CY >= 0 ? 16 : -12);
        drawLabel(label, p.x + dx, p.y + dy, color, true);
    }
}

function drawLabel(text, x, y, color = "#1f2328", bold = false) {
    ctx.save();
    ctx.font = (bold ? "bold " : "") + "13px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
}

function drawAngleSector(vertex, p1, p2, radius, fillColor, strokeColor, labelText = null, reflex = false) {
    const a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
    const a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
    let diff = normAngle(a2 - a1);
    let ccw = false;
    if (!reflex && diff > Math.PI) {
        ccw = true;
    } else if (reflex && diff < Math.PI) {
        ccw = true;
    }

    ctx.save();
    ctx.fillStyle = fillColor;
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(vertex.x, vertex.y);
    ctx.arc(vertex.x, vertex.y, radius, a1, a2, ccw);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (labelText) {
        let mid;
        if (!ccw) {
            mid = a1 + normAngle(a2 - a1) / 2;
        } else {
            mid = a1 - normAngle(a1 - a2) / 2;
        }
        const lx = vertex.x + (radius + 17) * Math.cos(mid);
        const ly = vertex.y + (radius + 17) * Math.sin(mid);
        drawLabel(labelText, lx, ly, strokeColor, true);
    }
}

function drawRightAngleMarker(vertex, p1, p2, size = 13, color = "#cf222e") {
    const u1x = (p1.x - vertex.x) / dist(vertex, p1);
    const u1y = (p1.y - vertex.y) / dist(vertex, p1);
    const u2x = (p2.x - vertex.x) / dist(vertex, p2);
    const u2y = (p2.y - vertex.y) / dist(vertex, p2);

    const c1 = { x: vertex.x + u1x * size, y: vertex.y + u1y * size };
    const c2 = { x: c1.x + u2x * size, y: c1.y + u2y * size };
    const c3 = { x: vertex.x + u2x * size, y: vertex.y + u2y * size };

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(c1.x, c1.y);
    ctx.lineTo(c2.x, c2.y);
    ctx.lineTo(c3.x, c3.y);
    ctx.stroke();
    ctx.restore();
}

// ==================== RENDER TIAP MODUL ====================
function render() {
    drawBaseCircle();
    if (currentMod === "central") renderCentral();
    else if (currentMod === "cyclic") renderCyclic();
    else if (currentMod === "tangent") renderTangent();
    else if (currentMod === "alternate") renderAlternate();
    else if (currentMod === "power") renderPower();
    else if (currentMod === "chord") renderChord();
}

function renderCentral() {
    const s = state.central;
    const A = ptOnCircle(CX, CY, R, s.a);
    const B = ptOnCircle(CX, CY, R, s.b);
    const P = ptOnCircle(CX, CY, R, s.p);
    const Q = ptOnCircle(CX, CY, R, s.q);
    const O = { x: CX, y: CY };

    // Determine subtended arc and exact central angle matching P
    const sweepAB = normAngle(s.b - s.a);
    const sweepAP = normAngle(s.p - s.a);
    const pInsideAB = sweepAP < sweepAB;

    // Highlight subtended arc on circle
    ctx.save();
    ctx.strokeStyle = "#0969da";
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (pInsideAB) {
        // Subtended arc is B -> A (CCW in canvas coords)
        ctx.arc(CX, CY, R, s.b, s.a, false);
    } else {
        // Subtended arc is A -> B
        ctx.arc(CX, CY, R, s.a, s.b, false);
    }
    ctx.stroke();
    ctx.restore();

    const centralDeg = (pInsideAB ? (2 * Math.PI - sweepAB) : sweepAB) * DEG;
    const inscribedDeg = angleBetween({ x: A.x - P.x, y: A.y - P.y }, { x: B.x - P.x, y: B.y - P.y });
    const isThales = Math.abs(centralDeg - 180) < 2.2;

    // Central sector
    const reflex = centralDeg > 180;
    drawAngleSector(O, A, B, 32, "rgba(9, 105, 218, 0.16)", "#0969da", `${Math.round(centralDeg)}°`, reflex);

    // Inscribed P sector
    drawAngleSector(P, A, B, 26, "rgba(26, 127, 55, 0.18)", "#1a7f37", `${inscribedDeg.toFixed(1).replace(/\.0$/, "")}°`, false);

    // Lines
    drawLine(O, A, "#0969da", 2);
    drawLine(O, B, "#0969da", 2);
    drawLine(P, A, "#1a7f37", 2);
    drawLine(P, B, "#1a7f37", 2);

    let qDeg = null;
    if (s.showQ) {
        const sweepAQ = normAngle(s.q - s.a);
        const qSameSide = (sweepAQ < sweepAB) === pInsideAB;
        qDeg = angleBetween({ x: A.x - Q.x, y: A.y - Q.y }, { x: B.x - Q.x, y: B.y - Q.y });
        drawAngleSector(Q, A, B, 22, "rgba(130, 80, 223, 0.16)", "#8250df", `${qDeg.toFixed(1).replace(/\.0$/, "")}°`, false);
        drawLine(Q, A, "#8250df", 1.8, true);
        drawLine(Q, B, "#8250df", 1.8, true);
        drawHandle(Q, "Q", "#8250df");
        if (!qSameSide) {
            drawLabel("Q di busur seberang!", CX, 24, "#cf222e", true);
        }
    }

    drawHandle(A, "A", "#0969da");
    drawHandle(B, "B", "#0969da");
    drawHandle(P, "P", "#1a7f37");

    // Update Info panel
    const rows = [
        { label: "Sudut Pusat (∠AOB)", val: `${centralDeg.toFixed(1).replace(/\.0$/, "")}°`, cls: "c-blue" },
        { label: "Sudut Keliling (∠APB)", val: `${inscribedDeg.toFixed(1).replace(/\.0$/, "")}°`, cls: "c-green" },
        { label: "Perbandingan ∠AOB : ∠APB", val: "2 : 1", cls: "" },
    ];
    if (s.showQ && qDeg !== null) {
        rows.push({ label: "Sudut Keliling ke-2 (∠AQB)", val: `${qDeg.toFixed(1).replace(/\.0$/, "")}°`, cls: "c-purple" });
    }
    if (isThales) {
        rows.push({ label: "Kasus Khusus (Diameter)", val: "Teorema Thales: 90°!", cls: "c-red" });
    }
    updateLiveValues(rows);
}

function renderCyclic() {
    const angs = state.cyclic.angles;
    const pts = angs.map((a) => ptOnCircle(CX, CY, R, a));
    const [A, B, C, D] = pts;

    // Fill polygon
    ctx.save();
    ctx.fillStyle = "rgba(9, 105, 218, 0.06)";
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(B.x, B.y);
    ctx.lineTo(C.x, C.y);
    ctx.lineTo(D.x, D.y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const degA = angleBetween({ x: D.x - A.x, y: D.y - A.y }, { x: B.x - A.x, y: B.y - A.y });
    const degB = angleBetween({ x: A.x - B.x, y: A.y - B.y }, { x: C.x - B.x, y: C.y - B.y });
    const degC = angleBetween({ x: B.x - C.x, y: B.y - C.y }, { x: D.x - C.x, y: D.y - C.y });
    const degD = angleBetween({ x: C.x - D.x, y: C.y - D.y }, { x: A.x - D.x, y: A.y - D.y });

    drawAngleSector(A, D, B, 26, "rgba(9, 105, 218, 0.16)", "#0969da", `${Math.round(degA)}°`);
    drawAngleSector(C, B, D, 26, "rgba(26, 127, 55, 0.16)", "#1a7f37", `${Math.round(degC)}°`);
    drawAngleSector(B, A, C, 24, "rgba(181, 101, 0, 0.16)", "#b56500", `${Math.round(degB)}°`);
    drawAngleSector(D, C, A, 24, "rgba(130, 80, 223, 0.16)", "#8250df", `${Math.round(degD)}°`);

    drawLine(A, B, "#334155", 2);
    drawLine(B, C, "#334155", 2);
    drawLine(C, D, "#334155", 2);
    drawLine(D, A, "#334155", 2);

    drawHandle(A, "A", "#0969da");
    drawHandle(B, "B", "#b56500");
    drawHandle(C, "C", "#1a7f37");
    drawHandle(D, "D", "#8250df");

    const sumAC = Math.round(degA) + Math.round(degC);
    const sumBD = Math.round(degB) + Math.round(degD);
    updateLiveValues([
        { label: "∠A + ∠C (berhadapan)", val: `${Math.round(degA)}° + ${Math.round(degC)}° = ${sumAC}°`, cls: "c-blue" },
        { label: "∠B + ∠D (berhadapan)", val: `${Math.round(degB)}° + ${Math.round(degD)}° = ${sumBD}°`, cls: "c-amber" },
        { label: "Total 4 Sudut", val: "360°", cls: "c-green" },
    ]);
}

function renderTangent() {
    const s = state.tangent;
    const O = { x: CX, y: CY };
    const P = { x: s.px, y: s.py };
    const d = dist(O, P);
    const angOP = Math.atan2(P.y - O.y, P.x - O.x);
    const phi = Math.acos(Math.min(0.99, R / d));

    const T1 = ptOnCircle(CX, CY, R, angOP - phi);
    const T2 = ptOnCircle(CX, CY, R, angOP + phi);

    drawLine(O, P, "#94a3b8", 1.5, true);
    drawLine(O, T1, "#0969da", 2);
    drawLine(O, T2, "#0969da", 2);
    drawLine(P, T1, "#1a7f37", 2.3);
    drawLine(P, T2, "#1a7f37", 2.3);

    drawRightAngleMarker(T1, O, P, 12, "#cf222e");
    drawRightAngleMarker(T2, O, P, 12, "#cf222e");

    drawHandle(T1, "T₁", "#0969da");
    drawHandle(T2, "T₂", "#0969da");
    drawHandle(P, "P", "#cf222e");

    // Scale 10 px = 1 cm for clean numbers
    const rCm = (R / 10).toFixed(1);
    const opCm = (d / 10).toFixed(1);
    const ptCm = (Math.sqrt(Math.max(0, d * d - R * R)) / 10).toFixed(1);
    const angP = angleBetween({ x: T1.x - P.x, y: T1.y - P.y }, { x: T2.x - P.x, y: T2.y - P.y });
    const angO = 180 - angP;

    updateLiveValues([
        { label: "Sudut ∠OT₁P dan ∠OT₂P", val: "90° (Tegak Lurus)", cls: "c-red" },
        { label: "Jari-jari (OT₁ = OT₂)", val: `${rCm} cm`, cls: "c-blue" },
        { label: "Jarak Pusat ke P (OP)", val: `${opCm} cm`, cls: "" },
        { label: "Panjang Garis Singgung (PT₁ = PT₂)", val: `${ptCm} cm`, cls: "c-green" },
        { label: "OP Membagi ∠P Sama Besar", val: `${(angP / 2).toFixed(1)}° + ${(angP / 2).toFixed(1)}° = ${angP.toFixed(0)}°`, cls: "c-amber" },
    ]);
}

function renderAlternate() {
    const s = state.alternate;
    const T = ptOnCircle(CX, CY, R, s.t);
    const A = ptOnCircle(CX, CY, R, s.a);
    const B = ptOnCircle(CX, CY, R, s.b);

    // Tangent direction at T (perpendicular to OT)
    const tx = -Math.sin(s.t);
    const ty = Math.cos(s.t);
    const X_left = { x: T.x - tx * 190, y: T.y - ty * 190 };
    const X_right = { x: T.x + tx * 190, y: T.y + ty * 190 };

    // Choose tangent side closest to A (acute side)
    const dotA = (A.x - T.x) * tx + (A.y - T.y) * ty;
    const X = dotA >= 0 ? X_right : X_left;

    // Draw tangent line
    drawLine(X_left, X_right, "#cf222e", 2.2);
    drawLabel(dotA >= 0 ? "Y" : "X", X.x - (dotA >= 0 ? 10 : -10), X.y + 14, "#cf222e", true);

    // Triangle TAB
    drawLine(T, A, "#0969da", 2);
    drawLine(A, B, "#475569", 1.8);
    drawLine(T, B, "#475569", 1.8);

    const angTangentChord = angleBetween({ x: X.x - T.x, y: X.y - T.y }, { x: A.x - T.x, y: A.y - T.y });
    const angInscribed = angleBetween({ x: T.x - B.x, y: T.y - B.y }, { x: A.x - B.x, y: A.y - B.y });

    drawAngleSector(T, X, A, 34, "rgba(207, 34, 46, 0.18)", "#cf222e", `${angTangentChord.toFixed(1).replace(/\.0$/, "")}°`);
    drawAngleSector(B, T, A, 30, "rgba(181, 101, 0, 0.2)", "#b56500", `${angInscribed.toFixed(1).replace(/\.0$/, "")}°`);

    drawHandle(T, "T", "#cf222e", { x: 0, y: 18 });
    drawHandle(A, "A", "#0969da");
    drawHandle(B, "B", "#b56500");

    updateLiveValues([
        { label: "Sudut Garis Singgung–Tali Busur", val: `${angTangentChord.toFixed(1).replace(/\.0$/, "")}°`, cls: "c-red" },
        { label: "Sudut Keliling di Seberang (∠TBA)", val: `${angInscribed.toFixed(1).replace(/\.0$/, "")}°`, cls: "c-amber" },
        { label: "Kesimpulan", val: "Selalu Sama Besar!", cls: "c-green" },
    ]);
}

function lineIntersection(p1, p2, p3, p4) {
    const den = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
    if (Math.abs(den) < 1e-6) return null;
    const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / den;
    return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) };
}

function renderPower() {
    const s = state.power;
    if (s.mode === "inside") {
        const A = ptOnCircle(CX, CY, R, s.a);
        const C = ptOnCircle(CX, CY, R, s.c);
        const B = ptOnCircle(CX, CY, R, s.b);
        const D = ptOnCircle(CX, CY, R, s.d);
        const P = lineIntersection(A, B, C, D);

        drawLine(A, B, "#0969da", 2.2);
        drawLine(C, D, "#1a7f37", 2.2);
        if (P) {
            ctx.fillStyle = "#cf222e";
            ctx.beginPath();
            ctx.arc(P.x, P.y, 5, 0, 2 * Math.PI);
            ctx.fill();
            drawLabel("P", P.x + 12, P.y - 12, "#cf222e", true);

            const pa = dist(P, A) / 15;
            const pb = dist(P, B) / 15;
            const pc = dist(P, C) / 15;
            const pd = dist(P, D) / 15;

            updateLiveValues([
                { label: "Tali Busur AB", val: `PA = ${pa.toFixed(1)}, PB = ${pb.toFixed(1)}`, cls: "c-blue" },
                { label: "Hasil Kali PA × PB", val: `${(pa * pb).toFixed(1)}`, cls: "c-blue" },
                { label: "Tali Busur CD", val: `PC = ${pc.toFixed(1)}, PD = ${pd.toFixed(1)}`, cls: "c-green" },
                { label: "Hasil Kali PC × PD", val: `${(pc * pd).toFixed(1)}`, cls: "c-green" },
            ]);
        }

        drawHandle(A, "A", "#0969da");
        drawHandle(B, "B", "#0969da");
        drawHandle(C, "C", "#1a7f37");
        drawHandle(D, "D", "#1a7f37");
    } else if (s.mode === "outside") {
        // Outside: Tangent PT and Secant PAB
        const O = { x: CX, y: CY };
        const P = { x: s.px, y: s.py };
        const d = dist(O, P);
        const angOP = Math.atan2(P.y - O.y, P.x - O.x);
        const phi = Math.acos(Math.min(0.99, R / d));
        const T = ptOnCircle(CX, CY, R, angOP - phi);

        // Secant ray from P toward circle center + offset
        const dirAngle = Math.atan2(O.y - P.y, O.x - P.x) + s.secantOffset;
        const ux = Math.cos(dirAngle);
        const uy = Math.sin(dirAngle);
        // Solve |(P + t*u) - O|^2 = R^2
        const fx = P.x - O.x;
        const fy = P.y - O.y;
        const bCoef = 2 * (fx * ux + fy * uy);
        const cCoef = fx * fx + fy * fy - R * R;
        const disc = Math.max(0, bCoef * bCoef - 4 * cCoef);
        const t1 = (-bCoef - Math.sqrt(disc)) / 2;
        const t2 = (-bCoef + Math.sqrt(disc)) / 2;
        const A = { x: P.x + t1 * ux, y: P.y + t1 * uy };
        const B = { x: P.x + t2 * ux, y: P.y + t2 * uy };

        drawLine(P, T, "#cf222e", 2.3);
        drawLine(P, B, "#0969da", 2.2);

        drawHandle(T, "T", "#cf222e");
        drawHandle(A, "A", "#0969da");
        drawHandle(B, "B", "#0969da");
        drawHandle(P, "P", "#1a7f37");

        const pt = dist(P, T) / 15;
        const pa = dist(P, A) / 15;
        const pb = dist(P, B) / 15;

        updateLiveValues([
            { label: "Garis Singgung PT", val: `${pt.toFixed(1)}`, cls: "c-red" },
            { label: "Nilai PT²", val: `${(pt * pt).toFixed(1)}`, cls: "c-red" },
            { label: "Sekan PA & PB", val: `PA = ${pa.toFixed(1)}, PB = ${pb.toFixed(1)}`, cls: "c-blue" },
            { label: "Hasil Kali PA × PB", val: `${(pa * pb).toFixed(1)}`, cls: "c-blue" },
        ]);
    } else if (s.mode === "secants") {
        const O = { x: CX, y: CY };
        const P = { x: s.px, y: s.py };
        const intersectRay = (offset) => {
            const dir = Math.atan2(O.y - P.y, O.x - P.x) + offset;
            const ux = Math.cos(dir);
            const uy = Math.sin(dir);
            const fx = P.x - O.x;
            const fy = P.y - O.y;
            const bCoef = 2 * (fx * ux + fy * uy);
            const cCoef = fx * fx + fy * fy - R * R;
            const disc = Math.max(0, bCoef * bCoef - 4 * cCoef);
            const t1 = (-bCoef - Math.sqrt(disc)) / 2;
            const t2 = (-bCoef + Math.sqrt(disc)) / 2;
            return [
                { x: P.x + t1 * ux, y: P.y + t1 * uy },
                { x: P.x + t2 * ux, y: P.y + t2 * uy },
            ];
        };

        const [A, B] = intersectRay(s.secantOffset);
        const [C, D] = intersectRay(s.secantOffset2);

        drawLine(P, B, "#0969da", 2.2);
        drawLine(P, D, "#1a7f37", 2.2);

        drawHandle(A, "A", "#0969da");
        drawHandle(B, "B", "#0969da");
        drawHandle(C, "C", "#1a7f37");
        drawHandle(D, "D", "#1a7f37");
        drawHandle(P, "P", "#cf222e");

        const pa = dist(P, A) / 15;
        const pb = dist(P, B) / 15;
        const pc = dist(P, C) / 15;
        const pd = dist(P, D) / 15;

        updateLiveValues([
            { label: "Sekan PAB", val: `PA = ${pa.toFixed(1)}, PB = ${pb.toFixed(1)}`, cls: "c-blue" },
            { label: "Hasil Kali PA × PB", val: `${(pa * pb).toFixed(1)}`, cls: "c-blue" },
            { label: "Sekan PCD", val: `PC = ${pc.toFixed(1)}, PD = ${pd.toFixed(1)}`, cls: "c-green" },
            { label: "Hasil Kali PC × PD", val: `${(pc * pd).toFixed(1)}`, cls: "c-green" },
        ]);
    }
}

function renderChord() {
    const halfSpan = state.chord.ang;
    const base = Math.PI / 2; // bottom chord symmetric around vertical axis
    const A = ptOnCircle(CX, CY, R, base + halfSpan);
    const B = ptOnCircle(CX, CY, R, base - halfSpan);
    const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    const O = { x: CX, y: CY };

    drawLine(O, A, "#0969da", 2);
    drawLine(O, B, "#0969da", 2, true);
    drawLine(A, B, "#1a7f37", 2.4);
    drawLine(O, M, "#cf222e", 2.2);
    drawRightAngleMarker(M, O, B, 12, "#cf222e");

    ctx.fillStyle = "#cf222e";
    ctx.beginPath();
    ctx.arc(M.x, M.y, 4.5, 0, 2 * Math.PI);
    ctx.fill();
    drawLabel("M", M.x + 12, M.y + 15, "#cf222e", true);

    drawHandle(A, "A", "#1a7f37");
    drawHandle(B, "B", "#1a7f37");

    const rCm = R / 15.5; // 10.0 cm
    const omCm = dist(O, M) / 15.5;
    const amCm = dist(A, M) / 15.5;
    const mbCm = dist(M, B) / 15.5;
    const centralDeg = (2 * halfSpan * DEG).toFixed(0);

    const rows = [
        { label: "Jari-jari (OA = r)", val: `${rCm.toFixed(1)} cm`, cls: "c-blue" },
        { label: "Apotema (OM ⊥ AB)", val: `${omCm.toFixed(1)} cm`, cls: "c-red" },
        { label: "Panjang AM & MB", val: `AM = ${amCm.toFixed(1)} cm, MB = ${mbCm.toFixed(1)} cm`, cls: "c-green" },
        { label: "Total Tali Busur AB", val: `${(amCm + mbCm).toFixed(1)} cm`, cls: "c-green" },
    ];

    if (state.chord.showEqual) {
        const base2 = -Math.PI / 2 - 0.35; // upper chord with identical halfSpan
        const C = ptOnCircle(CX, CY, R, base2 - halfSpan);
        const D = ptOnCircle(CX, CY, R, base2 + halfSpan);
        const N = { x: (C.x + D.x) / 2, y: (C.y + D.y) / 2 };

        drawLine(O, C, "#8250df", 1.8, true);
        drawLine(O, D, "#8250df", 1.8, true);
        drawLine(C, D, "#8250df", 2.4);
        drawLine(O, N, "#b56500", 2.2);
        drawRightAngleMarker(N, O, D, 11, "#b56500");

        ctx.fillStyle = "#b56500";
        ctx.beginPath();
        ctx.arc(N.x, N.y, 4.5, 0, 2 * Math.PI);
        ctx.fill();
        drawLabel("N", N.x - 12, N.y - 14, "#b56500", true);
        drawHandle(C, "C", "#8250df");
        drawHandle(D, "D", "#8250df");

        rows.push({
            label: "Tali Busur Kembar CD",
            val: `${(amCm + mbCm).toFixed(1)} cm (ON = ${omCm.toFixed(1)} cm)`,
            cls: "c-purple",
        });
        rows.push({
            label: "Sudut Pusat ∠AOB = ∠COD",
            val: `${centralDeg}°`,
            cls: "c-amber",
        });
    }

    updateLiveValues(rows);
}

// ==================== INTERAKSI DRAG (MOUSE & TOUCH) ====================
function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
        y: ((clientY - rect.top) / rect.height) * LOGICAL_H,
    };
}

function getHandlesForCurrentMod() {
    if (currentMod === "central") {
        const s = state.central;
        const list = [
            { id: "a", pt: ptOnCircle(CX, CY, R, s.a) },
            { id: "b", pt: ptOnCircle(CX, CY, R, s.b) },
            { id: "p", pt: ptOnCircle(CX, CY, R, s.p) },
        ];
        if (s.showQ) list.push({ id: "q", pt: ptOnCircle(CX, CY, R, s.q) });
        return list;
    }
    if (currentMod === "cyclic") {
        return state.cyclic.angles.map((a, idx) => ({ id: idx, pt: ptOnCircle(CX, CY, R, a) }));
    }
    if (currentMod === "tangent") {
        return [{ id: "p", pt: { x: state.tangent.px, y: state.tangent.py } }];
    }
    if (currentMod === "alternate") {
        return [
            { id: "a", pt: ptOnCircle(CX, CY, R, state.alternate.a) },
            { id: "b", pt: ptOnCircle(CX, CY, R, state.alternate.b) },
        ];
    }
    if (currentMod === "power") {
        const s = state.power;
        if (s.mode === "inside") {
            return [
                { id: "a", pt: ptOnCircle(CX, CY, R, s.a) },
                { id: "c", pt: ptOnCircle(CX, CY, R, s.c) },
                { id: "b", pt: ptOnCircle(CX, CY, R, s.b) },
                { id: "d", pt: ptOnCircle(CX, CY, R, s.d) },
            ];
        } else {
            return [{ id: "p", pt: { x: s.px, y: s.py } }];
        }
    }
    if (currentMod === "chord") {
        const base = Math.PI / 2;
        return [
            { id: "a", pt: ptOnCircle(CX, CY, R, base + state.chord.ang) },
            { id: "b", pt: ptOnCircle(CX, CY, R, base - state.chord.ang) },
        ];
    }
    return [];
}

function startDrag(e) {
    const pos = getCanvasPos(e);
    const handles = getHandlesForCurrentMod();
    let best = null;
    let bestDist = 22;
    for (const h of handles) {
        const d = dist(pos, h.pt);
        if (d < bestDist) {
            bestDist = d;
            best = h.id;
        }
    }
    if (best !== null) {
        draggingPoint = best;
        e.preventDefault();
    }
}

function moveDrag(e) {
    if (draggingPoint === null) return;
    e.preventDefault();
    const pos = getCanvasPos(e);
    const ang = normAngle(Math.atan2(pos.y - CY, pos.x - CX));

    if (currentMod === "central") {
        state.central[draggingPoint] = ang;
    } else if (currentMod === "cyclic") {
        const arr = state.cyclic.angles;
        const idx = draggingPoint;
        const prev = arr[(idx + 3) % 4];
        const next = arr[(idx + 1) % 4];
        const span = normAngle(next - prev);
        const rel = normAngle(ang - prev);
        const margin = 0.25;
        if (rel > margin && rel < span - margin) {
            arr[idx] = ang;
        }
    } else if (currentMod === "tangent") {
        let dx = pos.x - CX;
        let dy = pos.y - CY;
        let d = Math.hypot(dx, dy);
        if (d < R + 28) {
            dx = (dx / (d || 1)) * (R + 28);
            dy = (dy / (d || 1)) * (R + 28);
        }
        state.tangent.px = Math.max(25, Math.min(LOGICAL_W - 25, CX + dx));
        state.tangent.py = Math.max(25, Math.min(LOGICAL_H - 25, CY + dy));
    } else if (currentMod === "alternate") {
        // Keep points cleanly away from bottom tangent point T (pi/2)
        if (Math.abs(normAngle(ang - state.alternate.t)) > 0.35 && Math.abs(normAngle(state.alternate.t - ang)) > 0.35) {
            state.alternate[draggingPoint] = ang;
        }
    } else if (currentMod === "power") {
        const s = state.power;
        if (s.mode === "inside") {
            const order = ["a", "c", "b", "d"];
            const idx = order.indexOf(draggingPoint);
            const prev = s[order[(idx + 3) % 4]];
            const next = s[order[(idx + 1) % 4]];
            const span = normAngle(next - prev);
            const rel = normAngle(ang - prev);
            if (rel > 0.22 && rel < span - 0.22) {
                s[draggingPoint] = ang;
            }
        } else {
            let dx = pos.x - CX;
            let dy = pos.y - CY;
            let d = Math.hypot(dx, dy);
            if (d < R + 28) {
                dx = (dx / (d || 1)) * (R + 28);
                dy = (dy / (d || 1)) * (R + 28);
            }
            s.px = Math.max(25, Math.min(LOGICAL_W - 25, CX + dx));
            s.py = Math.max(25, Math.min(LOGICAL_H - 25, CY + dy));
        }
    } else if (currentMod === "chord") {
        const base = Math.PI / 2;
        let diff = Math.abs(Math.atan2(pos.y - CY, pos.x - CX) - base);
        if (diff > Math.PI) diff = 2 * Math.PI - diff;
        state.chord.ang = Math.max(0.25, Math.min(1.45, diff));
    }
    render();
}

function endDrag() {
    draggingPoint = null;
}

canvas.addEventListener("mousedown", startDrag);
window.addEventListener("mousemove", moveDrag);
window.addEventListener("mouseup", endDrag);
canvas.addEventListener("touchstart", startDrag, { passive: false });
window.addEventListener("touchmove", moveDrag, { passive: false });
window.addEventListener("touchend", endDrag);

// ==================== METADATA MODUL SIMULASI ====================
const MOD_INFO = {
    central: {
        title: "Sudut Pusat & Sudut Keliling",
        desc: "Sudut pusat (titik sudut di O) besarnya selalu 2 kali sudut keliling (titik sudut di tepi lingkaran) asalkan menghadap busur yang sama.",
        formula: "Sudut Pusat = 2 × Sudut Keliling  |  ∠AOB = 2 × ∠APB",
        tip: "Tips: Coba klik tombol 'Uji Diameter (Thales 90°)' di atas diagram, lalu geser titik P. Sudut keliling yang menghadap diameter selalu tepat 90°!",
        hint: "Geser titik A, B, atau P pada lingkaran.",
        actions: () => {
            const wrap = document.getElementById("toolbar-actions");
            wrap.innerHTML = "";
            const btnThales = document.createElement("button");
            btnThales.className = "mini-btn";
            btnThales.textContent = "Uji Diameter (Thales 90°)";
            btnThales.onclick = () => {
                state.central.a = Math.PI;
                state.central.b = 0;
                state.central.p = 4.3;
                render();
            };

            const btnQ = document.createElement("button");
            btnQ.className = "mini-btn" + (state.central.showQ ? " active-toggle" : "");
            btnQ.textContent = state.central.showQ ? "Sembunyikan Titik Q" : "+ Tambah Sudut Keliling Q";
            btnQ.onclick = () => {
                state.central.showQ = !state.central.showQ;
                loadModule("central");
            };

            wrap.append(btnThales, btnQ);
        },
    },
    cyclic: {
        title: "Segi Empat Tali Busur",
        desc: "Jika keempat titik sudut suatu segi empat berada tepat pada keliling lingkaran, jumlah dua sudut yang saling berhadapan selalu 180°.",
        formula: "∠A + ∠C = 180°   dan   ∠B + ∠D = 180°",
        tip: "Tips: Geser titik A, B, C, atau D ke mana saja. Meski bentuk segi empat berubah-ubah, pasangan sudut berhadapan tetap berjumlah 180°.",
        hint: "Geser titik A, B, C, atau D di sepanjang keliling lingkaran.",
        actions: () => {
            document.getElementById("toolbar-actions").innerHTML = "";
        },
    },
    tangent: {
        title: "Garis Singgung & Titik Luar",
        desc: "Garis singgung selalu tegak lurus (90°) terhadap jari-jari di titik singgungnya. Dua garis singgung dari titik luar P memiliki panjang yang sama.",
        formula: "∠OT₁P = ∠OT₂P = 90°   |   PT = √(OP² − r²)",
        tip: "Tips: Perhatikan segitiga OPT₁ adalah segitiga siku-siku, sehingga panjang garis singgung dihitung dengan Teorema Pythagoras.",
        hint: "Geser titik merah P di luar lingkaran menjauh atau mendekat.",
        actions: () => {
            document.getElementById("toolbar-actions").innerHTML = "";
        },
    },
    alternate: {
        title: "Sudut Garis Singgung–Tali Busur",
        desc: "Sudut yang dibentuk oleh garis singgung dan tali busur (di T) besarnya sama dengan sudut keliling yang menghadap tali busur tersebut di segmen seberang.",
        formula: "Sudut(Garis Singgung, Tali Busur TA) = ∠TBA",
        tip: "Tips: Teorema ini sering disebut Alternate Segment Theorem dan sering keluar pada soal pembuktian atau ujian SMA.",
        hint: "Geser titik A atau B untuk mengubah besar tali busur dan sudutnya.",
        actions: () => {
            document.getElementById("toolbar-actions").innerHTML = "";
        },
    },
    power: {
        title: "Perpotongan Tali Busur & Sekan",
        desc: "Hasil kali panjang segmen dua garis yang berpotongan pada lingkaran selalu bernilai sama, baik berpotongan di dalam maupun di luar lingkaran.",
        formula: "Dalam: PA × PB = PC × PD  |  Tangen–Sekan: PT² = PA × PB  |  Dua Sekan: PA × PB = PC × PD",
        tip: "Tips: Untuk kasus di luar lingkaran, selalu ukur dari titik P sampai titik tepi dekat (PA) dikali titik tepi jauh (PB = PA + AB)!",
        hint: "Geser titik pada lingkaran (mode dalam) atau titik P (mode luar).",
        actions: () => {
            const wrap = document.getElementById("toolbar-actions");
            wrap.innerHTML = "";

            const btnIn = document.createElement("button");
            btnIn.className = "mini-btn" + (state.power.mode === "inside" ? " active-toggle" : "");
            btnIn.textContent = "Tali Busur (Dalam)";
            btnIn.onclick = () => {
                state.power.mode = "inside";
                loadModule("power");
            };

            const btnOut = document.createElement("button");
            btnOut.className = "mini-btn" + (state.power.mode === "outside" ? " active-toggle" : "");
            btnOut.textContent = "Tangen & Sekan (Luar)";
            btnOut.onclick = () => {
                state.power.mode = "outside";
                loadModule("power");
            };

            const btnSec = document.createElement("button");
            btnSec.className = "mini-btn" + (state.power.mode === "secants" ? " active-toggle" : "");
            btnSec.textContent = "Dua Sekan (Luar)";
            btnSec.onclick = () => {
                state.power.mode = "secants";
                loadModule("power");
            };

            wrap.append(btnIn, btnOut, btnSec);
        },
    },
    chord: {
        title: "Apotema & Tali Busur Sama Panjang",
        desc: "Garis tegak lurus dari pusat O ke tali busur AB (apotema OM) membagi AB menjadi dua sama panjang (AM = MB). Dua tali busur sama panjang juga selalu berjarak sama dari pusat (OM = ON).",
        formula: "AM = MB = ½ AB   |   Jika AB = CD maka OM = ON & ∠AOB = ∠COD",
        tip: "Tips: Klik '+ Tali Busur Kembar (Teorema 9)' untuk melihat bukti bahwa jarak OM dan ON selalu sama selama panjang tali busurnya sama!",
        hint: "Geser titik A atau B untuk mengubah panjang tali busur AB.",
        actions: () => {
            const wrap = document.getElementById("toolbar-actions");
            wrap.innerHTML = "";
            const btnEq = document.createElement("button");
            btnEq.className = "mini-btn" + (state.chord.showEqual ? " active-toggle" : "");
            btnEq.textContent = state.chord.showEqual ? "Sembunyikan CD" : "+ Tali Busur Kembar (Teorema 9)";
            btnEq.onclick = () => {
                state.chord.showEqual = !state.chord.showEqual;
                loadModule("chord");
            };
            wrap.appendChild(btnEq);
        },
    },
};

function updateLiveValues(rows) {
    const box = document.getElementById("live-values");
    box.innerHTML = rows
        .map(
            (r) =>
                `<div class="val-row"><span class="val-label">${r.label}</span><span class="val-num ${r.cls}">${r.val}</span></div>`
        )
        .join("");
}

function loadModule(modKey) {
    currentMod = modKey;
    document.querySelectorAll(".mod-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.mod === modKey);
    });
    const info = MOD_INFO[modKey];
    document.getElementById("mod-title").textContent = info.title;
    document.getElementById("mod-desc").textContent = info.desc;
    document.getElementById("mod-formula").textContent = info.formula;
    document.getElementById("mod-tip").textContent = info.tip;
    document.getElementById("canvas-hint").textContent = info.hint;
    info.actions();
    render();
}

document.querySelectorAll(".mod-btn").forEach((btn) => {
    btn.addEventListener("click", () => loadModule(btn.dataset.mod));
});

// ==================== TAB 2: 11 TEOREMA LINGKARAN (SESUAI VIDEO REFERENSI) ====================
const MATERI_LIST = [
    {
        short: "1. Busur Sama",
        title: "Teorema 1: Sudut Keliling Menghadap Busur Sama Bernilai Sama",
        simMod: "central",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="75" r="54" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="65" y1="112" x2="82" y2="26" stroke="#1a7f37" stroke-width="1.8"/>
            <line x1="145" y1="112" x2="82" y2="26" stroke="#1a7f37" stroke-width="1.8"/>
            <line x1="65" y1="112" x2="132" y2="28" stroke="#8250df" stroke-width="1.8" stroke-dasharray="4 3"/>
            <line x1="145" y1="112" x2="132" y2="28" stroke="#8250df" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text x="80" y="19" font-size="11" fill="#1a7f37" font-weight="bold">P (α)</text>
            <text x="134" y="21" font-size="11" fill="#8250df" font-weight="bold">Q (α)</text>
            <text x="54" y="122" font-size="11">A</text><text x="152" y="122" font-size="11">B</text>
        </svg>`,
        plain: "Sudut-sudut keliling yang menghadap busur yang sama (ujung kakinya sama-sama menempel di A dan B) besarnya selalu sama.",
        easy: "Cara Mudah Memahami: Bayangkan layar bioskop AB. Mau duduk di kursi P atau kursi Q di deretan lengkung yang sama, sudut pandang ke layar AB tetap sama lebar!",
        formula: "∠APB = ∠AQB",
        syarat: "Titik P dan Q harus berada di lengkungan busur yang sama (tidak menyeberang garis AB).",
        soal: "Segitiga APB memiliki ∠APB = 65° dan ∠PBA = 35° (busur PA sama dengan busur di seberangnya pada Q). Jika ∠AQB menghadap busur AB yang sama dengan ∠APB, dan diketahui ∠BAP = 80°, tentukan ∠AQB dan ∠PQB!",
        steps: [
            "Pada ΔAPB, jumlah sudut = 180°, cek: 65° + 35° + 80° = 180°.",
            "Karena ∠AQB dan ∠APB menghadap busur AB yang sama, besarnya sama.",
            "Langsung didapat ∠AQB = ∠APB = 65° (dan sudut lain pada busur PB yang sama dengan ∠PAB = 80° bernilai 80°).",
        ],
    },
    {
        short: "2. Sudut Pusat & Keliling",
        title: "Teorema 2: Sudut Pusat = 2 × Sudut Keliling",
        simMod: "central",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="75" r="55" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="105" y1="75" x2="62" y2="110" stroke="#0969da" stroke-width="2"/>
            <line x1="105" y1="75" x2="148" y2="110" stroke="#0969da" stroke-width="2"/>
            <line x1="115" y1="21" x2="62" y2="110" stroke="#1a7f37" stroke-width="1.8"/>
            <line x1="115" y1="21" x2="148" y2="110" stroke="#1a7f37" stroke-width="1.8"/>
            <circle cx="105" cy="75" r="3" fill="#0969da"/>
            <text x="105" y="97" font-size="11" fill="#0969da" text-anchor="middle" font-weight="bold">2α</text>
            <text x="114" y="42" font-size="11" fill="#1a7f37" text-anchor="middle" font-weight="bold">α</text>
            <text x="52" y="120" font-size="11">A</text><text x="155" y="120" font-size="11">B</text>
            <text x="116" y="14" font-size="11" fill="#1a7f37" font-weight="bold">P</text><text x="95" y="72" font-size="11">O</text>
        </svg>`,
        plain: "Sudut yang puncaknya di pusat lingkaran (O) besarnya selalu tepat 2 kali lipat sudut yang puncaknya di tepi lingkaran (P), asalkan menghadap busur yang sama.",
        easy: "Cara Mudah Memahami: Titik di tengah (O) lebih dekat ke busur dibanding titik di tepi (P), sehingga bukaannya selalu dua kali lebih lebar (perbandingan 2 : 1).",
        formula: "∠AOB = 2 × ∠APB   atau   ∠APB = ½ × ∠AOB",
        syarat: "Kaki kedua sudut harus bertumpu pada dua titik yang sama (A dan B) di busur yang sama.",
        soal: "Diketahui sudut keliling ∠APB = 40°. Berapakah besar sudut pusat ∠AOB?",
        steps: [
            "Cek ujung kaki sudut: keduanya menempel di titik A dan B.",
            "Karena ∠AOB di pusat O, besarnya 2 × sudut keliling ∠APB.",
            "Hitung: ∠AOB = 2 × 40° = 80°.",
        ],
    },
    {
        short: "3. Setengah Lingkaran (90°)",
        title: "Teorema 3: Sudut dalam Setengah Lingkaran = 90° (Teorema Thales)",
        simMod: "central",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="78" r="54" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="51" y1="78" x2="159" y2="78" stroke="#0969da" stroke-width="2.2"/>
            <line x1="51" y1="78" x2="82" y2="29" stroke="#1a7f37" stroke-width="2"/>
            <line x1="159" y1="78" x2="82" y2="29" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="105" cy="78" r="3" fill="#0969da"/>
            <text x="86" y="47" font-size="11" fill="#cf222e" font-weight="bold">90°</text>
            <text x="41" y="82" font-size="11">A</text><text x="165" y="82" font-size="11">B</text>
            <text x="79" y="21" font-size="11" fill="#1a7f37" font-weight="bold">P</text><text x="103" y="92" font-size="11">O</text>
        </svg>`,
        plain: "Setiap sudut keliling yang kakinya bertumpu pada ujung-ujung diameter lingkaran selalu membentuk sudut siku-siku tepat 90°.",
        easy: "Cara Mudah Memahami: Diameter itu garis lurus yang sudut pusatnya 180°. Dari Teorema 2, sudut keliling = setengah dari sudut pusat, jadi ½ × 180° pasti 90°!",
        formula: "Jika AB adalah diameter, maka ∠APB = 90°",
        syarat: "Garis alas AB wajib melewati titik pusat O (merupakan diameter).",
        soal: "AB adalah diameter lingkaran. Jika tali busur AP = 3 dan PB = 4, berapakah panjang diameter AB?",
        steps: [
            "Karena AB diameter, sudut keliling ∠APB pasti siku-siku 90°.",
            "Segitiga APB adalah segitiga siku-siku dengan sisi miring AB.",
            "Gunakan Pythagoras: AB = √(3² + 4²) = √(9 + 16) = √25 = 5.",
        ],
    },
    {
        short: "4. Segi Empat Tali Busur",
        title: "Teorema 4: Segi Empat Tali Busur (Cyclic Quadrilateral)",
        simMod: "cyclic",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="75" r="54" fill="none" stroke="#334155" stroke-width="2"/>
            <polygon points="62,40 145,37 152,104 68,117" fill="rgba(9,105,218,0.08)" stroke="#334155" stroke-width="2"/>
            <text x="50" y="37" font-size="11" fill="#0969da" font-weight="bold">A</text>
            <text x="153" y="37" font-size="11" fill="#b56500" font-weight="bold">B</text>
            <text x="160" y="110" font-size="11" fill="#1a7f37" font-weight="bold">C</text>
            <text x="58" y="126" font-size="11" fill="#8250df" font-weight="bold">D</text>
        </svg>`,
        plain: "Jika keempat titik sudut segi empat menempel di keliling lingkaran, jumlah dua sudut yang saling berhadapan selalu 180° (saling berpelurus).",
        easy: "Cara Mudah Memahami: Sudut A dan C bersama-sama menghadap seluruh keliling lingkaran (360°). Karena sudut keliling itu setengahnya, jumlah keduanya pasti ½ × 360° = 180°!",
        formula: "∠A + ∠C = 180°   dan   ∠B + ∠D = 180°",
        syarat: "Keempat titik sudut A, B, C, dan D wajib terletak tepat di tepi lingkaran.",
        soal: "Diketahui ∠A = 70° pada segi empat tali busur ABCD. Hitung ∠C yang berhadapan dengannya!",
        steps: [
            "Pastikan keempat titik sudut menempel di tepi lingkaran.",
            "Pasangkan sudut yang berseberangan: ∠A + ∠C = 180°.",
            "Hitung: ∠C = 180° − 70° = 110°.",
        ],
    },
    {
        short: "5. Garis Singgung 90°",
        title: "Teorema 5: Garis Singgung Tegak Lurus Jari-Jari (90°)",
        simMod: "tangent",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="80" cy="75" r="46" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="80" y1="75" x2="180" y2="75" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.5"/>
            <line x1="80" y1="75" x2="101" y2="34" stroke="#0969da" stroke-width="2"/>
            <line x1="101" y1="34" x2="180" y2="75" stroke="#1a7f37" stroke-width="2.2"/>
            <circle cx="80" cy="75" r="3" fill="#334155"/><circle cx="180" cy="75" r="4" fill="#cf222e"/>
            <text x="68" y="78" font-size="11">O</text><text x="98" y="25" font-size="11" fill="#0969da" font-weight="bold">T (90°)</text>
            <text x="188" y="78" font-size="11" fill="#cf222e" font-weight="bold">P</text>
        </svg>`,
        plain: "Garis singgung dan jari-jari yang bertemu di titik singgung T selalu membentuk sudut siku-siku 90°, sehingga segitiga OTP selalu siku-siku.",
        easy: "Cara Mudah Memahami: Jari-jari adalah jarak paling pendek dari pusat ke garis singgung. Dalam geometri, jarak terpendek dari titik ke garis pasti tegak lurus (90°).",
        formula: "∠OTP = 90°   |   PT = √(OP² − r²)",
        syarat: "Garis hanya menyentuh lingkaran di satu titik (tidak menembus ke dalam).",
        soal: "Diketahui OP = 13 cm dan jari-jari r = 5 cm. Hitung panjang garis singgung PT!",
        steps: [
            "Sudut siku-siku di T, maka OP = 13 cm adalah sisi miring.",
            "Gunakan Pythagoras: PT = √(OP² − r²).",
            "Hitung: PT = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
        ],
    },
    {
        short: "6. Dua Garis Singgung",
        title: "Teorema 6: Dua Garis Singgung dari Titik Luar Sama Panjang",
        simMod: "tangent",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="75" cy="75" r="46" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="75" y1="75" x2="175" y2="75" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.5"/>
            <line x1="75" y1="75" x2="96" y2="34" stroke="#0969da" stroke-width="2"/>
            <line x1="96" y1="34" x2="175" y2="75" stroke="#1a7f37" stroke-width="2.2"/>
            <line x1="75" y1="75" x2="96" y2="116" stroke="#0969da" stroke-width="2"/>
            <line x1="96" y1="116" x2="175" y2="75" stroke="#1a7f37" stroke-width="2.2"/>
            <circle cx="75" cy="75" r="3" fill="#334155"/><circle cx="175" cy="75" r="4" fill="#cf222e"/>
            <text x="64" y="78" font-size="11">O</text><text x="94" y="26" font-size="11" fill="#0969da">T₁</text>
            <text x="94" y="131" font-size="11" fill="#0969da">T₂</text><text x="184" y="78" font-size="11" fill="#cf222e" font-weight="bold">P</text>
        </svg>`,
        plain: "Dua garis singgung yang ditarik dari satu titik luar P selalu sama panjang (PT₁ = PT₂), dan garis OP dari P ke pusat O membagi dua sudut di antara kedua garis singgung sama besar.",
        easy: "Cara Mudah Memahami: Segitiga atas (OPT₁) dan bawah (OPT₂) itu kembar identik (sama-sama siku-siku, punya OP dan r sama), jadi panjang PT₁ = PT₂ dan sudut di P terbagi dua sama rata!",
        formula: "PT₁ = PT₂   dan   ∠T₁PO = ∠T₂PO",
        syarat: "Kedua garis ditarik dari titik P yang sama dan menyinggung lingkaran di T₁ dan T₂.",
        soal: "Jika ∠T₁PT₂ = 52°, berapakah besar sudut ∠T₁PO (setengahnya) dan sudut pusat ∠T₁OT₂?",
        steps: [
            "Garis OP membagi dua ∠T₁PT₂ sama besar: ∠T₁PO = 52° / 2 = 26°.",
            "Pada layang-layang OT₁PT₂, kedua sudut singgung masing-masing 90°.",
            "Hitung sudut pusat: ∠T₁OT₂ = 180° − 52° = 128°.",
        ],
    },
    {
        short: "7. Alternate Segment",
        title: "Teorema 7: Sudut Garis Singgung–Tali Busur (Alternate Segment)",
        simMod: "alternate",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="70" r="50" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="30" y1="120" x2="180" y2="120" stroke="#cf222e" stroke-width="2"/>
            <polygon points="105,120 150,50 68,36" fill="none" stroke="#0969da" stroke-width="1.8"/>
            <circle cx="105" cy="120" r="3.5" fill="#cf222e"/>
            <text x="105" y="135" font-size="11" fill="#cf222e" text-anchor="middle" font-weight="bold">T</text>
            <text x="160" y="49" font-size="11" fill="#0969da" font-weight="bold">A</text>
            <text x="60" y="32" font-size="11" fill="#b56500" font-weight="bold">B (α)</text>
            <text x="172" y="135" font-size="11" fill="#cf222e">Y (α)</text>
        </svg>`,
        plain: "Sudut sempit antara garis singgung TY dan tali busur TA sama persis dengan sudut keliling yang menghadap tali busur TA di sisi seberangnya (∠TBA).",
        easy: "Cara Mudah Memahami: Bayangkan tali busur lain berputar mendekati garis singgung TY sampai berimpit—sudut jepitnya mewarisi besar sudut keliling di sisi seberang!",
        formula: "∠ATY = ∠TBA",
        syarat: "Sudut keliling ∠TBA harus berada di sisi berlawanan terhadap tali busur TA.",
        soal: "Garis XY menyinggung lingkaran di T. Jika ∠ATY = 64°, berapa besar ∠TBA?",
        steps: [
            "Lihat tali busur yang membentuk sudut singgung: yaitu TA.",
            "Cari sudut keliling yang menghadap TA di seberang: yaitu ∠TBA.",
            "Nilainya sama persis: ∠TBA = 64°.",
        ],
    },
    {
        short: "8. Apotema (⊥ Tali Busur)",
        title: "Teorema 8: Garis Pusat Tegak Lurus Tali Busur Membagi Dua Sama Panjang",
        simMod: "chord",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="72" r="54" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="60" y1="103" x2="150" y2="103" stroke="#1a7f37" stroke-width="2.4"/>
            <line x1="105" y1="72" x2="60" y2="103" stroke="#0969da" stroke-width="1.8"/>
            <line x1="105" y1="72" x2="150" y2="103" stroke="#0969da" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="105" y1="72" x2="105" y2="103" stroke="#cf222e" stroke-width="2"/>
            <polyline points="105,95 113,95 113,103" fill="none" stroke="#cf222e" stroke-width="1.5"/>
            <circle cx="105" cy="72" r="3" fill="#334155"/>
            <circle cx="105" cy="103" r="3" fill="#cf222e"/>
            <text x="95" y="68" font-size="11">O</text><text x="105" y="117" font-size="11" fill="#cf222e" text-anchor="middle" font-weight="bold">M</text>
            <text x="50" y="112" font-size="11" fill="#1a7f37">A</text><text x="155" y="112" font-size="11" fill="#1a7f37">B</text>
        </svg>`,
        plain: "Jika sebuah garis tegak lurus (90°) terhadap tali busur AB sekaligus membaginya menjadi dua sama panjang (AM = MB), maka garis itu pasti melewati titik pusat lingkaran O.",
        easy: "Cara Mudah Memahami: Karena OA = OB = r (sama kaki), garis sumbu yang tegak lurus dan tepat di tengah alas AB tidak punya pilihan lain selain melewati pusat O!",
        formula: "AM = MB = ½ AB   |   Garis bagi ⊥ tali busur melewati O",
        syarat: "Garis harus memenuhi dua syarat: tegak lurus (90°) dan membagi tali busur dua sama panjang.",
        soal: "Jari-jari lingkaran OA = 10 cm dan panjang tali busur AB = 16 cm. Hitung jarak apotema OM!",
        steps: [
            "Garis dari pusat O tegak lurus AB membagi AB sama panjang: AM = 16 / 2 = 8 cm.",
            "Perhatikan segitiga siku-siku OAM dengan sisi miring OA = 10 cm.",
            "Hitung Pythagoras: OM = √(10² − 8²) = √(100 − 64) = √36 = 6 cm.",
        ],
    },
    {
        short: "9. Tali Busur Sama Panjang",
        title: "Teorema 9: Teorema Tali Busur Sama Panjang (Equal Chords)",
        simMod: "chord",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="75" r="54" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="65" y1="111" x2="145" y2="111" stroke="#1a7f37" stroke-width="2.4"/>
            <line x1="65" y1="39" x2="145" y2="39" stroke="#8250df" stroke-width="2.4"/>
            <line x1="105" y1="75" x2="105" y2="111" stroke="#cf222e" stroke-width="2"/>
            <line x1="105" y1="75" x2="105" y2="39" stroke="#b56500" stroke-width="2"/>
            <circle cx="105" cy="75" r="3" fill="#334155"/>
            <text x="95" y="78" font-size="11">O</text>
            <text x="112" y="96" font-size="10" fill="#cf222e" font-weight="bold">OM</text>
            <text x="112" y="58" font-size="10" fill="#b56500" font-weight="bold">ON</text>
            <text x="53" y="118" font-size="11" fill="#1a7f37">A</text><text x="150" y="118" font-size="11" fill="#1a7f37">B</text>
            <text x="53" y="38" font-size="11" fill="#8250df">C</text><text x="150" y="38" font-size="11" fill="#8250df">D</text>
        </svg>`,
        plain: "Dua tali busur yang panjangnya sama (AB = CD) akan membentuk sudut pusat yang sama besar (∠AOB = ∠COD), sudut keliling yang sama besar, serta berjarak sama dari pusat (OM = ON).",
        easy: "Cara Mudah Memahami: Semakin panjang tali busur, semakin lebar bukaan sudutnya dan semakin dekat ke pusat. Jadi dua tali busur kembar pasti identik sudut dan jaraknya!",
        formula: "Jika AB = CD, maka ∠AOB = ∠COD, sudut keliling sama, & OM = ON",
        syarat: "Berlaku pada lingkaran yang sama (atau dua lingkaran berjari-jari sama).",
        soal: "Tali busur AB = CD = 12 cm. Jika ∠AOB = 74° dan jarak OM = 8 cm, berapa ∠COD dan ON?",
        steps: [
            "Karena panjang tali busur AB = CD, sudut pusatnya sama besar: ∠COD = 74°.",
            "Jarak dari pusat ke kedua tali busur juga sama besar.",
            "Jadi didapat ∠COD = 74° dan ON = OM = 8 cm.",
        ],
    },
    {
        short: "10. Sekan & Tangen Luar",
        title: "Teorema 10: Sekan–Tangen & Dua Sekan dari Titik Luar",
        simMod: "power",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="72" cy="78" r="46" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="185" y1="78" x2="72" y2="32" stroke="#cf222e" stroke-width="2"/>
            <line x1="185" y1="78" x2="32" y2="96" stroke="#0969da" stroke-width="2"/>
            <line x1="185" y1="78" x2="48" y2="116" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="185" cy="78" r="3.5" fill="#cf222e"/>
            <text x="192" y="81" font-size="11" fill="#cf222e" font-weight="bold">P</text>
            <text x="68" y="25" font-size="11" fill="#cf222e">C</text>
            <text x="116" y="78" font-size="11" fill="#0969da">A</text><text x="22" y="99" font-size="11" fill="#0969da">B</text>
            <text x="108" y="106" font-size="11" fill="#1a7f37">C'</text><text x="38" y="122" font-size="11" fill="#1a7f37">D</text>
        </svg>`,
        plain: "Dari titik luar P ditarik dua sekan (PA × PB = PC × PD) atau satu tangen PC dan sekan PAB (PA × PB = PC²). Contoh di video menunjukkan rumus ini juga bisa mencari jari-jari lingkaran (sama seperti hasil Pythagoras).",
        easy: "Cara Mudah Memahami: Aturan emasnya: SELALU ukur dari P! (Jarak P→dekat) × (Jarak P→jauh). Jangan pernah mengalikan PA × AB; harus PA × PB dengan PB = PA + AB!",
        formula: "Dua Sekan: PA × PB = PC × PD   |   Singgung–Sekan: PA × PB = PC²",
        syarat: "PB = PA + AB (jarak total dari P hingga titik potong terjauh B).",
        soal: "Sekan PAB melewati pusat O (AB = 2r) dengan PA = 3 dan garis singgung PC = 4. Hitung jari-jari r!",
        steps: [
            "Panjang total PB = PA + AB = 3 + 2r.",
            "Pasang Teorema Singgung–Sekan: PA × PB = PC² → 3 × (3 + 2r) = 4².",
            "Selesaikan: 9 + 6r = 16 → 6r = 7 → r = 7/6 (cocok dengan Pythagoras (3+r)² = r² + 4²!).",
        ],
    },
    {
        short: "11. Dua Tali Busur Dalam",
        title: "Teorema 11: Perpotongan Dua Tali Busur (Chord–Chord Power)",
        simMod: "power",
        svg: `<svg width="210" height="150" viewBox="0 0 210 150">
            <circle cx="105" cy="75" r="52" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="60" y1="48" x2="148" y2="105" stroke="#0969da" stroke-width="2"/>
            <line x1="142" y1="39" x2="72" y2="115" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="107" cy="78" r="3.5" fill="#cf222e"/>
            <text x="78" y="60" font-size="11" fill="#0969da" font-weight="bold">a</text><text x="128" y="96" font-size="11" fill="#0969da" font-weight="bold">b</text>
            <text x="124" y="56" font-size="11" fill="#1a7f37" font-weight="bold">c</text><text x="86" y="102" font-size="11" fill="#1a7f37" font-weight="bold">d</text>
            <text x="116" y="78" font-size="11" fill="#cf222e" font-weight="bold">P</text>
        </svg>`,
        plain: "Jika dua tali busur berpotongan di dalam lingkaran dan terbagi menjadi ruas a, b serta c, d, maka hasil kali ruas pada masing-masing tali busur sama besar.",
        easy: "Cara Mudah Memahami: Segitiga yang terbentuk di kiri-kanan titik potong bentuknya sebangun, sehingga kalau perbandingannya dikali silang langsung jadi a × b = c × d!",
        formula: "a × b = c × d   (atau PA × PB = PC × PD)",
        syarat: "Ruas a & b berada pada tali busur yang sama, dan c & d pada tali busur pasangannya.",
        soal: "Dua tali busur berpotongan di dalam dengan a = 6 cm, b = 4 cm, dan c = 3 cm. Berapa panjang d?",
        steps: [
            "Pasang rumus: a × b = c × d.",
            "Masukkan angka: 6 × 4 = 3 × d → 24 = 3 × d.",
            "Selesaikan: d = 24 / 3 = 8 cm.",
        ],
    },
];

function renderMateri() {
    const jump = document.getElementById("theorem-jump");
    jump.innerHTML = MATERI_LIST.map(
        (m, idx) => `<a class="jump-pill" href="#teorema-${idx + 1}">${m.short}</a>`
    ).join("");

    const grid = document.getElementById("materi-grid");
    grid.innerHTML = MATERI_LIST.map(
        (m, idx) => `
        <article class="theorem-card" id="teorema-${idx + 1}">
            <div class="theorem-head">
                <h3>${m.title}</h3>
                ${m.simMod ? `<button class="mini-btn materi-sim-btn" data-sim="${m.simMod}">Coba di Simulasi &rarr;</button>` : ""}
            </div>
            <div class="theorem-body">
                <div class="materi-svg">${m.svg}</div>
                <div>
                    <p class="materi-plain"><strong>Intinya:</strong> ${m.plain}</p>
                    <div class="easy-box">${m.easy}</div>
                    <div class="materi-formula">${m.formula}</div>
                    <p style="font-size:13px; color:#57606a; margin:6px 0;"><strong>Syarat:</strong> ${m.syarat}</p>
                    <div class="materi-steps">
                        <p><strong>Contoh:</strong> ${m.soal}</p>
                        <ol>${m.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
                    </div>
                </div>
            </div>
        </article>`
    ).join("");

    grid.querySelectorAll(".materi-sim-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            loadModule(btn.dataset.sim);
            switchTab("simulasi");
        });
    });
}

// ==================== TAB 3: KUIS LATIHAN ====================
const QUIZ_BANK = [
    {
        id: 1,
        topic: "central",
        topicLabel: "Sudut Pusat & Keliling",
        level: "Dasar",
        text: "Titik O adalah pusat lingkaran. Jika besar sudut pusat ∠AOB = 116°, berapakah besar sudut keliling ∠APB yang menghadap busur AB yang sama?",
        options: ["58°", "64°", "116°", "232°"],
        answer: 0,
        explain: "Sudut keliling besarnya ½ kali sudut pusat yang menghadap busur yang sama. Jadi ∠APB = ½ × 116° = 58°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="105" r="72" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="120" y1="105" x2="62" y2="148" stroke="#0969da" stroke-width="2"/>
            <line x1="120" y1="105" x2="178" y2="148" stroke="#0969da" stroke-width="2"/>
            <line x1="138" y1="35" x2="62" y2="148" stroke="#1a7f37" stroke-width="2"/>
            <line x1="138" y1="35" x2="178" y2="148" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="120" cy="105" r="3.5" fill="#0969da"/>
            <text x="120" y="132" font-size="12" fill="#0969da" text-anchor="middle" font-weight="bold">116°</text>
            <text x="135" y="65" font-size="12" fill="#1a7f37" text-anchor="middle" font-weight="bold">?</text>
            <text x="50" y="158" font-size="12">A</text><text x="188" y="158" font-size="12">B</text>
            <text x="142" y="25" font-size="12" fill="#1a7f37" font-weight="bold">P</text><text x="108" y="102" font-size="12">O</text>
        </svg>`,
    },
    {
        id: 2,
        topic: "central",
        topicLabel: "Teorema Thales",
        level: "Dasar",
        text: "Garis AB adalah diameter lingkaran berpusat di O. Jika titik P terletak pada lingkaran dan ∠PAB = 34°, berapakah besar ∠PBA?",
        options: ["34°", "56°", "68°", "90°"],
        answer: 1,
        explain: "Karena AB adalah diameter, sudut keliling ∠APB = 90° (Teorema Thales). Jumlah sudut segitiga APB adalah 180°, sehingga ∠PBA = 180° − 90° − 34° = 56°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="105" r="72" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="48" y1="105" x2="192" y2="105" stroke="#0969da" stroke-width="2.2"/>
            <line x1="48" y1="105" x2="90" y2="39" stroke="#1a7f37" stroke-width="2"/>
            <line x1="192" y1="105" x2="90" y2="39" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="120" cy="105" r="3" fill="#0969da"/>
            <text x="72" y="98" font-size="11" fill="#0969da" font-weight="bold">34°</text>
            <text x="165" y="98" font-size="12" fill="#cf222e" font-weight="bold">?</text>
            <text x="36" y="108" font-size="12">A</text><text x="200" y="108" font-size="12">B</text>
            <text x="86" y="28" font-size="12" fill="#1a7f37" font-weight="bold">P</text><text x="120" y="120" font-size="11">O</text>
        </svg>`,
    },
    {
        id: 3,
        topic: "central",
        topicLabel: "Sudut Pusat & Keliling",
        level: "Menengah",
        text: "Diketahui ∠APB = 42°. Titik Q juga merupakan sudut keliling yang menghadap busur AB yang sama, dan O adalah pusat lingkaran. Berapakah nilai ∠AOB + ∠AQB?",
        options: ["84°", "105°", "126°", "168°"],
        answer: 2,
        explain: "Sudut keliling pada busur yang sama besarnya sama: ∠AQB = ∠APB = 42°. Sudut pusatnya ∠AOB = 2 × 42° = 84°. Jadi ∠AOB + ∠AQB = 84° + 42° = 126°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="105" r="72" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="120" y1="105" x2="65" y2="152" stroke="#0969da" stroke-width="2"/>
            <line x1="120" y1="105" x2="175" y2="152" stroke="#0969da" stroke-width="2"/>
            <line x1="92" y1="39" x2="65" y2="152" stroke="#1a7f37" stroke-width="1.8"/>
            <line x1="92" y1="39" x2="175" y2="152" stroke="#1a7f37" stroke-width="1.8"/>
            <line x1="154" y1="42" x2="65" y2="152" stroke="#8250df" stroke-dasharray="4 3" stroke-width="1.8"/>
            <line x1="154" y1="42" x2="175" y2="152" stroke="#8250df" stroke-dasharray="4 3" stroke-width="1.8"/>
            <text x="90" y="28" font-size="12" fill="#1a7f37" font-weight="bold">P (42°)</text>
            <text x="164" y="34" font-size="12" fill="#8250df" font-weight="bold">Q</text>
            <text x="53" y="162" font-size="12">A</text><text x="184" y="162" font-size="12">B</text>
            <text x="108" y="102" font-size="11">O</text>
        </svg>`,
    },
    {
        id: 4,
        topic: "cyclic",
        topicLabel: "Segi Empat Tali Busur",
        level: "Dasar",
        text: "ABCD adalah segi empat tali busur pada lingkaran. Jika ∠A = 78° dan ∠B = 105°, berapakah besar ∠C?",
        options: ["75°", "78°", "102°", "105°"],
        answer: 2,
        explain: "Pada segi empat tali busur, sudut-sudut yang saling berhadapan berjumlah 180°. Karena ∠C berhadapan dengan ∠A, maka ∠C = 180° − 78° = 102°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="100" r="72" fill="none" stroke="#334155" stroke-width="2"/>
            <polygon points="68,52 172,48 182,135 72,152" fill="rgba(9,105,218,0.08)" stroke="#334155" stroke-width="2"/>
            <text x="56" y="46" font-size="12" fill="#0969da" font-weight="bold">A (78°)</text>
            <text x="176" y="44" font-size="12" fill="#b56500" font-weight="bold">B (105°)</text>
            <text x="188" y="144" font-size="12" fill="#1a7f37" font-weight="bold">C (?)</text>
            <text x="58" y="164" font-size="12">D</text>
        </svg>`,
    },
    {
        id: 5,
        topic: "cyclic",
        topicLabel: "Segi Empat Tali Busur",
        level: "Menengah / HOTS",
        text: "Pada segi empat tali busur PQRS, besar ∠P = (2x + 10)° dan sudut di hadapannya ∠R = (3x + 20)°. Berapakah besar ∠R?",
        options: ["70°", "90°", "110°", "120°"],
        answer: 2,
        explain: "Karena ∠P dan ∠R berhadapan: (2x + 10) + (3x + 20) = 180 → 5x + 30 = 180 → 5x = 150 → x = 30. Maka ∠R = 3(30) + 20 = 110°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="100" r="72" fill="none" stroke="#334155" stroke-width="2"/>
            <polygon points="64,58 164,44 178,140 74,154" fill="rgba(26,127,55,0.08)" stroke="#334155" stroke-width="2"/>
            <text x="45" y="48" font-size="11" fill="#0969da" font-weight="bold">P (2x+10)°</text>
            <text x="172" y="42" font-size="12">Q</text>
            <text x="165" y="156" font-size="11" fill="#cf222e" font-weight="bold">R (3x+20)°</text>
            <text x="60" y="166" font-size="12">S</text>
        </svg>`,
    },
    {
        id: 6,
        topic: "tangent",
        topicLabel: "Garis Singgung Lingkaran",
        level: "Dasar",
        text: "Jarak titik luar P ke pusat lingkaran O adalah OP = 13 cm, dan jari-jari lingkaran OT = 5 cm. Jika PT garis singgung lingkaran di T, berapakah panjang PT?",
        options: ["8 cm", "10 cm", "12 cm", "18 cm"],
        answer: 2,
        explain: "Garis singgung tegak lurus jari-jari (∠OTP = 90°). Dengan Pythagoras: PT = √(OP² − OT²) = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="80" cy="105" r="52" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="80" y1="105" x2="205" y2="105" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.8"/>
            <line x1="80" y1="105" x2="102" y2="58" stroke="#0969da" stroke-width="2"/>
            <line x1="102" y1="58" x2="205" y2="105" stroke="#1a7f37" stroke-width="2.2"/>
            <text x="80" y="80" font-size="11" fill="#0969da" font-weight="bold">5</text>
            <text x="140" y="120" font-size="11" fill="#57606a" font-weight="bold">13 cm</text>
            <text x="158" y="75" font-size="12" fill="#1a7f37" font-weight="bold">PT = ?</text>
            <text x="68" y="110" font-size="12">O</text><text x="100" y="48" font-size="12">T</text><text x="212" y="109" font-size="12">P</text>
        </svg>`,
    },
    {
        id: 7,
        topic: "tangent",
        topicLabel: "Garis Singgung Lingkaran",
        level: "Menengah",
        text: "Dari titik luar P ditarik dua garis singgung PA dan PB ke lingkaran berpusat O. Jika besar sudut ∠APB = 52°, berapakah besar sudut pusat ∠AOB?",
        options: ["52°", "104°", "128°", "142°"],
        answer: 2,
        explain: "∠OAP = 90° dan ∠OBP = 90°. Pada segi empat OAPB, jumlah keempat sudutnya 360°, sehingga ∠AOB = 360° − 90° − 90° − 52° = 128°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="82" cy="100" r="52" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="82" y1="100" x2="106" y2="54" stroke="#0969da" stroke-width="2"/>
            <line x1="82" y1="100" x2="106" y2="146" stroke="#0969da" stroke-width="2"/>
            <line x1="106" y1="54" x2="205" y2="100" stroke="#1a7f37" stroke-width="2"/>
            <line x1="106" y1="146" x2="205" y2="100" stroke="#1a7f37" stroke-width="2"/>
            <text x="103" y="104" font-size="11" fill="#0969da" font-weight="bold">?</text>
            <text x="172" y="104" font-size="11" fill="#cf222e" font-weight="bold">52°</text>
            <text x="68" y="104" font-size="12">O</text><text x="105" y="45" font-size="12">A</text>
            <text x="105" y="160" font-size="12">B</text><text x="213" y="104" font-size="12">P</text>
        </svg>`,
    },
    {
        id: 8,
        topic: "tangent",
        topicLabel: "Sudut Garis Singgung",
        level: "Menengah / HOTS",
        text: "Garis XY menyinggung lingkaran di titik T. Jika tali busur TA membentuk sudut ∠ATY = 64° dan titik B berada pada busur mayor TA, berapakah besar ∠TBA?",
        options: ["26°", "32°", "64°", "116°"],
        answer: 2,
        explain: "Berdasarkan Teorema Sudut Garis Singgung–Tali Busur (Alternate Segment Theorem), sudut antara garis singgung dan tali busur sama dengan sudut keliling di seberangnya: ∠TBA = ∠ATY = 64°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="95" r="58" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="153" x2="205" y2="153" stroke="#cf222e" stroke-width="2"/>
            <polygon points="120,153 172,70 76,55" fill="none" stroke="#0969da" stroke-width="2"/>
            <text x="150" y="145" font-size="11" fill="#cf222e" font-weight="bold">64°</text>
            <text x="90" y="75" font-size="12" fill="#b56500" font-weight="bold">?</text>
            <text x="120" y="168" font-size="12" text-anchor="middle">T</text>
            <text x="180" y="68" font-size="12">A</text><text x="68" y="50" font-size="12">B</text>
            <text x="25" y="157" font-size="11" fill="#cf222e">X</text><text x="212" y="157" font-size="11" fill="#cf222e">Y</text>
        </svg>`,
    },
    {
        id: 9,
        topic: "power",
        topicLabel: "Potongan Tali Busur",
        level: "Menengah",
        text: "Dua tali busur AB dan CD berpotongan di dalam lingkaran di titik P. Jika PA = 6 cm, PB = 4 cm, dan PC = 3 cm, berapakah panjang PD?",
        options: ["4 cm", "6 cm", "8 cm", "12 cm"],
        answer: 2,
        explain: "Pada perpotongan dua tali busur di dalam lingkaran berlaku PA × PB = PC × PD. Jadi 6 × 4 = 3 × PD → 24 = 3·PD → PD = 8 cm.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="100" r="68" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="62" y1="64" x2="176" y2="138" stroke="#0969da" stroke-width="2"/>
            <line x1="166" y1="50" x2="78" y2="152" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="123" cy="103" r="3.5" fill="#cf222e"/>
            <text x="50" y="60" font-size="12">A</text><text x="184" y="146" font-size="12">B</text>
            <text x="172" y="46" font-size="12">C</text><text x="68" y="162" font-size="12">D</text>
            <text x="132" y="102" font-size="12" fill="#cf222e" font-weight="bold">P</text>
        </svg>`,
    },
    {
        id: 10,
        topic: "power",
        topicLabel: "Tangen & Sekan",
        level: "HOTS",
        text: "Dari titik luar P ditarik garis singgung PT dan garis potong PAB yang memotong lingkaran di A dan B. Jika PA = 4 cm dan AB = 5 cm, berapakah panjang PT?",
        options: ["4,5 cm", "6 cm", "9 cm", "20 cm"],
        answer: 1,
        explain: "Panjang total PB = PA + AB = 4 + 5 = 9 cm. Dengan teorema tangen-sekan: PT² = PA × PB = 4 × 9 = 36, sehingga PT = √36 = 6 cm.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="80" cy="112" r="50" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="210" y1="90" x2="88" y2="62" stroke="#cf222e" stroke-width="2.2"/>
            <line x1="210" y1="90" x2="34" y2="130" stroke="#0969da" stroke-width="2"/>
            <circle cx="128" cy="109" r="3" fill="#0969da"/>
            <circle cx="34" cy="130" r="3" fill="#0969da"/>
            <circle cx="88" cy="62" r="3" fill="#cf222e"/>
            <text x="148" y="68" font-size="12" fill="#cf222e" font-weight="bold">PT = ?</text>
            <text x="170" y="114" font-size="11" fill="#0969da" font-weight="bold">4</text>
            <text x="82" y="132" font-size="11" fill="#0969da" font-weight="bold">5</text>
            <text x="218" y="92" font-size="12">P</text><text x="84" y="52" font-size="12">T</text>
            <text x="128" y="100" font-size="11">A</text><text x="22" y="134" font-size="11">B</text>
        </svg>`,
    },
    {
        id: 11,
        topic: "central",
        topicLabel: "Apotema & Tali Busur",
        level: "Dasar",
        text: "Sebuah lingkaran berpusat di O memiliki jari-jari 10 cm. Jika panjang tali busur AB = 16 cm dan OM tegak lurus AB, berapakah panjang apotema OM?",
        options: ["4 cm", "6 cm", "8 cm", "12 cm"],
        answer: 1,
        explain: "Garis OM tegak lurus tali busur AB sehingga membagi AB menjadi dua sama panjang: AM = 16 / 2 = 8 cm. Dengan Pythagoras pada ΔOAM: OM = √(10² − 8²) = √(100 − 64) = √36 = 6 cm.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="95" r="65" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="65" y1="130" x2="175" y2="130" stroke="#1a7f37" stroke-width="2.4"/>
            <line x1="120" y1="95" x2="65" y2="130" stroke="#0969da" stroke-width="2"/>
            <line x1="120" y1="95" x2="120" y2="130" stroke="#cf222e" stroke-width="2"/>
            <text x="80" y="105" font-size="11" fill="#0969da" font-weight="bold">10 cm</text>
            <text x="125" y="116" font-size="11" fill="#cf222e" font-weight="bold">OM=?</text>
            <text x="110" y="90" font-size="12">O</text><text x="120" y="146" font-size="12" text-anchor="middle">M</text>
            <text x="54" y="138" font-size="12">A</text><text x="182" y="138" font-size="12">B</text>
        </svg>`,
    },
    {
        id: 12,
        topic: "power",
        topicLabel: "Dua Sekan Luar",
        level: "HOTS",
        text: "Dari titik luar P ditarik dua garis sekan PAB dan PCD. Jika PA = 4 cm, AB = 8 cm, dan PC = 6 cm, berapakah panjang PD?",
        options: ["6 cm", "8 cm", "10 cm", "12 cm"],
        answer: 1,
        explain: "Panjang total PB = PA + AB = 4 + 8 = 12 cm. Berlaku teorema dua sekan: PA × PB = PC × PD → 4 × 12 = 6 × PD → 48 = 6·PD → PD = 8 cm.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="78" cy="100" r="52" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="212" y1="100" x2="32" y2="75" stroke="#0969da" stroke-width="2"/>
            <line x1="212" y1="100" x2="46" y2="140" stroke="#1a7f37" stroke-width="2"/>
            <text x="218" y="103" font-size="12" fill="#cf222e" font-weight="bold">P</text>
            <text x="128" y="80" font-size="11" fill="#0969da">A (4)</text><text x="22" y="74" font-size="11" fill="#0969da">B</text>
            <text x="118" y="132" font-size="11" fill="#1a7f37">C (6)</text><text x="36" y="148" font-size="11" fill="#1a7f37">D</text>
        </svg>`,
    },
    {
        id: 13,
        topic: "central",
        topicLabel: "Tali Busur Sama Panjang",
        level: "Dasar",
        text: "Dua tali busur AB dan CD pada lingkaran berpusat O memiliki panjang sama yaitu 12 cm. Jika jarak pusat ke tali busur AB adalah OM = 8 cm, berapakah jarak pusat ke tali busur CD (ON)?",
        options: ["4 cm", "6 cm", "8 cm", "12 cm"],
        answer: 2,
        explain: "Menurut Teorema Tali Busur Sama Panjang (Equal Chords Theorem), dua tali busur yang panjangnya sama selalu berjarak sama dari pusat lingkaran, sehingga ON = OM = 8 cm.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="100" r="65" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="70" y1="142" x2="170" y2="142" stroke="#1a7f37" stroke-width="2.4"/>
            <line x1="70" y1="58" x2="170" y2="58" stroke="#8250df" stroke-width="2.4"/>
            <line x1="120" y1="100" x2="120" y2="142" stroke="#cf222e" stroke-width="2"/>
            <line x1="120" y1="100" x2="120" y2="58" stroke="#b56500" stroke-width="2"/>
            <text x="126" y="124" font-size="11" fill="#cf222e" font-weight="bold">8 cm</text>
            <text x="126" y="80" font-size="11" fill="#b56500" font-weight="bold">ON=?</text>
            <text x="108" y="103" font-size="11">O</text>
            <text x="58" y="148" font-size="11" fill="#1a7f37">A</text><text x="176" y="148" font-size="11" fill="#1a7f37">B</text>
            <text x="58" y="58" font-size="11" fill="#8250df">C</text><text x="176" y="58" font-size="11" fill="#8250df">D</text>
        </svg>`,
    },
    {
        id: 14,
        topic: "cyclic",
        topicLabel: "Gabungan (Latihan Penutup)",
        level: "HOTS",
        text: "Pada segi empat tali busur ABCD dengan diagonal AC dan BD, diketahui ∠DAC = 55° dan ∠BDC = 45°. Dengan menggabungkan Teorema 1 dan Teorema 4, berapakah besar sudut berhadapan ∠BCD?",
        options: ["75°", "80°", "90°", "100°"],
        answer: 1,
        explain: "Langkah 1 (Teorema 1): ∠BAC dan ∠BDC sama-sama menghadap busur BC, sehingga ∠BAC = ∠BDC = 45°. Langkah 2: ∠DAB = ∠DAC + ∠BAC = 55° + 45° = 100°. Langkah 3 (Teorema 4): ∠DAB + ∠BCD = 180° → ∠BCD = 180° − 100° = 80°.",
        svg: `<svg width="240" height="200" viewBox="0 0 240 200">
            <circle cx="120" cy="100" r="70" fill="none" stroke="#334155" stroke-width="2"/>
            <polygon points="64,60 158,42 182,134 82,158" fill="rgba(9,105,218,0.06)" stroke="#334155" stroke-width="2"/>
            <line x1="64" y1="60" x2="182" y2="134" stroke="#0969da" stroke-width="1.6" stroke-dasharray="4 3"/>
            <line x1="158" y1="42" x2="82" y2="158" stroke="#1a7f37" stroke-width="1.6" stroke-dasharray="4 3"/>
            <text x="52" y="58" font-size="12" font-weight="bold">A</text><text x="164" y="38" font-size="12" font-weight="bold">B</text>
            <text x="188" y="140" font-size="12" fill="#cf222e" font-weight="bold">C (?)</text><text x="72" y="170" font-size="12" font-weight="bold">D</text>
            <text x="95" y="74" font-size="10" fill="#0969da" font-weight="bold">55°</text>
            <text x="102" y="138" font-size="10" fill="#1a7f37" font-weight="bold">45°</text>
        </svg>`,
    },
];

let filteredQuestions = [...QUIZ_BANK];
let qIndex = 0;
const userAnswers = {}; // id -> { selected, checked }

function getScore() {
    let score = 0;
    for (const q of filteredQuestions) {
        const rec = userAnswers[q.id];
        if (rec && rec.checked && rec.selected === q.answer) score++;
    }
    return score;
}

function renderQuiz() {
    const q = filteredQuestions[qIndex];
    const rec = userAnswers[q.id] || { selected: null, checked: false };

    document.getElementById("quiz-progress").textContent = `${qIndex + 1} / ${filteredQuestions.length}`;
    document.getElementById("quiz-score").textContent = `${getScore()} / ${filteredQuestions.length}`;
    document.getElementById("q-topic-badge").textContent = q.topicLabel;
    document.getElementById("q-level-badge").textContent = q.level;
    document.getElementById("q-diagram").innerHTML = q.svg;
    document.getElementById("q-text").textContent = `${qIndex + 1}. ${q.text}`;

    const optContainer = document.getElementById("q-options");
    optContainer.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = "opt-btn";
        btn.textContent = `${letters[idx]}. ${optText}`;
        if (rec.selected === idx) btn.classList.add("selected");
        if (rec.checked) {
            if (idx === q.answer) btn.classList.add("correct");
            else if (rec.selected === idx) btn.classList.add("wrong");
            btn.disabled = true;
        } else {
            btn.onclick = () => {
                userAnswers[q.id] = { selected: idx, checked: false };
                renderQuiz();
            };
        }
        optContainer.appendChild(btn);
    });

    const fb = document.getElementById("q-feedback");
    if (rec.checked) {
        const isOk = rec.selected === q.answer;
        fb.className = "feedback-box " + (isOk ? "ok" : "bad");
        fb.innerHTML = `<strong>${isOk ? "Benar!" : "Kurang tepat."}</strong><br>${q.explain}`;
    } else {
        fb.className = "feedback-box hidden";
        fb.innerHTML = "";
    }

    document.getElementById("btn-prev").disabled = qIndex === 0;
    document.getElementById("btn-next").disabled = qIndex === filteredQuestions.length - 1;
}

document.getElementById("btn-check").addEventListener("click", () => {
    const q = filteredQuestions[qIndex];
    const rec = userAnswers[q.id];
    if (!rec || rec.selected === null) {
        const fb = document.getElementById("q-feedback");
        fb.className = "feedback-box bad";
        fb.textContent = "Pilih salah satu jawaban terlebih dahulu sebelum mengecek.";
        return;
    }
    rec.checked = true;
    renderQuiz();
});

document.getElementById("btn-prev").addEventListener("click", () => {
    if (qIndex > 0) {
        qIndex--;
        renderQuiz();
    }
});

document.getElementById("btn-next").addEventListener("click", () => {
    if (qIndex < filteredQuestions.length - 1) {
        qIndex++;
        renderQuiz();
    }
});

document.getElementById("quiz-topic-filter").addEventListener("change", (e) => {
    const val = e.target.value;
    filteredQuestions = val === "all" ? [...QUIZ_BANK] : QUIZ_BANK.filter((q) => q.topic === val);
    qIndex = 0;
    renderQuiz();
});

document.getElementById("quiz-reset-btn").addEventListener("click", () => {
    for (const key of Object.keys(userAnswers)) {
        delete userAnswers[key];
    }
    qIndex = 0;
    renderQuiz();
});

// ==================== TAB 4: SOAL UJIAN & PEMBAHASAN (ASAS PAKET B) ====================
const EXAM_SOLUTIONS = [
    {
        num: 1,
        theorem: "Teorema 3: Sudut dalam Setengah Lingkaran (90°)",
        simMod: "central",
        question: "AB merupakan diameter sebuah lingkaran. Titik C terletak pada keliling lingkaran. Jika panjang AC = 9 cm dan BC = 12 cm, tentukan:",
        subs: ["a. Besar sudut ACB.", "b. Panjang diameter AB.", "c. Luas segitiga ABC."],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="85" r="60" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="50" y1="85" x2="170" y2="85" stroke="#0969da" stroke-width="2.2"/>
            <line x1="50" y1="85" x2="88" y2="29" stroke="#1a7f37" stroke-width="2"/>
            <line x1="170" y1="85" x2="88" y2="29" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="110" cy="85" r="3" fill="#0969da"/>
            <text x="38" y="88" font-size="11">A</text><text x="176" y="88" font-size="11">B</text>
            <text x="86" y="20" font-size="11" fill="#1a7f37" font-weight="bold">C (90°)</text>
            <text x="54" y="54" font-size="10" fill="#1a7f37" font-weight="bold">9 cm</text>
            <text x="134" y="54" font-size="10" fill="#1a7f37" font-weight="bold">12 cm</text>
        </svg>`,
        parts: [
            {
                title: "a. Besar sudut ACB",
                steps: [
                    "Karena AB adalah diameter lingkaran dan C berada di tepi keliling, maka ∠ACB menghadap diameter.",
                    "Sesuai Teorema 3 (Thales), sudut keliling yang menghadap diameter selalu siku-siku.",
                ],
                answer: "∠ACB = 90°",
            },
            {
                title: "b. Panjang diameter AB",
                steps: [
                    "Karena ∠ACB = 90°, segitiga ABC siku-siku di C dengan sisi miring AB.",
                    "Gunakan Pythagoras: AB = √(AC² + BC²) = √(9² + 12²) = √(81 + 144) = √225.",
                ],
                answer: "Diameter AB = 15 cm",
            },
            {
                title: "c. Luas segitiga ABC",
                steps: [
                    "Pada segitiga siku-siku di C, sisi penyikunya adalah AC (alas) dan BC (tinggi).",
                    "Luas = ½ × alas × tinggi = ½ × 9 × 12 = 54.",
                ],
                answer: "Luas ΔABC = 54 cm²",
            },
        ],
    },
    {
        num: 2,
        theorem: "Teorema 2: Sudut Pusat = 2 × Sudut Keliling",
        simMod: "central",
        question: "Pada sebuah lingkaran berpusat O, diketahui ∠AOB = (5x + 20)° dan ∠ACB = (2x + 10)°. Kedua sudut tersebut menghadap busur AB yang sama. Tentukan:",
        subs: ["a. Nilai x.", "b. Besar sudut AOB dan sudut ACB."],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="85" r="60" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="110" y1="85" x2="65" y2="125" stroke="#0969da" stroke-width="2"/>
            <line x1="110" y1="85" x2="155" y2="125" stroke="#0969da" stroke-width="2"/>
            <line x1="120" y1="26" x2="65" y2="125" stroke="#1a7f37" stroke-width="1.8"/>
            <line x1="120" y1="26" x2="155" y2="125" stroke="#1a7f37" stroke-width="1.8"/>
            <circle cx="110" cy="85" r="3" fill="#0969da"/>
            <text x="98" y="80" font-size="11">O</text><text x="122" y="18" font-size="11" fill="#1a7f37" font-weight="bold">C</text>
            <text x="53" y="134" font-size="11">A</text><text x="162" y="134" font-size="11">B</text>
        </svg>`,
        parts: [
            {
                title: "a. Nilai x",
                steps: [
                    "∠AOB adalah sudut pusat dan ∠ACB adalah sudut keliling yang menghadap busur AB sama.",
                    "Gunakan Teorema 2: ∠AOB = 2 × ∠ACB → 5x + 20 = 2(2x + 10).",
                    "Jabarkan: 5x + 20 = 4x + 20 → 5x − 4x = 20 − 20 → x = 0.",
                    "(Jangan bingung jika x = 0; nilai ini sah selama hasil besar sudutnya positif.)",
                ],
                answer: "x = 0",
            },
            {
                title: "b. Besar sudut AOB dan sudut ACB",
                steps: [
                    "Substitusi x = 0 ke ∠AOB = 5(0) + 20 = 20°.",
                    "Substitusi x = 0 ke ∠ACB = 2(0) + 10 = 10° (cek: 20° benar 2 × 10°).",
                ],
                answer: "∠AOB = 20° dan ∠ACB = 10°",
            },
        ],
    },
    {
        num: 3,
        theorem: "Teorema 4: Segi Empat Tali Busur (180°)",
        simMod: "cyclic",
        question: "ABCD merupakan segiempat tali busur. Diketahui: ∠A = (3x + 10)°, ∠C = (5x − 6)°. Tentukan:",
        subs: ["a. Nilai x.", "b. Besar sudut A.", "c. Besar sudut C."],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="82" r="60" fill="none" stroke="#334155" stroke-width="2"/>
            <polygon points="64,45 155,40 164,116 70,130" fill="rgba(9,105,218,0.08)" stroke="#334155" stroke-width="2"/>
            <text x="48" y="39" font-size="11" fill="#0969da" font-weight="bold">A</text>
            <text x="162" y="38" font-size="11">B</text>
            <text x="170" y="122" font-size="11" fill="#1a7f37" font-weight="bold">C</text>
            <text x="58" y="138" font-size="11">D</text>
        </svg>`,
        parts: [
            {
                title: "a. Nilai x",
                steps: [
                    "Pada segiempat tali busur ABCD, sudut A dan sudut C saling berhadapan.",
                    "Sesuai Teorema 4: ∠A + ∠C = 180° → (3x + 10) + (5x − 6) = 180.",
                    "Sederhanakan: 8x + 4 = 180 → 8x = 176 → x = 176 / 8 = 22.",
                ],
                answer: "x = 22",
            },
            {
                title: "b. Besar sudut A",
                steps: ["Substitusi x = 22 ke ∠A = 3(22) + 10 = 66 + 10 = 76°."],
                answer: "∠A = 76°",
            },
            {
                title: "c. Besar sudut C",
                steps: ["Substitusi x = 22 ke ∠C = 5(22) − 6 = 110 − 6 = 104° (cek: 76° + 104° = 180°)."],
                answer: "∠C = 104°",
            },
        ],
    },
    {
        num: 4,
        theorem: "Teorema 5: Garis Singgung ⊥ Jari-Jari",
        simMod: "tangent",
        question: "Dari titik P di luar lingkaran berpusat O ditarik garis singgung PA. Diketahui OP = 13 cm dan jari-jari OA = 5 cm. Tentukan:",
        subs: [
            "a. Panjang garis singgung PA.",
            "b. Jika M adalah titik tengah OP, tentukan panjang OM.",
            "c. Jika garis OM memotong lingkaran di titik Q, tentukan panjang AQ.",
        ],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="68" cy="90" r="46" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="68" y1="90" x2="195" y2="90" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.6"/>
            <line x1="68" y1="90" x2="86" y2="48" stroke="#0969da" stroke-width="2"/>
            <line x1="86" y1="48" x2="195" y2="90" stroke="#1a7f37" stroke-width="2"/>
            <line x1="86" y1="48" x2="114" y2="90" stroke="#cf222e" stroke-width="1.8" stroke-dasharray="3 2"/>
            <circle cx="114" cy="90" r="3" fill="#cf222e"/>
            <circle cx="131" cy="90" r="3" fill="#b56500"/>
            <text x="56" y="94" font-size="11">O</text><text x="84" y="38" font-size="11" fill="#0969da" font-weight="bold">A</text>
            <text x="201" y="94" font-size="11">P</text><text x="112" y="104" font-size="10" fill="#cf222e" font-weight="bold">Q</text>
            <text x="131" y="104" font-size="10" fill="#b56500" font-weight="bold">M</text>
        </svg>`,
        parts: [
            {
                title: "a. Panjang garis singgung PA",
                steps: [
                    "Karena PA garis singgung dan OA jari-jari, ∠OAP = 90° (Teorema 5).",
                    "Dengan Pythagoras pada ΔOAP: PA = √(OP² − OA²) = √(13² − 5²) = √(169 − 25) = √144.",
                ],
                answer: "PA = 12 cm",
            },
            {
                title: "b. Panjang OM (M titik tengah OP)",
                steps: ["Karena M tepat di tengah OP, maka OM = ½ × OP = ½ × 13."],
                answer: "OM = 6,5 cm",
            },
            {
                title: "c. Panjang AQ (Q titik potong OM dengan lingkaran)",
                steps: [
                    "Titik Q berada di ruas garis OP sehingga OQ = jari-jari = 5 cm.",
                    "Perhatikan pada ΔOAP: cos(∠AOP) = OA / OP = 5 / 13.",
                    "Pada ΔOAQ (OA = 5 cm, OQ = 5 cm), gunakan Aturan Cosinus:",
                    "AQ² = OA² + OQ² − 2·OA·OQ·cos(∠AOP) = 5² + 5² − 2(5)(5)(5/13) = 50 − 250/13 = 400/13.",
                    "Maka AQ = √(400/13) = 20 / √13 = (20√13) / 13 cm (≈ 5,55 cm).",
                    "(Cara alternatif tanpa trigonometri: buat garis tinggi AH ⊥ OP; dari luas ΔOAP didapat ½·13·AH = ½·5·12 → AH = 60/13, OH = √(5² − (60/13)²) = 25/13, HQ = 5 − 25/13 = 40/13, lalu Pythagoras AQ = √((40/13)² + (60/13)²) = 20√13 / 13 cm.)",
                ],
                answer: "AQ = 20√13 / 13 cm (≈ 5,55 cm)",
            },
        ],
    },
    {
        num: 5,
        theorem: "Teorema 7: Alternate Segment Theorem",
        simMod: "alternate",
        question: "Pada sebuah lingkaran, garis singgung di titik A membentuk sudut dengan tali busur AB sebesar (3x + 10)°. Sudut keliling ACB yang menghadap tali busur AB adalah (5x − 30)°. Tentukan:",
        subs: ["a. Nilai x.", "b. Besar sudut antara garis singgung dan tali busur AB.", "c. Besar sudut ACB."],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="75" r="52" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="30" y1="127" x2="190" y2="127" stroke="#cf222e" stroke-width="2"/>
            <polygon points="110,127 156,52 72,38" fill="none" stroke="#0969da" stroke-width="1.8"/>
            <circle cx="110" cy="127" r="3.5" fill="#cf222e"/>
            <text x="110" y="142" font-size="11" fill="#cf222e" text-anchor="middle" font-weight="bold">A</text>
            <text x="164" y="51" font-size="11">B</text>
            <text x="63" y="34" font-size="11" fill="#b56500" font-weight="bold">C</text>
        </svg>`,
        parts: [
            {
                title: "a. Nilai x",
                steps: [
                    "Menurut Teorema 7 (Alternate Segment), sudut antara garis singgung di A dan tali busur AB sama besar dengan sudut keliling ∠ACB di seberangnya.",
                    "Buat persamaan: 3x + 10 = 5x − 30.",
                    "Pindahkan suku: 10 + 30 = 5x − 3x → 40 = 2x → x = 20.",
                ],
                answer: "x = 20",
            },
            {
                title: "b. Besar sudut garis singgung dan tali busur AB",
                steps: ["Substitusi x = 20 ke (3x + 10)° = 3(20) + 10 = 60 + 10 = 70°."],
                answer: "Sudut = 70°",
            },
            {
                title: "c. Besar sudut ACB",
                steps: ["Substitusi x = 20 ke (5x − 30)° = 5(20) − 30 = 100 − 30 = 70° (sama besar)."],
                answer: "∠ACB = 70°",
            },
        ],
    },
    {
        num: 6,
        theorem: "Teorema 8: Garis Pusat ⊥ Tali Busur (Apotema)",
        simMod: "chord",
        question: "Sebuah lingkaran berpusat O memiliki jari-jari 13 cm. Tali busur AB berjarak 5 cm dari titik pusat O. Jika OM tegak lurus AB di titik M, tentukan:",
        subs: ["a. Panjang AM.", "b. Panjang AB."],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="80" r="56" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="62" y1="110" x2="158" y2="110" stroke="#1a7f37" stroke-width="2.4"/>
            <line x1="110" y1="80" x2="62" y2="110" stroke="#0969da" stroke-width="2"/>
            <line x1="110" y1="80" x2="110" y2="110" stroke="#cf222e" stroke-width="2"/>
            <text x="72" y="88" font-size="10" fill="#0969da" font-weight="bold">13 cm</text>
            <text x="115" y="98" font-size="10" fill="#cf222e" font-weight="bold">5 cm</text>
            <text x="102" y="72" font-size="11">O</text><text x="110" y="124" font-size="11" fill="#cf222e" text-anchor="middle">M</text>
            <text x="50" y="116" font-size="11">A</text><text x="164" y="116" font-size="11">B</text>
        </svg>`,
        parts: [
            {
                title: "a. Panjang AM",
                steps: [
                    "Segitiga OMA siku-siku di M dengan sisi miring OA = jari-jari = 13 cm dan OM = 5 cm.",
                    "Gunakan Pythagoras: AM = √(OA² − OM²) = √(13² − 5²) = √(169 − 25) = √144.",
                ],
                answer: "AM = 12 cm",
            },
            {
                title: "b. Panjang AB",
                steps: [
                    "Garis OM tegak lurus tali busur AB sehingga membagi AB menjadi dua sama panjang (AM = MB).",
                    "Maka AB = 2 × AM = 2 × 12 = 24 cm.",
                ],
                answer: "AB = 24 cm",
            },
        ],
    },
    {
        num: 7,
        theorem: "Teorema 11: Perpotongan Dua Tali Busur di Dalam",
        simMod: "power",
        question: "Dua tali busur AB dan CD berpotongan di titik E di dalam sebuah lingkaran. Diketahui AE = (x + 2) cm, EB = (x + 4) cm, CE = (x + 1) cm, ED = (x + 7) cm. Tentukan:",
        subs: ["a. Nilai x.", "b. Panjang AE, EB, CE, dan ED."],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="82" r="56" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="62" y1="54" x2="156" y2="112" stroke="#0969da" stroke-width="2"/>
            <line x1="150" y1="44" x2="76" y2="126" stroke="#1a7f37" stroke-width="2"/>
            <circle cx="112" cy="85" r="3.5" fill="#cf222e"/>
            <text x="50" y="50" font-size="11">A</text><text x="162" y="118" font-size="11">B</text>
            <text x="155" y="40" font-size="11">C</text><text x="66" y="134" font-size="11">D</text>
            <text x="122" y="84" font-size="11" fill="#cf222e" font-weight="bold">E</text>
        </svg>`,
        parts: [
            {
                title: "a. Nilai x",
                steps: [
                    "Gunakan Teorema 11 (perpotongan tali busur di dalam): AE × EB = CE × ED.",
                    "Substitusi: (x + 2)(x + 4) = (x + 1)(x + 7).",
                    "Kalikan kedua ruas: x² + 6x + 8 = x² + 8x + 7.",
                    "Kurangi x² di kedua ruas: 6x + 8 = 8x + 7 → 8 − 7 = 8x − 6x → 1 = 2x → x = ½ = 0,5.",
                ],
                answer: "x = 0,5 (atau ½)",
            },
            {
                title: "b. Panjang AE, EB, CE, dan ED",
                steps: [
                    "AE = x + 2 = 0,5 + 2 = 2,5 cm.",
                    "EB = x + 4 = 0,5 + 4 = 4,5 cm.",
                    "CE = x + 1 = 0,5 + 1 = 1,5 cm.",
                    "ED = x + 7 = 0,5 + 7 = 7,5 cm (cek: 2,5 × 4,5 = 11,25 dan 1,5 × 7,5 = 11,25).",
                ],
                answer: "AE = 2,5 cm, EB = 4,5 cm, CE = 1,5 cm, ED = 7,5 cm",
            },
        ],
    },
    {
        num: 8,
        theorem: "Teorema 8: Apotema & Tali Busur + Luas Segitiga",
        simMod: "chord",
        question: "Sebuah lingkaran berpusat O memiliki jari-jari 17 cm. Tali busur AB berjarak 8 cm dari titik pusat O. Garis OM tegak lurus AB di titik M. Tentukan:",
        subs: [
            "a. Panjang AM.",
            "b. Panjang AB.",
            "c. Luas segitiga OAB.",
            "d. Jika jarak pusat lingkaran ke tali busur CD adalah 15 cm, tentukan panjang CD.",
        ],
        svg: `<svg width="220" height="165" viewBox="0 0 220 165">
            <circle cx="110" cy="82" r="58" fill="none" stroke="#334155" stroke-width="2"/>
            <line x1="60" y1="112" x2="160" y2="112" stroke="#1a7f37" stroke-width="2.4"/>
            <line x1="110" y1="82" x2="60" y2="112" stroke="#0969da" stroke-width="2"/>
            <line x1="110" y1="82" x2="160" y2="112" stroke="#0969da" stroke-width="1.6" stroke-dasharray="4 3"/>
            <line x1="110" y1="82" x2="110" y2="112" stroke="#cf222e" stroke-width="2"/>
            <line x1="80" y1="34" x2="140" y2="34" stroke="#8250df" stroke-width="2.2"/>
            <line x1="110" y1="82" x2="110" y2="34" stroke="#b56500" stroke-width="1.8" stroke-dasharray="3 2"/>
            <text x="72" y="92" font-size="10" fill="#0969da" font-weight="bold">17</text>
            <text x="114" y="100" font-size="10" fill="#cf222e" font-weight="bold">8</text>
            <text x="114" y="58" font-size="10" fill="#b56500" font-weight="bold">15</text>
            <text x="48" y="118" font-size="10">A</text><text x="166" y="118" font-size="10">B</text>
            <text x="70" y="34" font-size="10" fill="#8250df">C</text><text x="144" y="34" font-size="10" fill="#8250df">D</text>
        </svg>`,
        parts: [
            {
                title: "a. Panjang AM",
                steps: [
                    "Pada ΔOAM siku-siku di M: OA = 17 cm dan OM = 8 cm.",
                    "Pythagoras: AM = √(OA² − OM²) = √(17² − 8²) = √(289 − 64) = √225.",
                ],
                answer: "AM = 15 cm",
            },
            {
                title: "b. Panjang AB",
                steps: ["Karena OM ⊥ AB membagi dua sama panjang: AB = 2 × AM = 2 × 15."],
                answer: "AB = 30 cm",
            },
            {
                title: "c. Luas segitiga OAB",
                steps: ["Alas = AB = 30 cm dan tinggi = OM = 8 cm → Luas = ½ × 30 × 8 = 120."],
                answer: "Luas ΔOAB = 120 cm²",
            },
            {
                title: "d. Panjang tali busur CD (jarak dari pusat 15 cm)",
                steps: [
                    "Misalkan ON ⊥ CD di N dengan ON = 15 cm dan jari-jari OC = 17 cm.",
                    "Pythagoras pada ΔOCN: CN = √(17² − 15²) = √(289 − 225) = √64 = 8 cm.",
                    "Panjang CD = 2 × CN = 2 × 8 = 16 cm.",
                ],
                answer: "CD = 16 cm",
            },
        ],
    },
];

let allSolutionsVisible = true;

function renderExam() {
    const jump = document.getElementById("exam-jump");
    jump.innerHTML = EXAM_SOLUTIONS.map(
        (ex) => `<a class="jump-pill" href="#exam-${ex.num}">Soal ${ex.num}</a>`
    ).join("");

    const list = document.getElementById("exam-list");
    list.innerHTML = EXAM_SOLUTIONS.map(
        (ex) => `
        <article class="theorem-card" id="exam-${ex.num}">
            <div class="theorem-head">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <h3>Soal ${ex.num}</h3>
                    <span class="badge">${ex.theorem}</span>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="mini-btn exam-sim-btn" data-sim="${ex.simMod}">Lihat Simulasi</button>
                    <button class="mini-btn exam-toggle-btn" data-num="${ex.num}">${allSolutionsVisible ? "Sembunyikan Pembahasan" : "Tampilkan Pembahasan"}</button>
                </div>
            </div>
            <div class="theorem-body">
                <div class="materi-svg">${ex.svg}</div>
                <div>
                    <p class="exam-question">${ex.question}</p>
                    <ul class="exam-sub">${ex.subs.map((s) => `<li>${s}</li>`).join("")}</ul>
                    <div class="solution-wrap ${allSolutionsVisible ? "" : "hidden"}" id="sol-wrap-${ex.num}">
                        ${ex.parts
                            .map(
                                (pt) => `
                            <div class="sol-part">
                                <div class="sol-part-title">${pt.title}</div>
                                <ol class="sol-steps">${pt.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
                                <div class="final-ans">Jawaban: ${pt.answer}</div>
                            </div>`
                            )
                            .join("")}
                    </div>
                </div>
            </div>
        </article>`
    ).join("");

    list.querySelectorAll(".exam-sim-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            loadModule(btn.dataset.sim);
            switchTab("simulasi");
        });
    });

    list.querySelectorAll(".exam-toggle-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const wrap = document.getElementById("sol-wrap-" + btn.dataset.num);
            const hidden = wrap.classList.toggle("hidden");
            btn.textContent = hidden ? "Tampilkan Pembahasan" : "Sembunyikan Pembahasan";
        });
    });
}

document.getElementById("toggle-all-sol").addEventListener("click", (e) => {
    allSolutionsVisible = !allSolutionsVisible;
    e.target.textContent = allSolutionsVisible ? "Sembunyikan Semua Pembahasan" : "Tampilkan Semua Pembahasan";
    renderExam();
});

// ==================== INISIALISASI ====================
renderBasicParts();
loadModule("central");
renderMateri();
renderQuiz();
renderExam();
