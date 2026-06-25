import { useLanguage } from "../i18n/useLanguage";

const VERSION = "v0.9.5";

export function PrintPdfMeta() {
  const { language } = useLanguage();
  const isJa = language === "ja";

  return (
    <div className="print-meta print-only">
      <strong>YenyasuFeeling {VERSION}</strong>
      <span>
        {isJa
          ? "免責：現在版は平均給料、年度為替、CPI、簡易税費推計を使ったトレンド確認用。正確な給与明細や税務結果ではない。"
          : "免责声明：当前版本使用平均工资、年度汇率、CPI 和简化税费估算，适合观察趋势，不代表精确工资单或税务结果。"}
      </span>
    </div>
  );
}

export function PrintPdfButton() {
  const { language } = useLanguage();
  const isJa = language === "ja";

  return (
    <button
      type="button"
      className="button pdf-download-button no-print"
      onClick={() => window.print()}
      aria-label={isJa ? "現在のページをPDFとして保存" : "保存当前页为 PDF"}
    >
      {isJa ? "PDF保存" : "下载PDF"}
    </button>
  );
}
