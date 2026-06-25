import type { SourceType } from "../types";
import { useLanguage } from "../i18n/useLanguage";

interface DataSourceBadgeProps {
  sourceType: SourceType;
}

const config: Record<SourceType, { zh: string; ja: string; className: string }> = {
  actual: { zh: "实际数据", ja: "実データ", className: "badge-actual" },
  estimated: { zh: "估算数据", ja: "推計データ", className: "badge-estimated" },
  mock: { zh: "mock", ja: "mock", className: "badge-mock" },
};

export function DataSourceBadge({ sourceType }: DataSourceBadgeProps) {
  const { language } = useLanguage();
  const c = config[sourceType] ?? { zh: sourceType, ja: sourceType, className: "" };
  return <span className={`badge ${c.className}`}>{language === "ja" ? c.ja : c.zh}</span>;
}

interface DataSourceNoticeProps {
  sourceType: SourceType;
}

const descriptionMap: Record<SourceType, { zh: string; ja: string }> = {
  mock: {
    zh: "当前版本使用 mock 数据，仅用于验证交互和计算口径。请勿将结果视为真实统计结论。",
    ja: "現在版は mock データを使った動作確認用。統計的な結論として扱わないで。",
  },
  estimated: {
    zh: "当前结果包含估算数据，适合观察趋势，不适合作为精确统计结论。",
    ja: "現在の結果には推計データが含まれる。傾向を見る用途で、厳密な統計結果ではない。",
  },
  actual: {
    zh: "当前结果基于已接入的数据源计算，仍需注意统计口径差异。",
    ja: "接続済みデータに基づく計算。ただし統計口径の違いには注意が必要。",
  },
};

export function DataSourceNotice({ sourceType }: DataSourceNoticeProps) {
  const { language } = useLanguage();
  return (
    <div className="panel data-notice">
      <p>
        <strong>{language === "ja" ? "データ状態：" : "数据状态："}</strong>
        <DataSourceBadge sourceType={sourceType} />
      </p>
      <p className="muted">{descriptionMap[sourceType][language]}</p>
    </div>
  );
}
