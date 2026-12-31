window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/31 07:46",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 257,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 97,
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
      "value": "FOMC 利率決議",
      "unit": "倒數 0 天",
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
          "29 筆"
        ],
        [
          "三大法人同步買",
          "16 筆"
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
          "54 個"
        ],
        [
          "下一事件",
          "FOMC 利率決議"
        ],
        [
          "狀態",
          "倒數 0 天"
        ]
      ],
      "rule": "追蹤 CPI、PCE、FOMC、GDP、ISM 等重大總經數據。"
    }
  ],
  "items": [
    {
      "id": "inst-2330-20261230",
      "type": "institutional",
      "title": "2330 台積電",
      "stockCode": "2330",
      "stockName": "台積電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "自營商",
      "direction": "同步買超",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 1,
        "投信": 4,
        "自營商": 10
      },
      "latestNetBuy": 1219,
      "buyVolume": 10342,
      "buyAmount": 219.26,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/30 18:20",
      "tags": [
        "自營商",
        "同步買超",
        "半導體",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商同步買超，近 10 個交易日正買合計 10,342 張，估算金額約 219.26 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 10,342 張；最新日外資 127 張、投信 276 張、自營商 1,219 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 30272.525,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2330.TW/institutional-trading",
        "latestNetBuy": 1219,
        "days": 12,
        "latestForeign": 127,
        "latestTrust": 276,
        "latestDealer": 1219
      }
    },
    {
      "id": "inst-2609-20261230",
      "type": "institutional",
      "title": "2609 陽明",
      "stockCode": "2609",
      "stockName": "陽明",
      "sector": "航運業",
      "group": "航運業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 1,
        "投信": 10,
        "自營商": 2
      },
      "latestNetBuy": 1629,
      "buyVolume": 26542,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/30 18:20",
      "tags": [
        "投信",
        "同步買超",
        "航運業",
        "三通",
        "官股企業"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 26,542 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 26,542 張；最新日外資 6,995 張、投信 1,629 張、自營商 1,186 張。",
      "ai": "法人買盤集中在 航運業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 47415.987,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2609.TW/institutional-trading",
        "latestNetBuy": 1629,
        "days": 10,
        "latestForeign": 6995,
        "latestTrust": 1629,
        "latestDealer": 1186
      }
    },
    {
      "id": "inst-2303-20261230",
      "type": "institutional",
      "title": "2303 聯電",
      "stockCode": "2303",
      "stockName": "聯電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 5,
      "consecutiveBuyDays": 5,
      "streaks": {
        "外資": 0,
        "投信": 0,
        "自營商": 5
      },
      "latestNetBuy": 811,
      "buyVolume": 8871,
      "buyAmount": 7.3,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/30 18:20",
      "tags": [
        "自營商",
        "連買",
        "半導體",
        "手機",
        "車用電子相關"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 8,871 張，估算金額約 7.30 億元。",
      "event": "自營商連買 5 日，近 10 個交易日正買合計 8,871 張；最新日外資 -4,984 張、投信 -1,060 張、自營商 811 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 148822.438,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2303.TW/institutional-trading",
        "latestNetBuy": 811,
        "days": 5,
        "latestForeign": -4984,
        "latestTrust": -1060,
        "latestDealer": 811
      }
    },
    {
      "id": "inst-1303-20261230",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 8,
      "consecutiveBuyDays": 8,
      "streaks": {
        "外資": 8,
        "投信": 0,
        "自營商": 2
      },
      "latestNetBuy": 6738,
      "buyVolume": 127212,
      "buyAmount": 233.43,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/30 18:20",
      "tags": [
        "外資",
        "連買",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 127,212 張，估算金額約 233.43 億元。",
      "event": "外資連買 8 日，近 10 個交易日正買合計 127,212 張；最新日外資 6,738 張、投信 -2,968 張、自營商 1,183 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 142507.724,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 6738,
        "days": 8,
        "latestForeign": 6738,
        "latestTrust": -2968,
        "latestDealer": 1183
      }
    },
    {
      "id": "macro-gdpnow-20261217",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/17 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/17 00:00",
      "previous": "1.5",
      "forecast": "—",
      "actual": "1.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/17 00:00",
      "tags": [
        "美國",
        "GDP",
        "中性"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/17 00:00 公布，市場關注前值 1.5、預期 —。",
      "event": "美國 GDP 經濟成長率，前值 1.5、預期 —、實際 1.7。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響景氣循環、原物料、工業與科技需求預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "鉅亨網全球經濟指標",
      "sourceUrl": "https://www.cnyes.com/economy/indicator",
      "sourceList": [
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-core-inflation-rate-mom-final-nov-2026-20261217",
      "type": "macro",
      "title": "核心通膨率",
      "eventName": "核心通膨率",
      "originalEventName": "Core Inflation Rate MoM Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/17 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 18:00",
      "previous": "0.3",
      "forecast": "-0.7",
      "actual": "-0.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 18:00",
      "tags": [
        "歐元區",
        "核心通膨率",
        "中性"
      ],
      "summary": "核心通膨率 將於 2026/12/17 18:00 公布，市場關注前值 0.3、預期 -0.7。",
      "event": "歐元區 核心通膨率，前值 0.3、預期 -0.7、實際 -0.7。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-inflation-rate-mom-final-nov-2026-20261217",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/17 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 18:00",
      "previous": "0.5",
      "forecast": "-0.6",
      "actual": "-0.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 18:00",
      "tags": [
        "歐元區",
        "通膨率",
        "中性"
      ],
      "summary": "通膨率 將於 2026/12/17 18:00 公布，市場關注前值 0.5、預期 -0.6。",
      "event": "歐元區 通膨率，前值 0.5、預期 -0.6、實際 -0.6。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-euro-zone-inflation-hicp-ex-tobacco-revised-nov-2026-20261217",
      "type": "macro",
      "title": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)",
      "eventName": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)",
      "originalEventName": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)",
      "sourcePublishTime": "2026/12/17 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 18:00",
      "previous": "104.78",
      "forecast": "—",
      "actual": "104.09",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 18:00",
      "tags": [
        "歐元區",
        "Euro",
        "中性"
      ],
      "summary": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026) 將於 2026/12/17 18:00 公布，市場關注前值 104.78、預期 —。",
      "event": "歐元區 Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)，前值 104.78、預期 —、實際 104.09。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-gdpnow-20261217",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/17 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/17 00:00",
      "previous": "1.5",
      "forecast": "—",
      "actual": "1.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/17 00:00",
      "tags": [
        "美國",
        "GDP",
        "中性"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/17 00:00 公布，市場關注前值 1.5、預期 —。",
      "event": "美國 GDP 經濟成長率，前值 1.5、預期 —、實際 1.7。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響景氣循環、原物料、工業與科技需求預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "鉅亨網全球經濟指標",
      "sourceUrl": "https://www.cnyes.com/economy/indicator",
      "sourceList": [
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-core-inflation-rate-mom-final-nov-2026-20261217",
      "type": "macro",
      "title": "核心通膨率",
      "eventName": "核心通膨率",
      "originalEventName": "Core Inflation Rate MoM Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/17 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 18:00",
      "previous": "0.3",
      "forecast": "-0.7",
      "actual": "-0.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 18:00",
      "tags": [
        "歐元區",
        "核心通膨率",
        "中性"
      ],
      "summary": "核心通膨率 將於 2026/12/17 18:00 公布，市場關注前值 0.3、預期 -0.7。",
      "event": "歐元區 核心通膨率，前值 0.3、預期 -0.7、實際 -0.7。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-inflation-rate-mom-final-nov-2026-20261217",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/17 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 18:00",
      "previous": "0.5",
      "forecast": "-0.6",
      "actual": "-0.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 18:00",
      "tags": [
        "歐元區",
        "通膨率",
        "中性"
      ],
      "summary": "通膨率 將於 2026/12/17 18:00 公布，市場關注前值 0.5、預期 -0.6。",
      "event": "歐元區 通膨率，前值 0.5、預期 -0.6、實際 -0.6。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-euro-zone-inflation-hicp-ex-tobacco-revised-nov-2026-20261217",
      "type": "macro",
      "title": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)",
      "eventName": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)",
      "originalEventName": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)",
      "sourcePublishTime": "2026/12/17 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 18:00",
      "previous": "104.78",
      "forecast": "—",
      "actual": "104.09",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 18:00",
      "tags": [
        "歐元區",
        "Euro",
        "中性"
      ],
      "summary": "Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026) 將於 2026/12/17 18:00 公布，市場關注前值 104.78、預期 —。",
      "event": "歐元區 Euro Zone-Inflation-HICP Ex-Tobacco Revised* (Nov. 2026)，前值 104.78、預期 —、實際 104.09。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-interest-rate-dec-2026-20261217",
      "type": "macro",
      "title": "FOMC 利率決議",
      "eventName": "FOMC 利率決議",
      "originalEventName": "Interest Rate (Dec. 2026)",
      "sourcePublishTime": "2026/12/17 20:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/17 20:00",
      "previous": "4",
      "forecast": "4.25",
      "actual": "4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 20:00",
      "tags": [
        "英國",
        "FOMC",
        "偏空"
      ],
      "summary": "FOMC 利率決議 將於 2026/12/17 20:00 公布，市場關注前值 4、預期 4.25。",
      "event": "英國 FOMC 利率決議，前值 4、預期 4.25、實際 4。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.bankofengland.co.uk",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-ecb-interest-rate-decision-dec-2026-20261217",
      "type": "macro",
      "title": "ECB 利率決議",
      "eventName": "ECB 利率決議",
      "originalEventName": "ECB Interest Rate Decision (Dec. 2026)",
      "sourcePublishTime": "2026/12/17 21:15 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/17 21:15",
      "previous": "2.65",
      "forecast": "2.9",
      "actual": "2.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/17 21:15",
      "tags": [
        "歐元區",
        "ECB",
        "中性"
      ],
      "summary": "ECB 利率決議 將於 2026/12/17 21:15 公布，市場關注前值 2.65、預期 2.9。",
      "event": "歐元區 ECB 利率決議，前值 2.65、預期 2.9、實際 2.9。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.ecb.europa.eu",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-jobless-claims-4-week-average-w-o-dec-7-2026-20261217",
      "type": "macro",
      "title": "初領失業救濟金人數",
      "eventName": "初領失業救濟金人數",
      "originalEventName": "Jobless Claims 4-week Average (w/o Dec. 7, 2026)",
      "sourcePublishTime": "2026/12/17 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/17 21:30",
      "previous": "192.25",
      "forecast": "195",
      "actual": "187",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "中高",
      "timestamp": "2026/12/17 21:30",
      "tags": [
        "美國",
        "初領失業救濟金人數",
        "中性"
      ],
      "summary": "初領失業救濟金人數 將於 2026/12/17 21:30 公布，市場關注前值 192.25、預期 —。",
      "event": "美國 初領失業救濟金人數，前值 192.25、預期 —、實際 187。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.dol.gov",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-kansas-fed-composite-index-dec-2026-20261218",
      "type": "macro",
      "title": "Kansas Fed Composite Index (Dec. 2026)",
      "eventName": "Kansas Fed Composite Index (Dec. 2026)",
      "originalEventName": "Kansas Fed Composite Index (Dec. 2026)",
      "sourcePublishTime": "2026/12/18 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/18 00:00",
      "previous": "18",
      "forecast": "—",
      "actual": "14",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/18 00:00",
      "tags": [
        "美國",
        "Kansas",
        "中性"
      ],
      "summary": "Kansas Fed Composite Index (Dec. 2026) 將於 2026/12/18 00:00 公布，市場關注前值 18、預期 —。",
      "event": "美國 Kansas Fed Composite Index (Dec. 2026)，前值 18、預期 —、實際 14。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://kansascityfed.org",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ]
};
