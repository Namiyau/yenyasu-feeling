import type { TaxEstimate } from "../types";
import { formatCny, formatJpy, formatPercent } from "../lib/format";
import { useLanguage } from "../i18n/useLanguage";

interface TaxBreakdownProps {
  title: string;
  estimate: TaxEstimate;
}

export function TaxBreakdown({ title, estimate }: TaxBreakdownProps) {
  const { language } = useLanguage();
  const isJa = language === "ja";
  const formatter = estimate.currency === "JPY" ? formatJpy : formatCny;

  return (
    <section className="tax-breakdown">
      <h3>{title}</h3>
      <div className="tax-row">
        <span>{isJa ? "税前月給" : "税前月薪"}</span>
        <strong>{formatter(estimate.gross.monthly)}</strong>
      </div>
      <div className="tax-row">
        <span>{isJa ? "年金" : "养老 / 年金"}</span>
        <strong>{formatter(estimate.pension.monthly)}</strong>
      </div>
      <div className="tax-row">
        <span>{isJa ? "健康保険" : "医疗 / 健康保险"}</span>
        <strong>{formatter(estimate.healthInsurance.monthly)}</strong>
      </div>
      <div className="tax-row">
        <span>{isJa ? "雇用保険" : "失业 / 雇用保险"}</span>
        <strong>{formatter(estimate.unemploymentInsurance.monthly)}</strong>
      </div>
      {estimate.housingFund.monthly > 0 && (
        <div className="tax-row">
          <span>{isJa ? "住宅積立金" : "住房公积金"}</span>
          <strong>{formatter(estimate.housingFund.monthly)}</strong>
        </div>
      )}
      <div className="tax-row">
        <span>{isJa ? "所得税" : "所得税"}</span>
        <strong>{formatter(estimate.incomeTax.monthly)}</strong>
      </div>
      {estimate.residentTax.monthly > 0 && (
        <div className="tax-row">
          <span>{isJa ? "住民税 / 地方税" : "住民税 / 地方税"}</span>
          <strong>{formatter(estimate.residentTax.monthly)}</strong>
        </div>
      )}
      <div className="tax-row tax-total">
        <span>{isJa ? "控除合計" : "合计扣除"}</span>
        <strong>{formatter(estimate.totalDeduction.monthly)}</strong>
      </div>
      <div className="tax-row tax-net">
        <span>{isJa ? "推計手取り月給" : "估算到手月薪"}</span>
        <strong>{formatter(estimate.net.monthly)}</strong>
      </div>
      <p className="muted">
        {isJa ? "推計控除率" : "估算扣除率"}：{formatPercent(estimate.effectiveDeductionRate)}。{estimate.note}
      </p>
    </section>
  );
}
