window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/16 07:46",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 265,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 65,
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
          "20 筆"
        ],
        [
          "三大法人同步買",
          "11 筆"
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
          "40 個"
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
      "id": "inst-2891-20261215",
      "type": "institutional",
      "title": "2891 中信金",
      "stockCode": "2891",
      "stockName": "中信金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 9,
      "consecutiveBuyDays": 9,
      "streaks": {
        "外資": 1,
        "投信": 0,
        "自營商": 9
      },
      "latestNetBuy": 4554,
      "buyVolume": 11736,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/15 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "金融業",
        "銀行"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 11,736 張，估算金額約 0.00 億元。",
      "event": "自營商連買 9 日，近 10 個交易日正買合計 11,736 張；最新日外資 3,893 張、投信 -13,419 張、自營商 4,554 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 49262.87,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2891.TW/institutional-trading",
        "latestNetBuy": 4554,
        "days": 9,
        "latestForeign": 3893,
        "latestTrust": -13419,
        "latestDealer": 4554
      }
    },
    {
      "id": "inst-2327-20261215",
      "type": "institutional",
      "title": "2327 國巨*",
      "stockCode": "2327",
      "stockName": "國巨*",
      "sector": "電子零組件",
      "group": "電子零組件",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 2,
        "投信": 1,
        "自營商": 2
      },
      "latestNetBuy": 1578,
      "buyVolume": 15405,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/15 18:20",
      "tags": [
        "外資",
        "同步買超",
        "電子零組件",
        "APPLE概念",
        "Android"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 15,405 張，估算金額約 0.00 億元。",
      "event": "外資連買 2 日，近 10 個交易日正買合計 15,405 張；最新日外資 1,578 張、投信 506 張、自營商 58 張。",
      "ai": "法人買盤集中在 電子零組件，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 17057.92,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2327.TW/institutional-trading",
        "latestNetBuy": 1578,
        "days": 2,
        "latestForeign": 1578,
        "latestTrust": 506,
        "latestDealer": 58
      }
    },
    {
      "id": "inst-2887-20261215",
      "type": "institutional",
      "title": "2887 台新新光金",
      "stockCode": "2887",
      "stockName": "台新新光金",
      "sector": "金融保險",
      "group": "金融保險",
      "institutionType": "投信",
      "direction": "連買",
      "days": 7,
      "consecutiveBuyDays": 7,
      "streaks": {
        "外資": 0,
        "投信": 7,
        "自營商": 3
      },
      "latestNetBuy": 19929,
      "buyVolume": 84190,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/15 18:20",
      "tags": [
        "投信",
        "連買",
        "金融保險",
        "金融業",
        "銀行"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 84,190 張，估算金額約 0.00 億元。",
      "event": "投信連買 7 日，近 10 個交易日正買合計 84,190 張；最新日外資 -21,210 張、投信 19,929 張、自營商 7,443 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 128436.71,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2887.TW/institutional-trading",
        "latestNetBuy": 19929,
        "days": 7,
        "latestForeign": -21210,
        "latestTrust": 19929,
        "latestDealer": 7443
      }
    },
    {
      "id": "inst-2412-20261215",
      "type": "institutional",
      "title": "2412 中華電",
      "stockCode": "2412",
      "stockName": "中華電",
      "sector": "通信網路業",
      "group": "通信網路業",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 10,
        "投信": 7,
        "自營商": 2
      },
      "latestNetBuy": 6486,
      "buyVolume": 51049,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/15 18:20",
      "tags": [
        "外資",
        "同步買超",
        "通信網路業",
        "NFC近場通訊",
        "手機"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 51,049 張，估算金額約 0.00 億元。",
      "event": "外資連買 10 日，近 10 個交易日正買合計 51,049 張；最新日外資 6,486 張、投信 1,168 張、自營商 380 張。",
      "ai": "法人買盤集中在 通信網路業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 59118.885,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2412.TW/institutional-trading",
        "latestNetBuy": 6486,
        "days": 11,
        "latestForeign": 6486,
        "latestTrust": 1168,
        "latestDealer": 380
      }
    },
    {
      "id": "macro-gdpnow-20261202",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/02 00:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/02 00:30",
      "previous": "2.9",
      "forecast": "2.9",
      "actual": "3.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/02 00:30",
      "tags": [
        "美國",
        "GDP",
        "偏多"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/02 00:30 公布，市場關注前值 2.9、預期 2.9。",
      "event": "美國 GDP 經濟成長率，前值 2.9、預期 2.9、實際 3.1。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響景氣循環、原物料、工業與科技需求預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "鉅亨網全球經濟指標",
      "sourceUrl": "https://www.cnyes.com/economy/indicator",
      "sourceList": [
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-s-p-global-composite-pmi-final-nov-2026-20261203",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/03 16:50 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/12/03 16:50",
      "previous": "46.6",
      "forecast": "46.2",
      "actual": "47.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/03 16:50",
      "tags": [
        "法國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/12/03 16:50 公布，市場關注前值 46.6、預期 46.2。",
      "event": "法國 綜合 PMI，前值 46.6、預期 46.2、實際 47.1。",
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
      "id": "macro-adp-employment-change-nov-2026-20261202",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change (Nov. 2026)",
      "sourcePublishTime": "2026/12/02 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/02 21:15",
      "previous": "67",
      "forecast": "80",
      "actual": "76",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/02 21:15",
      "tags": [
        "美國",
        "ADP",
        "偏空"
      ],
      "summary": "ADP 就業人數 將於 2026/12/02 21:15 公布，市場關注前值 67、預期 80。",
      "event": "美國 ADP 就業人數，前值 67、預期 80、實際 76。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://adpemploymentreport.com/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-unemployment-rate-oct-2026-20261202",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Oct. 2026)",
      "sourcePublishTime": "2026/12/02 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/02 18:00",
      "previous": "6.5",
      "forecast": "6.5",
      "actual": "6.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/02 18:00",
      "tags": [
        "歐元區",
        "失業率",
        "偏多"
      ],
      "summary": "失業率 將於 2026/12/02 18:00 公布，市場關注前值 6.5、預期 6.5。",
      "event": "歐元區 失業率，前值 6.5、預期 6.5、實際 6.6。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-gdpnow-20261202",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "亞特蘭大聯儲GDPNow",
      "sourcePublishTime": "2026/12/02 00:30 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/02 00:30",
      "previous": "2.9",
      "forecast": "2.9",
      "actual": "3.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響景氣循環、原物料、工業與科技需求預期。",
      "importance": "高",
      "timestamp": "2026/12/02 00:30",
      "tags": [
        "美國",
        "GDP",
        "偏多"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/02 00:30 公布，市場關注前值 2.9、預期 2.9。",
      "event": "美國 GDP 經濟成長率，前值 2.9、預期 2.9、實際 3.1。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響景氣循環、原物料、工業與科技需求預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "鉅亨網全球經濟指標",
      "sourceUrl": "https://www.cnyes.com/economy/indicator",
      "sourceList": [
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-unemployment-rate-oct-2026-20261202",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Oct. 2026)",
      "sourcePublishTime": "2026/12/02 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/02 18:00",
      "previous": "6.5",
      "forecast": "6.5",
      "actual": "6.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/12/02 18:00",
      "tags": [
        "歐元區",
        "失業率",
        "偏多"
      ],
      "summary": "失業率 將於 2026/12/02 18:00 公布，市場關注前值 6.5、預期 6.5。",
      "event": "歐元區 失業率，前值 6.5、預期 6.5、實際 6.6。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-nov-2026-20261202",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change (Nov. 2026)",
      "sourcePublishTime": "2026/12/02 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/02 21:15",
      "previous": "67",
      "forecast": "80",
      "actual": "76",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/02 21:15",
      "tags": [
        "美國",
        "ADP",
        "偏空"
      ],
      "summary": "ADP 就業人數 將於 2026/12/02 21:15 公布，市場關注前值 67、預期 80。",
      "event": "美國 ADP 就業人數，前值 67、預期 80、實際 76。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://adpemploymentreport.com/",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    },
    {
      "id": "macro-s-p-global-composite-pmi-final-nov-2026-20261203",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/03 16:50 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/12/03 16:50",
      "previous": "46.6",
      "forecast": "46.2",
      "actual": "47.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/03 16:50",
      "tags": [
        "法國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/12/03 16:50 公布，市場關注前值 46.6、預期 46.2。",
      "event": "法國 綜合 PMI，前值 46.6、預期 46.2、實際 47.1。",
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
      "id": "macro-s-p-global-services-pmi-final-nov-2026-20261203",
      "type": "macro",
      "title": "服務業 PMI",
      "eventName": "服務業 PMI",
      "originalEventName": "S&P Global Services PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/03 16:50 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/12/03 16:50",
      "previous": "46.2",
      "forecast": "46.6",
      "actual": "47.7",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/03 16:50",
      "tags": [
        "法國",
        "服務業",
        "中性"
      ],
      "summary": "服務業 PMI 將於 2026/12/03 16:50 公布，市場關注前值 46.2、預期 46.6。",
      "event": "法國 服務業 PMI，前值 46.2、預期 46.6、實際 47.7。",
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
      "id": "macro-s-p-global-composite-pmi-final-nov-2026-20261203",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/03 16:55 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/03 16:55",
      "previous": "53.4",
      "forecast": "55",
      "actual": "55.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/03 16:55",
      "tags": [
        "德國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/12/03 16:55 公布，市場關注前值 53.4、預期 55.0。",
      "event": "德國 綜合 PMI，前值 53.4、預期 55.0、實際 55.9。",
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
      "id": "macro-s-p-global-services-pmi-final-nov-2026-20261203",
      "type": "macro",
      "title": "服務業 PMI",
      "eventName": "服務業 PMI",
      "originalEventName": "S&P Global Services PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/03 16:55 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/03 16:55",
      "previous": "52.5",
      "forecast": "54",
      "actual": "55.1",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/03 16:55",
      "tags": [
        "德國",
        "服務業",
        "中性"
      ],
      "summary": "服務業 PMI 將於 2026/12/03 16:55 公布，市場關注前值 52.5、預期 54.0。",
      "event": "德國 服務業 PMI，前值 52.5、預期 54.0、實際 55.1。",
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
      "id": "macro-s-p-global-composite-pmi-final-nov-2026-20261203",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Final (Nov. 2026)",
      "sourcePublishTime": "2026/12/03 17:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/03 17:00",
      "previous": "—",
      "forecast": "51.7",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/03 17:00",
      "tags": [
        "歐元區",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/12/03 17:00 公布，市場關注前值 —、預期 51.7。",
      "event": "歐元區 綜合 PMI，前值 —、預期 51.7、實際 尚未公布。",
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
