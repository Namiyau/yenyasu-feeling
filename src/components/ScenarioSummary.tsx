import type { TokyoResult, UserScenario } from "../types";
import { calculateTokyoResult } from "../lib/calc";
import { formatCny, formatJpy } from "../lib/format";
import { useLanguage } from "../i18n/useLanguage";

interface ScenarioSummaryProps {
  scenario: UserScenario;
  tokyoResult?: TokyoResult;
}

export function ScenarioSummary({
  scenario,
  tokyoResult,
}: ScenarioSummaryProps) {
  const { language } = useLanguage();
  const isJa = language === "ja";
  const result = tokyoResult ?? calculateTokyoResult(scenario);

  const startNetCny = result.startSalaryJpy.monthly * result.startFx;
  const endNetCny = result.nominalEndSalaryJpy.monthly * result.endFx;

  return (
    <section className="panel scenario-summary">
      <div className="scenario-summary-header">
        <div>
          <h2>{isJa ? "今回の設定" : "本次穿越设定"}</h2>
          <p className="scenario-industry">
            {isJa
              ? `給料口径：年昇給 ${(scenario.annualRaiseRate ?? 0).toFixed(1)}%`
              : `工资口径：年涨薪 ${(scenario.annualRaiseRate ?? 0).toFixed(1)}%`}
          </p>
        </div>
        <span className="scenario-tag">v0.9.6</span>
      </div>

      <div className="scenario-grid two-column">
        <div>
          <h3>{isJa ? "開始時点" : "开始时间"}</h3>
          <p>{isJa ? "年" : "时间"}：{scenario.startYear} {isJa ? "年" : "年"}</p>
          <p>{isJa ? "為替" : "汇率"}：1 {isJa ? "円" : "日元"} = {result.startFx.toFixed(4)} {isJa ? "人民元" : "元"}</p>
          <p>{isJa ? "税前月給" : "税前月薪"}：{formatJpy(result.startGrossSalaryJpy.monthly)}</p>
          <p>{isJa ? "手取り" : "税后到手"}：{formatJpy(result.startSalaryJpy.monthly)}</p>
          <p>{isJa ? "人民元換算" : "等价人民币"}：{formatCny(startNetCny)}</p>
        </div>

        <div>
          <h3>{isJa ? "終了時点" : "结束时间"}</h3>
          <p>{isJa ? "年" : "时间"}：{scenario.endYear} {isJa ? "年" : "年"}</p>
          <p>{isJa ? "為替" : "汇率"}：1 {isJa ? "円" : "日元"} = {result.endFx.toFixed(4)} {isJa ? "人民元" : "元"}</p>
          <p>{isJa ? "税前月給" : "税前月薪"}：{formatJpy(result.nominalEndGrossSalaryJpy.monthly)}</p>
          <p>{isJa ? "手取り" : "税后到手"}：{formatJpy(result.nominalEndSalaryJpy.monthly)}</p>
          <p>{isJa ? "人民元換算" : "等价人民币"}：{formatCny(endNetCny)}</p>
        </div>
      </div>

      <div className="scenario-note">
        <strong>{isJa ? "計算口径：" : "计算口径："}</strong>
        <ol>
          <li>{isJa ? "税費には所得税、保険など、給料から引かれる額を含む。" : "税费包括所得税、保险等从工资中扣除值。"}</li>
          <li>{isJa ? "以後の為替・物価計算はすべて手取り月給を使う。" : "后续汇率与物价计算均使用税后到手月薪。"}</li>
        </ol>
      </div>
    </section>
  );
}
