window.IntelligenceOverviewData = {
  "updatedAt": "2026/12/22 07:46",
  "status": "運作中",
  "cards": [
    {
      "label": "今日偵測情報",
      "value": 254,
      "unit": "筆",
      "icon": "file"
    },
    {
      "label": "高重要度訊號",
      "value": 104,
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
          "32 筆"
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
      "id": "inst-2317-20261221",
      "type": "institutional",
      "title": "2317 鴻海",
      "stockCode": "2317",
      "stockName": "鴻海",
      "sector": "其他電子業",
      "group": "其他電子業",
      "institutionType": "投信",
      "direction": "連買",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 0,
        "投信": 4,
        "自營商": 3
      },
      "latestNetBuy": 10793,
      "buyVolume": 24651,
      "buyAmount": 54.85,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/21 18:20",
      "tags": [
        "投信",
        "連買",
        "其他電子業",
        "3D技術",
        "3D感測"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 24,651 張，估算金額約 54.85 億元。",
      "event": "投信連買 4 日，近 10 個交易日正買合計 24,651 張；最新日外資 -3,283 張、投信 10,793 張、自營商 914 張。",
      "ai": "法人買盤集中在 其他電子業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 59837.797,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2317.TW/institutional-trading",
        "latestNetBuy": 10793,
        "days": 4,
        "latestForeign": -3283,
        "latestTrust": 10793,
        "latestDealer": 914
      }
    },
    {
      "id": "inst-3481-20261221",
      "type": "institutional",
      "title": "3481 群創",
      "stockCode": "3481",
      "stockName": "群創",
      "sector": "光電業",
      "group": "光電業",
      "institutionType": "外資",
      "direction": "同步買超",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 2,
        "投信": 1,
        "自營商": 2
      },
      "latestNetBuy": 17735,
      "buyVolume": 69796,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/12/21 18:20",
      "tags": [
        "外資",
        "同步買超",
        "光電業",
        "Android",
        "AppleCar"
      ],
      "summary": "外資同步買超，近 10 個交易日正買合計 69,796 張，估算金額約 0.00 億元。",
      "event": "外資連買 2 日，近 10 個交易日正買合計 69,796 張；最新日外資 17,735 張、投信 57 張、自營商 3,288 張。",
      "ai": "法人買盤集中在 光電業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 81219.874,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/3481.TW/institutional-trading",
        "latestNetBuy": 17735,
        "days": 2,
        "latestForeign": 17735,
        "latestTrust": 57,
        "latestDealer": 3288
      }
    },
    {
      "id": "inst-2303-20261221",
      "type": "institutional",
      "title": "2303 聯電",
      "stockCode": "2303",
      "stockName": "聯電",
      "sector": "半導體",
      "group": "半導體",
      "institutionType": "投信",
      "direction": "連買",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 0,
        "投信": 2,
        "自營商": 1
      },
      "latestNetBuy": 28331,
      "buyVolume": 58980,
      "buyAmount": 50.72,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/21 18:20",
      "tags": [
        "投信",
        "連買",
        "半導體",
        "手機",
        "車用電子相關"
      ],
      "summary": "投信連買，近 10 個交易日正買合計 58,980 張，估算金額約 50.72 億元。",
      "event": "投信連買 2 日，近 10 個交易日正買合計 58,980 張；最新日外資 -15,729 張、投信 28,331 張、自營商 1,597 張。",
      "ai": "法人買盤集中在 半導體，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 110723.408,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2303.TW/institutional-trading",
        "latestNetBuy": 28331,
        "days": 2,
        "latestForeign": -15729,
        "latestTrust": 28331,
        "latestDealer": 1597
      }
    },
    {
      "id": "inst-1303-20261221",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "外資",
      "direction": "連買",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 2,
        "投信": 0,
        "自營商": 1
      },
      "latestNetBuy": 33138,
      "buyVolume": 66942,
      "buyAmount": 131.88,
      "syncCount": 2,
      "importance": "高",
      "timestamp": "2026/12/21 18:20",
      "tags": [
        "外資",
        "連買",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "外資連買，近 10 個交易日正買合計 66,942 張，估算金額約 131.88 億元。",
      "event": "外資連買 2 日，近 10 個交易日正買合計 66,942 張；最新日外資 33,138 張、投信 -28,485 張、自營商 1,912 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 77916.0,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 33138,
        "days": 2,
        "latestForeign": 33138,
        "latestTrust": -28485,
        "latestDealer": 1912
      }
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
    }
  ],
  "macroEvents": [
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
    }
  ]
};
