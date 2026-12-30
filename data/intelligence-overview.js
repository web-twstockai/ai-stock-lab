window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/30 07:46",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 278,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 103,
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
          "29 筆"
        ],
        [
          "三大法人同步買",
          "13 筆"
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
          "43 個"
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
      "id": "inst-2886-20261229",
      "type": "institutional",
      "title": "2886 兆豐金",
      "stockCode": "2886",
      "stockName": "兆豐金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "外資",
      "direction": "連買",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 7,
        "投信": 0,
        "自營商": 2
      },
      "latestNetBuy": 5848,
      "buyVolume": 482901,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/29 18:20",
      "tags": [
        "外資",
        "連買",
        "金融保險",
        "官股企業",
        "金融業"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 482,901 張，估算金額約 0.00 億元。",
      "event": "外資連買 7 日，近 10 個交易日正買合計 482,901 張；最新日外資 5,848 張、投信 -18,463 張、自營商 92 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 499748.054,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2886.TW/institutional-trading",
        "latestNetBuy": 5848,
        "days": 7,
        "latestForeign": 5848,
        "latestTrust": -18463,
        "latestDealer": 92
      }
    },
    {
      "id": "inst-1303-20261229",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 7,
        "投信": 0,
        "自營商": 1
      },
      "latestNetBuy": 2549,
      "buyVolume": 130825,
      "buyAmount": 240.06,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/29 18:20",
      "tags": [
        "外資",
        "連買",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 130,825 張，估算金額約 240.06 億元。",
      "event": "外資連買 7 日，近 10 個交易日正買合計 130,825 張；最新日外資 2,549 張、投信 -4,851 張、自營商 3,353 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 146966.714,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 2549,
        "days": 7,
        "latestForeign": 2549,
        "latestTrust": -4851,
        "latestDealer": 3353
      }
    },
    {
      "id": "inst-2317-20261229",
      "type": "institutional",
      "title": "2317 鴻海",
      "stockCode": "2317",
      "stockName": "鴻海",
      "sector": "其他電子業",
      "group": "其他電子業",
      "institutionType": "自營商",
      "direction": "同步買超",
      "days": 8,
      "consecutiveBuyDays": 8,
      "streaks": {
        "外資": 2,
        "投信": 1,
        "自營商": 8
      },
      "latestNetBuy": 1110,
      "buyVolume": 5418,
      "buyAmount": 12.19,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/29 18:20",
      "tags": [
        "自營商",
        "同步買超",
        "其他電子業",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商同步買超，近 10 個交易日正買合計 5,418 張，估算金額約 12.19 億元。",
      "event": "自營商連買 8 日，近 10 個交易日正買合計 5,418 張；最新日外資 11,737 張、投信 1,190 張、自營商 1,110 張。",
      "ai": "法人買盤集中在 其他電子業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 95940.676,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2317.TW/institutional-trading",
        "latestNetBuy": 1110,
        "days": 8,
        "latestForeign": 11737,
        "latestTrust": 1190,
        "latestDealer": 1110
      }
    },
    {
      "id": "inst-2382-20261229",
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
      "latestNetBuy": 280,
      "buyVolume": 89544,
      "buyAmount": 265.05,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/29 18:20",
      "tags": [
        "投信",
        "連買",
        "電腦及週邊設備",
        "5G",
        "APPLE概念"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 89,544 張，估算金額約 265.05 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 89,544 張；最新日外資 -198 張、投信 280 張、自營商 -401 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 91708.574,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2382.TW/institutional-trading",
        "latestNetBuy": 280,
        "days": 15,
        "latestForeign": -198,
        "latestTrust": 280,
        "latestDealer": -401
      }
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
    },
    {
      "id": "macro-core-inflation-rate-mom-nov-2026-20261216",
      "type": "macro",
      "title": "核心通膨率",
      "eventName": "核心通膨率",
      "originalEventName": "Core Inflation Rate MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "0.3",
      "forecast": "-0.1",
      "actual": "-0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "核心通膨率",
        "偏多"
      ],
      "summary": "核心通膨率 將於 2026/12/16 15:00 公布，市場關注前值 0.3、預期 -0.1。",
      "event": "英國 核心通膨率，前值 0.3、預期 -0.1、實際 -0.2。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.ons.gov.uk",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ],
  "macroEvents": [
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
    },
    {
      "id": "macro-core-inflation-rate-mom-nov-2026-20261216",
      "type": "macro",
      "title": "核心通膨率",
      "eventName": "核心通膨率",
      "originalEventName": "Core Inflation Rate MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "0.3",
      "forecast": "-0.1",
      "actual": "-0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "核心通膨率",
        "偏多"
      ],
      "summary": "核心通膨率 將於 2026/12/16 15:00 公布，市場關注前值 0.3、預期 -0.1。",
      "event": "英國 核心通膨率，前值 0.3、預期 -0.1、實際 -0.2。",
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
      "id": "macro-inflation-rate-mom-nov-2026-20261216",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "0.5",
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
        "通膨率",
        "偏多"
      ],
      "summary": "通膨率 將於 2026/12/16 15:00 公布，市場關注前值 0.5、預期 -0.1。",
      "event": "英國 通膨率，前值 0.5、預期 -0.1、實際 -0.3。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-ppi-core-output-mom-nov-2026-20261216",
      "type": "macro",
      "title": "生產者物價指數 PPI",
      "eventName": "生產者物價指數 PPI",
      "originalEventName": "PPI Core Output MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "2.9",
      "forecast": "0.1",
      "actual": "0.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "生產者物價指數",
        "中性"
      ],
      "summary": "生產者物價指數 PPI 將於 2026/12/16 15:00 公布，市場關注前值 —、預期 —。",
      "event": "英國 生產者物價指數 PPI，前值 —、預期 —、實際 0.3。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-cpi-11-20261216",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "居民消費價格指數(CPI) (同比) (11月)",
      "sourcePublishTime": "2026/12/16 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/12/16 15:00",
      "previous": "3.6%",
      "forecast": "3.7%",
      "actual": "3.6%",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/12/16 15:00",
      "tags": [
        "英國",
        "消費者物價指數",
        "偏多"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/12/16 15:00 公布，市場關注前值 3.6%、預期 3.7%。",
      "event": "英國 消費者物價指數 CPI，前值 3.6%、預期 3.7%、實際 3.6%。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/562302",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-s-p-global-composite-pmi-flash-dec-2026-20261216",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Flash (Dec. 2026)",
      "sourcePublishTime": "2026/12/16 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/12/16 16:15",
      "previous": "47.1",
      "forecast": "47.7",
      "actual": "46.0",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/16 16:15",
      "tags": [
        "法國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/12/16 16:15 公布，市場關注前值 47.1、預期 47.5。",
      "event": "法國 綜合 PMI，前值 47.1、預期 47.5、實際 46.0。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.pmi.spglobal.com/public",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    }
  ]
};
