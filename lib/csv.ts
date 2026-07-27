/**
 * RFC 4180 CSV builder with UTF-8 BOM for Excel compatibility.
 */
export function buildCsv(headers: string[], rows: unknown[][]): string {
  const escapeCell = (cell: unknown) => {
    if (cell === null || cell === undefined) return '""';
    const value = String(cell).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    return `"${value.replace(/"/g, '""')}"`;
  };

  const lines = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ];

  return `\uFEFF${lines.join("\r\n")}`;
}

export function formatCsvDate(date: Date | null | undefined) {
  if (!date) return "";
  return date.toISOString().replace("T", " ").slice(0, 19);
}

export function formatCsvMoney(amount: number | null | undefined) {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "";
  return amount.toFixed(2);
}

/** Preserves leading zeros and + prefixes when Excel opens the CSV. */
export function formatCsvTextForExcel(value: string | null | undefined) {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^0\d+$/.test(trimmed) || trimmed.startsWith("+") || /^\d{4}$/.test(trimmed)) {
    return `\t${trimmed}`;
  }
  return trimmed;
}
