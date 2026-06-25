import { Link } from "react-router-dom";
import { ErrorPanel } from "../components/ErrorPanel";
import { ScenarioSummary } from "../components/ScenarioSummary";
import { DeltaBlock } from "../components/DeltaBlock";
import { DataSourceNotice } from "../components/DataSourceBadge";
import { TaxBreakdown } from "../components/TaxBreakdown";
import { useScenarioStore } from "../store/useScenarioStore";
import { calculateTokyoResult } from "../lib/calc";
import { formatCny, formatJpy } from "../lib/format";
import { formatFxDirection } from "../lib/fxText";
import { FactorIndexChart } from "../components/FactorIndexChart";
import { TokyoYearlyIndexChart } from "../components/TokyoYearlyIndexChart";
import {
  buildTokyoFactorIndexData,
  buildTokyoYearlyIndexData,
} from "../lib/chartData";
import { useLanguage } from "../i18n/useLanguage";
import { PrintPdfButton, PrintPdfMeta } from "../components/PrintPdfButton";

export function TokyoResultPage() {
  const { scenario } = useScenarioStore();
  const { language } = useLanguage();
  const isJa = language === "ja";

  try {
    const result = calculateTokyoResult(scenario);

    return (
      <main className="page">
        <h1>{isJa ? "結果" : "东京工资变化结果"}</h1>

        <ScenarioSummary scenario={scenario} tokyoResult={result} />

        <section className="panel salary-detail-panel">
          <h2>{isJa ? "手取り月給の内訳" : "到手月薪明细"}</h2>
          <p className="muted">
            {isJa
              ? "ここでは月給だけを表示。実質給料は開始年の購買力を基準にする。"
              : "这里只展示月薪；所有实际工资均以开始年份购买力为基准。"}
          </p>

          <div className="salary-detail-grid">
            <div className="salary-detail-column">
              <DeltaBlock
                label={isJa ? "円の手取り名目給料" : "日元到手名义工资"}
                startValue={result.startSalaryJpy.monthly}
                endValue={result.nominalEndSalaryJpy.monthly}
                formatter={formatJpy}
              />

              <DeltaBlock
                label={isJa ? "東京物価で見た実質給料" : "考虑东京物价的实际工资"}
                startValue={result.startSalaryJpy.monthly}
                endValue={result.tokyoRealEndSalaryJpy.monthly}
                formatter={formatJpy}
              />
            </div>

            <div className="salary-detail-column">
              <DeltaBlock
                label={isJa ? "人民元換算の手取り名目給料" : "人民币到手名义工资"}
                startValue={result.startSalaryCnyByStartFx.monthly}
                endValue={result.endSalaryCnyByEndFx.monthly}
                formatter={formatCny}
              />

              <DeltaBlock
                label={isJa ? "北京物価で見た人民元実質給料" : "考虑北京物价折人民币实际工资"}
                startValue={result.startSalaryCnyByStartFx.monthly}
                endValue={result.beijingPurchasingPowerEndCny.monthly}
                formatter={formatCny}
              />
            </div>
          </div>
        </section>

        <details className="panel collapsible-panel">
          <summary>{isJa ? "税費推計の詳細" : "税费估算详情"}</summary>
          <p className="muted">
            {isJa
              ? "税費は税前月給を手取り月給に変えるための推計値。正確な給与明細や申告結果ではない。"
              : "税费为估算值，用于把税前月薪转换为到手月薪；不等同于精确工资单或报税结果。"}
          </p>
          <div className="tax-grid">
            <TaxBreakdown
              title={isJa ? `${scenario.startYear} 年 東京の税費` : `${scenario.startYear} 年东京税费`}
              estimate={result.startTax}
            />
            <TaxBreakdown
              title={isJa ? `${scenario.endYear} 年 東京の税費` : `${scenario.endYear} 年东京税费`}
              estimate={result.endTax}
            />
          </div>
        </details>

        <TokyoYearlyIndexChart
          title={isJa ? "手取り給料の見え方" : "到手工资观察口径"}
          description={
            isJa
              ? "同じ手取り給料を、円の名目額・人民元換算・東京物価・北京物価の4つで見た指数。開始年を100として、上に行くほど給料の価値が強く見える。"
              : "这张图把同一份税后到手工资，分别按日元名义、人民币名义、东京物价和北京物价观察。起始年设为 100，数值越高代表相对起始年越强。"
          }
          data={buildTokyoYearlyIndexData(scenario, result)}
        />

        <FactorIndexChart
          title={isJa ? "給料価値に効く実際の要因" : "影响工资价值的实际因素"}
          description={
            isJa
              ? "この図はユーザー設定の昇給ではなく、東京の平均給料・税後推計・為替・物価の動きを並べたもの。どの要因が給料価値を押し上げたか、逆に削ったかを見るための参考線。"
              : "这张图不是按你的手动涨薪计算，而是展示东京平均工资、估算税后、汇率和物价保留购买力的变化。它用来解释哪些实际因素在推高或拖累工资价值。"
          }
          data={buildTokyoFactorIndexData(scenario)}
        />

        <details className="panel collapsible-panel">
          <summary>{isJa ? "計算根拠の詳細" : "计算依据详情"}</summary>
          <div className="factor-grid">
            <div className="factor-item">
              <h4>{isJa ? "ユーザー設定の昇給" : "用户设定涨薪"}</h4>
              <div className="factor-row">
                <span className="factor-label">{isJa ? "年昇給" : "年涨薪"}</span>
                <span className="factor-value">
                  {(scenario.annualRaiseRate ?? 0).toFixed(1)}%
                </span>
              </div>
              <div className="factor-row">
                <span className="factor-label">{isJa ? "税前月給" : "税前月薪"}</span>
                <span className="factor-value">
                  {formatJpy(result.startGrossSalaryJpy.monthly)} → {formatJpy(result.nominalEndGrossSalaryJpy.monthly)}
                </span>
              </div>
              <div className="factor-row">
                <span className="factor-label">{isJa ? "期間の給料倍率" : "期间工资倍率"}</span>
                <span className="factor-value">
                  {result.tokyoIndustryWageMultiplier.toFixed(2)} {isJa ? "倍" : "倍"}
                </span>
              </div>
            </div>

            <div className="factor-item">
              <h4>JPY→CNY {isJa ? "年度為替" : "年度汇率"}</h4>
              <div className="factor-row">
                <span className="factor-label">{scenario.startYear} {isJa ? "年" : "年"}</span>
                <span className="factor-value">
                  1 {isJa ? "円" : "日元"} = {result.startFx.toFixed(4)} {isJa ? "人民元" : "元"}
                </span>
              </div>
              <div className="factor-row">
                <span className="factor-label">{scenario.endYear} {isJa ? "年" : "年"}</span>
                <span className="factor-value">
                  1 {isJa ? "円" : "日元"} = {result.endFx.toFixed(4)} {isJa ? "人民元" : "元"}
                </span>
              </div>
              <div className="factor-row">
                <span className="factor-label">{isJa ? "為替変化" : "汇率变化"}</span>
                <span className="factor-value">
                  {formatFxDirection(result.fxChangePercent)}
                </span>
              </div>
            </div>

            <div className="factor-item">
              <h4>CPI</h4>
              <div className="factor-row">
                <span className="factor-label">{isJa ? "東京" : "东京"}</span>
                <span className="factor-value">
                  {result.tokyoStartCpi} → {result.tokyoEndCpi}，{isJa ? "物価倍率" : "物价倍率"}{" "}
                  {result.tokyoCpiMultiplier.toFixed(2)}
                </span>
              </div>
              <div className="factor-row">
                <span className="factor-label">{isJa ? "北京" : "北京"}</span>
                <span className="factor-value">
                  {result.beijingStartCpi} → {result.beijingEndCpi}，{isJa ? "物価倍率" : "物价倍率"}{" "}
                  {result.beijingCpiMultiplier.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </details>

        <DataSourceNotice sourceType="estimated" />

        <PrintPdfMeta />

        <div className="actions result-actions no-print">
          <Link to="/" className="button secondary">
            {isJa ? "ホームへ戻る" : "返回主页"}
          </Link>
          <PrintPdfButton />
        </div>
      </main>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "未知错误";
    return (
      <main className="page">
        <ErrorPanel message={message} />
        <Link to="/" className="button">
          {isJa ? "ホームへ戻る" : "返回主页"}
        </Link>
      </main>
    );
  }
}
