window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/27 07:47",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 264,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 108,
      "unit": "筆",
      "icon": "alert",
      "accent": "orange"
    },
    {
      "label": "追蹤標的",
      "value": 100,
      "unit": "家",
      "icon": "target"
    },
    {
      "label": "下一個總經事件",
      "value": "綜合 PMI",
      "unit": "等待公布",
      "icon": "calendar"
    }
  ],
  "robots": [
    {
      "id": "company-insider",
      "title": "公司派持股機器人",
      "href": "company-insider-robot/",
      "stats": [
        [
          "偵測",
          "0 檔"
        ],
        [
          "符合條件",
          "0 筆"
        ],
        [
          "高重要度",
          "0 筆"
        ]
      ],
      "rule": "雙券資比 = (借券賣出餘額 + 融券餘額) / 融資餘額 × 100%；資料單位：張"
    },
    {
      "id": "institutional",
      "title": "法人機構動向機器人",
      "href": "institutional-robot/",
      "stats": [
        [
          "偵測",
          "100 筆"
        ],
        [
          "投信連買",
          "43 筆"
        ],
        [
          "三大法人同步買",
          "8 筆"
        ]
      ],
      "rule": "偵測外資、投信、自營商買賣超，僅保留台股個股並排除 ETF 與基金。"
    },
    {
      "id": "macro",
      "title": "總經數據雷達機器人",
      "href": "macro-robot/",
      "stats": [
        [
          "本週事件",
          "5 個"
        ],
        [
          "下一事件",
          "綜合 PMI"
        ],
        [
          "狀態",
          "等待公布"
        ]
      ],
      "rule": "追蹤 CPI、PCE、FOMC、GDP、ISM 等重大總經數據。"
    }
  ],
  "items": [
    {
      "id": "inst-2884-20261224",
      "type": "institutional",
      "title": "2884 玉山金",
      "stockCode": "2884",
      "stockName": "玉山金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 5,
        "投信": 0,
        "自營商": 10
      },
      "latestNetBuy": 805,
      "buyVolume": 15899,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/24 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "電子商務及延伸",
        "金融業"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 15,899 張，估算金額約 0.00 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 15,899 張；最新日外資 2,521 張、投信 -11,334 張、自營商 805 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 72572.55,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2884.TW/institutional-trading",
        "latestNetBuy": 805,
        "days": 14,
        "latestForeign": 2521,
        "latestTrust": -11334,
        "latestDealer": 805
      }
    },
    {
      "id": "inst-2303-20261224",
      "type": "institutional",
      "title": "2303 聯電",
      "stockCode": "2303",
      "stockName": "聯電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "投信",
      "direction": "連買",
      "days": 5,
      "consecutiveBuyDays": 5,
      "streaks": {
        "外資": 0,
        "投信": 5,
        "自營商": 2
      },
      "latestNetBuy": 10620,
      "buyVolume": 100566,
      "buyAmount": 82.77,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/24 18:20",
      "tags": [
        "投信",
        "連買",
        "半導體",
        "手機",
        "車用電子相關"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 100,566 張，估算金額約 82.77 億元。",
      "event": "投信連買 5 日，近 10 個交易日正買合計 100,566 張；最新日外資 -13,936 張、投信 10,620 張、自營商 950 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 134321.281,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2303.TW/institutional-trading",
        "latestNetBuy": 10620,
        "days": 5,
        "latestForeign": -13936,
        "latestTrust": 10620,
        "latestDealer": 950
      }
    },
    {
      "id": "inst-2382-20261224",
      "type": "institutional",
      "title": "2382 廣達",
      "stockCode": "2382",
      "stockName": "廣達",
      "sector": "電腦及週邊設備",
      "group": "電腦及週邊設備",
      "institutionType": "投信",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 10,
        "自營商": 0
      },
      "latestNetBuy": 13246,
      "buyVolume": 88968,
      "buyAmount": 263.34,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/24 18:20",
      "tags": [
        "投信",
        "連買",
        "電腦及週邊設備",
        "5G",
        "APPLE概念"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 88,968 張，估算金額約 263.34 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 88,968 張；最新日外資 -5,460 張、投信 13,246 張、自營商 -140 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 91983.502,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2382.TW/institutional-trading",
        "latestNetBuy": 13246,
        "days": 13,
        "latestForeign": -5460,
        "latestTrust": 13246,
        "latestDealer": -140
      }
    },
    {
      "id": "inst-3706-20261224",
      "type": "institutional",
      "title": "3706 神達",
      "stockCode": "3706",
      "stockName": "神達",
      "sector": "電腦及週邊設備",
      "group": "電腦及週邊設備",
      "institutionType": "投信",
      "direction": "連買",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 0,
        "投信": 7,
        "自營商": 0
      },
      "latestNetBuy": 11026,
      "buyVolume": 71113,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/24 18:20",
      "tags": [
        "投信",
        "連買",
        "電腦及週邊設備",
        "ADAS供應鏈",
        "車聯網"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 71,113 張，估算金額約 0.00 億元。",
      "event": "投信連買 7 日，近 10 個交易日正買合計 71,113 張；最新日外資 -1,326 張、投信 11,026 張、自營商 -203 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 79271.178,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/3706.TW/institutional-trading",
        "latestNetBuy": 11026,
        "days": 7,
        "latestForeign": -1326,
        "latestTrust": 11026,
        "latestDealer": -203
      }
    },
    {
      "id": "macro-hmrc-payrolls-change-nov-2026-20261215",
      "type": "macro",
      "title": "非農就業人數",
      "eventName": "非農就業人數",
      "originalEventName": "HMRC Payrolls Change (Nov. 2026)",
      "sourcePublishTime": "2026/12/15 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/15 15:00",
      "previous": "1",
      "forecast": "—",
      "actual": "1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "高",
      "timestamp": "2026/12/15 15:00",
      "tags": [
        "英國",
        "非農就業人數",
        "中性"
      ],
      "summary": "非農就業人數 將於 2026/12/15 15:00 公布，市場關注前值 1、預期 —。",
      "event": "英國 非農就業人數，前值 1、預期 —、實際 1。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-weekly-w-o-nov-23-2026-20261215",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Nov. 23, 2026)",
      "sourcePublishTime": "2026/12/15 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/15 21:15",
      "previous": "12000",
      "forecast": "—",
      "actual": "2750",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/15 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/12/15 21:15 公布，市場關注前值 12000、預期 —。",
      "event": "美國 ADP 就業人數，前值 12000、預期 —、實際 2750。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-employment-change-oct-2026-20261215",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Employment Change (Oct. 2026)",
      "sourcePublishTime": "2026/12/15 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/15 15:00",
      "previous": "156",
      "forecast": "170",
      "actual": "114",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/15 15:00",
      "tags": [
        "英國",
        "就業人數變化",
        "偏空"
      ],
      "summary": "就業人數變化 將於 2026/12/15 15:00 公布，市場關注前值 156、預期 170。",
      "event": "英國 就業人數變化，前值 156、預期 170、實際 114。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-unemployment-rate-oct-2026-20261215",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Oct. 2026)",
      "sourcePublishTime": "2026/12/15 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/15 15:00",
      "previous": "4.6",
      "forecast": "4.6",
      "actual": "4.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/15 15:00",
      "tags": [
        "英國",
        "失業率",
        "偏多"
      ],
      "summary": "失業率 將於 2026/12/15 15:00 公布，市場關注前值 4.6、預期 4.6。",
      "event": "英國 失業率，前值 4.6、預期 4.6、實際 4.7。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-employment-change-oct-2026-20261215",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Employment Change (Oct. 2026)",
      "sourcePublishTime": "2026/12/15 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/15 15:00",
      "previous": "156",
      "forecast": "170",
      "actual": "114",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/15 15:00",
      "tags": [
        "英國",
        "就業人數變化",
        "偏空"
      ],
      "summary": "就業人數變化 將於 2026/12/15 15:00 公布，市場關注前值 156、預期 170。",
      "event": "英國 就業人數變化，前值 156、預期 170、實際 114。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-unemployment-rate-oct-2026-20261215",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Oct. 2026)",
      "sourcePublishTime": "2026/12/15 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/15 15:00",
      "previous": "4.6",
      "forecast": "4.6",
      "actual": "4.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/15 15:00",
      "tags": [
        "英國",
        "失業率",
        "偏多"
      ],
      "summary": "失業率 將於 2026/12/15 15:00 公布，市場關注前值 4.6、預期 4.6。",
      "event": "英國 失業率，前值 4.6、預期 4.6、實際 4.7。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-hmrc-payrolls-change-nov-2026-20261215",
      "type": "macro",
      "title": "非農就業人數",
      "eventName": "非農就業人數",
      "originalEventName": "HMRC Payrolls Change (Nov. 2026)",
      "sourcePublishTime": "2026/12/15 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/15 15:00",
      "previous": "1",
      "forecast": "—",
      "actual": "1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "高",
      "timestamp": "2026/12/15 15:00",
      "tags": [
        "英國",
        "非農就業人數",
        "中性"
      ],
      "summary": "非農就業人數 將於 2026/12/15 15:00 公布，市場關注前值 1、預期 —。",
      "event": "英國 非農就業人數，前值 1、預期 —、實際 1。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-weekly-w-o-nov-23-2026-20261215",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Nov. 23, 2026)",
      "sourcePublishTime": "2026/12/15 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/15 21:15",
      "previous": "12000",
      "forecast": "—",
      "actual": "2750",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/15 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/12/15 21:15 公布，市場關注前值 12000、預期 —。",
      "event": "美國 ADP 就業人數，前值 12000、預期 —、實際 2750。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-ppi-ex-food-energy-and-trade-services-mom-nov-2026-20261215",
      "type": "macro",
      "title": "生產者物價指數 PPI",
      "eventName": "生產者物價指數 PPI",
      "originalEventName": "PPI Ex Food Energy and Trade Services MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/15 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/15 21:30",
      "previous": "0.4",
      "forecast": "5.1",
      "actual": "0.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/15 21:30",
      "tags": [
        "美國",
        "生產者物價指數",
        "中性"
      ],
      "summary": "生產者物價指數 PPI 將於 2026/12/15 21:30 公布，市場關注前值 0.4、預期 —。",
      "event": "美國 生產者物價指數 PPI，前值 0.4、預期 —、實際 0.4。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.dol.gov",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-consumer-price-index-nov-2026-20261216",
      "type": "macro",
      "title": "Consumer Price Index (Nov. 2026)",
      "eventName": "Consumer Price Index (Nov. 2026)",
      "originalEventName": "Consumer Price Index (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "144.9",
      "forecast": "—",
      "actual": "144.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "Consumer",
        "中性"
      ],
      "summary": "Consumer Price Index (Nov. 2026) 將於 2026/12/16 15:00 公布，市場關注前值 144.9、預期 —。",
      "event": "英國 Consumer Price Index (Nov. 2026)，前值 144.9、預期 —、實際 144.5。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.ons.gov.uk",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-services-inflation-yoy-nov-2026-20261216",
      "type": "macro",
      "title": "Services Inflation YoY (Nov. 2026)",
      "eventName": "Services Inflation YoY (Nov. 2026)",
      "originalEventName": "Services Inflation YoY (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "3.7",
      "forecast": "3.8",
      "actual": "3.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "Services",
        "偏多"
      ],
      "summary": "Services Inflation YoY (Nov. 2026) 將於 2026/12/16 15:00 公布，市場關注前值 3.7、預期 3.8。",
      "event": "英國 Services Inflation YoY (Nov. 2026)，前值 3.7、預期 3.8、實際 3.7。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.ons.gov.uk",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-services-inflation-mom-nov-2026-20261216",
      "type": "macro",
      "title": "Services Inflation MoM (Nov. 2026)",
      "eventName": "Services Inflation MoM (Nov. 2026)",
      "originalEventName": "Services Inflation MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "0.2",
      "forecast": "-0.1",
      "actual": "-0.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "Services",
        "偏多"
      ],
      "summary": "Services Inflation MoM (Nov. 2026) 將於 2026/12/16 15:00 公布，市場關注前值 0.2、預期 -0.1。",
      "event": "英國 Services Inflation MoM (Nov. 2026)，前值 0.2、預期 -0.1、實際 -0.3。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ]
};
