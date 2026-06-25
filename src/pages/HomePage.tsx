import { Link } from "react-router-dom";
import { currentJpyCnyRate } from "../data/currentFx";
import { useLanguage } from "../i18n/useLanguage";

export function HomePage() {
  const { language } = useLanguage();
  const isJa = language === "ja";

  return (
    <main className="page home-page">
      <section className="hero home-hero">
        <div className="home-title-block">
          <h1>{isJa ? "円安タイムトラベル" : "日元工资穿越机"}</h1>
          <p className="hero-subtitle">
            {isJa
              ? "給料・為替・物価で、円安の実感を見直す。"
              : "用工资、汇率和物价，重新感受日元贬值。"}
          </p>
        </div>

        <div className="home-layout">
          <div className="home-main-copy">
            <section className="intro-block">
              <h2>{isJa ? "このプロジェクトについて" : "项目介绍"}</h2>
              {isJa ? (
                <>
                  <p>円安は「為替が下がる」だけじゃない。</p>
                  <p>
                    円で給料を受け取る人の実感は、給料がどれだけ上がったか、税金や保険を引いた手取りがいくら残るか、人民元に替えたときに何がどれだけ買えるかで変わる。
                  </p>
                  <p>
                    YenyasuFeeling は、給料を年ごとに旅させる小さなツール。開始年と終了年を選び、当時の東京の税前月給と年ごとの昇給率を入れると、毎年の手取りを推計し、年度為替・東京の物価・北京の物価を合わせて、給料の見え方を比べられる。
                  </p>
                  <p>見たいのは「円はこれからどうなるか」ではない。</p>
                  <p>
                    同じ給料を過去から今へ持ってきたら、円で見る、人民元で見る、東京の物価で見る、北京の物価で見る。それぞれで結果はどう変わるのか、そこを確かめるためのページ。
                  </p>
                </>
              ) : (
                <>
                  <p>日元贬值不只是“汇率变低”。</p>
                  <p>
                    对一个拿日元工资的人来说，真实感受取决于三件事：工资有没有涨、税后到手还剩多少、换成人民币后还能买到多少东西。
                  </p>
                  <p>
                    YenyasuFeeling 是一个工资穿越小工具。你可以选择一个起始年份和结束年份，输入当时的东京税前月薪，并设置自己的年涨薪幅度。系统会先估算每年的税后到手工资，再结合年度汇率、东京物价和北京物价，展示这份工资在不同口径下的变化。
                  </p>
                  <p>它想回答的不是“日元未来会怎样”，而是：</p>
                  <p>
                    同样一份工资，从过去穿越到今天，用日元看、用人民币看、按东京物价看、按北京物价看，结果到底有什么不同？
                  </p>
                </>
              )}
            </section>

            <section className="intro-block usage-block">
              <h2>{isJa ? "使い方" : "使用方法"}</h2>
              <p>
                {isJa
                  ? "開始年の東京の税前月給を入力し、年ごとの昇給率を設定する。終了年まで持っていくと、この給料がどう見えるかを確認できる。"
                  : "输入一个起始年份的东京税前月薪，设定年涨薪，看看这份工资穿越到结束年份后："}
              </p>
              <ul>
                <li>{isJa ? "円の手取りはいくら変わるか" : "日元到手工资变了多少"}</li>
                <li>{isJa ? "人民元に替えるとどう見えるか" : "折成人民币后变了多少"}</li>
                <li>{isJa ? "東京の物価で見ると購買力はどう変わるか" : "按东京物价看购买力变了多少"}</li>
                <li>{isJa ? "北京の物価で見ると購買力はどう変わるか" : "按北京物价看购买力又变了多少"}</li>
              </ul>
            </section>
          </div>

          <aside className="home-side">
            <section className="panel compact-panel note-panel">
              <h2>{isJa ? "計算の前提" : "口径说明"}</h2>
              <p>
                {isJa
                  ? "入力は税前月給。税金・保険などを簡易推計して、手取り月給に直してから計算する。"
                  : "输入为税前月薪。系统会简化估算所得税、保险等扣除，并转换为税后到手月薪。"}
              </p>
              <p>
                {isJa
                  ? "その後の為替換算と物価調整は、すべて手取り月給ベース。"
                  : "后续汇率折算和物价调整，均使用税后到手月薪。"}
              </p>
              <p className="disclaimer-text">
                {isJa
                  ? "免責：現在版は平均給料、年度為替、CPI、簡易税費推計を使ったトレンド確認用。正確な給与明細や税務結果ではない。"
                  : "免责声明：当前版本使用平均工资、年度汇率、CPI 和简化税费估算，适合观察趋势，不代表精确工资单或税务结果。"}
              </p>
            </section>

            <section className="panel compact-panel current-fx-panel">
              <h2>{isJa ? "現在の為替" : "当前汇率"}</h2>
              <p className="fx-main">
                100 {isJa ? "円" : "日元"} ≈ {(currentJpyCnyRate.jpyToCny * 100).toFixed(4)} {isJa ? "人民元" : "元人民币"}
              </p>
              <p>
                1 {isJa ? "人民元" : "元人民币"} ≈ {currentJpyCnyRate.cnyToJpy.toFixed(2)} {isJa ? "円" : "日元"}
              </p>
              <p className="muted">
                {isJa ? "出典" : "来源"}：{currentJpyCnyRate.sourceName} / {currentJpyCnyRate.quotedAt}
              </p>
            </section>

            <Link to="/select" className="button home-cta">
              {isJa ? "条件を入力する" : "开始选择穿越时间"}
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
