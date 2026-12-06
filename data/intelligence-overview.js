window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/06 07:45",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 276,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 61,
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
          "33 筆"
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
          "19 個"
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
      "id": "inst-4576-20261204",
      "type": "institutional",
      "title": "4576 大銀微系統",
      "stockCode": "4576",
      "stockName": "大銀微系統",
      "sector": "電機機械",
      "group": "電機機械",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 10,
      "consecutiveBuyDays": 10,
      "streaks": {
        "外資": 10,
        "投信": 4,
        "自營商": 7
      },
      "latestNetBuy": 1850,
      "buyVolume": 4302,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/04 18:20",
      "tags": [
        "外資",
        "同步買超",
        "電機機械",
        "全球產業缺工受惠",
        "機械零組件"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 4,302 張，估算金額約 0.00 億元。",
      "event": "外資連買 10 日，近 10 個交易日正買合計 4,302 張；最新日外資 1,850 張、投信 49 張、自營商 2 張。",
      "ai": "法人買盤集中在 電機機械，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 5108.668,
      "yahooVerification": {
        "status": "days-different",
        "source": "https://tw.stock.yahoo.com/quote/4576.TW/institutional-trading",
        "latestNetBuy": 1850,
        "days": 11,
        "latestForeign": 1850,
        "latestTrust": 49,
        "latestDealer": 2
      }
    },
    {
      "id": "inst-2890-20261204",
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
        "自營商": 0
      },
      "latestNetBuy": 51817,
      "buyVolume": 380685,
      "buyAmount": 0,
      "syncCount": 1,
      "importance": "高",
      "timestamp": "2026/12/04 18:20",
      "tags": [
        "投信",
        "連買",
        "金融保險",
        "電子商務及延伸",
        "金融業"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 380,685 張，估算金額約 0.00 億元。",
      "event": "投信連買 10 日，近 10 個交易日正買合計 380,685 張；最新日外資 -19,001 張、投信 51,817 張、自營商 -2,898 張。",
      "ai": "法人買盤集中在 金融保險，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 389011.708,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2890.TW/institutional-trading",
        "latestNetBuy": 51817,
        "days": 10,
        "latestForeign": -19001,
        "latestTrust": 51817,
        "latestDealer": -2898
      }
    },
    {
      "id": "inst-3045-20261204",
      "type": "institutional",
      "title": "3045 台灣大",
      "stockCode": "3045",
      "stockName": "台灣大",
      "sector": "通信網路業",
      "group": "通信網路業",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 8,
      "consecutiveBuyDays": 8,
      "streaks": {
        "外資": 5,
        "投信": 0,
        "自營商": 8
      },
      "latestNetBuy": 264,
      "buyVolume": 3303,
      "buyAmount": 0,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/04 18:20",
      "tags": [
        "自營商",
        "連買",
        "通信網路業",
        "5G",
        "NFC近場通訊"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 3,303 張，估算金額約 0.00 億元。",
      "event": "自營商連買 8 日，近 10 個交易日正買合計 3,303 張；最新日外資 6,552 張、投信 -37 張、自營商 264 張。",
      "ai": "法人買盤集中在 通信網路業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 45983.028,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/3045.TW/institutional-trading",
        "latestNetBuy": 264,
        "days": 8,
        "latestForeign": 6552,
        "latestTrust": -37,
        "latestDealer": 264
      }
    },
    {
      "id": "inst-2382-20261204",
      "type": "institutional",
      "title": "2382 廣達",
      "stockCode": "2382",
      "stockName": "廣達",
      "sector": "電腦及週邊設備",
      "group": "電腦及週邊設備",
      "institutionType": "自營商",
      "direction": "連買",
      "days": 5,
      "consecutiveBuyDays": 5,
      "streaks": {
        "外資": 0,
        "投信": 1,
        "自營商": 5
      },
      "latestNetBuy": 167,
      "buyVolume": 2411,
      "buyAmount": 6.51,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/04 18:20",
      "tags": [
        "自營商",
        "連買",
        "電腦及週邊設備",
        "5G",
        "APPLE概念"
      ],
      "summary": "自營商連買，近 10 個交易日正買合計 2,411 張，估算金額約 6.51 億元。",
      "event": "自營商連買 5 日，近 10 個交易日正買合計 2,411 張；最新日外資 -1,200 張、投信 2 張、自營商 167 張。",
      "ai": "法人買盤集中在 電腦及週邊設備，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 17967.978,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2382.TW/institutional-trading",
        "latestNetBuy": 167,
        "days": 5,
        "latestForeign": -1200,
        "latestTrust": 2,
        "latestDealer": 167
      }
    },
    {
      "id": "macro-s-p-global-composite-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:30 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/23 16:30",
      "previous": "53.4",
      "forecast": "53.4",
      "actual": "55.0",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:30",
      "tags": [
        "德國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/11/23 16:30 公布，市場關注前值 53.4、預期 52.9。",
      "event": "德國 綜合 PMI，前值 53.4、預期 52.9、實際 55.0。",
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
      "id": "macro-s-p-global-composite-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/23 16:15",
      "previous": "46.6",
      "forecast": "47.9",
      "actual": "46.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:15",
      "tags": [
        "法國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/11/23 16:15 公布，市場關注前值 46.6、預期 46.0。",
      "event": "法國 綜合 PMI，前值 46.6、預期 46.0、實際 46.2。",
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
      "id": "macro-s-p-global-manufacturing-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/23 16:15",
      "previous": "49.5",
      "forecast": "49.9",
      "actual": "47.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:15",
      "tags": [
        "法國",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/11/23 16:15 公布，市場關注前值 49.5、預期 49.5。",
      "event": "法國 製造業 PMI，前值 49.5、預期 49.5、實際 47.9。",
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
      "id": "macro-s-p-global-services-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "服務業 PMI",
      "eventName": "服務業 PMI",
      "originalEventName": "S&P Global Services PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/23 16:15",
      "previous": "46.2",
      "forecast": "47.5",
      "actual": "46.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:15",
      "tags": [
        "法國",
        "服務業",
        "中性"
      ],
      "summary": "服務業 PMI 將於 2026/11/23 16:15 公布，市場關注前值 46.2、預期 46.5。",
      "event": "法國 服務業 PMI，前值 46.2、預期 46.5、實際 46.6。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar / 鉅亨網全球經濟指標",
      "sourceUrl": "https://www.pmi.spglobal.com/public",
      "sourceList": [
        "TradingView Economic Calendar",
        "鉅亨網全球經濟指標"
      ]
    }
  ],
  "macroEvents": [
    {
      "id": "macro-s-p-global-composite-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/23 16:15",
      "previous": "46.6",
      "forecast": "47.9",
      "actual": "46.2",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:15",
      "tags": [
        "法國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/11/23 16:15 公布，市場關注前值 46.6、預期 46.0。",
      "event": "法國 綜合 PMI，前值 46.6、預期 46.0、實際 46.2。",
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
      "id": "macro-s-p-global-manufacturing-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/23 16:15",
      "previous": "49.5",
      "forecast": "49.9",
      "actual": "47.9",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:15",
      "tags": [
        "法國",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/11/23 16:15 公布，市場關注前值 49.5、預期 49.5。",
      "event": "法國 製造業 PMI，前值 49.5、預期 49.5、實際 47.9。",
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
      "id": "macro-s-p-global-services-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "服務業 PMI",
      "eventName": "服務業 PMI",
      "originalEventName": "S&P Global Services PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:15 Asia/Taipei",
      "country": "法國",
      "publishTime": "2026/11/23 16:15",
      "previous": "46.2",
      "forecast": "47.5",
      "actual": "46.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:15",
      "tags": [
        "法國",
        "服務業",
        "中性"
      ],
      "summary": "服務業 PMI 將於 2026/11/23 16:15 公布，市場關注前值 46.2、預期 46.5。",
      "event": "法國 服務業 PMI，前值 46.2、預期 46.5、實際 46.6。",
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
      "id": "macro-s-p-global-composite-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:30 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/23 16:30",
      "previous": "53.4",
      "forecast": "53.4",
      "actual": "55.0",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:30",
      "tags": [
        "德國",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/11/23 16:30 公布，市場關注前值 53.4、預期 52.9。",
      "event": "德國 綜合 PMI，前值 53.4、預期 52.9、實際 55.0。",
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
      "id": "macro-s-p-global-manufacturing-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:30 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/23 16:30",
      "previous": "54.2",
      "forecast": "54.1",
      "actual": "55.0",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:30",
      "tags": [
        "德國",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/11/23 16:30 公布，市場關注前值 54.2、預期 53.8。",
      "event": "德國 製造業 PMI，前值 54.2、預期 53.8、實際 55.0。",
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
      "id": "macro-s-p-global-services-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "服務業 PMI",
      "eventName": "服務業 PMI",
      "originalEventName": "S&P Global Services PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 16:30 Asia/Taipei",
      "country": "德國",
      "publishTime": "2026/11/23 16:30",
      "previous": "52.5",
      "forecast": "52.3",
      "actual": "54.0",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 16:30",
      "tags": [
        "德國",
        "服務業",
        "中性"
      ],
      "summary": "服務業 PMI 將於 2026/11/23 16:30 公布，市場關注前值 52.5、預期 52.0。",
      "event": "德國 服務業 PMI，前值 52.5、預期 52.0、實際 54.0。",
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
      "id": "macro-s-p-global-composite-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "綜合 PMI",
      "eventName": "綜合 PMI",
      "originalEventName": "S&P Global Composite PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 17:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/11/23 17:00",
      "previous": "—",
      "forecast": "52",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 17:00",
      "tags": [
        "歐元區",
        "綜合",
        "中性"
      ],
      "summary": "綜合 PMI 將於 2026/11/23 17:00 公布，市場關注前值 —、預期 52。",
      "event": "歐元區 綜合 PMI，前值 —、預期 52、實際 尚未公布。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "https://www.pmi.spglobal.com/public",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-s-p-global-manufacturing-pmi-flash-nov-2026-20261123",
      "type": "macro",
      "title": "製造業 PMI",
      "eventName": "製造業 PMI",
      "originalEventName": "S&P Global Manufacturing PMI Flash (Nov. 2026)",
      "sourcePublishTime": "2026/11/23 17:00 Asia/Taipei",
      "country": "歐元區",
      "publishTime": "2026/11/23 17:00",
      "previous": "—",
      "forecast": "52.8",
      "actual": null,
      "status": "等待公布",
      "statusLevel": "upcoming",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/23 17:00",
      "tags": [
        "歐元區",
        "製造業",
        "中性"
      ],
      "summary": "製造業 PMI 將於 2026/11/23 17:00 公布，市場關注前值 —、預期 52.8。",
      "event": "歐元區 製造業 PMI，前值 —、預期 52.8、實際 尚未公布。",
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
