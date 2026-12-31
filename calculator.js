(function (global) {
  "use strict";

  function clampNum(val, min, max) {
    const n = Number(val);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function fmtMoney(amount, currency, locale, decimals) {
    const digits = decimals != null ? decimals : (currency === "HKD" || currency === "USD" ? 2 : 0);
    const val = digits === 0 ? Math.round(amount) : round2(amount);
    const prefix = { TWD: "NT$", HKD: "HK$", JPY: "¥", KRW: "₩", USD: "$" }[currency] || "$";
    return prefix + val.toLocaleString(locale || "en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function fmtHourly(hourly, currency, locale) {
    const prefix = { TWD: "NT$", HKD: "HK$", JPY: "¥", KRW: "₩", USD: "$" }[currency] || "$";
    return prefix + round2(hourly).toLocaleString(locale || "en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
  }

  // 1. Taiwan Labor Standards Act (§24, §39, §40)
  function calcTW(input) {
    const mode = input.wageMode === "hourly" ? "hourly" : "monthly";
    const wage = clampNum(input.wage, 0, 10000000);
    const divisor = clampNum(input.divisor || 240, 1, 744);
    const hourly = mode === "monthly" ? wage / divisor : wage;
    const dayType = input.dayType || "weekday";
    const hours = clampNum(input.hours, 0, 24);
    const allowance = clampNum(input.allowance || 0, 0, 1000000);

    const lines = [];
    let overtimePay = 0;
    let basePay = 0;
    let note = "";

    if (dayType === "weekday") {
      if (mode === "hourly") {
        const regH = Math.min(hours, 8);
        const otH = Math.max(0, hours - 8);
        const t1 = Math.min(otH, 2);
        const t2 = Math.max(0, otH - 2);
        if (regH > 0) {
          const amt = hourly * regH;
          basePay += amt;
          lines.push({ key: "tw_reg", hours: regH, mult: 1, label: "平日正常工時（8 小時內）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${regH}h × 1`, amount: amt });
        }
        if (t1 > 0) {
          const amt = hourly * (4 / 3) * t1;
          overtimePay += amt;
          lines.push({ key: "tw_ot1", hours: t1, mult: 4 / 3, label: "平日加班前 2 小時（× 4/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t1}h × 4/3`, amount: amt });
        }
        if (t2 > 0) {
          const amt = hourly * (5 / 3) * t2;
          overtimePay += amt;
          lines.push({ key: "tw_ot2", hours: t2, mult: 5 / 3, label: "平日加班第 3 小時起（× 5/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t2}h × 5/3`, amount: amt });
        }
        note = "時薪制平日超過 8 小時後，前 2 小時按 4/3（約 1.34 倍）、第 3 小時起按 5/3（約 1.67 倍）計算。";
      } else {
        // Monthly: input hours is overtime hours beyond 8h
        const t1 = Math.min(hours, 2);
        const t2 = Math.max(0, hours - 2);
        if (t1 > 0) {
          const amt = hourly * (4 / 3) * t1;
          overtimePay += amt;
          lines.push({ key: "tw_ot1", hours: t1, mult: 4 / 3, label: "平日加班前 2 小時（× 4/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t1}h × 4/3`, amount: amt });
        }
        if (t2 > 0) {
          const amt = hourly * (5 / 3) * t2;
          overtimePay += amt;
          lines.push({ key: "tw_ot2", hours: t2, mult: 5 / 3, label: "平日加班第 3 小時起（× 5/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t2}h × 5/3`, amount: amt });
        }
        note = "月薪制平日 8 小時本薪已含於月薪，此處為延長工時應「額外加發」之加班費（依勞基法第 24 條第 1 項）。";
      }
    } else if (dayType === "rest") {
      const t1 = Math.min(hours, 2);
      const t2 = Math.min(Math.max(0, hours - 2), 6);
      const t3 = Math.max(0, hours - 8);
      if (t1 > 0) {
        const amt = hourly * (4 / 3) * t1;
        overtimePay += amt;
        lines.push({ key: "tw_rest1", hours: t1, mult: 4 / 3, label: "休息日前 2 小時（× 4/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t1}h × 4/3`, amount: amt });
      }
      if (t2 > 0) {
        const amt = hourly * (5 / 3) * t2;
        overtimePay += amt;
        lines.push({ key: "tw_rest2", hours: t2, mult: 5 / 3, label: "休息日第 3–8 小時（× 5/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t2}h × 5/3`, amount: amt });
      }
      if (t3 > 0) {
        const amt = hourly * (8 / 3) * t3;
        overtimePay += amt;
        lines.push({ key: "tw_rest3", hours: t3, mult: 8 / 3, label: "休息日第 9–12 小時（× 8/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${t3}h × 8/3`, amount: amt });
      }
      note = "依勞基法第 24 條第 2 項，休息日出勤第 9 小時起本薪加發 1 倍再加 5/3，合計為 8/3（約 2.67 倍）。";
    } else if (dayType === "holiday") {
      if (hours > 0) {
        const within8 = Math.min(hours, 8);
        const ot1 = Math.min(Math.max(0, hours - 8), 2);
        const ot2 = Math.max(0, hours - 10);
        if (mode === "monthly") {
          const amt = hourly * 8;
          overtimePay += amt;
          lines.push({ key: "tw_hol_day", hours: within8, mult: 1, label: "國定假日 8 小時內加發 1 日薪", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × 8h（未滿 8h 仍加發 1 日）`, amount: amt });
          note = "依勞基法第 39 條，月薪制國定假日出勤 8 小時以內（即使僅出勤 1 小時），除原月薪外應加發 1 日工資；超過 8 小時依平日加班倍率計算。";
        } else {
          const amt = hourly * 2 * within8;
          overtimePay += amt;
          lines.push({ key: "tw_hol_hr", hours: within8, mult: 2, label: "國定假日 8 小時內雙倍時薪（× 2）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${within8}h × 2`, amount: amt });
          note = "時薪制人員於國定假日出勤，8 小時內按約定時薪加倍（2 倍）發給；超過 8 小時依平日加班倍率（4/3、5/3）計算。";
        }
        if (ot1 > 0) {
          const amt = hourly * (4 / 3) * ot1;
          overtimePay += amt;
          lines.push({ key: "tw_hol_ot1", hours: ot1, mult: 4 / 3, label: "國定假日第 9–10 小時（× 4/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${ot1}h × 4/3`, amount: amt });
        }
        if (ot2 > 0) {
          const amt = hourly * (5 / 3) * ot2;
          overtimePay += amt;
          lines.push({ key: "tw_hol_ot2", hours: ot2, mult: 5 / 3, label: "國定假日第 11–12 小時（× 5/3）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${ot2}h × 5/3`, amount: amt });
        }
      }
    } else if (dayType === "regularRest") {
      if (hours > 0) {
        const within8 = Math.min(hours, 8);
        const beyond8 = Math.max(0, hours - 8);
        const amt8 = mode === "monthly" ? hourly * 8 : hourly * 2 * within8;
        overtimePay += amt8;
        lines.push({
          key: "tw_regrest_8",
          hours: within8,
          mult: mode === "monthly" ? 1 : 2,
          label: mode === "monthly" ? "例假日出勤 8 小時內加發 1 日薪" : "例假日出勤 8 小時內雙倍時薪（× 2）",
          formula: mode === "monthly" ? `${fmtHourly(hourly, "TWD", "zh-TW")} × 8h（並須補假 1 日）` : `${fmtHourly(hourly, "TWD", "zh-TW")} × ${within8}h × 2（並須補假 1 日）`,
          amount: amt8
        });
        if (beyond8 > 0) {
          const amtB = hourly * 2 * beyond8;
          overtimePay += amtB;
          lines.push({ key: "tw_regrest_over", hours: beyond8, mult: 2, label: "例假日第 9 小時起（× 2）", formula: `${fmtHourly(hourly, "TWD", "zh-TW")} × ${beyond8}h × 2`, amount: amtB });
        }
        note = "依勞基法第 40 條，例假日僅限天災、事變或突發事件始得要求出勤，除加倍工資外，事後須給予補假 1 日。";
      }
    }

    if (allowance > 0) {
      lines.push({ key: "allowance", hours: 0, mult: 1, label: "誤餐／交通等津貼", formula: "固定加給", amount: allowance });
    }

    const total = basePay + overtimePay + allowance;
    return {
      currency: "TWD",
      locale: "zh-TW",
      hourly: round2(hourly),
      total: Math.round(total),
      exactTotal: round2(total),
      ceilTotal: Math.ceil(total),
      lines,
      note
    };
  }

  // 2. Hong Kong OT & Shift Wage Calculator (Cap. 57 + Common Contract Terms + MPF ref)
  function calcHK(input) {
    const mode = input.wageMode === "monthly" ? "monthly" : "hourly";
    const wage = clampNum(input.wage, 0, 10000000);
    const divisor = clampNum(input.divisor || 240, 1, 744);
    const hourly = mode === "monthly" ? wage / divisor : wage;
    const regHours = clampNum(input.regHours, 0, 400);
    const otHours = clampNum(input.otHours, 0, 400);
    const otMult = clampNum(input.otMult, 0.5, 5);
    const holHours = clampNum(input.holHours, 0, 400);
    const holMult = clampNum(input.holMult, 1, 5);
    const allowance = clampNum(input.allowance || 0, 0, 1000000);
    const includeMpf = Boolean(input.includeMpf);

    const lines = [];
    let gross = 0;

    if (regHours > 0) {
      const amt = hourly * regHours;
      gross += amt;
      lines.push({ key: "hk_reg", label: "正常工時薪金", formula: `${fmtHourly(hourly, "HKD", "zh-HK")} × ${regHours}h × 1`, amount: amt });
    }
    if (otHours > 0) {
      const amt = hourly * otMult * otHours;
      gross += amt;
      lines.push({ key: "hk_ot", label: `OT 超時補水（× ${otMult}）`, formula: `${fmtHourly(hourly, "HKD", "zh-HK")} × ${otHours}h × ${otMult}`, amount: amt });
    }
    if (holHours > 0) {
      const amt = hourly * holMult * holHours;
      gross += amt;
      lines.push({ key: "hk_hol", label: `假日／休息日出勤（× ${holMult}）`, formula: `${fmtHourly(hourly, "HKD", "zh-HK")} × ${holHours}h × ${holMult}`, amount: amt });
    }
    if (allowance > 0) {
      gross += allowance;
      lines.push({ key: "allowance", label: "交通／膳食／勤工津貼", formula: "固定津貼", amount: allowance });
    }

    let mpf = 0;
    if (includeMpf && gross >= 7100) {
      mpf = Math.min(1500, gross * 0.05);
      lines.push({ key: "hk_mpf", label: "估算強積金僱員供款（5%，上限 $1,500）", formula: gross > 30000 ? "月入超過 HK$30,000 上限" : `${fmtMoney(gross, "HKD", "zh-HK", 2)} × 5%`, amount: -mpf, deduct: true });
    }

    const net = Math.max(0, gross - mpf);
    const note = includeMpf && gross < 7100
      ? "香港法例未設劃一強制 OT 倍率，實際補水以僱傭合約為準；目前有關入息低於 HK$7,100，強積金僱員無須供款（按月薪糧期參考）。"
      : "香港《僱傭條例》未設劃一法定超時工資倍率，OT 補水及假日雙工按合約條款計算；強積金按月入 HK$7,100–$30,000 的 5%（上限 HK$1,500）供參考。";

    return {
      currency: "HKD",
      locale: "zh-HK",
      hourly: round2(hourly),
      total: round2(net),
      exactTotal: round2(net),
      lines,
      note
    };
  }

  // 3. Japan MHLW Labor Standards Act Art. 37
  function calcJP(input) {
    const mode = input.wageMode === "monthly" ? "monthly" : "hourly";
    const wage = clampNum(input.wage, 0, 50000000);
    const divisor = clampNum(input.divisor || 160, 1, 744);
    const hourly = mode === "monthly" ? wage / divisor : wage;

    const regHours = clampNum(input.regHours, 0, 400);
    const ot60 = clampNum(input.ot60, 0, 400);
    const otOver60 = clampNum(input.otOver60, 0, 400);
    const holHours = clampNum(input.holHours, 0, 400);
    const nightHours = clampNum(input.nightHours, 0, 400);
    const allowance = clampNum(input.allowance || 0, 0, 5000000);

    const lines = [];
    let total = 0;

    if (regHours > 0) {
      const amt = hourly * regHours;
      total += amt;
      lines.push({ key: "jp_reg", label: "通常勤務（基本時給 × 1.00）", formula: `${fmtHourly(hourly, "JPY", "ja-JP")} × ${regHours}h × 1.00`, amount: amt });
    }
    if (ot60 > 0) {
      const amt = hourly * 1.25 * ot60;
      total += amt;
      lines.push({ key: "jp_ot60", label: "法定時間外（月60時間以内・× 1.25）", formula: `${fmtHourly(hourly, "JPY", "ja-JP")} × ${ot60}h × 1.25`, amount: amt });
    }
    if (otOver60 > 0) {
      const amt = hourly * 1.50 * otOver60;
      total += amt;
      lines.push({ key: "jp_ot_over", label: "法定時間外（月60時間超・× 1.50）", formula: `${fmtHourly(hourly, "JPY", "ja-JP")} × ${otOver60}h × 1.50`, amount: amt });
    }
    if (holHours > 0) {
      const amt = hourly * 1.35 * holHours;
      total += amt;
      lines.push({ key: "jp_hol", label: "法定休日労働（× 1.35）", formula: `${fmtHourly(hourly, "JPY", "ja-JP")} × ${holHours}h × 1.35`, amount: amt });
    }
    if (nightHours > 0) {
      const amt = hourly * 0.25 * nightHours;
      total += amt;
      lines.push({ key: "jp_night", label: "深夜割増加算（22:00〜翌5:00・+0.25）", formula: `${fmtHourly(hourly, "JPY", "ja-JP")} × ${nightHours}h × 0.25`, amount: amt });
    }
    if (allowance > 0) {
      total += allowance;
      lines.push({ key: "allowance", label: "通勤手当・その他手当", formula: "定額加算", amount: allowance });
    }

    const note = "労働基準法第37条に基づく最低割増率です。深夜帯（22:00〜翌5:00）が時間外と重複する場合は +0.25 が加算され実質 1.50 倍（月60時間超は 1.75 倍、法定休日は 1.60 倍）になります。";
    return {
      currency: "JPY",
      locale: "ja-JP",
      hourly: round2(hourly),
      total: Math.round(total),
      exactTotal: round2(total),
      lines,
      note
    };
  }

  // 4. South Korea Labor Standards Act Art. 55 & 56 (5+ vs under-5 & Weekly Holiday Pay)
  function calcKR(input) {
    const mode = input.wageMode === "monthly" ? "monthly" : "hourly";
    const wage = clampNum(input.wage, 0, 100000000);
    const divisor = clampNum(input.divisor || 209, 1, 744);
    const hourly = mode === "monthly" ? wage / divisor : wage;
    const is5Plus = input.headcount !== "under5";

    const regHours = clampNum(input.regHours, 0, 400);
    const otHours = clampNum(input.otHours, 0, 400);
    const nightHours = clampNum(input.nightHours, 0, 400);
    const hol8 = clampNum(input.hol8, 0, 400);
    const holOver8 = clampNum(input.holOver8, 0, 400);
    const weeklyScheduled = clampNum(input.weeklyScheduled, 0, 60);
    const includeJuhyu = Boolean(input.includeJuhyu);

    const lines = [];
    let total = 0;

    if (regHours > 0) {
      const amt = hourly * regHours;
      total += amt;
      lines.push({ key: "kr_reg", label: "기본 근로 급여 (× 1.0)", formula: `${fmtHourly(hourly, "KRW", "ko-KR")} × ${regHours}시간`, amount: amt });
    }
    if (otHours > 0) {
      const mult = is5Plus ? 1.5 : 1.0;
      const amt = hourly * mult * otHours;
      total += amt;
      lines.push({ key: "kr_ot", label: is5Plus ? "연장근로수당 (× 1.5)" : "연장근로 (5인 미만 기본 × 1.0)", formula: `${fmtHourly(hourly, "KRW", "ko-KR")} × ${otHours}시간 × ${mult}`, amount: amt });
    }
    if (nightHours > 0) {
      const extra = is5Plus ? 0.5 : 0;
      const amt = hourly * extra * nightHours;
      total += amt;
      lines.push({ key: "kr_night", label: is5Plus ? "야간근로 가산수당 (22~06시, +0.5)" : "야간근로 가산 (5인 미만 법정 미적용)", formula: is5Plus ? `${fmtHourly(hourly, "KRW", "ko-KR")} × ${nightHours}시간 × 0.5` : "약정 수당 별도 확인", amount: amt });
    }
    if (hol8 > 0) {
      const mult = is5Plus ? 1.5 : 1.0;
      const amt = hourly * mult * hol8;
      total += amt;
      lines.push({ key: "kr_hol8", label: is5Plus ? "휴일근로 8시간 이내 (× 1.5)" : "휴일근로 8시간 이내 (× 1.0)", formula: `${fmtHourly(hourly, "KRW", "ko-KR")} × ${hol8}시간 × ${mult}`, amount: amt });
    }
    if (holOver8 > 0) {
      const mult = is5Plus ? 2.0 : 1.0;
      const amt = hourly * mult * holOver8;
      total += amt;
      lines.push({ key: "kr_hol_over", label: is5Plus ? "휴일근로 8시간 초과 (× 2.0)" : "휴일근로 8시간 초과 (× 1.0)", formula: `${fmtHourly(hourly, "KRW", "ko-KR")} × ${holOver8}시간 × ${mult}`, amount: amt });
    }

    let juhyu = 0;
    if (includeJuhyu) {
      if (weeklyScheduled >= 15) {
        const capped = Math.min(weeklyScheduled, 40);
        const juhyuHours = (capped / 40) * 8;
        juhyu = hourly * juhyuHours;
        total += juhyu;
        lines.push({
          key: "kr_juhyu",
          label: `주휴수당 (주 ${weeklyScheduled}시간 개근 기준)`,
          formula: `(${capped} ÷ 40) × 8시간 × ${fmtHourly(hourly, "KRW", "ko-KR")} = ${round2(juhyuHours)}시간분`,
          amount: juhyu
        });
      } else {
        lines.push({
          key: "kr_juhyu_none",
          label: "주휴수당 (미발생)",
          formula: "1주 소정근로시간 15시간 미만은 법정 주휴수당 대상 제외",
          amount: 0
        });
      }
    }

    const note = is5Plus
      ? "상시근로자 5인 이상 사업장은 근로기준법 제56조에 따라 연장·야간(22:00~06:00)·휴일(8시간 이내)에 통상임금의 50%, 8시간 초과 휴일근로에 100%를 가산하며 중복 적용됩니다. 주휴수당은 5인 미만 사업장에도 주 15시간 이상 개근 시 동일하게 적용됩니다."
      : "상시근로자 5인 미만 사업장은 법정 연장·야간·휴일 가산수당 의무가 적용되지 않으나, 1주 15시간 이상 개근 시 주휴수당은 사업장 규모와 무관하게 지급 대상입니다.";

    return {
      currency: "KRW",
      locale: "ko-KR",
      hourly: round2(hourly),
      total: Math.round(total),
      exactTotal: round2(total),
      juhyu: Math.round(juhyu),
      lines,
      note
    };
  }

  // 5. English Multi-Region Overtime & Shift Pay Calculator
  function calcEN(input) {
    const preset = input.preset || "custom";
    const mode = input.wageMode === "monthly" ? "monthly" : "hourly";
    const wage = clampNum(input.wage, 0, 10000000);
    const divisor = clampNum(input.divisor || 173.33, 1, 744);
    const hourly = mode === "monthly" ? wage / divisor : wage;

    const regHours = clampNum(input.regHours, 0, 400);
    const ot1Hours = clampNum(input.ot1Hours, 0, 400);
    const ot2Hours = clampNum(input.ot2Hours, 0, 400);
    const nightHours = clampNum(input.nightHours, 0, 400);
    const allowance = clampNum(input.allowance || 0, 0, 1000000);

    const presets = {
      custom: { currency: "USD", ot1: clampNum(input.ot1Mult || 1.5, 1, 5), ot2: clampNum(input.ot2Mult || 2.0, 1, 5), night: clampNum(input.nightExtra || 0.25, 0, 3), note: "Custom overtime and night differential multipliers. Set your exact contract or local statutory rates." },
      tw: { currency: "TWD", ot1: 4 / 3, ot2: 5 / 3, night: 0, note: "Taiwan Labor Standards Act: first 2 weekday OT hours at 4/3 (~1.34×), additional hours at 5/3 (~1.67×). Monthly wage ÷ 240." },
      jp: { currency: "JPY", ot1: 1.25, ot2: 1.5, night: 0.25, note: "Japan MHLW rules: statutory OT at 1.25× (1.50× beyond 60h/month), plus +0.25× night differential (22:00–05:00)." },
      kr: { currency: "KRW", ot1: 1.5, ot2: 2.0, night: 0.5, note: "South Korea (5+ employees): overtime & up to 8h holiday at 1.5×, over-8h holiday at 2.0×, plus +0.5× night differential (22:00–06:00)." },
      hk: { currency: "HKD", ot1: clampNum(input.ot1Mult || 1.5, 1, 5), ot2: clampNum(input.ot2Mult || 2.0, 1, 5), night: clampNum(input.nightExtra || 0, 0, 3), note: "Hong Kong Employment Ordinance leaves overtime multipliers to employment contracts (commonly 1.25×–1.5× or flat allowance)." }
    };

    const cfg = presets[preset] || presets.custom;
    const lines = [];
    let total = 0;

    if (regHours > 0) {
      const amt = hourly * regHours;
      total += amt;
      lines.push({ key: "en_reg", label: "Regular hours (× 1.00)", formula: `${fmtHourly(hourly, cfg.currency, "en-US")} × ${regHours}h`, amount: amt });
    }
    if (ot1Hours > 0) {
      const amt = hourly * cfg.ot1 * ot1Hours;
      total += amt;
      lines.push({ key: "en_ot1", label: `Tier 1 overtime (× ${round2(cfg.ot1)})`, formula: `${fmtHourly(hourly, cfg.currency, "en-US")} × ${ot1Hours}h × ${round2(cfg.ot1)}`, amount: amt });
    }
    if (ot2Hours > 0) {
      const amt = hourly * cfg.ot2 * ot2Hours;
      total += amt;
      lines.push({ key: "en_ot2", label: `Tier 2 / holiday overtime (× ${round2(cfg.ot2)})`, formula: `${fmtHourly(hourly, cfg.currency, "en-US")} × ${ot2Hours}h × ${round2(cfg.ot2)}`, amount: amt });
    }
    if (nightHours > 0 && cfg.night > 0) {
      const amt = hourly * cfg.night * nightHours;
      total += amt;
      lines.push({ key: "en_night", label: `Night differential (+${round2(cfg.night)}×)`, formula: `${fmtHourly(hourly, cfg.currency, "en-US")} × ${nightHours}h × ${round2(cfg.night)}`, amount: amt });
    }
    if (allowance > 0) {
      total += allowance;
      lines.push({ key: "allowance", label: "Allowances / meal / transport", formula: "Flat addition", amount: allowance });
    }

    const decimals = cfg.currency === "USD" || cfg.currency === "HKD" ? 2 : 0;
    return {
      currency: cfg.currency,
      locale: "en-US",
      hourly: round2(hourly),
      total: decimals === 0 ? Math.round(total) : round2(total),
      exactTotal: round2(total),
      lines,
      note: cfg.note
    };
  }

  const engines = { TW: calcTW, HK: calcHK, JP: calcJP, KR: calcKR, EN: calcEN };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { calcTW, calcHK, calcJP, calcKR, calcEN, fmtMoney, fmtHourly };
    return;
  }

  function initCalculator() {
    const form = document.querySelector("#calc-form");
    if (!form) return;
    const region = form.dataset.region;
    const engine = engines[region];
    if (!engine) return;

    const totalEl = document.querySelector("#calc-total");
    const subEl = document.querySelector("#calc-sub");
    const listEl = document.querySelector("#calc-breakdown");
    const noteEl = document.querySelector("#calc-note");
    const copyBtn = document.querySelector("#copy-summary");
    const divisorWrap = document.querySelector("[data-monthly-only]");
    const hoursLabel = document.querySelector("#hours-label");
    let lastSummary = "";

    function readForm() {
      const fd = new FormData(form);
      const data = {};
      for (const [k, v] of fd.entries()) data[k] = v;
      form.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        data[cb.name] = cb.checked;
      });
      return data;
    }

    function syncVisibility(data) {
      if (divisorWrap) {
        divisorWrap.hidden = data.wageMode !== "monthly";
      }
      if (region === "TW" && hoursLabel) {
        const isMonthlyWeekday = data.wageMode === "monthly" && data.dayType === "weekday";
        hoursLabel.textContent = isMonthlyWeekday
          ? (hoursLabel.dataset.otLabel || "當日加班時數（不含正常 8 小時）")
          : (hoursLabel.dataset.totalLabel || "當日出勤總時數（小時）");
      }
      if (region === "EN") {
        const isCustom = data.preset === "custom" || data.preset === "hk";
        form.querySelectorAll("[data-custom-mult]").forEach((el) => {
          el.hidden = !isCustom;
        });
      }
    }

    function render() {
      const data = readForm();
      syncVisibility(data);
      const res = engine(data);
      const decimals = res.currency === "HKD" || res.currency === "USD" ? 2 : 0;

      totalEl.textContent = fmtMoney(res.total, res.currency, res.locale, decimals);
      const ratePrefix = subEl.dataset.rateLabel || "Base hourly rate";
      const ceilLabel = subEl.dataset.ceilLabel;
      let subText = `${ratePrefix}: ${fmtHourly(res.hourly, res.currency, res.locale)}/h`;
      if (region === "TW" && ceilLabel && res.ceilTotal && res.ceilTotal !== res.total) {
        subText += ` · ${ceilLabel}: ${fmtMoney(res.ceilTotal, res.currency, res.locale, 0)}`;
      }
      subEl.textContent = subText;

      listEl.innerHTML = "";
      if (res.lines.length === 0) {
        const li = document.createElement("li");
        li.textContent = listEl.dataset.empty || "Enter hours above to calculate.";
        listEl.appendChild(li);
      } else {
        res.lines.forEach((item) => {
          const li = document.createElement("li");
          const left = document.createElement("div");
          left.className = "breakdown-name";
          const title = document.createElement("span");
          title.textContent = item.label;
          const formula = document.createElement("span");
          formula.className = "breakdown-formula";
          formula.textContent = item.formula;
          left.appendChild(title);
          left.appendChild(formula);

          const right = document.createElement("span");
          right.className = "breakdown-val" + (item.deduct ? " deduct" : "");
          const sign = item.amount < 0 ? "−" : "";
          right.textContent = sign + fmtMoney(Math.abs(item.amount), res.currency, res.locale, decimals);

          li.appendChild(left);
          li.appendChild(right);
          listEl.appendChild(li);
        });
      }

      if (noteEl) noteEl.textContent = res.note;

      const summaryLines = [
        `${document.title.split("｜")[0].split("|")[0].trim()}: ${totalEl.textContent}`,
        subText,
        ...res.lines.map((l) => `- ${l.label}: ${fmtMoney(l.amount, res.currency, res.locale, decimals)} (${l.formula})`)
      ];
      lastSummary = summaryLines.join("\n");
    }

    form.addEventListener("input", render);
    form.addEventListener("change", render);

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cfg = JSON.parse(btn.dataset.preset || "{}");
        Object.keys(cfg).forEach((k) => {
          const radios = form.querySelectorAll(`input[type="radio"][name="${k}"]`);
          if (radios.length) {
            radios.forEach((r) => { r.checked = String(r.value) === String(cfg[k]); });
            return;
          }
          const field = form.elements[k];
          if (!field) return;
          if (field.type === "checkbox") field.checked = Boolean(cfg[k]);
          else field.value = String(cfg[k]);
        });
        render();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!lastSummary) return;
        const orig = copyBtn.textContent;
        try {
          await navigator.clipboard.writeText(lastSummary);
          copyBtn.textContent = copyBtn.dataset.copied || "Copied";
          setTimeout(() => { copyBtn.textContent = orig; }, 1600);
        } catch (_) {
          // Fallback ignored on restricted origins
        }
      });
    }

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCalculator);
  } else {
    initCalculator();
  }
})(typeof window !== "undefined" ? window : globalThis);
