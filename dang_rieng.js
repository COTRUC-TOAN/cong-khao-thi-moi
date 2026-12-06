/* dang_rieng.js — DẠNG RIÊNG của cô Trúc (KHÔNG đưa lên GitHub).
   Nạp bằng nút "Nạp dạng riêng" trong web (cần mở khóa).
   Đợt 1: Toán 10 — vectơ trong mặt phẳng tọa độ (Bài 10–11).
   Mỗi đáp án sai là kết quả của một lỗi tính thường gặp. */
window.__RIENG_VER = "r5";
(function (Q) {
    'use strict';
    var ri = Q.ri, pick = Q.pick, F = Q.F, tex = Q.tex, M = Q.M, need = Q.need, fadd = Q.fadd, fmul = Q.fmul, fneg = Q.fneg;
    var GV = 'Hình học 10 › Vectơ và tọa độ (riêng)';
    function add(id, name, lv, make) { Q.GEN.push({ id: id, grade: 10, group: GV, name: name, lv: lv, make: make }); }
    function mc(q, cor, wr, ex, lv, sa) {
        var seen = {}; seen[cor.replace(/\s/g, '')] = 1; var w = [];
        wr.forEach(function (x) { var k = x.replace(/\s/g, ''); if (!seen[k]) { seen[k] = 1; w.push(x); } });
        need(w.length >= 3);
        var o = { q: q, correct: M(cor), wrongs: w.slice(0, 6).map(M), exp: ex, level: lv };
        if (sa !== undefined) o.sa = sa; return o;
    }
    function N(n) { return F(n, 1); }
    function ptS(x, y) { return '(' + tex(x) + ';' + tex(y) + ')'; }
    function ptN(x, y) { return '(' + x + ';' + y + ')'; }
    function par(n) { return n < 0 ? '(' + n + ')' : String(n); }

    /* 1. Tìm M thỏa đẳng thức vectơ */
    add('rg_vt_M_dangthuc', 'Tìm tọa độ điểm $M$ thỏa đẳng thức vectơ ($\\overrightarrow{MA}+k\\overrightarrow{MB}=\\vec0$ hoặc $\\overrightarrow{AM}=k\\overrightarrow{AB}$)', 'TH', function () {
        var xa = ri(-7, 7), ya = ri(-7, 7), xb = ri(-7, 7), yb = ri(-7, 7); need(xa !== xb || ya !== yb);
        var head = 'Trong mặt phẳng $Oxy$, cho $A(' + xa + ';' + ya + ')$, $B(' + xb + ';' + yb + ')$. Tìm tọa độ điểm $M$ thỏa mãn ';
        if (pick([0, 1]) === 0) {
            var k = pick([2, 3, 4, 5, -2, -3, -4]), s = 1 + k, ak = Math.abs(k), sg = k > 0 ? '+' : '-';
            var cx = F(xa + k * xb, s), cy = F(ya + k * yb, s);
            var wr = [ptS(F(k * xa + xb, s), F(k * ya + yb, s)), ptS(F(xa - k * xb, 1 - k), F(ya - k * yb, 1 - k)), ptS(F(xa + xb, 2), F(ya + yb, 2)),
                ptS(F(xa - k * xb, s), F(ya - k * yb, s)), ptS(F(xa + k * xb, 1 - k), F(ya + k * yb, 1 - k)), ptS(fneg(cx), fneg(cy))];
            return mc(head + '$\\overrightarrow{MA}' + sg + ak + '\\overrightarrow{MB}=\\vec0$.', ptS(cx, cy), wr,
                'Gọi $M(x;y)$. Từ $\\overrightarrow{MA}' + sg + ak + '\\overrightarrow{MB}=\\vec0$ ta có $(' + xa + '-x)' + sg + ak + '(' + xb + '-x)=0$, suy ra $' + s + 'x=' + (xa + k * xb) + '$, $x=' + tex(cx) + '$. Tương tự $' + s + 'y=' + (ya + k * yb) + '$, $y=' + tex(cy) + '$. Vậy $M' + ptS(cx, cy) + '$.', 'TH');
        }
        var kf = pick([F(1, 2), F(1, 3), F(2, 3), F(3, 2), N(2), N(3), N(-1), N(-2), F(-1, 2)]), ksr = tex(kf), dx = xb - xa, dy = yb - ya;
        var mx = fadd(N(xa), fmul(kf, N(dx))), my = fadd(N(ya), fmul(kf, N(dy)));
        var wr2 = [ptS(fadd(N(xb), fmul(kf, N(-dx))), fadd(N(yb), fmul(kf, N(-dy)))), ptS(fadd(N(xa), fmul(kf, N(-dx))), fadd(N(ya), fmul(kf, N(-dy)))),
            ptS(fadd(N(xa), fmul(kf, N(xb))), fadd(N(ya), fmul(kf, N(yb)))), ptS(fmul(kf, N(dx)), fmul(kf, N(dy))), ptS(fneg(mx), fneg(my))];
        var kp = kf.n < 0 ? '(' + ksr + ')' : ksr;
        return mc(head + '$\\overrightarrow{AM}=' + ksr + '\\overrightarrow{AB}$.', ptS(mx, my), wr2,
            '$\\overrightarrow{AB}=(' + dx + ';' + dy + ')$. Gọi $M(x;y)$ thì $\\overrightarrow{AM}=(x-' + par(xa) + ';y-' + par(ya) + ')$. Từ $\\overrightarrow{AM}=' + ksr + '\\overrightarrow{AB}$ suy ra $x=' + xa + '+' + kp + '\\cdot(' + dx + ')=' + tex(mx) + '$, $y=' + ya + '+' + kp + '\\cdot(' + dy + ')=' + tex(my) + '$.', 'TH');
    });

    /* 2. Tìm đỉnh C khi biết trọng tâm */
    add('rg_vt_dinh_trongtam', 'Tìm đỉnh $C$ của tam giác khi biết trọng tâm $G$ và hai đỉnh $A$, $B$', 'TH', function () {
        var xa = ri(-6, 6), ya = ri(-6, 6), xb = ri(-6, 6), yb = ri(-6, 6), xg = ri(-4, 4), yg = ri(-4, 4);
        var xc = 3 * xg - xa - xb, yc = 3 * yg - ya - yb;
        need(Math.abs(xc) <= 14 && Math.abs(yc) <= 14 && (xa !== xb || ya !== yb) && (xc - xa) * (yb - ya) !== (yc - ya) * (xb - xa));
        var wr = [ptN(xa + xb - 3 * xg, ya + yb - 3 * yg), ptN(xg - xa - xb, yg - ya - yb), ptN(3 * xg + xa + xb, 3 * yg + ya + yb), ptN(xc, -yc), ptN(yc, xc),
            ptS(F(xc, 2), F(yc, 2)), ptN(xg + xa + xb, yg + ya + yb)];
        return mc('Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(' + xa + ';' + ya + ')$, $B(' + xb + ';' + yb + ')$ và trọng tâm $G(' + xg + ';' + yg + ')$. Tọa độ đỉnh $C$ là',
            ptN(xc, yc), wr, 'Vì $G$ là trọng tâm nên $x_C=3x_G-x_A-x_B=3\\cdot' + par(xg) + '-' + par(xa) + '-' + par(xb) + '=' + xc + '$ và $y_C=3y_G-y_A-y_B=3\\cdot' + par(yg) + '-' + par(ya) + '-' + par(yb) + '=' + yc + '$. Vậy $C(' + xc + ';' + yc + ')$.', 'TH');
    });

    /* 3. Phân tích c = x a + y b */
    add('rg_vt_phantich_toado', 'Phân tích vectơ $\\vec c=x\\vec a+y\\vec b$ theo hai vectơ không cùng phương cho bằng tọa độ', 'TH', function () {
        var a1 = ri(-5, 5), a2 = ri(-5, 5), b1 = ri(-5, 5), b2 = ri(-5, 5), x = ri(-4, 4), y = ri(-4, 4), D = a1 * b2 - a2 * b1;
        need(D !== 0 && x !== 0 && y !== 0 && x !== y);
        var c1 = x * a1 + y * b1, c2 = x * a2 + y * b2; need(Math.abs(c1) <= 18 && Math.abs(c2) <= 18);
        var wr = [ptN(y, x), ptN(-x, y), ptN(x, -y), ptN(-x, -y), ptN(x + 1, y), ptN(x, y - 1), ptS(F(c1 * b2 + c2 * b1, D), F(a1 * c2 + a2 * c1, D))];
        return mc('Trong mặt phẳng $Oxy$, cho $\\vec a=(' + a1 + ';' + a2 + ')$, $\\vec b=(' + b1 + ';' + b2 + ')$, $\\vec c=(' + c1 + ';' + c2 + ')$. Biết $\\vec c=x\\vec a+y\\vec b$. Cặp số $(x;y)$ là',
            ptN(x, y), wr, 'Từ $\\vec c=x\\vec a+y\\vec b$ ta có hệ $\\begin{cases}' + a1 + 'x+' + par(b1) + 'y=' + c1 + '\\\\' + a2 + 'x+' + par(b2) + 'y=' + c2 + '\\end{cases}$. Định thức $D=' + a1 + '\\cdot' + par(b2) + '-' + par(a2) + '\\cdot' + par(b1) + '=' + D + '\\ne0$; giải hệ được $x=' + x + '$, $y=' + y + '$.', 'TH');
    });

    /* 4. Nhận dạng tam giác */
    add('rg_vt_nhandang_toado', 'Nhận dạng tam giác (cân, vuông, vuông cân) khi biết tọa độ ba đỉnh', 'TH', function () {
        var kind = pick(['can', 'vuong', 'vuongcan', 'thuong']), ax = ri(-5, 5), ay = ri(-5, 5), p = ri(1, 5) * pick([1, -1]), q = ri(1, 5) * pick([1, -1]), u = [p, q], v;
        if (kind === 'can') v = pick([[q, p], [-p, q], [p, -q], [-q, -p], [q, -p]]);
        else if (kind === 'vuong') { var t = pick([2, 3, -2, -3]); v = [-q * t, p * t]; }
        else if (kind === 'vuongcan') v = pick([[-q, p], [q, -p]]);
        else v = [ri(-6, 6), ri(-6, 6)];
        var dot = u[0] * v[0] + u[1] * v[1], cr = u[0] * v[1] - u[1] * v[0], ab2 = p * p + q * q, ac2 = v[0] * v[0] + v[1] * v[1];
        var bc2 = Math.pow(v[0] - u[0], 2) + Math.pow(v[1] - u[1], 2);
        need(cr !== 0);
        if (kind === 'can') need(dot !== 0 && ab2 === ac2);
        if (kind === 'vuong') need(ab2 !== ac2);
        if (kind === 'thuong') need(dot !== 0 && ab2 !== ac2 && ab2 !== bc2 && ac2 !== bc2 && ab2 + bc2 !== ac2 && ac2 + bc2 !== ab2);
        var bx = ax + u[0], by = ay + u[1], cx = ax + v[0], cy = ay + v[1];
        need(Math.abs(bx) <= 11 && Math.abs(by) <= 11 && Math.abs(cx) <= 11 && Math.abs(cy) <= 11);
        var O = ['Tam giác cân tại $A$ (không vuông)', 'Tam giác vuông tại $A$ (không cân)', 'Tam giác vuông cân tại $A$', 'Tam giác thường (không cân, không vuông)'];
        var ci = { can: 0, vuong: 1, vuongcan: 2, thuong: 3 }[kind];
        var ex = '$\\overrightarrow{AB}=(' + u[0] + ';' + u[1] + ')$, $\\overrightarrow{AC}=(' + v[0] + ';' + v[1] + ')$ nên $AB^2=' + ab2 + '$, $AC^2=' + ac2 + '$, $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=' + dot + '$. ';
        ex += kind === 'can' ? 'Vì $AB=AC$ và tích vô hướng khác $0$ nên tam giác cân tại $A$, không vuông.' : kind === 'vuong' ? 'Vì tích vô hướng bằng $0$ và $AB\\ne AC$ nên tam giác vuông tại $A$, không cân.' : kind === 'vuongcan' ? 'Vì tích vô hướng bằng $0$ và $AB=AC$ nên tam giác vuông cân tại $A$.' : 'Ba cạnh có bình phương đôi một khác nhau và không thỏa định lí Pi-ta-go nên là tam giác thường.';
        return { q: 'Trong mặt phẳng $Oxy$, cho ba điểm $A(' + ax + ';' + ay + ')$, $B(' + bx + ';' + by + ')$, $C(' + cx + ';' + cy + ')$. Mệnh đề nào sau đây đúng?',
            correct: O[ci], wrongs: O.filter(function (_, i) { return i !== ci; }), exp: ex, level: 'TH' };
    });

    /* 4b. Chu vi tam giác theo tọa độ */
    add('rg_vt_chuvi_toado', 'Chu vi tam giác khi biết tọa độ ba đỉnh (độ dài các cạnh)', 'TH', function () {
        var tri = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), a = tri[0], b = tri[1], c = tri[2];
        var ax = ri(-4, 4), ay = ri(-4, 4), sx = pick([1, -1]), sy = pick([1, -1]), sw = pick([0, 1]);
        var bx = ax + (sw ? 0 : sx * a), by = ay + (sw ? sy * a : 0), cx = ax + (sw ? sx * b : 0), cy = ay + (sw ? 0 : sy * b), P = a + b + c;
        var wr = [a + b, 2 * c, P + 1, P - 2, 2 * (a + b), a * b].filter(function (z) { return z !== P && z > 0; }).map(String);
        return mc('Trong mặt phẳng $Oxy$, cho ba điểm $A(' + ax + ';' + ay + ')$, $B(' + bx + ';' + by + ')$, $C(' + cx + ';' + cy + ')$. Chu vi tam giác $ABC$ bằng', String(P), wr,
            '$AB=\\sqrt{' + par(bx - ax) + '^2+' + par(by - ay) + '^2}=' + a + '$, $AC=\\sqrt{' + par(cx - ax) + '^2+' + par(cy - ay) + '^2}=' + b + '$, $BC=\\sqrt{' + par(cx - bx) + '^2+' + par(cy - by) + '^2}=' + c + '$. Chu vi $=' + a + '+' + b + '+' + c + '=' + P + '$.', 'TH', String(P));
    });

    /* 5. Điểm đối xứng */
    add('rg_vt_doixung', 'Tọa độ điểm đối xứng qua trục $Ox$, trục $Oy$, gốc tọa độ hoặc một điểm', 'TH', function () {
        var x = ri(-7, 7), y = ri(-7, 7), kind = pick(['Ox', 'Oy', 'O', 'I']); need(x !== 0 && y !== 0 && Math.abs(x) !== Math.abs(y));
        var cor, wr, q, ex;
        if (kind === 'Ox') { cor = ptN(x, -y); wr = [ptN(-x, y), ptN(-x, -y), ptN(y, x), ptN(-y, -x), ptN(x, y + 1)]; q = 'qua trục hoành $Ox$'; ex = 'Đối xứng qua $Ox$: giữ hoành độ, đổi dấu tung độ nên $A\'(' + x + ';' + (-y) + ')$.'; }
        else if (kind === 'Oy') { cor = ptN(-x, y); wr = [ptN(x, -y), ptN(-x, -y), ptN(y, x), ptN(-y, -x), ptN(-x + 1, y)]; q = 'qua trục tung $Oy$'; ex = 'Đối xứng qua $Oy$: đổi dấu hoành độ, giữ tung độ nên $A\'(' + (-x) + ';' + y + ')$.'; }
        else if (kind === 'O') { cor = ptN(-x, -y); wr = [ptN(x, -y), ptN(-x, y), ptN(y, x), ptN(-y, -x), ptN(x + 1, y)]; q = 'qua gốc tọa độ $O$'; ex = 'Đối xứng qua gốc $O$: đổi dấu cả hai tọa độ nên $A\'(' + (-x) + ';' + (-y) + ')$.'; }
        else {
            var i1 = ri(-5, 5), i2 = ri(-5, 5); need(i1 !== x || i2 !== y);
            cor = ptN(2 * i1 - x, 2 * i2 - y); wr = [ptN(2 * i1 + x, 2 * i2 + y), ptS(F(i1 - x, 1), F(i2 - y, 1)), ptN(x - 2 * i1, y - 2 * i2), ptN(-x, -y), ptS(F(i1 + x, 2), F(i2 + y, 2)), ptN(2 * i1 - y, 2 * i2 - x)];
            q = 'qua điểm $I(' + i1 + ';' + i2 + ')$'; ex = '$I$ là trung điểm của $AA\'$ nên $x_{A\'}=2x_I-x_A=' + (2 * i1 - x) + '$, $y_{A\'}=2y_I-y_A=' + (2 * i2 - y) + '$.';
        }
        return mc('Trong mặt phẳng $Oxy$, cho điểm $A(' + x + ';' + y + ')$. Tọa độ điểm $A\'$ đối xứng với $A$ ' + q + ' là', cor, wr, ex, 'TH');
    });

    /* 6. M trên trục, MA·MB = 0 */
    add('rg_vt_M_truc_vuong', 'Tìm điểm $M$ trên trục $Ox$ (hoặc $Oy$) sao cho $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$', 'VD', function () {
        var r1 = ri(-5, 5), r2 = ri(-5, 5); need(r1 < r2); var s = r1 + r2, pr = r1 * r2;
        var a1 = ri(-5, 5), a2 = ri(-5, 5), b1 = s - a1; need(a2 !== 0 && a1 !== b1 && Math.abs(b1) <= 8);
        var rest = pr - a1 * b1; need(rest % a2 === 0); var b2 = rest / a2; need(b2 !== 0 && Math.abs(b2) <= 8);
        var onOx = pick([true, false]), lab = onOx ? 'x' : 'y';
        var A = onOx ? [a1, a2] : [a2, a1], B = onOx ? [b1, b2] : [b2, b1];
        function st(u, v) { var l = Math.min(u, v), h = Math.max(u, v); return lab + '=' + l + '\\text{ hoặc }' + lab + '=' + h; }
        var cor = st(r1, r2), cs = [[a1, b1], [-r1, -r2], [r1, -r2], [-r1, r2], [r1 - 1, r2 - 1], [r1 + 1, r2 + 1]], wr = [];
        cs.forEach(function (z) { if (z[0] !== z[1]) wr.push(st(z[0], z[1])); });
        var ex = onOx ? '$M(x;0)$ nên $\\overrightarrow{MA}=(' + a1 + '-x;' + a2 + ')$, $\\overrightarrow{MB}=(' + b1 + '-x;' + b2 + ')$. $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=(' + a1 + '-x)(' + b1 + '-x)+' + par(a2) + '\\cdot' + par(b2) + '=x^2-' + par(s) + 'x+' + pr + '$'
            : '$M(0;y)$ nên $\\overrightarrow{MA}=(' + A[0] + ';' + a1 + '-y)$, $\\overrightarrow{MB}=(' + B[0] + ';' + b1 + '-y)$. $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=' + par(a2) + '\\cdot' + par(b2) + '+(' + a1 + '-y)(' + b1 + '-y)=y^2-' + par(s) + 'y+' + pr + '$';
        ex += '. Giải $' + lab + '^2-' + par(s) + lab + '+' + pr + '=0$ được $' + lab + '=' + r1 + '$ hoặc $' + lab + '=' + r2 + '$.';
        return mc('Trong mặt phẳng $Oxy$, cho $A(' + A[0] + ';' + A[1] + ')$, $B(' + B[0] + ';' + B[1] + ')$. Điểm $M$ thuộc trục $' + (onOx ? 'Ox' : 'Oy') + '$ sao cho $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ có ' + (onOx ? 'hoành độ' : 'tung độ') + ' thỏa mãn', cor, wr, ex, 'VD');
    });
})(window.QGEN);

/* ===== Đợt 2: Bài 9 (cùng phương), Bài 11 (vuông góc, độ dài tổng/hiệu, hợp lực) ===== */
(function (Q) {
    'use strict';
    var ri = Q.ri, pick = Q.pick, F = Q.F, tex = Q.tex, M = Q.M, need = Q.need, fneg = Q.fneg;
    var GV = 'Hình học 10 › Vectơ và tọa độ (riêng)';
    function add(id, name, lv, make) { Q.GEN.push({ id: id, grade: 10, group: GV, name: name, lv: lv, make: make }); }
    function mc(q, cor, wr, ex, lv, sa) {
        var seen = {}; seen[cor.replace(/\s/g, '')] = 1; var w = [];
        wr.forEach(function (x) { var k = x.replace(/\s/g, ''); if (!seen[k]) { seen[k] = 1; w.push(x); } });
        need(w.length >= 3);
        var o = { q: q, correct: M(cor), wrongs: w.slice(0, 6).map(M), exp: ex, level: lv };
        if (sa !== undefined) o.sa = sa; return o;
    }
    function par(n) { return n < 0 ? '(' + n + ')' : String(n); }
    function lin(al, be) { // alpha*m + beta
        var s = (al === 1 ? '' : al === -1 ? '-' : String(al)) + 'm';
        if (be > 0) s += '+' + be; else if (be < 0) s += be; return s;
    }
    function mv(n, d) { return 'm=' + tex(F(n, d)); }
    function lenOK(v) { return Math.abs(v) <= 40; }

    /* 7. Tìm m để hai vectơ cùng phương */
    add('rg_vt_m_cungphuong', 'Tìm $m$ để hai vectơ $\\vec a=(\\alpha m+\\beta;q)$ và $\\vec b=(r;s)$ cùng phương', 'TH', function () {
        var al = pick([1, 2, 3, -1, -2]), be = ri(-5, 5), q = ri(-5, 5), r = ri(-5, 5), s = ri(-5, 5);
        need(q !== 0 && r !== 0 && s !== 0 && be !== 0 && Math.abs(q * s) !== Math.abs(be * r) && Math.abs(q) !== Math.abs(s) && Math.abs(r) !== Math.abs(s));
        var num = q * r - be * s, den = al * s; need(num !== 0);
        var cor = mv(num, den);
        var wr = [mv(q * r + be * s, den), mv(-num, den), mv(q * s - be * r, al * r), mv(num, -den === den ? den + 1 : -den), mv(q * r + be * s, -den), mv(den, num)];
        wr = wr.filter(function (w) { return w.indexOf('NaN') < 0 && w.indexOf('Infinity') < 0; });
        return mc('Trong mặt phẳng $Oxy$, cho $\\vec a=(' + lin(al, be) + ';' + q + ')$ và $\\vec b=(' + r + ';' + s + ')$. Giá trị của $m$ để $\\vec a$ và $\\vec b$ cùng phương là',
            cor, wr, 'Vì $\\vec b\\ne\\vec0$ nên $\\vec a$, $\\vec b$ cùng phương khi $\\dfrac{' + lin(al, be) + '}{' + r + '}=\\dfrac{' + q + '}{' + s + '}$, tức $(' + lin(al, be) + ')\\cdot' + par(s) + '=' + q + '\\cdot' + par(r) + '$. Suy ra $' + (al * s) + 'm=' + num + '$, nên $' + cor + '$.', 'TH');
    });

    /* 8. Tìm m để hai vectơ vuông góc */
    add('rg_vt_m_vuonggoc', 'Tìm $m$ để hai vectơ $\\vec a=(\\alpha m+\\beta;q)$ và $\\vec b=(r;s)$ vuông góc', 'TH', function () {
        var al = pick([1, 2, 3, -1, -2]), be = ri(-5, 5), q = ri(-5, 5), r = ri(-5, 5), s = ri(-5, 5);
        need(q !== 0 && r !== 0 && s !== 0 && be !== 0 && Math.abs(r) !== Math.abs(s));
        var num = -(q * s) - be * r, den = al * r; need(num !== 0);
        var cor = mv(num, den);
        var wr = [mv(q * s - be * r, den), mv(-num, den), mv(q * r - be * s, al * s), mv(q * s + be * r, den - 0), mv(num, -den === den ? den + 1 : -den), mv(-q * s - be * r, al * s)];
        return mc('Trong mặt phẳng $Oxy$, cho $\\vec a=(' + lin(al, be) + ';' + q + ')$ và $\\vec b=(' + r + ';' + s + ')$. Giá trị của $m$ để $\\vec a\\perp\\vec b$ là',
            cor, wr, '$\\vec a\\perp\\vec b\\Leftrightarrow\\vec a\\cdot\\vec b=0\\Leftrightarrow(' + lin(al, be) + ')\\cdot' + par(r) + '+' + par(q) + '\\cdot' + par(s) + '=0$. Suy ra $' + (al * r) + 'm=' + num + '$, nên $' + cor + '$.', 'TH');
    });

    /* 9. |a+b|, |a-b| từ độ dài và góc */
    function fl(x, y, deg, op) { // op=+1: |a+b|, -1: |a-b| ; trả bình phương
        var c = deg === 60 ? 1 : deg === 120 ? -1 : 0; // 2ab cos = c*ab
        return x * x + y * y + op * c * x * y;
    }
    function isq(n) { var r = Math.round(Math.sqrt(n)); return r * r === n ? r : -1; }
    function lenGen(force) {
        var x, y, deg, op, v, r, t = 0;
        do { x = ri(2, 15); y = ri(2, 15); deg = pick([60, 120, 90]); op = pick([1, -1]); v = fl(x, y, deg, op); r = isq(v); t++; } while ((r < 0 || (x === y && deg === 90)) && t < 500);
        need(r > 0);
        var other = isq(fl(x, y, deg, -op)); // đảo dấu
        var wr = [Math.round(Math.sqrt(x * x + y * y)) === Math.sqrt(x * x + y * y) ? Math.sqrt(x * x + y * y) : null, other > 0 ? other : null, x + y, Math.abs(x - y), v, x * x + y * y, x * y].filter(function (z) { return z !== null && z !== r && z > 0; });
        return { x: x, y: y, deg: deg, op: op, v: v, r: r, wr: wr.map(String) };
    }
    add('rg_vt_do_dai_tong_hieu', 'Tính $|\\vec a+\\vec b|$ hoặc $|\\vec a-\\vec b|$ khi biết $|\\vec a|$, $|\\vec b|$ và góc giữa hai vectơ', 'VD', function () {
        var g = lenGen(), sg = g.op > 0 ? '+' : '-', cs = g.deg === 60 ? '\\dfrac12' : g.deg === 120 ? '-\\dfrac12' : '0', dotv = g.deg === 60 ? 'ab/2' : g.deg === 120 ? '-ab/2' : '0';
        var dot = g.deg === 90 ? 0 : (g.deg === 60 ? 1 : -1) * g.x * g.y / 2;
        return mc('Cho hai vectơ $\\vec a$, $\\vec b$ có $|\\vec a|=' + g.x + '$, $|\\vec b|=' + g.y + '$ và góc giữa hai vectơ bằng $' + g.deg + '^\\circ$. Giá trị của $|\\vec a' + sg + '\\vec b|$ bằng', String(g.r), g.wr,
            '$\\vec a\\cdot\\vec b=' + g.x + '\\cdot' + g.y + '\\cdot\\cos' + g.deg + '^\\circ=' + dot + '$. $|\\vec a' + sg + '\\vec b|^2=|\\vec a|^2+|\\vec b|^2' + sg + '2\\vec a\\cdot\\vec b=' + g.x * g.x + '+' + g.y * g.y + sg + '2\\cdot' + par(dot) + '=' + g.v + '$. Vậy $|\\vec a' + sg + '\\vec b|=' + g.r + '$.', 'VD', String(g.r));
    });

    /* 10. Hợp lực của hai lực */
    add('rg_vt_hop_luc', 'Độ lớn hợp lực của hai lực cùng tác dụng lên một vật (biết độ lớn và góc giữa hai lực)', 'VD', function () {
        var x, y, deg, v, r, t = 0;
        do { x = ri(2, 15); y = ri(2, 15); deg = pick([60, 120, 90]); v = fl(x, y, deg, 1); r = isq(v); t++; } while ((r < 0 || x === y) && t < 500);
        need(r > 0);
        var wr = [x + y, Math.abs(x - y), v, x * x + y * y, isq(fl(x, y, deg, -1)), Math.round(Math.sqrt(x * x + y * y)) === Math.sqrt(x * x + y * y) ? Math.sqrt(x * x + y * y) : -1].filter(function (z) { return z > 0 && z !== r; }).map(function (z) { return z + '\\text{ N}'; });
        var dot = deg === 90 ? 0 : (deg === 60 ? 1 : -1) * x * y / 2;
        return mc('Hai lực $\\vec F_1$, $\\vec F_2$ cùng tác dụng lên một vật tại điểm $O$, có độ lớn lần lượt là $' + x + '\\text{ N}$ và $' + y + '\\text{ N}$, góc giữa hai lực bằng $' + deg + '^\\circ$. Độ lớn của hợp lực $\\vec F=\\vec F_1+\\vec F_2$ là',
            r + '\\text{ N}', wr, '$\\vec F_1\\cdot\\vec F_2=' + x + '\\cdot' + y + '\\cdot\\cos' + deg + '^\\circ=' + dot + '$. $|\\vec F|^2=' + x * x + '+' + y * y + '+2\\cdot' + par(dot) + '=' + v + '$, nên $|\\vec F|=' + r + '\\text{ N}$.', 'VD', String(r));
    });
})(window.QGEN);

/* ===== Đợt 3: đẳng thức bốn điểm (Bài 8), lực căng dây, diện tích tam giác (Bài 6/12), GTNN trên trục (Bài 11) ===== */
(function (Q) {
    'use strict';
    var ri = Q.ri, pick = Q.pick, F = Q.F, tex = Q.tex, M = Q.M, need = Q.need, shuf = Q.shuf;
    var GV = 'Hình học 10 › Vectơ và tọa độ (riêng)';
    function add(id, name, lv, make) { Q.GEN.push({ id: id, grade: 10, group: GV, name: name, lv: lv, make: make }); }
    function mc(q, cor, wr, ex, lv, sa) {
        var seen = {}; seen[cor.replace(/\s/g, '')] = 1; var w = [];
        wr.forEach(function (x) { var k = x.replace(/\s/g, ''); if (!seen[k]) { seen[k] = 1; w.push(x); } });
        need(w.length >= 3);
        var o = { q: q, correct: M(cor), wrongs: w.slice(0, 6).map(M), exp: ex, level: lv };
        if (sa !== undefined) o.sa = sa; return o;
    }
    function par(n) { return n < 0 ? '(' + n + ')' : String(n); }
    function dc(x, k) { return x.toFixed(k).replace('.', '{,}'); }

    /* 11. Đẳng thức vectơ với bốn điểm bất kì */
    var PT = ['A', 'B', 'C', 'D'];
    function vc(p, q) { var c = [0, 0, 0, 0]; c[q] += 1; c[p] -= 1; return c; }
    function ex2(e) { // e = {s1,p1,q1,s2,p2,q2}
        var a = vc(e.p1, e.q1), b = vc(e.p2, e.q2); return a.map(function (_, i) { return e.s1 * a[i] + e.s2 * b[i]; });
    }
    function same(u, v) { return u.every(function (x, i) { return x === v[i]; }); }
    function show(e) {
        function v(p, q) { return '\\overrightarrow{' + PT[p] + PT[q] + '}'; }
        return (e.s1 < 0 ? '-' : '') + v(e.p1, e.q1) + (e.s2 < 0 ? '-' : '+') + v(e.p2, e.q2);
    }
    function ok(e) { return e.p1 !== e.q1 && e.p2 !== e.q2; }
    function rnd() { return { s1: 1, p1: ri(0, 3), q1: ri(0, 3), s2: pick([1, -1]), p2: ri(0, 3), q2: ri(0, 3) }; }
    add('rg_vt_dangthuc_4diem', 'Biến đổi đẳng thức vectơ với bốn điểm $A,B,C,D$ bất kì (quy tắc ba điểm, hiệu hai vectơ)', 'TH', function () {
        var base = rnd(); need(ok(base));
        var tgt = ex2(base); need(tgt.some(function (x) { return x !== 0; }));
        // đáp án đúng: biểu thức khác dạng, cùng giá trị
        var good = [], bad = [];
        for (var s1 = -1; s1 <= 1; s1 += 2) for (var s2 = -1; s2 <= 1; s2 += 2) for (var p1 = 0; p1 < 4; p1++) for (var q1 = 0; q1 < 4; q1++) for (var p2 = 0; p2 < 4; p2++) for (var q2 = 0; q2 < 4; q2++) {
            var e = { s1: s1, p1: p1, q1: q1, s2: s2, p2: p2, q2: q2 }; if (!ok(e) || e.s1 < 0 && e.s2 < 0) continue;
            if (show(e) === show(base)) continue;
            (same(ex2(e), tgt) ? good : bad).push(e);
        }
        need(good.length > 0);
        var g = pick(good);
        // sai: biến đổi nhỏ của biểu thức đúng (đổi dấu, đảo đầu mút)
        var mut = [];
        [[-1, 0, 0, 0], [0, 0, 0, -1]].forEach(function () { });
        var cands = [{ s1: -g.s1, p1: g.p1, q1: g.q1, s2: g.s2, p2: g.p2, q2: g.q2 }, { s1: g.s1, p1: g.p1, q1: g.q1, s2: -g.s2, p2: g.p2, q2: g.q2 },
            { s1: g.s1, p1: g.q1, q1: g.p1, s2: g.s2, p2: g.p2, q2: g.q2 }, { s1: g.s1, p1: g.p1, q1: g.q1, s2: g.s2, p2: g.q2, q2: g.p2 },
            { s1: g.s1, p1: g.p1, q1: g.p2, s2: g.s2, p2: g.q1, q2: g.q2 }, { s1: g.s1, p1: g.p1, q1: g.q2, s2: g.s2, p2: g.p2, q2: g.q1 }];
        var wr = [];
        cands.forEach(function (e) { if (ok(e) && !(e.s1 < 0 && e.s2 < 0) && !same(ex2(e), tgt)) wr.push(show(e)); });
        // bổ sung nhiễu từ biểu thức sai bất kì
        shuf(bad).slice(0, 4).forEach(function (e) { wr.push(show(e)); });
        var ps = {}; wr = wr.filter(function (x) { if (ps[x]) return false; ps[x] = 1; return true; });
        return mc('Với bốn điểm $A,B,C,D$ bất kì, biểu thức $' + show(base) + '$ bằng', show(g), wr,
            'Dùng quy tắc ba điểm: $\\overrightarrow{XY}=\\overrightarrow{XZ}+\\overrightarrow{ZY}$ và $\\overrightarrow{XY}=\\overrightarrow{OY}-\\overrightarrow{OX}$. Quy về cùng gốc: $' + show(base) + '$ và $' + show(g) + '$ cùng bằng một tổ hợp các vectơ gốc như nhau, nên chúng bằng nhau.', 'TH');
    });

    /* 12. Lực căng dây — hai dây đối xứng hợp góc 120° hoặc 90°... (chỉ dùng góc giữa hai dây 120° để T = P) */
    add('rg_vt_luc_cang_day', 'Vật treo bởi hai sợi dây: biết lực căng mỗi dây, tính trọng lượng vật (hai dây hợp góc $120^\\circ$)', 'VD', function () {
        var T = ri(2, 30) * 5;
        var wr = [2 * T, T / 2, Math.round(T * 1.5), T * 3, T + 10, T - 10].filter(function (z) { return z !== T && z > 0 && z === Math.round(z); }).map(String);
        return mc('Một vật được treo bởi hai sợi dây có chung điểm buộc $O$, hai dây hợp với nhau góc $120^\\circ$ và lực căng của mỗi dây đều bằng $' + T + '\\text{ N}$. Vật đứng yên. Trọng lượng của vật là',
            T + '\\text{ N}', wr.map(function (z) { return z + '\\text{ N}'; }),
            'Vật đứng yên nên $\\vec T_1+\\vec T_2+\\vec P=\\vec0$, tức $|\\vec P|=|\\vec T_1+\\vec T_2|$. Với $|\\vec T_1|=|\\vec T_2|=' + T + '$, góc $120^\\circ$: $|\\vec T_1+\\vec T_2|^2=' + T + '^2+' + T + '^2+2\\cdot' + T + '\\cdot' + T + '\\cdot\\cos120^\\circ=' + T + '^2$. Vậy $P=' + T + '\\text{ N}$.', 'VD', String(T));
    });

    /* 13. Diện tích tam giác biết hai cạnh và góc xen giữa (làm tròn phần chục) */
    add('rg_tg_dientich_lamtron', 'Diện tích tam giác biết hai cạnh và góc xen giữa (làm tròn đến hàng phần mười)', 'TH', function () {
        var A = pick([30, 45, 60, 120, 135, 150]), b = ri(3, 15), c = ri(3, 15); need(b !== c);
        var rad = A * Math.PI / 180, S = 0.5 * b * c * Math.sin(rad);
        function safe(v) { var t = v * 10; return Math.abs(t - Math.floor(t) - 0.5) > 0.02; }
        need(safe(S));
        var cand = [b * c * Math.sin(rad), 0.5 * b * c, 0.5 * b * c * Math.abs(Math.cos(rad)), Math.abs(0.5 * b * c * Math.sin(A)), 0.5 * (b + c) * Math.sin(rad), 0.5 * b * c * Math.sin(rad) * 2 / 3];
        var wr = []; cand.forEach(function (v) { if (safe(v) && dc(v, 1) !== dc(S, 1)) wr.push(dc(v, 1)); });
        return mc('Cho tam giác $ABC$ có $AB=' + c + '$, $AC=' + b + '$ và $\\widehat{BAC}=' + A + '^\\circ$. Diện tích tam giác $ABC$ (làm tròn đến hàng phần mười) là', dc(S, 1), wr,
            '$S=\\dfrac12\\cdot AB\\cdot AC\\cdot\\sin A=\\dfrac12\\cdot' + c + '\\cdot' + b + '\\cdot\\sin' + A + '^\\circ\\approx' + dc(S, 1) + '$.', 'TH');
    });

    /* 14. Điểm trên trục làm MA²+MB² nhỏ nhất */
    add('rg_vt_min_MA2_MB2', 'Điểm $M$ trên trục tọa độ làm $MA^2+MB^2$ nhỏ nhất (hoặc giá trị nhỏ nhất)', 'VD', function () {
        var a1 = ri(-6, 6), a2 = ri(-6, 6), b1 = ri(-6, 6), b2 = ri(-6, 6); need(a1 !== b1 && a2 !== 0 && b2 !== 0);
        var onOx = pick([true, false]);
        var A = onOx ? [a1, a2] : [a2, a1], B = onOx ? [b1, b2] : [b2, b1], s = a1 + b1, lab = onOx ? 'x' : 'y';
        var xm = F(s, 2), minv = F((a1 - b1) * (a1 - b1) + 2 * a2 * a2 + 2 * b2 * b2, 2);
        var Mp = function (t) { return onOx ? '(' + tex(t) + ';0)' : '(0;' + tex(t) + ')'; };
        var head = 'Trong mặt phẳng $Oxy$, cho $A(' + A[0] + ';' + A[1] + ')$, $B(' + B[0] + ';' + B[1] + ')$. Điểm $M$ thuộc trục $' + (onOx ? 'Ox' : 'Oy') + '$ ';
        var ex = 'Gọi $M' + (onOx ? '(x;0)' : '(0;y)') + '$. $MA^2+MB^2=2' + lab + '^2-2\\cdot' + par(s) + lab + '+' + (a1 * a1 + b1 * b1 + a2 * a2 + b2 * b2) + '$, đạt nhỏ nhất khi $' + lab + '=\\dfrac{' + s + '}{2}=' + tex(xm) + '$, giá trị nhỏ nhất là $' + tex(minv) + '$.';
        if (pick([0, 1]) === 0) {
            var wr = [F(s, 1), F(-s, 2), F(s, 4), F(a1 - b1, 2), F(a1 + b1 + 1, 2)].map(Mp);
            return mc(head + 'sao cho $MA^2+MB^2$ nhỏ nhất. Tọa độ điểm $M$ là', Mp(xm), wr, ex, 'VD');
        }
        var f = function (t) { return 2 * t * t - 2 * s * t + a1 * a1 + b1 * b1 + a2 * a2 + b2 * b2; };
        var s2 = a1 * a1 + b1 * b1 + a2 * a2 + b2 * b2;
        var wr2 = [F(s2, 1), F(s2 * 2 - s * s, 4), F(s2 * 2 - s * s, 1), F(s2, 2), F(2 * s2 - s * s, 2) ].map(tex);
        wr2.push(tex(F(f(Math.floor(s / 2)) , 1)), tex(F(2 * s2 - s * s + 2, 4)));
        return mc(head + 'có giá trị nhỏ nhất của $MA^2+MB^2$ bằng', tex(minv), wr2, ex, 'VD');
    });
})(window.QGEN);

/* ===== Đợt 4: Bài 12 (quy tròn theo độ chính xác d), Bài 6 (nhận dạng tam giác từ hệ thức) ===== */
(function (Q) {
    'use strict';
    var ri = Q.ri, pick = Q.pick, M = Q.M, need = Q.need, shuf = Q.shuf;
    var GV = 'Hình học 10 › Vectơ và tọa độ (riêng)';
    function add(id, name, lv, make, grp) { Q.GEN.push({ id: id, grade: 10, group: grp || GV, name: name, lv: lv, make: make }); }
    function mc(q, cor, wr, ex, lv, sa) {
        var seen = {}; seen[cor.replace(/\s/g, '')] = 1; var w = [];
        wr.forEach(function (x) { var k = x.replace(/\s/g, ''); if (!seen[k]) { seen[k] = 1; w.push(x); } });
        need(w.length >= 3);
        var o = { q: q, correct: M(cor), wrongs: w.slice(0, 6).map(M), exp: ex, level: lv };
        if (sa !== undefined) o.sa = sa; return o;
    }
    /* chuỗi thập phân: giá trị = m / 10^k (k có thể âm) */
    function fmt(m, k) {
        var neg = m < 0, s = String(Math.abs(m));
        if (k <= 0) { s += new Array(-k + 1).join('0'); }
        else { while (s.length <= k) s = '0' + s; s = s.slice(0, s.length - k) + '{,}' + s.slice(s.length - k); }
        return (neg ? '-' : '') + s;
    }
    function rnd(n, step) { /* làm tròn n về bội của step (nửa lên) */ return Math.floor((n + step / 2) / step) * step; }
    var HANG = { '-3': 'hàng phần nghìn', '-2': 'hàng phần trăm', '-1': 'hàng phần mười', '0': 'hàng đơn vị', '1': 'hàng chục', '2': 'hàng trăm', '3': 'hàng nghìn', '4': 'hàng chục nghìn' };

    /* 15. Quy tròn số gần đúng với độ chính xác d */
    function roundGen(ctx) {
        var f = ri(-3, 2), di = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 16, 24, 35, 42, 56, 73]);
        var e = f + (di >= 10 ? 1 : 0);          /* hàng của chữ số khác 0 đầu tiên của d */
        var u = e - 2;                            /* a = n * 10^u, n gồm 5 chữ số */
        var n = ri(10000, 99999); need(n % 1000 !== 500 && n % 100 !== 50 && n % 10000 !== 5000);
        var k = -u;                               /* a = n / 10^k */
        var h = e + 1;                            /* hàng cần quy tròn */
        var fR = function (step, pw) { return fmt(rnd(n, step) / step, -(u + pw)); };
        var flo = Math.floor(n / 1000);
        var cor = fR(1000, 3), a = fmt(n, k).replace(/(\{,\}\d*?)0+$/, '$1').replace(/\{,\}$/, ''), d = fmt(di, -f);
        var unit = ctx.unit ? '\\text{ ' + ctx.unit + '}' : '';
        var seenV = {}; seenV[rnd(n, 1000)] = 1; var wr = [];
        [[rnd(n, 100), fR(100, 2)], [rnd(n, 10000), fR(10000, 4)], [flo * 1000, fmt(flo, -(u + 3))], [rnd(n, 10), fR(10, 1)], [n, a]].forEach(function (z) { if (!seenV[z[0]]) { seenV[z[0]] = 1; wr.push(z[1]); } });
        var ex = 'Chữ số khác $0$ đầu tiên của $d=' + d + '$ ở ' + HANG[String(e)] + ', nên quy tròn $a$ đến ' + HANG[String(h)] + ' (hàng liền trước, cao hơn một bậc). Vậy số quy tròn là $' + cor + '$.';
        var q = ctx.q.replace('{a}', a).replace('{d}', d).replace('{u}', unit);
        return mc(q, cor, wr, ex, 'TH');
    }
    add('rg_sgd_quytron_d', 'Quy tròn số gần đúng $a$ khi biết độ chính xác $d$ (số $a\\pm d$)', 'TH', function () {
        return roundGen({ q: 'Cho số gần đúng $a={a}$ với độ chính xác $d={d}$. Số quy tròn của $a$ là' });
    }, 'Đại số 10 › Số gần đúng và sai số (riêng)');
    add('rg_sgd_quytron_dientich', 'Quy tròn kết quả đo diện tích/chiều dài/khối lượng $a\\pm d$ (có đơn vị)', 'TH', function () {
        var c = pick([
            { q: 'Diện tích một mảnh đất đo được là $S={a}\\pm{d}{u}$. Số quy tròn của $S$ là', unit: 'm}^2' },
            { q: 'Chiều dài một cây cầu đo được là $L={a}\\pm{d}{u}$. Số quy tròn của $L$ là', unit: 'm' },
            { q: 'Khối lượng một lô hàng cân được là $m={a}\\pm{d}{u}$. Số quy tròn của $m$ là', unit: 'kg' }
        ]);
        if (c.unit === 'm}^2') { c = { q: c.q.replace('{u}', '\\text{ m}^2'), unit: '' }; }
        return roundGen(c);
    }, 'Đại số 10 › Số gần đúng và sai số (riêng)');

    /* 16. Nhận dạng tam giác từ hệ thức (Bài 6) */
    var V = ['A', 'B', 'C'];
    function low(X) { return X.toLowerCase(); }
    add('rg_tg_nhandang_hethuc', 'Nhận dạng tam giác từ hệ thức về cạnh và góc (vuông, cân, góc $60^\\circ$, $120^\\circ$)', 'VD', function () {
        var p = shuf(V), X = p[0], Y = p[1], Z = p[2], x = low(X), y = low(Y), z = low(Z);
        var T = {
            vX: 'Tam giác $ABC$ vuông tại $' + X + '$', vY: 'Tam giác $ABC$ vuông tại $' + Y + '$', vZ: 'Tam giác $ABC$ vuông tại $' + Z + '$',
            iX: 'Tam giác $ABC$ cân tại $' + X + '$', iY: 'Tam giác $ABC$ cân tại $' + Y + '$', iZ: 'Tam giác $ABC$ cân tại $' + Z + '$',
            eq: 'Tam giác $ABC$ đều', a60: 'Góc $\\widehat{' + X + '}=60^\\circ$', a120: 'Góc $\\widehat{' + X + '}=120^\\circ$', a90: 'Góc $\\widehat{' + X + '}=90^\\circ$'
        };
        var R = [
            { t: x + '^2=' + y + '^2+' + z + '^2', c: 'vX', w: ['vY', 'vZ', 'iX', 'eq', 'a60'], ex: 'Hệ thức $' + x + '^2=' + y + '^2+' + z + '^2$ chính là định lí Pi-ta-go đảo nên tam giác vuông tại $' + X + '$.' },
            { t: y + '^2=' + x + '^2+' + z + '^2', c: 'vY', w: ['vX', 'vZ', 'iY', 'eq', 'a60'], ex: 'Hệ thức $' + y + '^2=' + x + '^2+' + z + '^2$ chính là định lí Pi-ta-go đảo nên tam giác vuông tại $' + Y + '$.' },
            { t: '\\sin^2 ' + Y + '+\\sin^2 ' + Z + '=\\sin^2 ' + X, c: 'vX', w: ['vY', 'vZ', 'iX', 'eq', 'a60'], ex: 'Theo định lí sin, $\\sin ' + X + '=\\dfrac{' + x + '}{2R}$ nên hệ thức tương đương $' + y + '^2+' + z + '^2=' + x + '^2$, tam giác vuông tại $' + X + '$.' },
            { t: x + '^2=' + y + '^2+' + z + '^2-' + y + z, c: 'a60', w: ['a90', 'a120', 'eq', 'iX', 'vX'], ex: 'Theo định lí côsin, $' + x + '^2=' + y + '^2+' + z + '^2-2' + y + z + '\\cos ' + X + '$. So với hệ thức đã cho suy ra $2\\cos ' + X + '=1$, $\\cos ' + X + '=\\dfrac12$, nên $\\widehat{' + X + '}=60^\\circ$.' },
            { t: x + '^2=' + y + '^2+' + z + '^2+' + y + z, c: 'a120', w: ['a90', 'a60', 'eq', 'iX', 'vX'], ex: 'Theo định lí côsin, $' + x + '^2=' + y + '^2+' + z + '^2-2' + y + z + '\\cos ' + X + '$. So với hệ thức đã cho suy ra $-2\\cos ' + X + '=1$, $\\cos ' + X + '=-\\dfrac12$, nên $\\widehat{' + X + '}=120^\\circ$.' },
            { t: x + '=2' + y + '\\cos ' + Z, c: 'iX', w: ['vX', 'vY', 'eq', 'iY', 'iZ'], ex: 'Thay $\\cos ' + Z + '=\\dfrac{' + x + '^2+' + y + '^2-' + z + '^2}{2' + x + y + '}$ vào được $' + x + '=\\dfrac{' + x + '^2+' + y + '^2-' + z + '^2}{' + x + '}$, suy ra $' + y + '^2=' + z + '^2$, tức $' + y + '=' + z + '$. Vậy tam giác cân tại $' + X + '$.' },
            { t: y + '=2' + x + '\\cos ' + Z, c: 'iY', w: ['vX', 'vY', 'eq', 'iX', 'iZ'], ex: 'Thay $\\cos ' + Z + '=\\dfrac{' + x + '^2+' + y + '^2-' + z + '^2}{2' + x + y + '}$ vào được $' + y + '=\\dfrac{' + x + '^2+' + y + '^2-' + z + '^2}{' + y + '}$, suy ra $' + x + '^2=' + z + '^2$, tức $' + x + '=' + z + '$. Vậy tam giác cân tại $' + Y + '$.' },
            { t: '\\sin ' + X + '=2\\sin ' + Y + '\\cos ' + Z, c: 'iX', w: ['vX', 'vY', 'eq', 'iY', 'iZ'], ex: 'Vì $\\sin ' + X + '=\\sin(' + Y + '+' + Z + ')=\\sin ' + Y + '\\cos ' + Z + '+\\cos ' + Y + '\\sin ' + Z + '$ nên hệ thức cho $\\sin ' + Y + '\\cos ' + Z + '=\\cos ' + Y + '\\sin ' + Z + '$, tức $\\sin(' + Y + '-' + Z + ')=0$, suy ra $' + Y + '=' + Z + '$. Tam giác cân tại $' + X + '$.' }
        ];
        var r = pick(R), cor = T[r.c], wr = r.w.map(function (k) { return T[k]; });
        var o = mc('Cho tam giác $ABC$ thỏa mãn hệ thức $' + r.t + '$. Khẳng định nào sau đây luôn đúng?', cor, wr, r.ex, 'VD');
        /* mc() bọc $…$; câu có chữ nên dùng dạng text: bỏ bọc ngoài */
        o.correct = cor; o.wrongs = wr.slice(0, 3); return o;
    });
})(window.QGEN);

/* ===== Đợt 5: Đúng–Sai (6 ý/đề) và Tự luận theo ma trận: Bài 8–12 ===== */
(function (Q) {
    'use strict';
    var ri = Q.ri, pick = Q.pick, F = Q.F, tex = Q.tex, need = Q.need;
    Q.TF = Q.TF || []; Q.ES = Q.ES || [];
    var GV = 'Hình học 10 › Vectơ và tọa độ (riêng)', GS = 'Đại số 10 › Số gần đúng và sai số (riêng)';
    function addTF(id, group, name, lv, make) { Q.TF.push({ id: id, grade: 10, group: group, name: name, lv: lv, make: make }); }
    function addES(id, group, name, lv, make) { Q.ES.push({ id: id, grade: 10, group: group, name: name, lv: lv, make: make }); }
    function mkTF(stem, builders, lv) {
        var bits; do { bits = builders.map(function () { return Math.random() < 0.5; }); } while (bits.every(Boolean) || !bits.some(Boolean));
        var items = builders.map(function (f, i) { var r = f(bits[i]); r.ok = bits[i]; return r; });
        return { q: stem, items: items, level: lv || 'TH', exp: items.map(function (it, i) { return 'abcd'[i] + ') ' + (it.ok ? 'ĐÚNG' : 'SAI') + '. ' + it.why; }).join('<br>') };
    }
    function par(n) { return n < 0 ? '(' + n + ')' : String(n); }
    function N(n) { return F(n, 1); }
    function pt(x, y) { return '(' + tex(x) + ';' + tex(y) + ')'; }
    function nz(d) { return d === 0 ? 1 : d; }
    function other(v, ds) { /* một giá trị số nguyên khác v */ var d = nz(pick(ds)); return v + d; }

    /* TF1 — Bài 10: tọa độ vectơ, trung điểm, trọng tâm, hình bình hành */
    addTF('rg_tf_toado', GV, 'Đúng–Sai: tọa độ vectơ, trung điểm, trọng tâm, hình bình hành (Bài 10)', 'TH', function () {
        var A = [ri(-5, 5), ri(-5, 5)], B = [ri(-5, 5), ri(-5, 5)], C = [ri(-5, 5), ri(-5, 5)];
        need((B[0] - A[0]) * (C[1] - A[1]) !== (B[1] - A[1]) * (C[0] - A[0]));
        var sx = A[0] + B[0] + C[0], sy = A[1] + B[1] + C[1];
        var Dx = A[0] + C[0] - B[0], Dy = A[1] + C[1] - B[1], D2x = B[0] + C[0] - A[0], D2y = B[1] + C[1] - A[1]; need(Dx !== D2x || Dy !== D2y);
        var ds = [-2, -1, 1, 2];
        return mkTF('Trong mặt phẳng $Oxy$, cho ba điểm $A(' + A[0] + ';' + A[1] + ')$, $B(' + B[0] + ';' + B[1] + ')$, $C(' + C[0] + ';' + C[1] + ')$. Xét tính đúng sai của các khẳng định sau:', [
            function (ok) { var v = [B[0] - A[0], B[1] - A[1]], s = ok ? v : [v[0] + nz(pick(ds)), v[1]]; return { t: '$\\overrightarrow{AB}=(' + s[0] + ';' + s[1] + ')$.', why: '$\\overrightarrow{AB}=(' + B[0] + '-' + par(A[0]) + ';' + B[1] + '-' + par(A[1]) + ')=(' + v[0] + ';' + v[1] + ')$.' }; },
            function (ok) { var tx = F(B[0] + C[0], 2), ty = F(B[1] + C[1], 2), fx = F(B[0] + C[0] + nz(pick(ds)), 2); return { t: 'Trung điểm $M$ của đoạn $BC$ là $M' + (ok ? pt(tx, ty) : pt(fx, ty)) + '$.', why: '$x_M=\\dfrac{' + B[0] + '+' + par(C[0]) + '}{2}=' + tex(tx) + '$, $y_M=\\dfrac{' + B[1] + '+' + par(C[1]) + '}{2}=' + tex(ty) + '$.' }; },
            function (ok) { var gx = F(sx, 3), gy = F(sy, 3), wx = F(sx + 3 * nz(pick([-1, 1])), 3); return { t: 'Trọng tâm $G$ của tam giác $ABC$ là $G' + (ok ? pt(gx, gy) : pt(wx, gy)) + '$.', why: '$x_G=\\dfrac{' + A[0] + '+' + par(B[0]) + '+' + par(C[0]) + '}{3}=' + tex(gx) + '$, $y_G=\\dfrac{' + A[1] + '+' + par(B[1]) + '+' + par(C[1]) + '}{3}=' + tex(gy) + '$.' }; },
            function (ok) { var s = ok ? [Dx, Dy] : [D2x, D2y]; return { t: 'Điểm $D(' + s[0] + ';' + s[1] + ')$ làm cho $ABCD$ là hình bình hành.', why: ok ? '$ABCD$ là hình bình hành khi $\\overrightarrow{AB}=\\overrightarrow{DC}$ nên $D=A+C-B=(' + Dx + ';' + Dy + ')$.' : 'Với $ABCD$ là hình bình hành thì $D=A+C-B=(' + Dx + ';' + Dy + ')$, không phải $(' + D2x + ';' + D2y + ')$ (đó là điểm làm $ABDC$ là hình bình hành).' }; }
        ], 'TH');
    });

    /* TF2 — Bài 11: tích vô hướng, độ dài */
    addTF('rg_tf_tichvohuong', GV, 'Đúng–Sai: tích vô hướng và độ dài theo tọa độ (Bài 11)', 'TH', function () {
        var a = [ri(-5, 5), ri(-5, 5)], b = [ri(-5, 5), ri(-5, 5)];
        need((a[0] || a[1]) && (b[0] || b[1]));
        var dot = a[0] * b[0] + a[1] * b[1], na = a[0] * a[0] + a[1] * a[1], nb = b[0] * b[0] + b[1] * b[1];
        var dota = na + dot, ds = [-3, -2, -1, 1, 2, 3];
        function rt(n) { var r = Math.round(Math.sqrt(n)); return r * r === n ? String(r) : '\\sqrt{' + n + '}'; }
        return mkTF('Trong mặt phẳng $Oxy$, cho $\\vec a=(' + a[0] + ';' + a[1] + ')$ và $\\vec b=(' + b[0] + ';' + b[1] + ')$. Xét tính đúng sai của các khẳng định sau:', [
            function (ok) { var v = ok ? dot : dot + nz(pick(ds)); return { t: '$\\vec a\\cdot\\vec b=' + v + '$.', why: '$\\vec a\\cdot\\vec b=' + par(a[0]) + '\\cdot' + par(b[0]) + '+' + par(a[1]) + '\\cdot' + par(b[1]) + '=' + dot + '$.' }; },
            function (ok) { var n2 = ok ? na : na + nz(pick(ds)); need(n2 > 0); return { t: '$|\\vec a|=' + rt(n2) + '$.', why: '$|\\vec a|=\\sqrt{' + par(a[0]) + '^2+' + par(a[1]) + '^2}=\\sqrt{' + na + '}=' + rt(na) + '$.' }; },
            function (ok) { var v = ok ? dota : dota + nz(pick(ds)); return { t: '$(\\vec a+\\vec b)\\cdot\\vec a=' + v + '$.', why: '$(\\vec a+\\vec b)\\cdot\\vec a=|\\vec a|^2+\\vec a\\cdot\\vec b=' + na + '+' + par(dot) + '=' + dota + '$.' }; },
            function (ok) { var tot = na + nb + 2 * dot, v = ok ? tot : tot + nz(pick(ds)); need(v > 0); return { t: '$|\\vec a+\\vec b|^2=' + v + '$.', why: '$|\\vec a+\\vec b|^2=|\\vec a|^2+|\\vec b|^2+2\\,\\vec a\\cdot\\vec b=' + na + '+' + nb + '+2\\cdot' + par(dot) + '=' + tot + '$.' }; }
        ], 'TH');
    });

    /* TF3 — Bài 12: số gần đúng, sai số, độ chính xác, quy tròn */
    function dfmt(m, k) { var s = String(Math.abs(m)); while (s.length <= k) s = '0' + s; return (m < 0 ? '-' : '') + s.slice(0, s.length - k) + '{,}' + s.slice(s.length - k); }
    addTF('rg_tf_sogandung', GS, 'Đúng–Sai: số gần đúng $a\\pm d$, khoảng chứa số đúng, sai số tương đối, quy tròn (Bài 12)', 'TH', function () {
        var dd = pick([2, 3, 4, 5, 6, 8, 12, 15, 24]), n = ri(1200, 9800);       /* a = n/100, d = dd/100 */
        var e = -2 + (dd >= 10 ? 1 : 0), step = Math.pow(10, e + 3);              /* quy tròn đến hàng liền trên hàng chữ số đầu của d */
        need(n % step !== step / 2 && n % 10 !== 0);
        var rnd = Math.floor((n + step / 2) / step) * step, hang = e + 1;
        var rdec = Math.max(0, -hang);
        var rstr = dfmt(rnd, 2).replace(/\{,\}(\d*?)0*$/, function (m, g) { return g ? '{,}' + g : ''; });
        rstr = rdec === 0 ? String(rnd / 100) : dfmt(rnd / Math.pow(10, 2 + hang), rdec);
        var rwrong = (function () { var s2 = step / 10, r2 = Math.floor((n + s2 / 2) / s2) * s2; return r2 === rnd ? null : (hang - 1 >= 0 ? String(r2 / 100) : dfmt(r2 / Math.pow(10, 2 + hang - 1), -(hang - 1))); })();
        need(rwrong !== null && rwrong !== rstr);
        var rel = dd * 100 / n;                                                    /* d/a theo % */
        need(Math.abs(rel * 10 - Math.floor(rel * 10) - 0.5) > 0.03);
        var relT = rel.toFixed(1).replace('.', '{,}'), relF = (rel * 2).toFixed(1).replace('.', '{,}'); need(relT !== relF);
        var ds = [1, 2, 3];
        return mkTF('Cho số gần đúng $a=' + dfmt(n, 2) + '$ với độ chính xác $d=' + dfmt(dd, 2) + '$. Xét tính đúng sai của các khẳng định sau:', [
            function (ok) { var lo = n - dd, hi = n + dd; if (!ok) hi += nz(pick(ds)) * dd; return { t: 'Số đúng $\\bar a$ thuộc đoạn $[' + dfmt(lo, 2) + ';' + dfmt(hi, 2) + ']$.', why: 'Vì $|\\bar a-a|\\le d$ nên $\\bar a\\in[a-d;a+d]=[' + dfmt(n - dd, 2) + ';' + dfmt(n + dd, 2) + ']$.' }; },
            function (ok) { var l = ok ? 2 * dd : 2 * dd + nz(pick([-1, 1])) * dd; need(l > 0 && l !== 2 * dd || ok); return { t: 'Đoạn $[a-d;a+d]$ chứa số đúng có độ dài bằng $' + dfmt(l, 2) + '$.', why: 'Độ dài đoạn $[a-d;a+d]$ là $2d=' + dfmt(2 * dd, 2) + '$.' }; },
            function (ok) { return { t: 'Sai số tương đối của $a$ không vượt quá $\\dfrac{d}{|a|}\\approx' + (ok ? relT : relF) + '\\%$ (làm tròn đến hàng phần mười của phần trăm).', why: '$\\delta_a\\le\\dfrac{d}{|a|}=\\dfrac{' + dfmt(dd, 2) + '}{' + dfmt(n, 2) + '}\\approx' + relT + '\\%$.' }; },
            function (ok) { return { t: 'Số quy tròn của $a$ là $' + (ok ? rstr : rwrong) + '$.', why: 'Chữ số khác $0$ đầu tiên của $d$ ở hàng ' + ({ '-3': 'phần nghìn', '-2': 'phần trăm', '-1': 'phần mười' }[String(e)]) + ', nên quy tròn $a$ đến hàng ' + ({ '-2': 'phần trăm', '-1': 'phần mười', '0': 'đơn vị' }[String(hang)]) + ' (cao hơn một bậc) được $' + rstr + '$.' }; }
        ], 'TH');
    });

    /* ES1 — Bài 10: bài toán tọa độ trình bày */
    addES('rg_es_toado', GV, 'Tự luận: tọa độ trọng tâm, đỉnh thứ tư hình bình hành, chu vi/diện tích tam giác (Bài 10)', 'VD', function () {
        var A = [ri(-4, 4), ri(-4, 4)], B = [ri(-4, 4), ri(-4, 4)], C = [ri(-4, 4), ri(-4, 4)];
        var cr = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); need(cr !== 0);
        var S = Math.abs(cr) / 2, Dx = A[0] + C[0] - B[0], Dy = A[1] + C[1] - B[1];
        return { level: 'VD', q: 'Trong mặt phẳng $Oxy$, cho ba điểm $A(' + A[0] + ';' + A[1] + ')$, $B(' + B[0] + ';' + B[1] + ')$, $C(' + C[0] + ';' + C[1] + ')$.', parts: [
            { t: 'Tìm tọa độ trọng tâm $G$ của tam giác $ABC$.', p: 0.5, sol: '$G' + pt(F(A[0] + B[0] + C[0], 3), F(A[1] + B[1] + C[1], 3)) + '$.' },
            { t: 'Tìm tọa độ điểm $D$ để $ABCD$ là hình bình hành.', p: 0.5, sol: '$\\overrightarrow{AB}=\\overrightarrow{DC}$ suy ra $D(' + Dx + ';' + Dy + ')$.' },
            { t: 'Tính diện tích tam giác $ABC$.', p: 0.5, sol: '$\\overrightarrow{AB}=(' + (B[0] - A[0]) + ';' + (B[1] - A[1]) + ')$, $\\overrightarrow{AC}=(' + (C[0] - A[0]) + ';' + (C[1] - A[1]) + ')$. $S=\\dfrac12\\left|' + par(B[0] - A[0]) + '\\cdot' + par(C[1] - A[1]) + '-' + par(B[1] - A[1]) + '\\cdot' + par(C[0] - A[0]) + '\\right|=' + tex(F(Math.abs(cr), 2)) + '$.' }] };
    });

    /* ES2 — Bài 11: tích vô hướng, vuông góc, diện tích */
    addES('rg_es_tichvohuong', GV, 'Tự luận: tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, độ dài, diện tích (Bài 11)', 'VD', function () {
        var A = [ri(-4, 4), ri(-4, 4)], B = [ri(-4, 4), ri(-4, 4)], C = [ri(-4, 4), ri(-4, 4)];
        var u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]], cr = u[0] * v[1] - u[1] * v[0]; need(cr !== 0 && (u[0] || u[1]) && (v[0] || v[1]));
        var dot = u[0] * v[0] + u[1] * v[1], l1 = u[0] * u[0] + u[1] * u[1], l2 = v[0] * v[0] + v[1] * v[1];
        var kind = dot === 0 ? 'Vì $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0$ nên $AB\\perp AC$, tam giác vuông tại $A$.' : dot > 0 ? 'Vì $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}>0$ nên $\\widehat{A}$ nhọn.' : 'Vì $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}<0$ nên $\\widehat{A}$ tù.';
        return { level: 'VD', q: 'Trong mặt phẳng $Oxy$, cho ba điểm $A(' + A[0] + ';' + A[1] + ')$, $B(' + B[0] + ';' + B[1] + ')$, $C(' + C[0] + ';' + C[1] + ')$.', parts: [
            { t: 'Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$.', p: 0.5, sol: '$\\overrightarrow{AB}=(' + u[0] + ';' + u[1] + ')$, $\\overrightarrow{AC}=(' + v[0] + ';' + v[1] + ')$. $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=' + par(u[0]) + '\\cdot' + par(v[0]) + '+' + par(u[1]) + '\\cdot' + par(v[1]) + '=' + dot + '$.' },
            { t: 'Tính $AB^2$ và $AC^2$.', p: 0.5, sol: '$AB^2=' + l1 + '$, $AC^2=' + l2 + '$.' },
            { t: 'Góc $\\widehat{BAC}$ nhọn, vuông hay tù? Giải thích.', p: 0.5, sol: kind }] };
    });

    /* ES3 — Bài 8–9: phân tích vectơ theo AB, AC (trung điểm, điểm chia) */
    addES('rg_es_phantich_vecto', GV, 'Tự luận: biểu diễn $\\overrightarrow{AM}$, $\\overrightarrow{BN}$, $\\overrightarrow{MN}$ theo $\\overrightarrow{AB},\\overrightarrow{AC}$ (Bài 8–9)', 'VD', function () {
        var kf = pick([F(1, 3), F(2, 3), F(1, 4), F(3, 4), F(1, 2), F(1, 5), F(2, 5)]);
        var half = F(1, 2);
        var mn = Q.fsub(kf, half), negHalf = F(-1, 2);
        function coef(f, w) { var s = tex(f); if (s === '1') return w; if (s === '-1') return '-' + w; return s + w; }
        function lin(c1, c2) { var parts = []; if (c1.n !== 0) parts.push(coef(c1, '\\overrightarrow{AB}')); if (c2.n !== 0) { var s = coef(c2, '\\overrightarrow{AC}'); parts.push(parts.length && s.charAt(0) !== '-' ? '+' + s : s); } return parts.join(''); }
        return { level: 'VD', q: 'Cho tam giác $ABC$. Gọi $M$ là trung điểm của $BC$ và $N$ là điểm thuộc cạnh $AC$ sao cho $\\overrightarrow{AN}=' + tex(kf) + '\\overrightarrow{AC}$. Biểu diễn các vectơ sau theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.', parts: [
            { t: 'Biểu diễn $\\overrightarrow{AM}$.', p: 0.5, sol: '$M$ là trung điểm $BC$ nên $\\overrightarrow{AM}=\\dfrac{1}{2}\\overrightarrow{AB}+\\dfrac{1}{2}\\overrightarrow{AC}$.' },
            { t: 'Biểu diễn $\\overrightarrow{BN}$.', p: 0.5, sol: '$\\overrightarrow{BN}=\\overrightarrow{AN}-\\overrightarrow{AB}=' + lin(F(-1, 1), kf) + '$.' },
            { t: 'Biểu diễn $\\overrightarrow{MN}$.', p: 0.5, sol: '$\\overrightarrow{MN}=\\overrightarrow{AN}-\\overrightarrow{AM}=' + lin(negHalf, mn) + '$.' }] };
    });
})(window.QGEN);
