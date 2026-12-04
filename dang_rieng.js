/* dang_rieng.js — DẠNG RIÊNG của cô Trúc (KHÔNG đưa lên GitHub).
   Nạp bằng nút "Nạp dạng riêng" trong web (cần mở khóa).
   Đợt 1: Toán 10 — vectơ trong mặt phẳng tọa độ (Bài 10–11).
   Mỗi đáp án sai là kết quả của một lỗi tính thường gặp. */
window.__RIENG_VER = "r1";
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
