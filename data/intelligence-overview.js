window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/08 07:46",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 243,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 58,
      "unit": "筆",
      "icon": "alert",
      "accent": "orange"
    },
    {
      "label": "追蹤標的",
      "value": 74,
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
          "74 筆"
        ],
        [
          "投信連買",
          "24 筆"
        ],
        [
          "三大法人同步買",
          "12 筆"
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
          "21 個"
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
      "id": "inst-6278-20261207",
      "type": "institutional",
      "title": "6278 台表科",
      "stockCode": "6278",
      "stockName": "台表科",
      "sector": "光電業",
      "group": "光電業",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 2,
        "投信": 1,
        "自營商": 1
      },
      "latestNetBuy": 1488,
      "buyVolume": 2845,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/07 18:20",
      "tags": [
        "外資",
        "同步買超",
        "光電業",
        "iPad Pro",
        "iTV"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 2,845 張，估算金額約 0.00 億元。",
      "event": "外資連買 2 日，近 10 個交易日正買合計 2,845 張；最新日外資 1,488 張、投信 26 張、自營商 80 張。",
      "ai": "法人買盤集中在 光電業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 6385.852,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/6278.TW/institutional-trading",
        "latestNetBuy": 1488,
        "days": 2,
        "latestForeign": 1488,
        "latestTrust": 26,
        "latestDealer": 80
      }
    },
    {
      "id": "inst-2887-20261207",
      "type": "institutional",
      "title": "2887 台新新光金",
      "stockCode": "2887",
      "stockName": "台新新光金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 9,
      "consecutiveBuyDays": 9,
      "streaks": {
        "外資": 0,
        "投信": 1,
        "自營商": 9
      },
      "latestNetBuy": 4709,
      "buyVolume": 17143,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/07 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "金融業",
        "銀行"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 17,143 張，估算金額約 0.00 億元。",
      "event": "自營商連買 9 日，近 10 個交易日正買合計 17,143 張；最新日外資 -24,529 張、投信 11,934 張、自營商 4,709 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 100148.958,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2887.TW/institutional-trading",
        "latestNetBuy": 4709,
        "days": 9,
        "latestForeign": -24529,
        "latestTrust": 11934,
        "latestDealer": 4709
      }
    },
    {
      "id": "inst-2890-20261207",
      "type": "institutional",
      "title": "2890 永豐金",
      "stockCode": "2890",
      "stockName": "永豐金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "投信",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 10,
        "自營商": 1
      },
      "latestNetBuy": 17480,
      "buyVolume": 379700,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/07 18:20",
      "tags": [
        "投信",
        "連買",
        "金融保險",
        "電子商務及延伸",
        "金融業"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 379,700 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 379,700 張；最新日外資 -13,811 張、投信 17,480 張、自營商 590 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 388449.336,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2890.TW/institutional-trading",
        "latestNetBuy": 17480,
        "days": 11,
        "latestForeign": -13811,
        "latestTrust": 17480,
        "latestDealer": 590
      }
    },
    {
      "id": "inst-2892-20261207",
      "type": "institutional",
      "title": "2892 第一金",
      "stockCode": "2892",
      "stockName": "第一金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "投信",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 10,
        "自營商": 0
      },
      "latestNetBuy": 15642,
      "buyVolume": 368284,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/07 18:20",
      "tags": [
        "投信",
        "連買",
        "金融保險",
        "官股企業",
        "電子商務及延伸"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 368,284 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 368,284 張；最新日外資 -20,816 張、投信 15,642 張、自營商 -77 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 371406.16,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2892.TW/institutional-trading",
        "latestNetBuy": 15642,
        "days": 11,
        "latestForeign": -20816,
        "latestTrust": 15642,
        "latestDealer": -77
      }
    },
    {
      "id": "macro-gdp-growth-rate-yoy-final-q3-2026-20261125",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Growth Rate YoY Final (Q3 2026)",
      "sourcePublishTime": "2026/11/25 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/25 15:00",
      "previous": "1",
      "forecast": "1.2",
      "actual": "1.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/11/25 15:00",
      "tags": [
        "德國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/25 15:00 公布，市場關注前值 1、預期 1.2。",
      "event": "德國 GDP 經濟成長率，前值 1、預期 1.2、實際 1.1。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.destatis.de",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-richmond-fed-manufacturing-shipments-index-nov-2026-20261124",
      "type": "macro",
      "title": "Richmond Fed Manufacturing Shipments Index (Nov. 2026)",
      "eventName": "Richmond Fed Manufacturing Shipments Index (Nov. 2026)",
      "originalEventName": "Richmond Fed Manufacturing Shipments Index (Nov. 2026)",
      "sourcePublishTime": "2026/11/24 23:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/24 23:00",
      "previous": "—",
      "forecast": "—",
      "actual": "2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/24 23:00",
      "tags": [
        "美國",
        "Richmond",
        "中性"
      ],
      "summary": "Richmond Fed Manufacturing Shipments Index (Nov. 2026) 將於 2026/11/24 23:00 公布，市場關注前值 —、預期 —。",
      "event": "美國 Richmond Fed Manufacturing Shipments Index (Nov. 2026)，前值 —、預期 —、實際 2。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.richmondfed.org",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-richmond-fed-composite-index-nov-2026-20261124",
      "type": "macro",
      "title": "Richmond Fed Composite Index (Nov. 2026)",
      "eventName": "Richmond Fed Composite Index (Nov. 2026)",
      "originalEventName": "Richmond Fed Composite Index (Nov. 2026)",
      "sourcePublishTime": "2026/11/24 23:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/24 23:00",
      "previous": "-2",
      "forecast": "—",
      "actual": "3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/24 23:00",
      "tags": [
        "美國",
        "Richmond",
        "中性"
      ],
      "summary": "Richmond Fed Composite Index (Nov. 2026) 將於 2026/11/24 23:00 公布，市場關注前值 -2、預期 —。",
      "event": "美國 Richmond Fed Composite Index (Nov. 2026)，前值 -2、預期 —、實際 3。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.richmondfed.org",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-weekly-w-o-nov-2-2026-20261124",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Nov. 2, 2026)",
      "sourcePublishTime": "2026/11/24 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/24 21:15",
      "previous": "23000",
      "forecast": "—",
      "actual": "21000",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/24 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/11/24 21:15 公布，市場關注前值 23000、預期 —。",
      "event": "美國 ADP 就業人數，前值 23000、預期 —、實際 21000。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-adp-employment-change-weekly-w-o-nov-2-2026-20261124",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Nov. 2, 2026)",
      "sourcePublishTime": "2026/11/24 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/24 21:15",
      "previous": "23000",
      "forecast": "—",
      "actual": "21000",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/24 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/11/24 21:15 公布，市場關注前值 23000、預期 —。",
      "event": "美國 ADP 就業人數，前值 23000、預期 —、實際 21000。",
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
      "id": "macro-richmond-fed-manufacturing-shipments-index-nov-2026-20261124",
      "type": "macro",
      "title": "Richmond Fed Manufacturing Shipments Index (Nov. 2026)",
      "eventName": "Richmond Fed Manufacturing Shipments Index (Nov. 2026)",
      "originalEventName": "Richmond Fed Manufacturing Shipments Index (Nov. 2026)",
      "sourcePublishTime": "2026/11/24 23:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/24 23:00",
      "previous": "—",
      "forecast": "—",
      "actual": "2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/24 23:00",
      "tags": [
        "美國",
        "Richmond",
        "中性"
      ],
      "summary": "Richmond Fed Manufacturing Shipments Index (Nov. 2026) 將於 2026/11/24 23:00 公布，市場關注前值 —、預期 —。",
      "event": "美國 Richmond Fed Manufacturing Shipments Index (Nov. 2026)，前值 —、預期 —、實際 2。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.richmondfed.org",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-richmond-fed-composite-index-nov-2026-20261124",
      "type": "macro",
      "title": "Richmond Fed Composite Index (Nov. 2026)",
      "eventName": "Richmond Fed Composite Index (Nov. 2026)",
      "originalEventName": "Richmond Fed Composite Index (Nov. 2026)",
      "sourcePublishTime": "2026/11/24 23:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/24 23:00",
      "previous": "-2",
      "forecast": "—",
      "actual": "3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/24 23:00",
      "tags": [
        "美國",
        "Richmond",
        "中性"
      ],
      "summary": "Richmond Fed Composite Index (Nov. 2026) 將於 2026/11/24 23:00 公布，市場關注前值 -2、預期 —。",
      "event": "美國 Richmond Fed Composite Index (Nov. 2026)，前值 -2、預期 —、實際 3。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.richmondfed.org",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-gdp-growth-rate-yoy-final-q3-2026-20261125",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Growth Rate YoY Final (Q3 2026)",
      "sourcePublishTime": "2026/11/25 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/25 15:00",
      "previous": "1",
      "forecast": "1.2",
      "actual": "1.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/11/25 15:00",
      "tags": [
        "德國",
        "GDP",
        "偏空"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/25 15:00 公布，市場關注前值 1、預期 1.2。",
      "event": "德國 GDP 經濟成長率，前值 1、預期 1.2、實際 1.1。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.destatis.de",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-core-pce-price-index-yoy-oct-2026-20261125",
      "type": "macro",
      "title": "核心 PCE 物價指數",
      "eventName": "核心 PCE 物價指數",
      "originalEventName": "Core PCE Price Index YoY (Oct. 2026)",
      "sourcePublishTime": "2026/11/25 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/25 21:30",
      "previous": "3.1",
      "forecast": "3.2",
      "actual": "3.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/25 21:30",
      "tags": [
        "美國",
        "核心",
        "偏空"
      ],
      "summary": "核心 PCE 物價指數 將於 2026/11/25 21:30 公布，市場關注前值 3.1、預期 3.2。",
      "event": "美國 核心 PCE 物價指數，前值 3.1、預期 3.2、實際 3.3。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "http://www.bea.gov/",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-pce-price-index-mom-oct-2026-20261125",
      "type": "macro",
      "title": "PCE 物價指數",
      "eventName": "PCE 物價指數",
      "originalEventName": "PCE Price Index MoM (Oct. 2026)",
      "sourcePublishTime": "2026/11/25 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/25 21:30",
      "previous": "0.5",
      "forecast": "0.3",
      "actual": "0.3",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/25 21:30",
      "tags": [
        "美國",
        "PCE",
        "中性"
      ],
      "summary": "PCE 物價指數 將於 2026/11/25 21:30 公布，市場關注前值 0.5、預期 0.3。",
      "event": "美國 PCE 物價指數，前值 0.5、預期 0.3、實際 0.3。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "http://www.bea.gov/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-gdp-price-index-qoq-2nd-est-q3-2026-20261125",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Price Index QoQ 2nd Est (Q3 2026)",
      "sourcePublishTime": "2026/11/25 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/25 21:30",
      "previous": "6.4",
      "forecast": "2.3",
      "actual": "1.8",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/25 21:30",
      "tags": [
        "美國",
        "GDP",
        "偏多"
      ],
      "summary": "GDP 經濟成長率 將於 2026/11/25 21:30 公布，市場關注前值 6.4、預期 2.3。",
      "event": "美國 GDP 經濟成長率，前值 6.4、預期 2.3、實際 1.8。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / Investing.com Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "http://www.bea.gov",
      "sourceList": [
        "TradingView Economic Calendar",
        "Investing.com Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-jobless-claims-4-week-average-w-o-nov-16-2026-20261125",
      "type": "macro",
      "title": "初領失業救濟金人數",
      "eventName": "初領失業救濟金人數",
      "originalEventName": "Jobless Claims 4-week Average (w/o Nov. 16, 2026)",
      "sourcePublishTime": "2026/11/25 21:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/25 21:30",
      "previous": "197.5",
      "forecast": "200",
      "actual": "196.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "中高",
      "timestamp": "2026/11/25 21:30",
      "tags": [
        "美國",
        "初領失業救濟金人數",
        "中性"
      ],
      "summary": "初領失業救濟金人數 將於 2026/11/25 21:30 公布，市場關注前值 197.5、預期 —。",
      "event": "美國 初領失業救濟金人數，前值 197.5、預期 —、實際 196.5。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.dol.gov",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ]
};
