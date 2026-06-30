// ─────────────────────────────────────────────────────────────────────────────
// LeadOn · Google Apps Script completo
// Incluye: recepción de datos + dashboard automático
// Pegá este código en: script.google.com → Nuevo proyecto
// ─────────────────────────────────────────────────────────────────────────────

const SHEET_DATOS   = "📋 Registros";
const SHEET_DASH    = "📊 Dashboard";
const NAVY          = "#0F2942";
const GOLD          = "#C9A84C";
const GOLD_LIGHT    = "#F5E6B8";
const WHITE         = "#FFFFFF";
const GRAY_LIGHT    = "#F2F4F8";
const GREEN         = "#2D7A4F";
const GREEN_LIGHT   = "#D6EFE1";

// ─── 1. RECEPCIÓN DE DATOS (webhook desde la web) ────────────────────────────

function doPost(e) {
  try {
    const ss    = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = obtenerOCrearHojaDatos(ss);
    const data  = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp           || new Date().toISOString(),
      data.tipo                || "",
      data.nombre              || "",
      data.empresa_o_cargo     || "",
      data.email               || "",
      data.sector              || "",
      data.tamano              || "",
      data.problemas           || data.expertise || "",
      data.areas               || "",
      data.modalidad_o_urgencia|| "",
      data.presupuesto_o_experiencia || "",
      data.disponibilidad      || "",
      data.compensacion        || "",
    ]);

    actualizarDashboard(ss);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ─── 2. HOJA DE DATOS ────────────────────────────────────────────────────────

function obtenerOCrearHojaDatos(ss) {
  let sheet = ss.getSheetByName(SHEET_DATOS);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_DATOS);
    const headers = [
      "Fecha y hora", "Tipo", "Nombre", "Empresa / Cargo", "Email",
      "Sector", "Tamaño empresa", "Problemas / Expertise", "Áreas",
      "Modalidad / Urgencia", "Presupuesto / Experiencia",
      "Disponibilidad", "Compensación esperada"
    ];
    sheet.appendRow(headers);

    // Formato encabezado
    const hRange = sheet.getRange(1, 1, 1, headers.length);
    hRange.setBackground(NAVY).setFontColor(GOLD).setFontWeight("bold").setFontSize(11);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(2, 100);
    sheet.setColumnWidth(3, 160);
    sheet.setColumnWidth(4, 180);
    sheet.setColumnWidth(5, 200);
    for (let i = 6; i <= headers.length; i++) sheet.setColumnWidth(i, 160);
  }
  return sheet;
}

// ─── 3. DASHBOARD ────────────────────────────────────────────────────────────

function actualizarDashboard(ss) {
  let dash = ss.getSheetByName(SHEET_DASH);
  if (!dash) {
    dash = ss.insertSheet(SHEET_DASH, 0);
  }
  dash.clear();
  dash.clearFormats();

  const datos   = ss.getSheetByName(SHEET_DATOS);
  if (!datos) return;
  const valores = datos.getDataRange().getValues();
  const filas   = valores.slice(1).filter(r => r[0] !== "");

  const total     = filas.length;
  const pymes     = filas.filter(r => r[1] === "PyME").length;
  const seniors   = filas.filter(r => r[1] === "Ejecutivo Senior").length;
  const hoy       = new Date();
  const ultimos7  = filas.filter(r => {
    const fecha = new Date(r[0]);
    return (hoy - fecha) / (1000 * 60 * 60 * 24) <= 7;
  }).length;

  // Conteos por sector
  const sectores = {};
  filas.forEach(r => {
    const s = r[5] || "Sin especificar";
    sectores[s] = (sectores[s] || 0) + 1;
  });
  const topSectores = Object.entries(sectores).sort((a,b) => b[1]-a[1]).slice(0, 6);

  // Conteos por problema
  const problemas = {};
  filas.forEach(r => {
    const p = r[7] || "Sin especificar";
    p.split(",").forEach(x => {
      const k = x.trim();
      if (k) problemas[k] = (problemas[k] || 0) + 1;
    });
  });
  const topProblemas = Object.entries(problemas).sort((a,b) => b[1]-a[1]).slice(0, 6);

  // Conteos por urgencia (solo PyMEs)
  const urgencias = {};
  filas.filter(r => r[1] === "PyME").forEach(r => {
    const u = r[9] || "Sin especificar";
    urgencias[u] = (urgencias[u] || 0) + 1;
  });

  // Conteos por presupuesto (solo PyMEs)
  const presupuestos = {};
  filas.filter(r => r[1] === "PyME").forEach(r => {
    const p = r[10] || "Sin especificar";
    presupuestos[p] = (presupuestos[p] || 0) + 1;
  });

  // Registros por día (últimos 14 días)
  const porDia = {};
  for (let i = 13; i >= 0; i--) {
    const d = new Date(hoy);
    d.setDate(d.getDate() - i);
    const key = `${d.getDate()}/${d.getMonth()+1}`;
    porDia[key] = 0;
  }
  filas.forEach(r => {
    const fecha = new Date(r[0]);
    const key = `${fecha.getDate()}/${fecha.getMonth()+1}`;
    if (porDia.hasOwnProperty(key)) porDia[key]++;
  });

  // ── Anchos de columna ──
  dash.setColumnWidth(1, 28);
  for (let c = 2; c <= 14; c++) dash.setColumnWidth(c, 90);
  dash.setColumnWidth(2, 200);
  dash.setColumnWidth(8, 28);
  dash.setColumnWidth(9, 200);

  let row = 1;

  // ── TÍTULO ──
  dash.getRange(row, 1, 1, 14).merge()
    .setValue("LeadOn · Dashboard de Registros")
    .setBackground(NAVY).setFontColor(GOLD)
    .setFontWeight("bold").setFontSize(16)
    .setHorizontalAlignment("center").setVerticalAlignment("middle");
  dash.setRowHeight(row, 48);
  row++;

  dash.getRange(row, 1, 1, 14).merge()
    .setValue("Actualizado automáticamente con cada nuevo registro")
    .setBackground(NAVY).setFontColor("#6B7FA3")
    .setFontSize(10).setHorizontalAlignment("center");
  dash.setRowHeight(row, 24);
  row += 2;

  // ── KPIs ──
  const kpis = [
    { label: "Total registros", value: total, color: NAVY, bg: GRAY_LIGHT },
    { label: "PyMEs", value: pymes, color: NAVY, bg: GOLD_LIGHT },
    { label: "Ejecutivos Senior", value: seniors, color: WHITE, bg: NAVY },
    { label: "Últimos 7 días", value: ultimos7, color: WHITE, bg: GREEN },
  ];

  dash.getRange(row, 2, 1, 1).setValue("MÉTRICAS CLAVE")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  row++;

  kpis.forEach((kpi, i) => {
    const col = 2 + i * 3;
    // Valor grande
    dash.getRange(row, col, 1, 2).merge()
      .setValue(kpi.value)
      .setBackground(kpi.bg).setFontColor(kpi.color)
      .setFontWeight("bold").setFontSize(28)
      .setHorizontalAlignment("center").setVerticalAlignment("middle");
    dash.setRowHeight(row, 52);
    // Label
    dash.getRange(row+1, col, 1, 2).merge()
      .setValue(kpi.label)
      .setBackground(kpi.bg).setFontColor(kpi.color)
      .setFontSize(10).setFontWeight("bold")
      .setHorizontalAlignment("center").setVerticalAlignment("middle");
    dash.setRowHeight(row+1, 28);
  });
  row += 3;

  // ── ACTIVIDAD ÚLTIMOS 14 DÍAS ──
  row++;
  dash.getRange(row, 2, 1, 12).merge()
    .setValue("ACTIVIDAD — ÚLTIMOS 14 DÍAS")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  row++;

  const diasKeys = Object.keys(porDia);
  const diasVals = Object.values(porDia);
  const maxDia   = Math.max(...diasVals, 1);

  diasKeys.forEach((dia, i) => {
    const col = 2 + i;
    const val = diasVals[i];
    const altura = Math.round((val / maxDia) * 4) + 1;
    const bg = val > 0 ? GOLD : GRAY_LIGHT;
    dash.getRange(row, col).setValue(dia)
      .setFontSize(8).setFontColor("#6B7FA3")
      .setHorizontalAlignment("center").setBackground(WHITE);
    dash.setRowHeight(row, 18);
    for (let h = 0; h < 5; h++) {
      const r2 = row - 1 - h;
      if (r2 >= row - 5) {
        dash.getRange(row - 5 + h, col)
          .setBackground(h >= 5 - altura ? bg : GRAY_LIGHT)
          .setValue(h === 5 - altura && val > 0 ? val : "")
          .setFontSize(8).setFontColor(NAVY).setHorizontalAlignment("center");
        dash.setRowHeight(row - 5 + h, 14);
      }
    }
  });
  row += 2;

  // ── DOS COLUMNAS: SECTORES + PROBLEMAS ──
  row += 2;
  dash.getRange(row, 2).setValue("TOP SECTORES")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  dash.getRange(row, 9).setValue("PROBLEMAS MÁS FRECUENTES")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  row++;

  const maxSector   = topSectores.length   > 0 ? topSectores[0][1]   : 1;
  const maxProblema = topProblemas.length  > 0 ? topProblemas[0][1]  : 1;

  for (let i = 0; i < 6; i++) {
    // Sectores
    if (topSectores[i]) {
      const [nombre, count] = topSectores[i];
      const pct = Math.round((count / total) * 100);
      const barW = Math.round((count / maxSector) * 5);
      dash.getRange(row, 2).setValue(nombre).setFontSize(10).setFontColor(NAVY).setFontWeight("bold");
      for (let b = 0; b < 5; b++) {
        dash.getRange(row, 3 + b)
          .setBackground(b < barW ? GOLD : GRAY_LIGHT)
          .setValue("").setBorder(false, false, false, false, false, false);
        dash.setColumnWidth(3 + b, 16);
      }
      dash.getRange(row, 8).setValue(`${count} (${pct}%)`).setFontSize(10).setFontColor("#6B7FA3");
    }

    // Problemas
    if (topProblemas[i]) {
      const [nombre, count] = topProblemas[i];
      const pct = Math.round((count / filas.length) * 100);
      const barW = Math.round((count / maxProblema) * 5);
      dash.getRange(row, 9).setValue(nombre).setFontSize(10).setFontColor(NAVY).setFontWeight("bold");
      for (let b = 0; b < 5; b++) {
        dash.getRange(row, 10 + b)
          .setBackground(b < barW ? NAVY : GRAY_LIGHT)
          .setValue("").setBorder(false, false, false, false, false, false);
        dash.setColumnWidth(10 + b, 16);
      }
      dash.getRange(row, 15).setValue(`${count} (${pct}%)`).setFontSize(10).setFontColor("#6B7FA3");
    }
    dash.setRowHeight(row, 22);
    row++;
  }

  row += 2;

  // ── URGENCIA Y PRESUPUESTO (solo PyMEs) ──
  dash.getRange(row, 2).setValue("URGENCIA · PyMEs")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  dash.getRange(row, 9).setValue("PRESUPUESTO MENSUAL · PyMEs")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  row++;

  const urgArr  = Object.entries(urgencias).sort((a,b) => b[1]-a[1]);
  const presArr = Object.entries(presupuestos).sort((a,b) => b[1]-a[1]);
  const maxUr   = urgArr.length  > 0 ? urgArr[0][1]  : 1;
  const maxPr   = presArr.length > 0 ? presArr[0][1] : 1;

  const maxRows = Math.max(urgArr.length, presArr.length, 1);
  for (let i = 0; i < maxRows; i++) {
    if (urgArr[i]) {
      const [nombre, count] = urgArr[i];
      const barW = Math.round((count / maxUr) * 5);
      dash.getRange(row, 2).setValue(nombre).setFontSize(10).setFontColor(NAVY).setFontWeight("bold");
      for (let b = 0; b < 5; b++) {
        dash.getRange(row, 3 + b).setBackground(b < barW ? GREEN : GRAY_LIGHT).setValue("");
        dash.setColumnWidth(3 + b, 16);
      }
      dash.getRange(row, 8).setValue(count).setFontSize(10).setFontColor("#6B7FA3");
    }
    if (presArr[i]) {
      const [nombre, count] = presArr[i];
      const barW = Math.round((count / maxPr) * 5);
      dash.getRange(row, 9).setValue(nombre).setFontSize(10).setFontColor(NAVY).setFontWeight("bold");
      for (let b = 0; b < 5; b++) {
        dash.getRange(row, 10 + b).setBackground(b < barW ? GOLD : GRAY_LIGHT).setValue("");
        dash.setColumnWidth(10 + b, 16);
      }
      dash.getRange(row, 15).setValue(count).setFontSize(10).setFontColor("#6B7FA3");
    }
    dash.setRowHeight(row, 22);
    row++;
  }

  row += 2;

  // ── ÚLTIMOS 5 REGISTROS ──
  dash.getRange(row, 2, 1, 12).merge()
    .setValue("ÚLTIMOS REGISTROS")
    .setFontWeight("bold").setFontSize(10).setFontColor("#6B7FA3");
  row++;

  const colsHeader = ["Fecha", "Tipo", "Nombre", "Empresa / Cargo", "Email", "Problema / Expertise", "Urgencia / Modalidad"];
  const colsIdx    = [0, 1, 2, 3, 4, 7, 9];
  const colWidths  = [120, 100, 140, 160, 180, 180, 160];

  colsHeader.forEach((h, i) => {
    dash.getRange(row, 2 + i).setValue(h)
      .setBackground(NAVY).setFontColor(GOLD)
      .setFontWeight("bold").setFontSize(10)
      .setHorizontalAlignment("left");
    dash.setColumnWidth(2 + i, colWidths[i]);
  });
  dash.setRowHeight(row, 26);
  row++;

  const ultimos = filas.slice(-5).reverse();
  ultimos.forEach((fila, i) => {
    const bg = i % 2 === 0 ? WHITE : GRAY_LIGHT;
    colsIdx.forEach((ci, j) => {
      let val = fila[ci] || "";
      if (ci === 0 && val) {
        try { val = new Date(val).toLocaleString("es-AR", { day:"2-digit", month:"2-digit", year:"2-digit", hour:"2-digit", minute:"2-digit" }); } catch(e) {}
      }
      dash.getRange(row, 2 + j).setValue(val)
        .setBackground(bg).setFontSize(10).setFontColor(NAVY)
        .setHorizontalAlignment("left").setVerticalAlignment("middle");
    });
    dash.setRowHeight(row, 22);
    row++;
  });

  if (ultimos.length === 0) {
    dash.getRange(row, 2, 1, 7).merge()
      .setValue("Aún no hay registros. Compartí la web para empezar a capturar datos.")
      .setBackground(GRAY_LIGHT).setFontColor("#6B7FA3")
      .setFontSize(10).setHorizontalAlignment("center").setItalic(true);
    dash.setRowHeight(row, 32);
  }

  // ── Ocultar líneas de grilla en dashboard ──
  SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(dash);
}

// ─── 4. TEST MANUAL ──────────────────────────────────────────────────────────

function testManual() {
  const fakeEvent = {
    postData: {
      contents: JSON.stringify({
        timestamp: new Date().toISOString(),
        tipo: "PyME",
        nombre: "Martín García",
        empresa_o_cargo: "TechSolutions S.A.",
        email: "martin@techsolutions.com",
        sector: "Tecnología",
        tamano: "11–50",
        problemas: "Caída de ventas, Organización interna",
        areas: "Ventas, Operaciones",
        modalidad_o_urgencia: "Lo necesito esta semana",
        presupuesto_o_experiencia: "200–500",
        disponibilidad: "",
        compensacion: "",
      })
    }
  };
  doPost(fakeEvent);
  SpreadsheetApp.getUi().alert("✅ Registro de prueba agregado. Revisá las hojas.");
}

function testManualSenior() {
  const fakeEvent = {
    postData: {
      contents: JSON.stringify({
        timestamp: new Date().toISOString(),
        tipo: "Ejecutivo Senior",
        nombre: "Carlos Méndez",
        empresa_o_cargo: "Ex CFO · Grupo Techint",
        email: "carlos.mendez@gmail.com",
        sector: "Por proyecto",
        tamano: "5–10 hs",
        expertise: "Finanzas, Estrategia",
        areas: "Finanzas",
        modalidad_o_urgencia: "Asesoría puntual",
        presupuesto_o_experiencia: "Más de 40 años",
        disponibilidad: "5–10 hs",
        compensacion: "Por hora",
      })
    }
  };
  doPost(fakeEvent);
  SpreadsheetApp.getUi().alert("✅ Ejecutivo de prueba agregado. Revisá las hojas.");
}

// ─── 5. MENÚ PERSONALIZADO ───────────────────────────────────────────────────

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("⚡ LeadOn")
    .addItem("Actualizar dashboard", "actualizarDashboardManual")
    .addSeparator()
    .addItem("Agregar PyME de prueba", "testManual")
    .addItem("Agregar ejecutivo de prueba", "testManualSenior")
    .toMenu();
}

function actualizarDashboardManual() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  obtenerOCrearHojaDatos(ss);
  actualizarDashboard(ss);
  SpreadsheetApp.getUi().alert("✅ Dashboard actualizado.");
}
