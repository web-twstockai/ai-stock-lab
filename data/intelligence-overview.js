window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/29 07:46",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 274,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 101,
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
          "38 筆"
        ],
        [
          "三大法人同步買",
          "4 筆"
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
          "24 個"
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
      "id": "inst-3036-20261228",
      "type": "institutional",
      "title": "3036 文曄",
      "stockCode": "3036",
      "stockName": "文曄",
      "sector": "電子通路業",
      "group": "電子通路業",
      "institutionType": "投信",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 10,
        "自營商": 0
      },
      "latestNetBuy": 15663,
      "buyVolume": 95201,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/28 18:20",
      "tags": [
        "投信",
        "連買",
        "電子通路業",
        "車聯網",
        "無人機"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 95,201 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 95,201 張；最新日外資 -6,160 張、投信 15,663 張、自營商 -1,484 張。",
      "ai": "法人買盤集中在 電子通路業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 95718.152,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/3036.TW/institutional-trading",
        "latestNetBuy": 15663,
        "days": 12,
        "latestForeign": -6160,
        "latestTrust": 15663,
        "latestDealer": -1484
      }
    },
    {
      "id": "inst-2303-20261228",
      "type": "institutional",
      "title": "2303 聯電",
      "stockCode": "2303",
      "stockName": "聯電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 3,
      "consecutiveBuyDays": 3,
      "streaks": {
        "外資": 1,
        "投信": 0,
        "自營商": 3
      },
      "latestNetBuy": 627,
      "buyVolume": 7640,
      "buyAmount": 6.29,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/28 18:20",
      "tags": [
        "自營商",
        "連買",
        "半導體",
        "手機",
        "車用電子相關"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 7,640 張，估算金額約 6.29 億元。",
      "event": "自營商連買 3 日，近 10 個交易日正買合計 7,640 張；最新日外資 2,091 張、投信 -3,077 張、自營商 627 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 136381.534,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2303.TW/institutional-trading",
        "latestNetBuy": 627,
        "days": 3,
        "latestForeign": 2091,
        "latestTrust": -3077,
        "latestDealer": 627
      }
    },
    {
      "id": "inst-2317-20261228",
      "type": "institutional",
      "title": "2317 鴻海",
      "stockCode": "2317",
      "stockName": "鴻海",
      "sector": "其他電子業",
      "group": "其他電子業",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 1,
        "投信": 0,
        "自營商": 7
      },
      "latestNetBuy": 254,
      "buyVolume": 5606,
      "buyAmount": 12.61,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/28 18:20",
      "tags": [
        "自營商",
        "連買",
        "其他電子業",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 5,606 張，估算金額約 12.61 億元。",
      "event": "自營商連買 7 日，近 10 個交易日正買合計 5,606 張；最新日外資 2,318 張、投信 -1,898 張、自營商 254 張。",
      "ai": "法人買盤集中在 其他電子業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 89393.234,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2317.TW/institutional-trading",
        "latestNetBuy": 254,
        "days": 7,
        "latestForeign": 2318,
        "latestTrust": -1898,
        "latestDealer": 254
      }
    },
    {
      "id": "inst-2890-20261228",
      "type": "institutional",
      "title": "2890 永豐金",
      "stockCode": "2890",
      "stockName": "永豐金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 0,
        "自營商": 10
      },
      "latestNetBuy": 267,
      "buyVolume": 15403,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/28 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "電子商務及延伸",
        "金融業"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 15,403 張，估算金額約 0.00 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 15,403 張；最新日外資 -6,897 張、投信 -1,644 張、自營商 267 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 139286.225,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2890.TW/institutional-trading",
        "latestNetBuy": 267,
        "days": 12,
        "latestForeign": -6897,
        "latestTrust": -1644,
        "latestDealer": 267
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
