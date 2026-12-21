window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/21 07:45",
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
      "value": 82,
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
          "32 筆"
        ],
        [
          "三大法人同步買",
          "17 筆"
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
          "10 個"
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
      "id": "inst-2886-20261218",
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
        "外資": 1,
        "投信": 0,
        "自營商": 10
      },
      "latestNetBuy": 2302,
      "buyVolume": 15573,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/18 18:20",
      "tags": [
        "自營商",
        "連買",
        "金融保險",
        "官股企業",
        "金融業"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 15,573 張，估算金額約 0.00 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 15,573 張；最新日外資 103,537 張、投信 -114,645 張、自營商 2,302 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 132787.155,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2886.TW/institutional-trading",
        "latestNetBuy": 2302,
        "days": 11,
        "latestForeign": 103537,
        "latestTrust": -114645,
        "latestDealer": 2302
      }
    },
    {
      "id": "inst-3231-20261218",
      "type": "institutional",
      "title": "3231 緯創",
      "stockCode": "3231",
      "stockName": "緯創",
      "sector": "電腦及週邊設備",
      "group": "電腦及週邊設備",
      "institutionType": "自營商",
      "direction": "同步買超",
      "days": 3,
      "consecutiveBuyDays": 3,
      "streaks": {
        "外資": 1,
        "投信": 2,
        "自營商": 3
      },
      "latestNetBuy": 124,
      "buyVolume": 3633,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/18 18:20",
      "tags": [
        "自營商",
        "同步買超",
        "電腦及週邊設備",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商同步買超，近 10 個交易日正買合計 3,633 張，估算金額約 0.00 億元。",
      "event": "自營商連買 3 日，近 10 個交易日正買合計 3,633 張；最新日外資 2,019 張、投信 8,808 張、自營商 124 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 42668.246,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/3231.TW/institutional-trading",
        "latestNetBuy": 124,
        "days": 3,
        "latestForeign": 2019,
        "latestTrust": 8808,
        "latestDealer": 124
      }
    },
    {
      "id": "inst-6285-20261218",
      "type": "institutional",
      "title": "6285 啟碁",
      "stockCode": "6285",
      "stockName": "啟碁",
      "sector": "通信網路業",
      "group": "通信網路業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 2,
        "投信": 10,
        "自營商": 1
      },
      "latestNetBuy": 5834,
      "buyVolume": 20233,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/18 18:20",
      "tags": [
        "投信",
        "同步買超",
        "通信網路業",
        "車用電子",
        "網通設備"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 20,233 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 20,233 張；最新日外資 6,523 張、投信 5,834 張、自營商 183 張。",
      "ai": "法人買盤集中在 通信網路業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 34096.716,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/6285.TW/institutional-trading",
        "latestNetBuy": 5834,
        "days": 10,
        "latestForeign": 6523,
        "latestTrust": 5834,
        "latestDealer": 183
      }
    },
    {
      "id": "inst-2382-20261218",
      "type": "institutional",
      "title": "2382 廣達",
      "stockCode": "2382",
      "stockName": "廣達",
      "sector": "電腦及週邊設備",
      "group": "電腦及週邊設備",
      "institutionType": "投信",
      "direction": "連買",
      "days": 9,
      "consecutiveBuyDays": 9,
      "streaks": {
        "外資": 0,
        "投信": 9,
        "自營商": 0
      },
      "latestNetBuy": 23236,
      "buyVolume": 29098,
      "buyAmount": 81.77,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/18 18:20",
      "tags": [
        "投信",
        "連買",
        "電腦及週邊設備",
        "5G",
        "APPLE概念"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 29,098 張，估算金額約 81.77 億元。",
      "event": "投信連買 9 日，近 10 個交易日正買合計 29,098 張；最新日外資 -19,456 張、投信 23,236 張、自營商 -86 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 36708.077,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2382.TW/institutional-trading",
        "latestNetBuy": 23236,
        "days": 9,
        "latestForeign": -19456,
        "latestTrust": 23236,
        "latestDealer": -86
      }
    },
    {
      "id": "macro-gdp-growth-rate-qoq-3rd-est-q3-2026-20261207",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Growth Rate QoQ 3rd Est (Q3 2026)",
      "sourcePublishTime": "2026/12/07 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/07 18:00",
      "previous": "0.6",
      "forecast": "0.4",
      "actual": "0.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/12/07 18:00",
      "tags": [
        "歐元區",
        "GDP",
        "中性"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/07 18:00 公布，市場關注前值 0.6、預期 0.4。",
      "event": "歐元區 GDP 經濟成長率，前值 0.6、預期 0.4、實際 0.4。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-united-states-ny-fed-consumer-expectation-ny-fed-inflation-expectation-1yr-nov-2026-20261208",
      "type": "macro",
      "title": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)",
      "eventName": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)",
      "originalEventName": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)",
      "sourcePublishTime": "2026/12/08 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/08 00:00",
      "previous": "3.9",
      "forecast": "—",
      "actual": "3.49",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/08 00:00",
      "tags": [
        "美國",
        "United",
        "中性"
      ],
      "summary": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026) 將於 2026/12/08 00:00 公布，市場關注前值 3.9、預期 —。",
      "event": "美國 United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)，前值 3.9、預期 —、實際 3.49。",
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
      "id": "macro-employment-change-qoq-final-q3-2026-20261207",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Employment Change QoQ Final (Q3 2026)",
      "sourcePublishTime": "2026/12/07 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/07 18:00",
      "previous": "0.1",
      "forecast": "—",
      "actual": "0.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/07 18:00",
      "tags": [
        "歐元區",
        "就業人數變化",
        "中性"
      ],
      "summary": "就業人數變化 將於 2026/12/07 18:00 公布，市場關注前值 0.5、預期 —。",
      "event": "歐元區 就業人數變化，前值 0.5、預期 —、實際 0.4。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-manufacturing-output-at-current-prices-yoy-oct-2026-20261207",
      "type": "macro",
      "title": "Manufacturing Output at Current Prices YoY (Oct. 2026)",
      "eventName": "Manufacturing Output at Current Prices YoY (Oct. 2026)",
      "originalEventName": "Manufacturing Output at Current Prices YoY (Oct. 2026)",
      "sourcePublishTime": "2026/12/07 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/07 15:00",
      "previous": "7.65",
      "forecast": "—",
      "actual": "3.92",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/07 15:00",
      "tags": [
        "德國",
        "Manufacturing",
        "中性"
      ],
      "summary": "Manufacturing Output at Current Prices YoY (Oct. 2026) 將於 2026/12/07 15:00 公布，市場關注前值 7.65、預期 —。",
      "event": "德國 Manufacturing Output at Current Prices YoY (Oct. 2026)，前值 7.65、預期 —、實際 3.92。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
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
      "id": "macro-manufacturing-output-at-current-prices-yoy-oct-2026-20261207",
      "type": "macro",
      "title": "Manufacturing Output at Current Prices YoY (Oct. 2026)",
      "eventName": "Manufacturing Output at Current Prices YoY (Oct. 2026)",
      "originalEventName": "Manufacturing Output at Current Prices YoY (Oct. 2026)",
      "sourcePublishTime": "2026/12/07 15:00 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/12/07 15:00",
      "previous": "7.65",
      "forecast": "—",
      "actual": "3.92",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/07 15:00",
      "tags": [
        "德國",
        "Manufacturing",
        "中性"
      ],
      "summary": "Manufacturing Output at Current Prices YoY (Oct. 2026) 將於 2026/12/07 15:00 公布，市場關注前值 7.65、預期 —。",
      "event": "德國 Manufacturing Output at Current Prices YoY (Oct. 2026)，前值 7.65、預期 —、實際 3.92。",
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
      "id": "macro-gdp-growth-rate-qoq-3rd-est-q3-2026-20261207",
      "type": "macro",
      "title": "GDP 經濟成長率",
      "eventName": "GDP 經濟成長率",
      "originalEventName": "GDP Growth Rate QoQ 3rd Est (Q3 2026)",
      "sourcePublishTime": "2026/12/07 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/07 18:00",
      "previous": "0.6",
      "forecast": "0.4",
      "actual": "0.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "高",
      "timestamp": "2026/12/07 18:00",
      "tags": [
        "歐元區",
        "GDP",
        "中性"
      ],
      "summary": "GDP 經濟成長率 將於 2026/12/07 18:00 公布，市場關注前值 0.6、預期 0.4。",
      "event": "歐元區 GDP 經濟成長率，前值 0.6、預期 0.4、實際 0.4。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-employment-change-qoq-final-q3-2026-20261207",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Employment Change QoQ Final (Q3 2026)",
      "sourcePublishTime": "2026/12/07 18:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/12/07 18:00",
      "previous": "0.1",
      "forecast": "—",
      "actual": "0.4",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/07 18:00",
      "tags": [
        "歐元區",
        "就業人數變化",
        "中性"
      ],
      "summary": "就業人數變化 將於 2026/12/07 18:00 公布，市場關注前值 0.5、預期 —。",
      "event": "歐元區 就業人數變化，前值 0.5、預期 —、實際 0.4。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://ec.europa.eu/eurostat/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-united-states-ny-fed-consumer-expectation-ny-fed-inflation-expectation-1yr-nov-2026-20261208",
      "type": "macro",
      "title": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)",
      "eventName": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)",
      "originalEventName": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)",
      "sourcePublishTime": "2026/12/08 00:00 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/08 00:00",
      "previous": "3.9",
      "forecast": "—",
      "actual": "3.49",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響美債殖利率、降息預期、科技股與金融股評價。",
      "importance": "中高",
      "timestamp": "2026/12/08 00:00",
      "tags": [
        "美國",
        "United",
        "中性"
      ],
      "summary": "United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026) 將於 2026/12/08 00:00 公布，市場關注前值 3.9、預期 —。",
      "event": "美國 United States-NY Fed Consumer Expectation-NY Fed Inflation Expectation 1yr * (Nov. 2026)，前值 3.9、預期 —、實際 3.49。",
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
      "id": "macro-adp-employment-change-weekly-w-o-nov-9-2026-20261208",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Nov. 9, 2026)",
      "sourcePublishTime": "2026/12/08 20:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/08 20:15",
      "previous": "21000",
      "forecast": "—",
      "actual": "16500",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/08 20:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/12/08 20:15 公布，市場關注前值 21000、預期 —。",
      "event": "美國 ADP 就業人數，前值 21000、預期 —、實際 16500。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://tw.tradingview.com/economic-calendar/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-weekly-w-o-nov-16-2026-20261208",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Nov. 16, 2026)",
      "sourcePublishTime": "2026/12/08 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/12/08 21:15",
      "previous": "16500",
      "forecast": "—",
      "actual": "12000",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/12/08 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/12/08 21:15 公布，市場關注前值 16500、預期 —。",
      "event": "美國 ADP 就業人數，前值 16500、預期 —、實際 12000。",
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
    }
  ]
};
