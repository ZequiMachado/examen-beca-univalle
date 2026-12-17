/**
 * Generador PDF 1.4 nativo (sin dependencias externas) para el desarrollo completo
 * del Examen Virtual de Optación a Beca — Facultad de Ingeniería (UNIVALLE).
 *
 * Produce un archivo .pdf multi-página válido con codificación WinAnsiEncoding
 * (soporta tildes, ñ, ¿, ¡, °, ², ³, ±, ×, ÷, ·) y saltos de página automáticos.
 */

(function (root) {
  "use strict";

  const PAGE_W = 595.28; // A4 ancho en pt
  const PAGE_H = 841.89; // A4 alto en pt
  const MARGIN_L = 44;
  const MARGIN_R = 44;
  const MARGIN_T = 46;
  const MARGIN_B = 52;
  const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R;

  // Mapeo de caracteres Unicode fuera de Latin-1 a equivalentes legibles en WinAnsi
  function normalizeTextForWinAnsi(input) {
    return String(input || "")
      .replace(/[\r\n\t]+/g, " ")
      .replace(/\u2212/g, "-")   // minus sign
      .replace(/\u2013/g, "-")   // en dash
      .replace(/\u2014/g, "-")   // em dash
      .replace(/\u2192/g, "->")  // right arrow
      .replace(/\u21D2/g, "=>")  // double arrow
      .replace(/\u2264/g, "<=")  // <=
      .replace(/\u2265/g, ">=")  // >=
      .replace(/\u2260/g, "!=")  // !=
      .replace(/\u2229/g, "n")   // intersection
      .replace(/\u222A/g, "U")   // union
      .replace(/\u221A/g, "raiz")// sqrt
      .replace(/\u03B1/g, "alfa")
      .replace(/\u03B2/g, "beta")
      .replace(/\u03B8/g, "theta")
      .replace(/\u03BC/g, "mu")
      .replace(/\u03C0/g, "pi")
      .replace(/\u0394/g, "Delta")
      .replace(/\u2026/g, "...")
      .replace(/\u201C|\u201D/g, '"')
      .replace(/\u2018|\u2019/g, "'")
      .replace(/\u00BA|\u00AA/g, function (m) { return m; })
      .replace(/\u2080/g, "0").replace(/\u2081/g, "1").replace(/\u2082/g, "2")
      .replace(/\u2083/g, "3").replace(/\u2084/g, "4").replace(/\u2085/g, "5")
      .replace(/\u2086/g, "6").replace(/\u2087/g, "7").replace(/\u2088/g, "8")
      .replace(/\u2089/g, "9")
      .replace(/\u2070/g, "^0").replace(/\u00B9/g, "^1")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  // Escapa texto como cadena literal PDF 7-bit ASCII usando escapes octales para WinAnsi (0x80-0xFF)
  function pdfStr(text) {
    const clean = normalizeTextForWinAnsi(text);
    let out = "(";
    for (let i = 0; i < clean.length; i++) {
      const code = clean.charCodeAt(i);
      if (code === 40 || code === 41 || code === 92) {
        out += "\\" + clean[i];
      } else if (code >= 32 && code <= 126) {
        out += clean[i];
      } else if (code >= 160 && code <= 255) {
        out += "\\" + code.toString(8).padStart(3, "0");
      } else {
        out += "?";
      }
    }
    out += ")";
    return out;
  }

  // Estimación de ancho de texto para Helvetica (aprox. 0.52 * fontSize por carácter)
  function estimateWidth(text, fontSize, isBold) {
    const factor = isBold ? 0.55 : 0.51;
    let w = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if ("ilI1.,:;|!' ".indexOf(ch) !== -1) w += fontSize * 0.28;
      else if ("mwMW".indexOf(ch) !== -1) w += fontSize * 0.78;
      else w += fontSize * factor;
    }
    return w;
  }

  function wrapLines(text, maxWidth, fontSize, isBold) {
    const clean = normalizeTextForWinAnsi(text);
    if (!clean) return [""];
    const words = clean.split(" ");
    const lines = [];
    let current = "";

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const candidate = current ? current + " " + word : word;
      if (estimateWidth(candidate, fontSize, isBold) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function rgb(hex) {
    const h = hex.replace("#", "");
    const r = (parseInt(h.slice(0, 2), 16) / 255).toFixed(3);
    const g = (parseInt(h.slice(2, 4), 16) / 255).toFixed(3);
    const b = (parseInt(h.slice(4, 6), 16) / 255).toFixed(3);
    return `${r} ${g} ${b}`;
  }

  // Constructor simple de páginas PDF
  function createPdfDoc() {
    const pages = [];
    let ops = [];
    let y = PAGE_H - MARGIN_T;

    function newPage() {
      if (ops.length > 0) pages.push(ops);
      ops = [];
      y = PAGE_H - MARGIN_T;
    }

    function ensureSpace(neededHeight) {
      if (y - neededHeight < MARGIN_B) {
        newPage();
      }
    }

    function rectFill(x, yBottom, w, h, hexColor) {
      ops.push(`${rgb(hexColor)} rg ${x.toFixed(2)} ${yBottom.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
    }

    function rectStroke(x, yBottom, w, h, hexColor, lineWidth) {
      ops.push(`${(lineWidth || 0.75).toFixed(2)} w ${rgb(hexColor)} RG ${x.toFixed(2)} ${yBottom.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re S`);
    }

    function hLine(x1, x2, yPos, hexColor, lineWidth) {
      ops.push(`${(lineWidth || 0.6).toFixed(2)} w ${rgb(hexColor)} RG ${x1.toFixed(2)} ${yPos.toFixed(2)} m ${x2.toFixed(2)} ${yPos.toFixed(2)} l S`);
    }

    function drawText(text, x, yPos, opts) {
      const font = (opts && opts.font) || "F1";
      const size = (opts && opts.size) || 10;
      const color = (opts && opts.color) || "#0f172a";
      ops.push(`BT /${font} ${size} Tf ${rgb(color)} rg 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm ${pdfStr(text)} Tj ET`);
    }

    function writeParagraph(text, x, maxWidth, opts) {
      const font = (opts && opts.font) || "F1";
      const size = (opts && opts.size) || 9.5;
      const lineH = (opts && opts.lineHeight) || size * 1.38;
      const color = (opts && opts.color) || "#1e293b";
      const isBold = font === "F2";
      const lines = wrapLines(text, maxWidth, size, isBold);

      for (let i = 0; i < lines.length; i++) {
        ensureSpace(lineH + 2);
        drawText(lines[i], x, y - size, { font, size, color });
        y -= lineH;
      }
      return lines.length * lineH;
    }

    function buildBytes() {
      if (ops.length > 0) pages.push(ops);

      // Añadir encabezado ligero (páginas 2+) y numeración de pie de página en todas las páginas
      const totalPages = pages.length;
      const finalStreams = pages.map((pageOps, idx) => {
        const footerOps = [];
        const pageNum = idx + 1;
        footerOps.push(`0.5 w ${rgb("#cbd5e1")} RG ${MARGIN_L} 36 m ${PAGE_W - MARGIN_R} 36 l S`);
        footerOps.push(
          `BT /F1 8 Tf ${rgb("#64748b")} rg 1 0 0 1 ${MARGIN_L} 24 Tm ${pdfStr("Universidad Privada del Valle (UNIVALLE) — Examen de Optación a Beca · Facultad de Ingeniería")} Tj ET`
        );
        footerOps.push(
          `BT /F2 8 Tf ${rgb("#005477")} rg 1 0 0 1 ${(PAGE_W - MARGIN_R - 62).toFixed(2)} 24 Tm ${pdfStr(`Página ${pageNum} de ${totalPages}`)} Tj ET`
        );
        return pageOps.concat(footerOps).join("\n");
      });

      // Construcción de objetos PDF 1.4
      // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold, 5: F3 Helvetica-Oblique
      const objects = [];
      objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

      const pageObjIds = [];
      const firstPageId = 6;
      for (let i = 0; i < totalPages; i++) {
        pageObjIds.push(firstPageId + i * 2);
      }

      objects.push(
        `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${totalPages} >>\nendobj\n`
      );
      objects.push("3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");
      objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n");
      objects.push("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>\nendobj\n");

      for (let i = 0; i < totalPages; i++) {
        const pageId = firstPageId + i * 2;
        const streamId = pageId + 1;
        const streamContent = finalStreams[i];

        objects.push(
          `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${streamId} 0 R >>\nendobj\n`
        );
        objects.push(
          `${streamId} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
        );
      }

      // Ensamblar PDF con tabla xref exacta (todo es ASCII 7-bit => length === byteLength)
      let pdf = "%PDF-1.4\n";
      const offsets = [0];
      for (let i = 0; i < objects.length; i++) {
        offsets.push(pdf.length);
        pdf += objects[i];
      }

      const xrefPos = pdf.length;
      pdf += `xref\n0 ${objects.length + 1}\n`;
      pdf += "0000000000 65535 f \n";
      for (let i = 1; i < offsets.length; i++) {
        pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
      }

      pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

      const bytes = new Uint8Array(pdf.length);
      for (let i = 0; i < pdf.length; i++) {
        bytes[i] = pdf.charCodeAt(i) & 0xff;
      }
      return bytes;
    }

    return {
      get y() { return y; },
      set y(val) { y = val; },
      newPage,
      ensureSpace,
      rectFill,
      rectStroke,
      hLine,
      drawText,
      writeParagraph,
      buildBytes
    };
  }

  function generateResultsPdfBytes(result) {
    const doc = createPdfDoc();

    // ===== PORTADA / ENCABEZADO INSTITUCIONAL =====
    doc.rectFill(0, PAGE_H - 96, PAGE_W, 96, "#003a54");
    doc.rectFill(0, PAGE_H - 102, PAGE_W, 6, "#8b1230");

    doc.drawText("UNIVERSIDAD PRIVADA DEL VALLE (UNIVALLE) — BOLIVIA", MARGIN_L, PAGE_H - 34, {
      font: "F2", size: 10, color: "#cbd5e1"
    });
    doc.drawText("EXAMEN DE OPTACIÓN A BECA — FACULTAD DE INGENIERÍA", MARGIN_L, PAGE_H - 56, {
      font: "F2", size: 15.5, color: "#ffffff"
    });
    doc.drawText("Reporte Oficial de Calificación y Desarrollo Completo de Respuestas", MARGIN_L, PAGE_H - 76, {
      font: "F3", size: 10, color: "#e0f2fe"
    });

    doc.y = PAGE_H - 122;

    // ===== BANNER DE DESCALIFICACIÓN SI APLICA =====
    if (result.disqualified) {
      doc.rectFill(MARGIN_L, doc.y - 44, CONTENT_W, 44, "#fee2e2");
      doc.rectStroke(MARGIN_L, doc.y - 44, CONTENT_W, 44, "#b91c1c", 1.2);
      doc.drawText("ESTADO: EXAMEN ANULADO — DESCALIFICACIÓN POR SEGURIDAD", MARGIN_L + 12, doc.y - 17, {
        font: "F2", size: 10, color: "#b91c1c"
      });
      doc.drawText(
        `Motivo: ${result.disqualifiedReason.slice(0, 92)}`,
        MARGIN_L + 12,
        doc.y - 33,
        { font: "F1", size: 8.5, color: "#7f1d1d" }
      );
      doc.y -= 56;
    }

    // ===== TARJETA DE DATOS DEL POSTULANTE Y CALIFICACIÓN =====
    const cardH = 114;
    const cardBottom = doc.y - cardH;
    doc.rectFill(MARGIN_L, cardBottom, CONTENT_W, cardH, "#f8fafc");
    doc.rectStroke(MARGIN_L, cardBottom, CONTENT_W, cardH, "#cbd5e1", 0.8);

    // Bloque derecho: Calificación
    const scoreBoxW = 158;
    const scoreBoxX = PAGE_W - MARGIN_R - scoreBoxW - 10;
    doc.rectFill(scoreBoxX, cardBottom + 12, scoreBoxW, cardH - 24, result.disqualified ? "#b91c1c" : "#005477");
    doc.drawText("CALIFICACIÓN FINAL", scoreBoxX + 24, cardBottom + cardH - 30, {
      font: "F2", size: 8.5, color: "#e0f2fe"
    });
    doc.drawText(`${result.officialScore} / 100 pts`, scoreBoxX + 18, cardBottom + 49, {
      font: "F2", size: 18, color: "#ffffff"
    });
    doc.drawText(
      `Correctas: ${result.correct}/${result.totalQuestions} | Err: ${result.wrong}`,
      scoreBoxX + 14,
      cardBottom + 24,
      { font: "F1", size: 8, color: "#e0f2fe" }
    );

    // Datos a la izquierda
    let infoY = doc.y - 20;
    const drawInfo = (label, val) => {
      const safeVal = String(val || "").length > 44 ? String(val).slice(0, 41) + "..." : String(val || "");
      doc.drawText(label, MARGIN_L + 14, infoY, { font: "F2", size: 8.8, color: "#475569" });
      doc.drawText(safeVal, MARGIN_L + 102, infoY, { font: "F1", size: 8.8, color: "#0f172a" });
      infoY -= 16;
    };

    drawInfo("Postulante:", result.applicantName);
    drawInfo("Cuenta Gmail:", result.gmail);
    drawInfo("Carrera:", result.career);
    drawInfo("Fecha y hora:", result.dateFormatted);
    drawInfo("Tiempo usado:", `${result.elapsedFormatted} (Límite: 2 horas)`);
    drawInfo("Seguridad:", result.disqualified ? `Descalificado (${result.strikes} alertas)` : `Verificado (${result.strikes}/3 alertas)`);

    doc.y = cardBottom - 12;

    // Dictamen de Beca
    doc.rectFill(MARGIN_L, doc.y - 24, CONTENT_W, 24, "#ebf5fa");
    doc.rectFill(MARGIN_L, doc.y - 24, 4, 24, "#8b1230");
    doc.drawText(`Resultado de Postulación: ${result.bandLabel}`, MARGIN_L + 12, doc.y - 15, {
      font: "F2", size: 9.3, color: "#003a54"
    });
    doc.y -= 38;

    // ===== DESGLOSE POR ÁREA =====
    doc.drawText("RESUMEN DE DESEMPEÑO POR ÁREA TEMÁTICA", MARGIN_L, doc.y - 10, {
      font: "F2", size: 10.5, color: "#003a54"
    });
    doc.y -= 18;

    const colW = CONTENT_W / 3;
    for (let i = 0; i < result.byCategory.length; i++) {
      const cat = result.byCategory[i];
      const row = Math.floor(i / 3);
      const col = i % 3;
      const bx = MARGIN_L + col * colW + (col > 0 ? 4 : 0);
      const bw = colW - 6;
      const by = doc.y - (row + 1) * 34 + 4;
      const pct = Math.round((cat.correct / cat.total) * 100);

      doc.rectFill(bx, by, bw, 28, "#ffffff");
      doc.rectStroke(bx, by, bw, 28, "#dbe3ec", 0.7);
      doc.drawText(cat.name, bx + 8, by + 16, { font: "F2", size: 8.5, color: "#0f172a" });
      doc.drawText(`${cat.correct}/${cat.total} (${pct}%)`, bx + 8, by + 5, {
        font: "F1", size: 8.2, color: "#475569"
      });
    }
    doc.y -= Math.ceil(result.byCategory.length / 3) * 34 + 14;

    // ===== DESARROLLO PASO A PASO DE LAS 25 PREGUNTAS =====
    doc.hLine(MARGIN_L, PAGE_W - MARGIN_R, doc.y, "#8b1230", 1.2);
    doc.y -= 16;
    doc.drawText("DESARROLLO DETALLADO DE CADA RESPUESTA (25 PREGUNTAS)", MARGIN_L, doc.y - 10, {
      font: "F2", size: 11.5, color: "#8b1230"
    });
    doc.y -= 24;

    result.details.forEach((item) => {
      const q = item.question;
      const statusText = item.isCorrect ? "CORRECTA (+4 pts)" : item.isBlank ? "SIN RESPONDER (0 pts)" : "INCORRECTA (0 pts)";
      const statusColor = item.isCorrect ? "#15803d" : item.isBlank ? "#475569" : "#b91c1c";
      const statusBg = item.isCorrect ? "#dcfce7" : item.isBlank ? "#f1f5f9" : "#fee2e2";

      // Reservar espacio mínimo para cabecera + enunciado para evitar títulos huérfanos
      doc.ensureSpace(105);

      // Barra de título de pregunta
      doc.rectFill(MARGIN_L, doc.y - 20, CONTENT_W, 20, "#f1f5f9");
      doc.rectFill(MARGIN_L, doc.y - 20, 4, 20, "#005477");
      doc.drawText(`Pregunta ${q.id} — ${q.category} (${q.topic})`, MARGIN_L + 10, doc.y - 13, {
        font: "F2", size: 9.2, color: "#0f172a"
      });

      const badgeW = 112;
      doc.rectFill(PAGE_W - MARGIN_R - badgeW - 4, doc.y - 18, badgeW, 16, statusBg);
      doc.drawText(statusText, PAGE_W - MARGIN_R - badgeW + 4, doc.y - 13, {
        font: "F2", size: 7.8, color: statusColor
      });
      doc.y -= 26;

      // Enunciado
      doc.writeParagraph(q.questionPlain, MARGIN_L + 4, CONTENT_W - 8, {
        font: "F2", size: 9.2, color: "#0f172a", lineHeight: 13
      });
      doc.y -= 4;

      // Respuesta del postulante vs Respuesta correcta
      const userAns = item.userOpt ? `${item.userOpt.key}) ${item.userOpt.plain}` : "Sin respuesta";
      const rightAns = `${item.correctOpt.key}) ${item.correctOpt.plain}`;

      doc.ensureSpace(16);
      doc.writeParagraph(`Tu respuesta: ${userAns}   |   Respuesta correcta: ${rightAns}`, MARGIN_L + 4, CONTENT_W - 8, {
        font: "F3", size: 8.8, color: statusColor, lineHeight: 12.5
      });
      doc.y -= 3;

      // Desarrollo paso a paso
      doc.ensureSpace(16);
      doc.drawText("Desarrollo paso a paso:", MARGIN_L + 4, doc.y - 9, {
        font: "F2", size: 8.6, color: "#005477"
      });
      doc.y -= 13;

      q.solutionSteps.forEach((step, idx) => {
        doc.writeParagraph(`${idx + 1}. ${step}`, MARGIN_L + 14, CONTENT_W - 20, {
          font: "F1", size: 8.6, color: "#334155", lineHeight: 12
        });
      });

      doc.y -= 10;
      doc.hLine(MARGIN_L, PAGE_W - MARGIN_R, doc.y + 4, "#e2e8f0", 0.5);
      doc.y -= 4;
    });

    // Registro de incidentes de seguridad si existieron
    if (result.incidents && result.incidents.length > 0) {
      doc.ensureSpace(50);
      doc.drawText("REGISTRO DE EVENTOS DE SEGURIDAD", MARGIN_L, doc.y - 10, {
        font: "F2", size: 10, color: "#b91c1c"
      });
      doc.y -= 18;
      result.incidents.forEach((inc) => {
        doc.writeParagraph(`- ${inc}`, MARGIN_L + 6, CONTENT_W - 12, {
          font: "F1", size: 8.5, color: "#7f1d1d", lineHeight: 12
        });
      });
    }

    return doc.buildBytes();
  }

  function downloadResultsPdf(result) {
    const bytes = generateResultsPdfBytes(result);
    const blob = new Blob([bytes], { type: "application/pdf" });
    const safeName = normalizeTextForWinAnsi(result.applicantName || "Postulante")
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
    const filename = `Desarrollo_Examen_Beca_UNIVALLE_${safeName}.pdf`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  root.ExamPdfGenerator = {
    generateResultsPdfBytes,
    downloadResultsPdf
  };
})(typeof window !== "undefined" ? window : globalThis);
