import { Link, useNavigate } from "react-router-dom";
import { tokyoWages } from "../data/tokyoWages";
import { getFxRate } from "../lib/calc";
import { useScenarioStore } from "../store/useScenarioStore";
import { formatCny, formatJpy, formatPercent } from "../lib/format";
import { getAvailableYears, hasCompleteDataForScenario } from "../lib/dataAvailability";
import { useLanguage } from "../i18n/useLanguage";
import type { WageRecord } from "../types";

const availableYears = getAvailableYears();
const raiseRateOptions = Array.from({ length: 25 }, (_, index) => -2 + index * 0.5);

function findAverageWage(records: WageRecord[], year: number): WageRecord | undefined {
  return records.find((r) => r.year === year && r.industry === "all");
}

function calculateAverageAnnualRaise(startWage?: WageRecord, endWage?: WageRecord) {
  if (!startWage || !endWage || endWage.year <= startWage.year) {
    return null;
  }

  return (endWage.monthlyWage / startWage.monthlyWage) **
    (1 / (endWage.year - startWage.year)) -
    1;
}

export function SelectPage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isJa = language === "ja";
  const { scenario, setScenario } = useScenarioStore();

  const tokyoStartWage = findAverageWage(tokyoWages, scenario.startYear);
  const tokyoEndWage = findAverageWage(tokyoWages, scenario.endYear);
  const startFx = getFxRate(scenario.startYear);
  const tokyoStartWageCny = tokyoStartWage
    ? tokyoStartWage.monthlyWage * startFx
    : 0;
  const averageAnnualRaise = calculateAverageAnnualRaise(tokyoStartWage, tokyoEndWage);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (scenario.endYear <= scenario.startYear) {
      alert(isJa ? "終了年は開始年より後にして" : "结束年份必须大于起始年份");
      return;
    }

    if (scenario.startMonthlySalary === null || scenario.startMonthlySalary <= 0) {
      alert(isJa ? "0 より大きい税前月給を入力して" : "请输入大于 0 的税前月薪");
      return;
    }

    if (scenario.annualRaiseRate === null) {
      alert(isJa ? "年ごとの昇給率を選んで" : "请选择年涨薪");
      return;
    }

    if (!hasCompleteDataForScenario(scenario.startYear, scenario.endYear)) {
      alert(isJa ? "この年の組み合わせはデータが足りない" : "当前年份组合缺少完整数据，请重新选择。");
      return;
    }

    setScenario({ startSalaryCurrency: "JPY", industry: "all" });
    navigate("/result/tokyo");
  }

  return (
    <main className="page">
      <h1>{isJa ? "条件を入力" : "选择你的穿越条件"}</h1>

      <form onSubmit={handleSubmit} className="form">
        <label>
          {isJa ? "開始年" : "起始年份"}
          <select
            value={scenario.startYear}
            onChange={(e) =>
              setScenario({ startYear: Number(e.target.value), industry: "all" })
            }
          >
            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>

        <label>
          {isJa ? "終了年" : "结束年份"}
          <select
            value={scenario.endYear}
            onChange={(e) => setScenario({ endYear: Number(e.target.value), industry: "all" })}
          >
            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>

        <label>
          {isJa ? "開始年の税前月給（円）" : "起始税前月薪，单位：日元"}
          <input
            type="number"
            min="1"
            value={scenario.startMonthlySalary ?? ""}
            placeholder={isJa ? "例：300000" : "例如：300000"}
            required
            onChange={(e) =>
              setScenario({
                startMonthlySalary: e.target.value === "" ? null : Number(e.target.value),
                startSalaryCurrency: "JPY",
                industry: "all",
              })
            }
          />
        </label>

        <label>
          {isJa ? "年ごとの昇給率" : "年涨薪"}
          <select
            value={scenario.annualRaiseRate ?? ""}
            required
            onChange={(e) =>
              setScenario({
                annualRaiseRate: e.target.value === "" ? null : Number(e.target.value),
              })
            }
          >
            <option value="" disabled>
              {isJa ? "選択して" : "请选择"}
            </option>
            {raiseRateOptions.map((rate) => (
              <option key={rate} value={rate}>
                {rate.toFixed(1)}%
              </option>
            ))}
          </select>
        </label>

        {tokyoStartWage && (
          <div className="wage-preview">
            <p>
              <strong>{isJa ? "その年の東京税前平均月給：" : "该年东京税前平均月薪："}</strong>
              {formatJpy(tokyoStartWage.monthlyWage)} / {isJa ? `${scenario.startYear} 年の為替で約：` : `按 ${scenario.startYear} 年汇率约合：`}
              {formatCny(tokyoStartWageCny)}
            </p>
            {averageAnnualRaise !== null && (
              <p>
                <strong>{isJa ? "選択期間の東京平均年昇給率：" : "所选期间东京平均年涨薪："}</strong>
                {formatPercent(averageAnnualRaise)}
              </p>
            )}
            <p className="muted">
              {isJa
                ? "結果は手入力した昇給率で計算。東京平均年昇給率は参考値。"
                : "结果页将按你手动选择的年涨薪计算；东京平均年涨薪仅作为参考。"}
            </p>
          </div>
        )}

        <div className="actions">
          <Link to="/" className="button secondary">
            {isJa ? "ホームへ戻る" : "返回主页"}
          </Link>
          <button type="submit" className="button">
            {isJa ? "結果を見る" : "查看结果"}
          </button>
        </div>
      </form>
    </main>
  );
}
