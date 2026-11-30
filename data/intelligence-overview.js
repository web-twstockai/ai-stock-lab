window.IntelligenceOverviewData = {
  "updatedAt": "2026/11/30 18:30",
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
      "value": 68,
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
          "27 筆"
        ],
        [
          "三大法人同步買",
          "18 筆"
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
          "45 個"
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
      "id": "inst-1303-20261130",
      "type": "institutional",
      "title": "1303 南亞",
      "stockCode": "1303",
      "stockName": "南亞",
      "sector": "塑膠工業",
      "group": "塑膠工業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 1,
        "投信": 4,
        "自營商": 1
      },
      "latestNetBuy": 1705,
      "buyVolume": 14490,
      "buyAmount": 34.92,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/11/30 18:20",
      "tags": [
        "投信",
        "同步買超",
        "塑膠工業",
        "APPLE概念",
        "越南設廠"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 14,490 張，估算金額約 34.92 億元。",
      "event": "投信連買 4 日，近 10 個交易日正買合計 14,490 張；最新日外資 1,831 張、投信 1,705 張、自營商 410 張。",
      "ai": "法人買盤集中在 塑膠工業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 28727.789,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/1303.TW/institutional-trading",
        "latestNetBuy": 1705,
        "days": 4,
        "latestForeign": 1831,
        "latestTrust": 1705,
        "latestDealer": 410
      }
    },
    {
      "id": "inst-3481-20261130",
      "type": "institutional",
      "title": "3481 群創",
      "stockCode": "3481",
      "stockName": "群創",
      "sector": "光電業",
      "group": "光電業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 4,
      "consecutiveBuyDays": 4,
      "streaks": {
        "外資": 3,
        "投信": 4,
        "自營商": 1
      },
      "latestNetBuy": 1227,
      "buyVolume": 7603,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/11/30 18:20",
      "tags": [
        "投信",
        "同步買超",
        "光電業",
        "Android",
        "AppleCar"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 7,603 張，估算金額約 0.00 億元。",
      "event": "投信連買 4 日，近 10 個交易日正買合計 7,603 張；最新日外資 22,983 張、投信 1,227 張、自營商 2,232 張。",
      "ai": "法人買盤集中在 光電業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 135882.043,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/3481.TW/institutional-trading",
        "latestNetBuy": 1227,
        "days": 4,
        "latestForeign": 22983,
        "latestTrust": 1227,
        "latestDealer": 2232
      }
    },
    {
      "id": "inst-2610-20261130",
      "type": "institutional",
      "title": "2610 華航",
      "stockCode": "2610",
      "stockName": "華航",
      "sector": "航運業",
      "group": "航運業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 1,
        "投信": 2,
        "自營商": 1
      },
      "latestNetBuy": 6411,
      "buyVolume": 23374,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/11/30 18:20",
      "tags": [
        "投信",
        "同步買超",
        "航運業",
        "三通",
        "官股企業"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 23,374 張，估算金額約 0.00 億元。",
      "event": "投信連買 2 日，近 10 個交易日正買合計 23,374 張；最新日外資 9,536 張、投信 6,411 張、自營商 1,380 張。",
      "ai": "法人買盤集中在 航運業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 94086.477,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2610.TW/institutional-trading",
        "latestNetBuy": 6411,
        "days": 2,
        "latestForeign": 9536,
        "latestTrust": 6411,
        "latestDealer": 1380
      }
    },
    {
      "id": "inst-2618-20261130",
      "type": "institutional",
      "title": "2618 長榮航",
      "stockCode": "2618",
      "stockName": "長榮航",
      "sector": "航運業",
      "group": "航運業",
      "institutionType": "投信",
      "direction": "同步買超",
      "days": 2,
      "consecutiveBuyDays": 2,
      "streaks": {
        "外資": 1,
        "投信": 2,
        "自營商": 1
      },
      "latestNetBuy": 11870,
      "buyVolume": 38962,
      "buyAmount": 0,
      "syncCount": 3,
      "importance": "高",
      "timestamp": "2026/11/30 18:20",
      "tags": [
        "投信",
        "同步買超",
        "航運業",
        "三通",
        "運輸事業"
      ],
      "summary": "投信同步買超，近 10 個交易日正買合計 38,962 張，估算金額約 0.00 億元。",
      "event": "投信連買 2 日，近 10 個交易日正買合計 38,962 張；最新日外資 25,604 張、投信 11,870 張、自營商 779 張。",
      "ai": "法人買盤集中在 航運業，若量能與價格同步維持，代表資金對該標的評價正在升溫。",
      "impact": "短線可能提升市場關注度，並帶動同族群資金比較效應。",
      "risk": "法人買超不保證股價延續，仍需搭配價格位置、成交量與大盤風險判斷。",
      "source": "TWSE T86 / TPEx dailyTrade 三大法人買賣超；Yahoo 股市法人買賣交叉驗證",
      "totalPositiveLots": 88741.269,
      "yahooVerification": {
        "status": "matched",
        "source": "https://tw.stock.yahoo.com/quote/2618.TW/institutional-trading",
        "latestNetBuy": 11870,
        "days": 2,
        "latestForeign": 25604,
        "latestTrust": 11870,
        "latestDealer": 779
      }
    },
    {
      "id": "macro-hmrc-payrolls-change-oct-2026-20261117",
      "type": "macro",
      "title": "非農就業人數",
      "eventName": "非農就業人數",
      "originalEventName": "HMRC Payrolls Change (Oct. 2026)",
      "sourcePublishTime": "2026/11/17 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/17 15:00",
      "previous": "20",
      "forecast": "—",
      "actual": "-34",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "高",
      "timestamp": "2026/11/17 15:00",
      "tags": [
        "英國",
        "非農就業人數",
        "中性"
      ],
      "summary": "非農就業人數 將於 2026/11/17 15:00 公布，市場關注前值 20、預期 —。",
      "event": "英國 非農就業人數，前值 20、預期 —、實際 -34。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-weekly-w-o-oct-26-2026-20261117",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Oct. 26, 2026)",
      "sourcePublishTime": "2026/11/17 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/17 21:15",
      "previous": "19250",
      "forecast": "—",
      "actual": "23000",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/17 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/11/17 21:15 公布，市場關注前值 19250、預期 —。",
      "event": "美國 ADP 就業人數，前值 19250、預期 —、實際 23000。",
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
      "id": "macro-employment-change-sep-2026-20261117",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Employment Change (Sep. 2026)",
      "sourcePublishTime": "2026/11/17 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/17 15:00",
      "previous": "102",
      "forecast": "136",
      "actual": "156",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/17 15:00",
      "tags": [
        "英國",
        "就業人數變化",
        "偏多"
      ],
      "summary": "就業人數變化 將於 2026/11/17 15:00 公布，市場關注前值 102、預期 136。",
      "event": "英國 就業人數變化，前值 102、預期 136、實際 156。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-unemployment-rate-sep-2026-20261117",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Sep. 2026)",
      "sourcePublishTime": "2026/11/17 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/17 15:00",
      "previous": "4.7",
      "forecast": "4.7",
      "actual": "4.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/17 15:00",
      "tags": [
        "英國",
        "失業率",
        "偏空"
      ],
      "summary": "失業率 將於 2026/11/17 15:00 公布，市場關注前值 4.7、預期 4.7。",
      "event": "英國 失業率，前值 4.7、預期 4.7、實際 4.6。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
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
      "id": "macro-employment-change-sep-2026-20261117",
      "type": "macro",
      "title": "就業人數變化",
      "eventName": "就業人數變化",
      "originalEventName": "Employment Change (Sep. 2026)",
      "sourcePublishTime": "2026/11/17 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/17 15:00",
      "previous": "102",
      "forecast": "136",
      "actual": "156",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏多",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/17 15:00",
      "tags": [
        "英國",
        "就業人數變化",
        "偏多"
      ],
      "summary": "就業人數變化 將於 2026/11/17 15:00 公布，市場關注前值 102、預期 136。",
      "event": "英國 就業人數變化，前值 102、預期 136、實際 156。",
      "ai": "目前 AI 判斷為偏多觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響市場風險偏好與資金輪動。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-unemployment-rate-sep-2026-20261117",
      "type": "macro",
      "title": "失業率",
      "eventName": "失業率",
      "originalEventName": "Unemployment Rate (Sep. 2026)",
      "sourcePublishTime": "2026/11/17 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/17 15:00",
      "previous": "4.7",
      "forecast": "4.7",
      "actual": "4.6",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "偏空",
      "impact": "影響全球資金成本、美元走勢與風險資產評價。",
      "importance": "中高",
      "timestamp": "2026/11/17 15:00",
      "tags": [
        "英國",
        "失業率",
        "偏空"
      ],
      "summary": "失業率 將於 2026/11/17 15:00 公布，市場關注前值 4.7、預期 4.7。",
      "event": "英國 失業率，前值 4.7、預期 4.7、實際 4.6。",
      "ai": "目前 AI 判斷為偏空觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響全球資金成本、美元走勢與風險資產評價。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-hmrc-payrolls-change-oct-2026-20261117",
      "type": "macro",
      "title": "非農就業人數",
      "eventName": "非農就業人數",
      "originalEventName": "HMRC Payrolls Change (Oct. 2026)",
      "sourcePublishTime": "2026/11/17 15:00 Asia/Taipei",
      "country": "英國",
      "publishTime": "2026/11/17 15:00",
      "previous": "20",
      "forecast": "—",
      "actual": "-34",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "importance": "高",
      "timestamp": "2026/11/17 15:00",
      "tags": [
        "英國",
        "非農就業人數",
        "中性"
      ],
      "summary": "非農就業人數 將於 2026/11/17 15:00 公布，市場關注前值 20、預期 —。",
      "event": "英國 非農就業人數，前值 20、預期 —、實際 -34。",
      "ai": "目前 AI 判斷為中性觀察；若實際值與預期差距擴大，台股科技、金融與原物料族群可能出現資金重估。",
      "impactDetail": "影響就業強弱、薪資通膨與聯準會政策預期。",
      "risk": "總經數據公布前後波動容易放大，需留意市場預期差與政策口徑變化。",
      "source": "TradingView Economic Calendar",
      "sourceUrl": "http://www.ons.gov.uk/",
      "sourceList": [
        "TradingView Economic Calendar"
      ]
    },
    {
      "id": "macro-adp-employment-change-weekly-w-o-oct-26-2026-20261117",
      "type": "macro",
      "title": "ADP 就業人數",
      "eventName": "ADP 就業人數",
      "originalEventName": "ADP Employment Change Weekly (w/o Oct. 26, 2026)",
      "sourcePublishTime": "2026/11/17 21:15 Asia/Taipei",
      "country": "美國",
      "publishTime": "2026/11/17 21:15",
      "previous": "19250",
      "forecast": "—",
      "actual": "23000",
      "status": "已公布",
      "statusLevel": "published",
      "direction": "中性",
      "impact": "影響市場風險偏好與資金輪動。",
      "importance": "中高",
      "timestamp": "2026/11/17 21:15",
      "tags": [
        "美國",
        "ADP",
        "中性"
      ],
      "summary": "ADP 就業人數 將於 2026/11/17 21:15 公布，市場關注前值 19250、預期 —。",
      "event": "美國 ADP 就業人數，前值 19250、預期 —、實際 23000。",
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
  ]
};
