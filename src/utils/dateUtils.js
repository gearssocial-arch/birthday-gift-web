/**
 * 根据生日日期返回倒计时状态
 * @param {string} birthdayStr - "YYYY-MM-DD" 格式的生日日期
 * @returns {{ status: 'future'|'today'|'past', days: number, message: string }}
 */
export function getBirthdayStatus(birthdayStr) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  // 解析生日（取今年）
  const parts = birthdayStr.split('-')
  const birthdayThisYear = new Date(today.getFullYear(), parseInt(parts[1]) - 1, parseInt(parts[2]))

  // 如果今年生日已过，取明年
  if (birthdayThisYear < today) {
    // 检查是否就是今天
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    if (birthdayThisYear.getTime() === today.getTime()) {
      // 是今天（走到这说明 birthdayThisYear 就是 today）
    } else {
      birthdayThisYear.setFullYear(today.getFullYear() + 1)
    }
  }

  // 计算天数差
  const diffTime = birthdayThisYear.getTime() - today.getTime()
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (days === 0) {
    return {
      status: 'today',
      days: 0,
      message: '今天就是你的生日，生日快乐！🎂🎉'
    }
  }

  if (days > 0) {
    return {
      status: 'future',
      days,
      message: `距离你的生日还有 ${days} 天`
    }
  }

  // days < 0 — 生日已过（今年）
  return {
    status: 'past',
    days: Math.abs(days),
    message: '愿这份祝福一直陪着你 💫'
  }
}
