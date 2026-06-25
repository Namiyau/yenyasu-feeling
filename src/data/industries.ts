import type { Industry } from "../types";

export const industries: Industry[] = [
  {
    code: "all",
    nameZh: "全行业平均",
    tokyoName: "调查产业计",
    beijingName: "合计",
  },
  {
    code: "manufacturing",
    nameZh: "制造业",
    tokyoName: "製造業",
    beijingName: "制造业",
  },
  {
    code: "construction",
    nameZh: "建筑业",
    tokyoName: "建設業",
    beijingName: "建筑业",
  },
  {
    code: "it",
    nameZh: "信息通信",
    tokyoName: "情報通信業",
    beijingName: "信息传输、软件和信息技术服务业",
  },
  {
    code: "finance",
    nameZh: "金融业",
    tokyoName: "金融業、保険業",
    beijingName: "金融业",
  },
  {
    code: "retail",
    nameZh: "批发零售",
    tokyoName: "卸売業、小売業",
    beijingName: "批发和零售业",
  },
  {
    code: "food_hotel",
    nameZh: "住宿餐饮",
    tokyoName: "宿泊業、飲食サービス業",
    beijingName: "住宿和餐饮业",
  },
  {
    code: "medical",
    nameZh: "医疗福利",
    tokyoName: "医療、福祉",
    beijingName: "卫生和社会工作",
  },
];
