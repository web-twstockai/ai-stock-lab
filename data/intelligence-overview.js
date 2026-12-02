window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/02 18:30",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 271,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 62,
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
          "39 筆"
        ],
        [
          "三大法人同步買",
          "10 筆"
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
          "32 個"
        ],
        [
          "下一事件",
          "FOMC 利率決議"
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
      "id": "inst-2313-20261202",
      "type": "institutional",
      "title": "2313 華通",
      "stockCode": "2313",
      "stockName": "華通",
      "sector": "電子零組件",
      "group": "電子零組件",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 2,
        "投信": 4,
        "自營商": 2
      },
      "latestNetBuy": 12101,
      "buyVolume": 21394,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/02 18:20",
      "tags": [
        "投信",
        "同步買超",
        "電子零組件",
        "APPLE概念",
        "Android"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 21,394 張，估算金額約 0.00 億元。",
      "event": "投信連買 4 日，近 10 個交易日正買合計 21,394 張；最新日外資 5,845 張、投信 12,101 張、自營商 170 張。",
      "ai": "法人買盤集中在 電子零組件，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 50393.64,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2313.TW/institutional-trading",
        "latestNetBuy": 12101,
        "days": 4,
        "latestForeign": 5845,
        "latestTrust": 12101,
        "latestDealer": 170
      }
    },
    {
      "id": "inst-2886-20261202",
      "type": "institutional",
      "title": "2886 兆豐金",
      "stockCode": "2886",
      "stockName": "兆豐金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "投信",
      "direction": "連買",
      "days": 9,
      "consecutiveBuyDays": 9,
      "streaks": {
        "外資": 0,
        "投信": 9,
        "自營商": 1
      },
      "latestNetBuy": 47501,
      "buyVolume": 258166,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/02 18:20",
      "tags": [
        "投信",
        "連買",
        "金融保險",
        "官股企業",
        "金融業"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 258,166 張，估算金額約 0.00 億元。",
      "event": "投信連買 9 日，近 10 個交易日正買合計 258,166 張；最新日外資 -33,312 張、投信 47,501 張、自營商 602 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 295530.079,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2886.TW/institutional-trading",
        "latestNetBuy": 47501,
        "days": 9,
        "latestForeign": -33312,
        "latestTrust": 47501,
        "latestDealer": 602
      }
    },
    {
      "id": "inst-1303-20261202",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "投信",
      "direction": "連買",
      "days": 6,
      "consecutiveBuyDays": 6,
      "streaks": {
        "外資": 0,
        "投信": 6,
        "自營商": 0
      },
      "latestNetBuy": 970,
      "buyVolume": 17072,
      "buyAmount": 45.58,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/02 18:20",
      "tags": [
        "投信",
        "連買",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 17,072 張，估算金額約 45.58 億元。",
      "event": "投信連買 6 日，近 10 個交易日正買合計 17,072 張；最新日外資 -4,507 張、投信 970 張、自營商 -1,064 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 28919.005,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 970,
        "days": 6,
        "latestForeign": -4507,
        "latestTrust": 970,
        "latestDealer": -1064
      }
    },
    {
      "id": "inst-2317-20261202",
      "type": "institutional",
      "title": "2317 鴻海",
      "stockCode": "2317",
      "stockName": "鴻海",
      "sector": "其他電子業",
      "group": "其他電子業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 5,
      "consecutiveBuyDays": 5,
      "streaks": {
        "外資": 5,
        "投信": 0,
        "自營商": 1
      },
      "latestNetBuy": 816,
      "buyVolume": 41665,
      "buyAmount": 94.37,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/02 18:20",
      "tags": [
        "外資",
        "連買",
        "其他電子業",
        "3D技術",
        "3D感測"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 41,665 張，估算金額約 94.37 億元。",
      "event": "外資連買 5 日，近 10 個交易日正買合計 41,665 張；最新日外資 816 張、投信 -691 張、自營商 148 張。",
      "ai": "法人買盤集中在 其他電子業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 55222.551,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2317.TW/institutional-trading",
        "latestNetBuy": 816,
        "days": 5,
        "latestForeign": 816,
        "latestTrust": -691,
        "latestDealer": 148
      }
    },
    {
      "id": "macro-gdpnow-20261118",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/11/18 00:45 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/18 00:45",
      "previous": "3.5",
      "forecast": "3.5",
      "actual": "3.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/11/18 00:45",
      "tags": [
        "美國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/18 00:45 公布，市場關注前值 3.5、預期 3.5。",
      "event": "美國 GDP 經濟成長率，前值 3.5、預期 3.5、實際 3.4。",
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
      "id": "macro-consumer-price-index-oct-2026-20261118",
      "type": "macro",
      "title": "Consumer Price Index (Oct. 2026)",
      "eventName": "Consumer Price Index (Oct. 2026)",
      "originalEventName": "Consumer Price Index (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "144.1",
      "forecast": "—",
      "actual": "144.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "Consumer",
        "中性"
      ],
      "summary": "Consumer Price Index (Oct. 2026) 將於 2026/11/18 15:00 公布，市場關注前值 144.1、預期 —。",
      "event": "英國 Consumer Price Index (Oct. 2026)，前值 144.1、預期 —、實際 144.9。",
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
      "id": "macro-services-inflation-yoy-oct-2026-20261118",
      "type": "macro",
      "title": "Services Inflation YoY (Oct. 2026)",
      "eventName": "Services Inflation YoY (Oct. 2026)",
      "originalEventName": "Services Inflation YoY (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "3.7",
      "forecast": "3.8",
      "actual": "3.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "Services",
        "偏多"
      ],
      "summary": "Services Inflation YoY (Oct. 2026) 將於 2026/11/18 15:00 公布，市場關注前值 3.7、預期 3.8。",
      "event": "英國 Services Inflation YoY (Oct. 2026)，前值 3.7、預期 3.8、實際 3.7。",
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
      "id": "macro-services-inflation-mom-oct-2026-20261118",
      "type": "macro",
      "title": "Services Inflation MoM (Oct. 2026)",
      "eventName": "Services Inflation MoM (Oct. 2026)",
      "originalEventName": "Services Inflation MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "—",
      "forecast": "0.2",
      "actual": "0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "Services",
        "中性"
      ],
      "summary": "Services Inflation MoM (Oct. 2026) 將於 2026/11/18 15:00 公布，市場關注前值 —、預期 0.2。",
      "event": "英國 Services Inflation MoM (Oct. 2026)，前值 —、預期 0.2、實際 0.2。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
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
      "id": "macro-gdpnow-20261118",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/11/18 00:45 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/18 00:45",
      "previous": "3.5",
      "forecast": "3.5",
      "actual": "3.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/11/18 00:45",
      "tags": [
        "美國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/18 00:45 公布，市場關注前值 3.5、預期 3.5。",
      "event": "美國 GDP 經濟成長率，前值 3.5、預期 3.5、實際 3.4。",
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
      "id": "macro-consumer-price-index-oct-2026-20261118",
      "type": "macro",
      "title": "Consumer Price Index (Oct. 2026)",
      "eventName": "Consumer Price Index (Oct. 2026)",
      "originalEventName": "Consumer Price Index (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "144.1",
      "forecast": "—",
      "actual": "144.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "Consumer",
        "中性"
      ],
      "summary": "Consumer Price Index (Oct. 2026) 將於 2026/11/18 15:00 公布，市場關注前值 144.1、預期 —。",
      "event": "英國 Consumer Price Index (Oct. 2026)，前值 144.1、預期 —、實際 144.9。",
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
      "id": "macro-services-inflation-yoy-oct-2026-20261118",
      "type": "macro",
      "title": "Services Inflation YoY (Oct. 2026)",
      "eventName": "Services Inflation YoY (Oct. 2026)",
      "originalEventName": "Services Inflation YoY (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "3.7",
      "forecast": "3.8",
      "actual": "3.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "Services",
        "偏多"
      ],
      "summary": "Services Inflation YoY (Oct. 2026) 將於 2026/11/18 15:00 公布，市場關注前值 3.7、預期 3.8。",
      "event": "英國 Services Inflation YoY (Oct. 2026)，前值 3.7、預期 3.8、實際 3.7。",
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
      "id": "macro-services-inflation-mom-oct-2026-20261118",
      "type": "macro",
      "title": "Services Inflation MoM (Oct. 2026)",
      "eventName": "Services Inflation MoM (Oct. 2026)",
      "originalEventName": "Services Inflation MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "—",
      "forecast": "0.2",
      "actual": "0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "Services",
        "中性"
      ],
      "summary": "Services Inflation MoM (Oct. 2026) 將於 2026/11/18 15:00 公布，市場關注前值 —、預期 0.2。",
      "event": "英國 Services Inflation MoM (Oct. 2026)，前值 —、預期 0.2、實際 0.2。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-core-inflation-rate-mom-oct-2026-20261118",
      "type": "macro",
      "title": "核心通膨率",
      "eventName": "核心通膨率",
      "originalEventName": "Core Inflation Rate MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "0.2",
      "forecast": "0.3",
      "actual": "0.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "核心通膨率",
        "中性"
      ],
      "summary": "核心通膨率 將於 2026/11/18 15:00 公布，市場關注前值 0.2、預期 0.3。",
      "event": "英國 核心通膨率，前值 0.2、預期 0.3、實際 0.3。",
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
      "id": "macro-inflation-rate-mom-oct-2026-20261118",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "0.4",
      "forecast": "0.5",
      "actual": "0.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "通膨率",
        "中性"
      ],
      "summary": "通膨率 將於 2026/11/18 15:00 公布，市場關注前值 0.4、預期 0.5。",
      "event": "英國 通膨率，前值 0.4、預期 0.5、實際 0.5。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-ppi-core-output-mom-oct-2026-20261118",
      "type": "macro",
      "title": "生產者物價指數 PPI",
      "eventName": "生產者物價指數 PPI",
      "originalEventName": "PPI Core Output MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "0.2",
      "forecast": "0.7",
      "actual": "0.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "生產者物價指數",
        "中性"
      ],
      "summary": "生產者物價指數 PPI 將於 2026/11/18 15:00 公布，市場關注前值 0.2、預期 —。",
      "event": "英國 生產者物價指數 PPI，前值 0.2、預期 —、實際 0.1。",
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
      "id": "macro-cpi-10-20261118",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "居民消費價格指數(CPI) (同比) (10月)",
      "sourcePublishTime": "2026/11/18 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/18 15:00",
      "previous": "3.5%",
      "forecast": "3.6%",
      "actual": "3.6%",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/18 15:00",
      "tags": [
        "英國",
        "消費者物價指數",
        "中性"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/11/18 15:00 公布，市場關注前值 3.5%、預期 3.6%。",
      "event": "英國 消費者物價指數 CPI，前值 3.5%、預期 3.6%、實際 3.6%。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/560254",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    }
  ]
};
