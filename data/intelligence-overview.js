window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/14 18:30",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 269,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 59,
      "unit": "筆",
      "icon": "alert",
      "accent": "orange"
    },
    {
      "label": "追蹤標的",
      "value": 95,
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
          "95 筆"
        ],
        [
          "投信連買",
          "30 筆"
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
      "id": "inst-2303-20261214",
      "type": "institutional",
      "title": "2303 聯電",
      "stockCode": "2303",
      "stockName": "聯電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 1,
        "投信": 2,
        "自營商": 1
      },
      "latestNetBuy": 1103,
      "buyVolume": 40082,
      "buyAmount": 33.43,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/14 18:20",
      "tags": [
        "投信",
        "同步買超",
        "半導體",
        "手機",
        "車用電子相關"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 40,082 張，估算金額約 33.43 億元。",
      "event": "投信連買 2 日，近 10 個交易日正買合計 40,082 張；最新日外資 7,374 張、投信 1,103 張、自營商 2,328 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 92952.084,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2303.TW/institutional-trading",
        "latestNetBuy": 1103,
        "days": 2,
        "latestForeign": 7374,
        "latestTrust": 1103,
        "latestDealer": 2328
      }
    },
    {
      "id": "inst-2317-20261214",
      "type": "institutional",
      "title": "2317 鴻海",
      "stockCode": "2317",
      "stockName": "鴻海",
      "sector": "其他電子業",
      "group": "其他電子業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 2,
        "投信": 0,
        "自營商": 1
      },
      "latestNetBuy": 6191,
      "buyVolume": 22965,
      "buyAmount": 47.31,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/14 18:20",
      "tags": [
        "外資",
        "連買",
        "其他電子業",
        "3D技術",
        "3D感測"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 22,965 張，估算金額約 47.31 億元。",
      "event": "外資連買 2 日，近 10 個交易日正買合計 22,965 張；最新日外資 6,191 張、投信 -166 張、自營商 1,298 張。",
      "ai": "法人買盤集中在 其他電子業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 26347.019,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2317.TW/institutional-trading",
        "latestNetBuy": 6191,
        "days": 2,
        "latestForeign": 6191,
        "latestTrust": -166,
        "latestDealer": 1298
      }
    },
    {
      "id": "inst-2610-20261214",
      "type": "institutional",
      "title": "2610 華航",
      "stockCode": "2610",
      "stockName": "華航",
      "sector": "航運業",
      "group": "航運業",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 3,
      "consecutiveBuyDays": 3,
      "streaks": {
        "外資": 3,
        "投信": 1,
        "自營商": 1
      },
      "latestNetBuy": 2802,
      "buyVolume": 17595,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/14 18:20",
      "tags": [
        "外資",
        "同步買超",
        "航運業",
        "三通",
        "官股企業"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 17,595 張，估算金額約 0.00 億元。",
      "event": "外資連買 3 日，近 10 個交易日正買合計 17,595 張；最新日外資 2,802 張、投信 16,530 張、自營商 152 張。",
      "ai": "法人買盤集中在 航運業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 82205.284,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2610.TW/institutional-trading",
        "latestNetBuy": 2802,
        "days": 3,
        "latestForeign": 2802,
        "latestTrust": 16530,
        "latestDealer": 152
      }
    },
    {
      "id": "inst-2105-20261214",
      "type": "institutional",
      "title": "2105 正新",
      "stockCode": "2105",
      "stockName": "正新",
      "sector": "橡膠工業",
      "group": "橡膠工業",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 7,
        "投信": 1,
        "自營商": 6
      },
      "latestNetBuy": 2219,
      "buyVolume": 5900,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/14 18:20",
      "tags": [
        "外資",
        "同步買超",
        "橡膠工業",
        "gogoro電動機車",
        "S&P 台商收成指數"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 5,900 張，估算金額約 0.00 億元。",
      "event": "外資連買 7 日，近 10 個交易日正買合計 5,900 張；最新日外資 2,219 張、投信 6 張、自營商 554 張。",
      "ai": "法人買盤集中在 橡膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 13734.984,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2105.TW/institutional-trading",
        "latestNetBuy": 2219,
        "days": 7,
        "latestForeign": 2219,
        "latestTrust": 6,
        "latestDealer": 554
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
