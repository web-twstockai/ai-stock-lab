window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/31 18:30",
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
      "value": 78,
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
          "31 筆"
        ],
        [
          "三大法人同步買",
          "7 筆"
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
      "id": "inst-6505-20261231",
      "type": "institutional",
      "title": "6505 台塑化",
      "stockCode": "6505",
      "stockName": "台塑化",
      "sector": "油電燃氣業",
      "group": "油電燃氣業",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 3,
        "自營商": 10
      },
      "latestNetBuy": 106,
      "buyVolume": 3375,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/31 18:20",
      "tags": [
        "自營商",
        "連買",
        "油電燃氣業",
        "塑化原料",
        "烯烴類"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 3,375 張，估算金額約 0.00 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 3,375 張；最新日外資 -11,538 張、投信 2,997 張、自營商 106 張。",
      "ai": "法人買盤集中在 油電燃氣業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 148936.798,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/6505.TW/institutional-trading",
        "latestNetBuy": 106,
        "days": 12,
        "latestForeign": -11538,
        "latestTrust": 2997,
        "latestDealer": 106
      }
    },
    {
      "id": "inst-2618-20261231",
      "type": "institutional",
      "title": "2618 長榮航",
      "stockCode": "2618",
      "stockName": "長榮航",
      "sector": "航運業",
      "group": "航運業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 10,
        "投信": 0,
        "自營商": 0
      },
      "latestNetBuy": 12952,
      "buyVolume": 157367,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/31 18:20",
      "tags": [
        "外資",
        "連買",
        "航運業",
        "三通",
        "運輸事業"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 157,367 張，估算金額約 0.00 億元。",
      "event": "外資連買 10 日，近 10 個交易日正買合計 157,367 張；最新日外資 12,952 張、投信 -4,011 張、自營商 -615 張。",
      "ai": "法人買盤集中在 航運業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 165279.043,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2618.TW/institutional-trading",
        "latestNetBuy": 12952,
        "days": 15,
        "latestForeign": 12952,
        "latestTrust": -4011,
        "latestDealer": -615
      }
    },
    {
      "id": "inst-2317-20261231",
      "type": "institutional",
      "title": "2317 鴻海",
      "stockCode": "2317",
      "stockName": "鴻海",
      "sector": "其他電子業",
      "group": "其他電子業",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 1,
        "投信": 0,
        "自營商": 10
      },
      "latestNetBuy": 483,
      "buyVolume": 5639,
      "buyAmount": 12.69,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/31 18:20",
      "tags": [
        "自營商",
        "連買",
        "其他電子業",
        "3D技術",
        "3D感測"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 5,639 張，估算金額約 12.69 億元。",
      "event": "自營商連買 10 日，近 10 個交易日正買合計 5,639 張；最新日外資 618 張、投信 -443 張、自營商 483 張。",
      "ai": "法人買盤集中在 其他電子業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 84364.661,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2317.TW/institutional-trading",
        "latestNetBuy": 483,
        "days": 10,
        "latestForeign": 618,
        "latestTrust": -443,
        "latestDealer": 483
      }
    },
    {
      "id": "inst-2451-20261231",
      "type": "institutional",
      "title": "2451 創見",
      "stockCode": "2451",
      "stockName": "創見",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "投信",
      "direction": "連買",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 0,
        "投信": 10,
        "自營商": 6
      },
      "latestNetBuy": 7640,
      "buyVolume": 45880,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/31 18:20",
      "tags": [
        "投信",
        "連買",
        "半導體",
        "Intel",
        "電子零件元件"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 45,880 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 45,880 張；最新日外資 -1,081 張、投信 7,640 張、自營商 70 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 46730.075,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/2451.TW/institutional-trading",
        "latestNetBuy": 7640,
        "days": 16,
        "latestForeign": -1081,
        "latestTrust": 7640,
        "latestDealer": 70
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
