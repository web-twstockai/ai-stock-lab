window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/23 18:30",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 267,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 91,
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
          "36 筆"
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
          "7 個"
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
      "id": "inst-2330-20261223",
      "type": "institutional",
      "title": "2330 台積電",
      "stockCode": "2330",
      "stockName": "台積電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 8,
      "consecutiveBuyDays": 8,
      "streaks": {
        "外資": 0,
        "投信": 0,
        "自營商": 8
      },
      "latestNetBuy": 438,
      "buyVolume": 10776,
      "buyAmount": 231.15,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/23 18:20",
      "tags": [
        "自營商",
        "連買",
        "半導體",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 10,776 張，估算金額約 231.15 億元。",
      "event": "自營商連買 8 日，近 10 個交易日正買合計 10,776 張；最新日外資 -3,434 張、投信 -67 張、自營商 438 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 27801.392,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2330.TW/institutional-trading",
        "latestNetBuy": 438,
        "days": 8,
        "latestForeign": -3434,
        "latestTrust": -67,
        "latestDealer": 438
      }
    },
    {
      "id": "inst-2886-20261223",
      "type": "institutional",
      "title": "2886 兆豐金",
      "stockCode": "2886",
      "stockName": "兆豐金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 4,
        "投信": 0,
        "自營商": 10
      },
      "latestNetBuy": 594,
      "buyVolume": 17110,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/23 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "官股企業",
        "金融業"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 17,110 張，估算金額約 0.00 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 17,110 張；最新日外資 95,046 張、投信 -104,638 張、自營商 594 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 404517.846,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2886.TW/institutional-trading",
        "latestNetBuy": 594,
        "days": 14,
        "latestForeign": 95046,
        "latestTrust": -104638,
        "latestDealer": 594
      }
    },
    {
      "id": "inst-1303-20261223",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 4,
        "投信": 0,
        "自營商": 3
      },
      "latestNetBuy": 27223,
      "buyVolume": 107641,
      "buyAmount": 205.59,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/23 18:20",
      "tags": [
        "外資",
        "連買",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 107,641 張，估算金額約 205.59 億元。",
      "event": "外資連買 4 日，近 10 個交易日正買合計 107,641 張；最新日外資 27,223 張、投信 -24,153 張、自營商 815 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 118895.922,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 27223,
        "days": 4,
        "latestForeign": 27223,
        "latestTrust": -24153,
        "latestDealer": 815
      }
    },
    {
      "id": "inst-2382-20261223",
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
      "latestNetBuy": 15450,
      "buyVolume": 75753,
      "buyAmount": 217.03,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/23 18:20",
      "tags": [
        "投信",
        "連買",
        "電腦及週邊設備",
        "5G",
        "APPLE概念"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 75,753 張，估算金額約 217.03 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 75,753 張；最新日外資 -7,004 張、投信 15,450 張、自營商 -506 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 79281.584,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2382.TW/institutional-trading",
        "latestNetBuy": 15450,
        "days": 12,
        "latestForeign": -7004,
        "latestTrust": 15450,
        "latestDealer": -506
      }
    },
    {
      "id": "macro-fomc-20261210",
      "type": "macro",
      "title": "FOMC 利率決議",
      "eventName": "FOMC 利率決議",
      "originalEventName": "美聯儲(FOMC)新聞發布會",
      "sourcePublishTime": "2026/12/10 03:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 03:30",
      "previous": "—",
      "forecast": "—",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/12/10 03:30",
      "tags": [
        "美國",
        "FOMC",
        "中性"
      ],
      "summary": "FOMC 利率決議 將於 2026/12/10 03:30 公布，市場關注前值 —、預期 —。",
      "event": "美國 FOMC 利率決議，前值 —、預期 —、實際 尚未公布。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/561431",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-gdpnow-20261210",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/10 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 00:00",
      "previous": "1.6",
      "forecast": "—",
      "actual": "1.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/10 00:00",
      "tags": [
        "美國",
        "GDP",
        "中性"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/10 00:00 公布，市場關注前值 1.6、預期 —。",
      "event": "美國 GDP 經濟成長率，前值 1.6、預期 —、實際 1.5。",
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
      "id": "macro-gdpnow-20261209",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/09 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/09 00:00",
      "previous": "3.1",
      "forecast": "3.1",
      "actual": "1.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/09 00:00",
      "tags": [
        "美國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/09 00:00 公布，市場關注前值 3.1、預期 3.1。",
      "event": "美國 GDP 經濟成長率，前值 3.1、預期 3.1、實際 1.6。",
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
      "id": "macro-interest-rate-dec-10-2026-20261210",
      "type": "macro",
      "title": "FOMC 利率決議",
      "eventName": "FOMC 利率決議",
      "originalEventName": "Interest Rate (Dec. 10, 2026)",
      "sourcePublishTime": "2026/12/10 03:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 03:00",
      "previous": "4",
      "forecast": "4.25",
      "actual": "4.25",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/10 03:00",
      "tags": [
        "美國",
        "FOMC",
        "中性"
      ],
      "summary": "FOMC 利率決議 將於 2026/12/10 03:00 公布，市場關注前值 4、預期 4.25。",
      "event": "美國 FOMC 利率決議，前值 4、預期 4.25、實際 4.25。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar",
      "sourceUrl": "http://www.federalreserve.gov/",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-gdpnow-20261209",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/09 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/09 00:00",
      "previous": "3.1",
      "forecast": "3.1",
      "actual": "1.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/09 00:00",
      "tags": [
        "美國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/09 00:00 公布，市場關注前值 3.1、預期 3.1。",
      "event": "美國 GDP 經濟成長率，前值 3.1、預期 3.1、實際 1.6。",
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
      "id": "macro-gdpnow-20261210",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/10 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 00:00",
      "previous": "1.6",
      "forecast": "—",
      "actual": "1.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/10 00:00",
      "tags": [
        "美國",
        "GDP",
        "中性"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/10 00:00 公布，市場關注前值 1.6、預期 —。",
      "event": "美國 GDP 經濟成長率，前值 1.6、預期 —、實際 1.5。",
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
      "id": "macro-interest-rate-dec-10-2026-20261210",
      "type": "macro",
      "title": "FOMC 利率決議",
      "eventName": "FOMC 利率決議",
      "originalEventName": "Interest Rate (Dec. 10, 2026)",
      "sourcePublishTime": "2026/12/10 03:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 03:00",
      "previous": "4",
      "forecast": "4.25",
      "actual": "4.25",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/10 03:00",
      "tags": [
        "美國",
        "FOMC",
        "中性"
      ],
      "summary": "FOMC 利率決議 將於 2026/12/10 03:00 公布，市場關注前值 4、預期 4.25。",
      "event": "美國 FOMC 利率決議，前值 4、預期 4.25、實際 4.25。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar",
      "sourceUrl": "http://www.federalreserve.gov/",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-fomc-20261210",
      "type": "macro",
      "title": "FOMC 利率決議",
      "eventName": "FOMC 利率決議",
      "originalEventName": "美聯儲(FOMC)新聞發布會",
      "sourcePublishTime": "2026/12/10 03:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 03:30",
      "previous": "—",
      "forecast": "—",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/12/10 03:30",
      "tags": [
        "美國",
        "FOMC",
        "中性"
      ],
      "summary": "FOMC 利率決議 將於 2026/12/10 03:30 公布，市場關注前值 —、預期 —。",
      "event": "美國 FOMC 利率決議，前值 —、預期 —、實際 尚未公布。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/561431",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-inflation-rate-mom-final-nov-2026-20261210",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/10 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/10 15:00",
      "previous": "-0.2",
      "forecast": "—",
      "actual": "-0.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/10 15:00",
      "tags": [
        "德國",
        "通膨率",
        "中性"
      ],
      "summary": "通膨率 將於 2026/12/10 15:00 公布，市場關注前值 -0.2、預期 —。",
      "event": "德國 通膨率，前值 -0.2、預期 —、實際 -0.5。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.destatis.de",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-consumer-price-index-final-nov-2026-20261210",
      "type": "macro",
      "title": "Consumer Price Index Final (Nov. 2026)",
      "eventName": "Consumer Price Index Final (Nov. 2026)",
      "originalEventName": "Consumer Price Index Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/10 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/10 15:00",
      "previous": "126.4",
      "forecast": "—",
      "actual": "125.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/10 15:00",
      "tags": [
        "德國",
        "Consumer",
        "中性"
      ],
      "summary": "Consumer Price Index Final (Nov. 2026) 將於 2026/12/10 15:00 公布，市場關注前值 126.4、預期 —。",
      "event": "德國 Consumer Price Index Final (Nov. 2026)，前值 126.4、預期 —、實際 125.9。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.destatis.de",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-cpi-11-20261210",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "德國居民消費價格指數(CPI) (月環比) (11月)",
      "sourcePublishTime": "2026/12/10 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/10 15:00",
      "previous": "-0.2%",
      "forecast": "-0.5%",
      "actual": "-0.5%",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/12/10 15:00",
      "tags": [
        "德國",
        "消費者物價指數",
        "中性"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/12/10 15:00 公布，市場關注前值 -0.2%、預期 -0.5%。",
      "event": "德國 消費者物價指數 CPI，前值 -0.2%、預期 -0.5%、實際 -0.5%。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/561833",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-core-inflation-rate-mom-nov-2026-20261210",
      "type": "macro",
      "title": "核心通膨率",
      "eventName": "核心通膨率",
      "originalEventName": "Core Inflation Rate MoM (Nov. 2026)",
      "sourcePublishTime": "2026/12/10 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/10 21:30",
      "previous": "0.3",
      "forecast": "0.2",
      "actual": "0.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/10 21:30",
      "tags": [
        "美國",
        "核心通膨率",
        "中性"
      ],
      "summary": "核心通膨率 將於 2026/12/10 21:30 公布，市場關注前值 0.3、預期 0.2。",
      "event": "美國 核心通膨率，前值 0.3、預期 0.2、實際 0.2。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.bls.gov",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ]
};
