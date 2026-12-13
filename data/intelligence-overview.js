window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/13 12:25",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 266,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 50,
      "unit": "筆",
      "icon": "alert",
      "accent": "orange"
    },
    {
      "label": "追蹤標的",
      "value": 97,
      "unit": "家",
      "icon": "target"
    },
    {
      "label": "下一個總經事件",
      "value": "製造業 PMI",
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
          "97 筆"
        ],
        [
          "投信連買",
          "28 筆"
        ],
        [
          "三大法人同步買",
          "5 筆"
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
          "37 個"
        ],
        [
          "下一事件",
          "製造業 PMI"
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
      "id": "inst-2368-20261211",
      "type": "institutional",
      "title": "2368 金像電",
      "stockCode": "2368",
      "stockName": "金像電",
      "sector": "電子零組件",
      "group": "電子零組件",
      "institutionType": "外資",
      "direction": "連買",
      "days": 8,
      "consecutiveBuyDays": 8,
      "streaks": {
        "外資": 8,
        "投信": 0,
        "自營商": 0
      },
      "latestNetBuy": 1226,
      "buyVolume": 12756,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/11 18:20",
      "tags": [
        "外資",
        "連買",
        "電子零組件",
        "5G",
        "APPLE概念"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 12,756 張，估算金額約 0.00 億元。",
      "event": "外資連買 8 日，近 10 個交易日正買合計 12,756 張；最新日外資 1,226 張、投信 -2,739 張、自營商 -53 張。",
      "ai": "法人買盤集中在 電子零組件，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 14513.945,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2368.TW/institutional-trading",
        "latestNetBuy": 1226,
        "days": 8,
        "latestForeign": 1226,
        "latestTrust": -2739,
        "latestDealer": -53
      }
    },
    {
      "id": "inst-2891-20261211",
      "type": "institutional",
      "title": "2891 中信金",
      "stockCode": "2891",
      "stockName": "中信金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 0,
        "投信": 0,
        "自營商": 7
      },
      "latestNetBuy": 2708,
      "buyVolume": 7843,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/11 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "金融業",
        "銀行"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 7,843 張，估算金額約 0.00 億元。",
      "event": "自營商連買 7 日，近 10 個交易日正買合計 7,843 張；最新日外資 -10,694 張、投信 -9,127 張、自營商 2,708 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 58121.485,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2891.TW/institutional-trading",
        "latestNetBuy": 2708,
        "days": 7,
        "latestForeign": -10694,
        "latestTrust": -9127,
        "latestDealer": 2708
      }
    },
    {
      "id": "inst-2382-20261211",
      "type": "institutional",
      "title": "2382 廣達",
      "stockCode": "2382",
      "stockName": "廣達",
      "sector": "電腦及週邊設備",
      "group": "電腦及週邊設備",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 5,
      "consecutiveBuyDays": 5,
      "streaks": {
        "外資": 5,
        "投信": 4,
        "自營商": 1
      },
      "latestNetBuy": 88,
      "buyVolume": 6097,
      "buyAmount": 15.94,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/11 18:20",
      "tags": [
        "外資",
        "同步買超",
        "電腦及週邊設備",
        "5G",
        "APPLE概念"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 6,097 張，估算金額約 15.94 億元。",
      "event": "外資連買 5 日，近 10 個交易日正買合計 6,097 張；最新日外資 88 張、投信 1,222 張、自營商 372 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 12484.566,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2382.TW/institutional-trading",
        "latestNetBuy": 88,
        "days": 5,
        "latestForeign": 88,
        "latestTrust": 1222,
        "latestDealer": 372
      }
    },
    {
      "id": "inst-1229-20261211",
      "type": "institutional",
      "title": "1229 聯華",
      "stockCode": "1229",
      "stockName": "聯華",
      "sector": "食品工業",
      "group": "食品工業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 8,
      "consecutiveBuyDays": 8,
      "streaks": {
        "外資": 8,
        "投信": 1,
        "自營商": 0
      },
      "latestNetBuy": 1462,
      "buyVolume": 10922,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/11 18:20",
      "tags": [
        "外資",
        "連買",
        "食品工業",
        "五倍券",
        "防疫環保"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 10,922 張，估算金額約 0.00 億元。",
      "event": "外資連買 8 日，近 10 個交易日正買合計 10,922 張；最新日外資 1,462 張、投信 6 張、自營商 -155 張。",
      "ai": "法人買盤集中在 食品工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 10959.503,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1229.TW/institutional-trading",
        "latestNetBuy": 1462,
        "days": 8,
        "latestForeign": 1462,
        "latestTrust": 6,
        "latestDealer": -155
      }
    },
    {
      "id": "macro-cpi-11-20261130",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "德國居民消費價格指數(CPI) (月環比) (11月)",
      "sourcePublishTime": "2026/11/30 21:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/30 21:00",
      "previous": "-0.2%",
      "forecast": "-0.3%",
      "actual": "-0.5%",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/30 21:00",
      "tags": [
        "德國",
        "消費者物價指數",
        "偏多"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/11/30 21:00 公布，市場關注前值 -0.2%、預期 -0.3%。",
      "event": "德國 消費者物價指數 CPI，前值 -0.2%、預期 -0.3%、實際 -0.5%。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/561040",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-saxony-cpi-yoy-nov-2026-20261130",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "Saxony CPI YoY (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 17:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/30 17:00",
      "previous": "2.8",
      "forecast": "—",
      "actual": "2.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/30 17:00",
      "tags": [
        "德國",
        "消費者物價指數",
        "中性"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/11/30 17:00 公布，市場關注前值 2.8、預期 —。",
      "event": "德國 消費者物價指數 CPI，前值 2.8、預期 —、實際 2.7。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.statistik.sachsen.de/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-chicago-pmi-nov-2026-20261130",
      "type": "macro",
      "title": "PMI 採購經理人指數",
      "eventName": "PMI 採購經理人指數",
      "originalEventName": "Chicago PMI (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 22:45 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/30 22:45",
      "previous": "55.3",
      "forecast": "55.1",
      "actual": "57.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/30 22:45",
      "tags": [
        "美國",
        "PMI",
        "偏多"
      ],
      "summary": "PMI 採購經理人指數 將於 2026/11/30 22:45 公布，市場關注前值 55.3、預期 55.1。",
      "event": "美國 PMI 採購經理人指數，前值 55.3、預期 55.1、實際 57.4。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://chicago.ismworld.org/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-inflation-rate-mom-prel-nov-2026-20261130",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM Prel (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 21:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/30 21:00",
      "previous": "-0.2",
      "forecast": "-0.3",
      "actual": "-0.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/30 21:00",
      "tags": [
        "德國",
        "通膨率",
        "偏多"
      ],
      "summary": "通膨率 將於 2026/11/30 21:00 公布，市場關注前值 -0.2、預期 -0.3。",
      "event": "德國 通膨率，前值 -0.2、預期 -0.3、實際 -0.5。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.destatis.de",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-saxony-cpi-yoy-nov-2026-20261130",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "Saxony CPI YoY (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 17:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/30 17:00",
      "previous": "2.8",
      "forecast": "—",
      "actual": "2.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/30 17:00",
      "tags": [
        "德國",
        "消費者物價指數",
        "中性"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/11/30 17:00 公布，市場關注前值 2.8、預期 —。",
      "event": "德國 消費者物價指數 CPI，前值 2.8、預期 —、實際 2.7。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.statistik.sachsen.de/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-inflation-rate-mom-prel-nov-2026-20261130",
      "type": "macro",
      "title": "通膨率",
      "eventName": "通膨率",
      "originalEventName": "Inflation Rate MoM Prel (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 21:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/30 21:00",
      "previous": "-0.2",
      "forecast": "-0.3",
      "actual": "-0.5",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/11/30 21:00",
      "tags": [
        "德國",
        "通膨率",
        "偏多"
      ],
      "summary": "通膨率 將於 2026/11/30 21:00 公布，市場關注前值 -0.2、預期 -0.3。",
      "event": "德國 通膨率，前值 -0.2、預期 -0.3、實際 -0.5。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.destatis.de",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-cpi-11-20261130",
      "type": "macro",
      "title": "消費者物價指數 CPI",
      "eventName": "消費者物價指數 CPI",
      "originalEventName": "德國居民消費價格指數(CPI) (月環比) (11月)",
      "sourcePublishTime": "2026/11/30 21:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/30 21:00",
      "previous": "-0.2%",
      "forecast": "-0.3%",
      "actual": "-0.5%",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "高",
      "timestamp": "2026/11/30 21:00",
      "tags": [
        "德國",
        "消費者物價指數",
        "偏多"
      ],
      "summary": "消費者物價指數 CPI 將於 2026/11/30 21:00 公布，市場關注前值 -0.2%、預期 -0.3%。",
      "event": "德國 消費者物價指數 CPI，前值 -0.2%、預期 -0.3%、實際 -0.5%。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "Investing.com Economic Calendar",
      "sourceUrl": "https://hk.investing.com/economic-calendar/561040",
      "sourceList": [
        "Investing.com Economic Calendar"
      ]
    },
    {
      "id": "macro-chicago-pmi-nov-2026-20261130",
      "type": "macro",
      "title": "PMI 採購經理人指數",
      "eventName": "PMI 採購經理人指數",
      "originalEventName": "Chicago PMI (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 22:45 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/30 22:45",
      "previous": "55.3",
      "forecast": "55.1",
      "actual": "57.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/30 22:45",
      "tags": [
        "美國",
        "PMI",
        "偏多"
      ],
      "summary": "PMI 採購經理人指數 將於 2026/11/30 22:45 公布，市場關注前值 55.3、預期 55.1。",
      "event": "美國 PMI 採購經理人指數，前值 55.3、預期 55.1、實際 57.4。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://chicago.ismworld.org/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-dallas-fed-manufacturing-index-nov-2026-20261130",
      "type": "macro",
      "title": "Dallas Fed Manufacturing Index (Nov. 2026)",
      "eventName": "Dallas Fed Manufacturing Index (Nov. 2026)",
      "originalEventName": "Dallas Fed Manufacturing Index (Nov. 2026)",
      "sourcePublishTime": "2026/11/30 23:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/30 23:30",
      "previous": "13.4",
      "forecast": "—",
      "actual": "6.8",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/30 23:30",
      "tags": [
        "美國",
        "Dallas",
        "中性"
      ],
      "summary": "Dallas Fed Manufacturing Index (Nov. 2026) 將於 2026/11/30 23:30 公布，市場關注前值 13.4、預期 —。",
      "event": "美國 Dallas Fed Manufacturing Index (Nov. 2026)，前值 13.4、預期 —、實際 6.8。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.dallasfed.org",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-s-p-global-manufacturing-pmi-final-nov-2026-20261201",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/01 16:50 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/12/01 16:50",
      "previous": "49.5",
      "forecast": "47.9",
      "actual": "47.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/01 16:50",
      "tags": [
        "法國",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/12/01 16:50 公布，市場關注前值 49.5、預期 47.9。",
      "event": "法國 製造業 PMI，前值 49.5、預期 47.9、實際 47.6。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.pmi.spglobal.com/public",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-s-p-global-manufacturing-pmi-final-nov-2026-20261201",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/01 16:55 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/01 16:55",
      "previous": "54.2",
      "forecast": "55",
      "actual": "55.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/01 16:55",
      "tags": [
        "德國",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/12/01 16:55 公布，市場關注前值 54.2、預期 55.0。",
      "event": "德國 製造業 PMI，前值 54.2、預期 55.0、實際 55.1。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.pmi.spglobal.com/public",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-s-p-global-manufacturing-pmi-final-nov-2026-20261201",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/01 17:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/01 17:00",
      "previous": "—",
      "forecast": "52.9",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/01 17:00",
      "tags": [
        "歐元區",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/12/01 17:00 公布，市場關注前值 —、預期 52.9。",
      "event": "歐元區 製造業 PMI，前值 —、預期 52.9、實際 尚未公布。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.pmi.spglobal.com/public",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ]
};
