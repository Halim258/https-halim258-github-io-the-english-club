import jsPDF from "jspdf";

export type LevelCertificateData = {
  studentName: string;
  levelCode: string; // e.g. "A1"
  levelName: string; // e.g. "Beginner"
  websiteScore: number;
  teacherScore: number;
  date: string;
  certificateNo: string;
};

const NAVY: [number, number, number] = [23, 50, 77];
const RED: [number, number, number] = [180, 35, 50];
const SAND: [number, number, number] = [214, 205, 189];

export function generateLevelCertificate(d: LevelCertificateData) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();
  const c = w / 2;

  doc.setFillColor(247, 245, 239);
  doc.rect(0, 0, w, h, "F");
  doc.setDrawColor(...NAVY); doc.setLineWidth(2.2); doc.rect(9, 9, w - 18, h - 18);
  doc.setDrawColor(...SAND); doc.setLineWidth(0.6); doc.rect(14, 14, w - 28, h - 28);
  doc.setFillColor(...RED); doc.rect(14, 14, w - 28, 3, "F");
  // Corner ornaments
  doc.setFillColor(...NAVY);
  doc.setDrawColor(...NAVY); doc.setLineWidth(1);
  ([[20, 22, 1, 1], [w - 20, 22, -1, 1], [20, h - 20, 1, -1], [w - 20, h - 20, -1, -1]] as const).forEach(([x, y, dx, dy]) => {
    doc.line(x, y, x + 10 * dx, y); doc.line(x, y, x, y + 10 * dy);
  });
  // Faint watermark level
  doc.setTextColor(236, 231, 220); doc.setFont("times", "bold"); doc.setFontSize(190);
  doc.text(d.levelCode, c, 150, { align: "center" });

  doc.setFont("times", "bold"); doc.setTextColor(...NAVY); doc.setFontSize(13);
  doc.text("THE ENGLISH CLUB  ·  ALEXANDRIA", c, 32, { align: "center", charSpace: 1.2 });

  doc.setFont("times", "bold"); doc.setFontSize(34);
  doc.text("Certificate of Achievement", c, 52, { align: "center" });
  doc.setDrawColor(...RED); doc.setLineWidth(0.7); doc.line(c - 45, 57, c + 45, 57);

  doc.setFont("helvetica", "normal"); doc.setTextColor(90, 90, 90); doc.setFontSize(12);
  doc.text("This is to certify that", c, 72, { align: "center" });

  doc.setFont("times", "bolditalic"); doc.setTextColor(...RED); doc.setFontSize(30);
  doc.text(d.studentName || "Student", c, 88, { align: "center" });

  doc.setFont("helvetica", "normal"); doc.setTextColor(90, 90, 90); doc.setFontSize(12);
  doc.text("has successfully completed and passed the final examination of", c, 101, { align: "center" });

  doc.setFillColor(...NAVY); doc.rect(c - 55, 108, 110, 20, "F");
  doc.setFont("times", "bold"); doc.setTextColor(255, 255, 255); doc.setFontSize(18);
  doc.text(`Level ${d.levelCode} — ${d.levelName}`, c, 121, { align: "center" });

  doc.setFont("helvetica", "normal"); doc.setTextColor(90, 90, 90); doc.setFontSize(9.5);
  doc.text("Common European Framework of Reference for Languages (CEFR)", c, 135, { align: "center" });

  // Score boxes
  const boxes = [
    ["Written exam (online)", `${d.websiteScore}%`],
    ["Oral exam (teacher)", `${d.teacherScore}%`],
    ["Pass mark", "60%"],
  ];
  const bw = 52, gap = 8, startX = c - (bw * 3 + gap * 2) / 2;
  boxes.forEach(([label, val], i) => {
    const x = startX + i * (bw + gap);
    doc.setDrawColor(...SAND); doc.setLineWidth(0.5); doc.rect(x, 142, bw, 20);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(110, 110, 110);
    doc.text(label.toUpperCase(), x + bw / 2, 148, { align: "center" });
    doc.setFont("times", "bold"); doc.setFontSize(15); doc.setTextColor(...NAVY);
    doc.text(val, x + bw / 2, 157.5, { align: "center" });
  });

  // Seal
  const sx = w - 52, sy = 158;
  doc.setFillColor(...RED); doc.circle(sx, sy, 15, "F");
  doc.setDrawColor(255, 255, 255); doc.setLineWidth(0.5); doc.circle(sx, sy, 12.5, "S");
  doc.setTextColor(255, 255, 255); doc.setFont("times", "bold"); doc.setFontSize(13);
  doc.text(d.levelCode, sx, sy + 1, { align: "center" });
  doc.setFontSize(5.5); doc.setFont("helvetica", "bold");
  doc.text("CERTIFIED", sx, sy - 5, { align: "center", charSpace: 0.6 });
  doc.text("EST. 2019", sx, sy + 6.5, { align: "center", charSpace: 0.6 });

  // Footer
  doc.setDrawColor(...NAVY); doc.setLineWidth(0.4);
  doc.line(40, 182, 100, 182); doc.line(w - 100, 182, w - 40, 182);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(90, 90, 90);
  doc.text(`Date: ${d.date}`, 70, 188, { align: "center" });
  doc.text("Academic Director", w - 70, 188, { align: "center" });
  doc.setFontSize(8);
  doc.text(`Certificate No. ${d.certificateNo}`, c, 192, { align: "center" });

  doc.setProperties({ title: `${d.levelCode} Certificate — ${d.studentName}` });
  doc.save(`English-Club-${d.levelCode}-Certificate.pdf`);
}
