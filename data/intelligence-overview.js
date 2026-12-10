window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/10 18:30",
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
      "value": 64,
      "unit": "筆",
      "icon": "alert",
      "accent": "orange"
    },
    {
      "label": "追蹤標的",
      "value": 98,
      "unit": "家",
      "icon": "target"
    },
    {
      "label": "下一個總經事件",
      "value": "非農就業人數",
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
          "98 筆"
        ],
        [
          "投信連買",
          "25 筆"
        ],
        [
          "三大法人同步買",
          "14 筆"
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
          "53 個"
        ],
        [
          "下一事件",
          "非農就業人數"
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
      "id": "inst-2330-20261210",
      "type": "institutional",
      "title": "2330 台積電",
      "stockCode": "2330",
      "stockName": "台積電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 0,
        "投信": 0,
        "自營商": 4
      },
      "latestNetBuy": 245,
      "buyVolume": 3160,
      "buyAmount": 67.0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/10 18:20",
      "tags": [
        "自營商",
        "連買",
        "半導體",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 3,160 張，估算金額約 67.00 億元。",
      "event": "自營商連買 4 日，近 10 個交易日正買合計 3,160 張；最新日外資 -4,967 張、投信 -391 張、自營商 245 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 15352.467,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2330.TW/institutional-trading",
        "latestNetBuy": 245,
        "days": 4,
        "latestForeign": -4967,
        "latestTrust": -391,
        "latestDealer": 245
      }
    },
    {
      "id": "inst-1303-20261210",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "投信",
      "direction": "連買",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 0,
        "投信": 2,
        "自營商": 0
      },
      "latestNetBuy": 232,
      "buyVolume": 7374,
      "buyAmount": 17.62,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/10 18:20",
      "tags": [
        "投信",
        "連買",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 7,374 張，估算金額約 17.62 億元。",
      "event": "投信連買 2 日，近 10 個交易日正買合計 7,374 張；最新日外資 -840 張、投信 232 張、自營商 -1,585 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 23852.815,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 232,
        "days": 2,
        "latestForeign": -840,
        "latestTrust": 232,
        "latestDealer": -1585
      }
    },
    {
      "id": "inst-5347-20261210",
      "type": "institutional",
      "title": "5347 世界",
      "stockCode": "5347",
      "stockName": "世界",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 7,
        "投信": 1,
        "自營商": 1
      },
      "latestNetBuy": 1091,
      "buyVolume": 18647,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/10 18:20",
      "tags": [
        "外資",
        "同步買超",
        "半導體",
        "AppleCar",
        "iPhone"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 18,647 張，估算金額約 0.00 億元。",
      "event": "外資連買 7 日，近 10 個交易日正買合計 18,647 張；最新日外資 1,091 張、投信 2,280 張、自營商 90 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 21321.455,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/5347.TW/institutional-trading",
        "latestNetBuy": 1091,
        "days": 7,
        "latestForeign": 1091,
        "latestTrust": 2280,
        "latestDealer": 90
      }
    },
    {
      "id": "inst-6285-20261210",
      "type": "institutional",
      "title": "6285 啟碁",
      "stockCode": "6285",
      "stockName": "啟碁",
      "sector": "通信網路業",
      "group": "通信網路業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 1,
        "投信": 4,
        "自營商": 1
      },
      "latestNetBuy": 1068,
      "buyVolume": 8578,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/10 18:20",
      "tags": [
        "投信",
        "同步買超",
        "通信網路業",
        "車用電子",
        "網通設備"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 8,578 張，估算金額約 0.00 億元。",
      "event": "投信連買 4 日，近 10 個交易日正買合計 8,578 張；最新日外資 1,809 張、投信 1,068 張、自營商 490 張。",
      "ai": "法人買盤集中在 通信網路業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 15042.843,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/6285.TW/institutional-trading",
        "latestNetBuy": 1068,
        "days": 4,
        "latestForeign": 1809,
        "latestTrust": 1068,
        "latestDealer": 490
      }
    },
    {
      "id": "macro-gdp-growth-rate-qoq-final-q4-2026-20261127",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Growth Rate QoQ Final (Q4 2026)",
      "sourcePublishTime": "2026/11/27 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/27 15:45",
      "previous": "-0.2",
      "forecast": "-0.1",
      "actual": "-0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/11/27 15:45",
      "tags": [
        "法國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/27 15:45 公布，市場關注前值 -0.2、預期 -0.1。",
      "event": "法國 GDP 經濟成長率，前值 -0.2、預期 -0.1、實際 -0.2。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-non-farm-payrolls-qoq-revised-q3-2026-20261127",
      "type": "macro",
      "title": "非農就業人數",
      "eventName": "非農就業人數",
      "originalEventName": "Non Farm Payrolls QoQ Revised (Q3 2026)",
      "sourcePublishTime": "2026/11/27 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/27 15:45",
      "previous": "-0.1",
      "forecast": "—",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "高",
      "timestamp": "2026/11/27 15:45",
      "tags": [
        "法國",
        "非農就業人數",
        "中性"
      ],
      "summary": "非農就業人數 將於 2026/11/27 15:45 公布，市場關注前值 -0.1、預期 —。",
      "event": "法國 非農就業人數，前值 -0.1、預期 —、實際 尚未公布。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-gdpnow-20261126",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/11/26 00:45 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/26 00:45",
      "previous": "3.2",
      "forecast": "3.2",
      "actual": "2.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/11/26 00:45",
      "tags": [
        "美國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/26 00:45 公布，市場關注前值 3.2、預期 3.2。",
      "event": "美國 GDP 經濟成長率，前值 3.2、預期 3.2、實際 2.9。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響景氣循環、原物料、工業與科技需求預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "鉅亨網全球經濟指標",
      "sourceUrl": "https://www.cnyes.com/economy/indicator",
      "sourceList": [
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-ppi-mom-oct-2026-20261126",
      "type": "macro",
      "title": "生產者物價指數 PPI",
      "eventName": "生產者物價指數 PPI",
      "originalEventName": "PPI MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/26 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/26 15:45",
      "previous": "1.8",
      "forecast": "0.9",
      "actual": "1.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/26 15:45",
      "tags": [
        "法國",
        "生產者物價指數",
        "中性"
      ],
      "summary": "生產者物價指數 PPI 將於 2026/11/26 15:45 公布，市場關注前值 1.8、預期 —。",
      "event": "法國 生產者物價指數 PPI，前值 1.8、預期 —、實際 1.3。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-gdpnow-20261126",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/11/26 00:45 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/26 00:45",
      "previous": "3.2",
      "forecast": "3.2",
      "actual": "2.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/11/26 00:45",
      "tags": [
        "美國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/26 00:45 公布，市場關注前值 3.2、預期 3.2。",
      "event": "美國 GDP 經濟成長率，前值 3.2、預期 3.2、實際 2.9。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響景氣循環、原物料、工業與科技需求預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "鉅亨網全球經濟指標",
      "sourceUrl": "https://www.cnyes.com/economy/indicator",
      "sourceList": [
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-ppi-mom-oct-2026-20261126",
      "type": "macro",
      "title": "生產者物價指數 PPI",
      "eventName": "生產者物價指數 PPI",
      "originalEventName": "PPI MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/26 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/26 15:45",
      "previous": "1.8",
      "forecast": "0.9",
      "actual": "1.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/26 15:45",
      "tags": [
        "法國",
        "生產者物價指數",
        "中性"
      ],
      "summary": "生產者物價指數 PPI 將於 2026/11/26 15:45 公布，市場關注前值 1.8、預期 —。",
      "event": "法國 生產者物價指數 PPI，前值 1.8、預期 —、實際 1.3。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-gdp-growth-rate-qoq-final-q4-2026-20261127",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Growth Rate QoQ Final (Q4 2026)",
      "sourcePublishTime": "2026/11/27 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/27 15:45",
      "previous": "-0.2",
      "forecast": "-0.1",
      "actual": "-0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/11/27 15:45",
      "tags": [
        "法國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/27 15:45 公布，市場關注前值 -0.2、預期 -0.1。",
      "event": "法國 GDP 經濟成長率，前值 -0.2、預期 -0.1、實際 -0.2。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-non-farm-payrolls-qoq-revised-q3-2026-20261127",
      "type": "macro",
      "title": "非農就業人數",
      "eventName": "非農就業人數",
      "originalEventName": "Non Farm Payrolls QoQ Revised (Q3 2026)",
      "sourcePublishTime": "2026/11/27 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/27 15:45",
      "previous": "-0.1",
      "forecast": "—",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "高",
      "timestamp": "2026/11/27 15:45",
      "tags": [
        "法國",
        "非農就業人數",
        "中性"
      ],
      "summary": "非農就業人數 將於 2026/11/27 15:45 公布，市場關注前值 -0.1、預期 —。",
      "event": "法國 非農就業人數，前值 -0.1、預期 —、實際 尚未公布。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-inflation-rate-mom-prel-nov-2026-20261127",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM Prel (Nov. 2026)",
      "sourcePublishTime": "2026/11/27 15:45 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/27 15:45",
      "previous": "0.4",
      "forecast": "-0.4",
      "actual": "-0.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/27 15:45",
      "tags": [
        "法國",
        "通膨率",
        "偏多"
      ],
      "summary": "通膨率 將於 2026/11/27 15:45 公布，市場關注前值 0.4、預期 -0.4。",
      "event": "法國 通膨率，前值 0.4、預期 -0.4、實際 -0.7。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.insee.fr",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-unemployment-rate-nov-2026-20261127",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Nov. 2026)",
      "sourcePublishTime": "2026/11/27 16:55 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/27 16:55",
      "previous": "6.4",
      "forecast": "6.4",
      "actual": "6.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/27 16:55",
      "tags": [
        "德國",
        "失業率",
        "中性"
      ],
      "summary": "失業率 將於 2026/11/27 16:55 公布，市場關注前值 6.4、預期 6.4。",
      "event": "德國 失業率，前值 6.4、預期 6.4、實際 6.4。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-unemployment-change-nov-2026-20261127",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Unemployment Change (Nov. 2026)",
      "sourcePublishTime": "2026/11/27 16:55 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/27 16:55",
      "previous": "4",
      "forecast": "4",
      "actual": "9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "中高",
      "timestamp": "2026/11/27 16:55",
      "tags": [
        "德國",
        "就業人數變化",
        "偏多"
      ],
      "summary": "就業人數變化 將於 2026/11/27 16:55 公布，市場關注前值 4、預期 4。",
      "event": "德國 就業人數變化，前值 4、預期 4、實際 9。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://statistik.arbeitsagentur.de",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-services-sentiment-nov-2026-20261127",
      "type": "macro",
      "title": "Services Sentiment (Nov. 2026)",
      "eventName": "Services Sentiment (Nov. 2026)",
      "originalEventName": "Services Sentiment (Nov. 2026)",
      "sourcePublishTime": "2026/11/27 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/11/27 18:00",
      "previous": "4.8",
      "forecast": "5",
      "actual": "4.8",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/27 18:00",
      "tags": [
        "歐元區",
        "Services",
        "偏空"
      ],
      "summary": "Services Sentiment (Nov. 2026) 將於 2026/11/27 18:00 公布，市場關注前值 4.8、預期 5。",
      "event": "歐元區 Services Sentiment (Nov. 2026)，前值 4.8、預期 5、實際 4.8。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://ec.europa.eu",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ]
};
