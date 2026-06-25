import { useLanguage } from "../i18n/useLanguage";

interface ErrorPanelProps {
  message: string;
}

export function ErrorPanel({ message }: ErrorPanelProps) {
  const { language } = useLanguage();
  return (
    <div className="error-panel">
      <h2>{language === "ja" ? "結果を計算できない" : "无法计算结果"}</h2>
      <p>{message}</p>
    </div>
  );
}
