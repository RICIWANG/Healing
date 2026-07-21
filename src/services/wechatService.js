import crypto from 'crypto'
import axios from 'axios'

// WeChat Pay configuration
const wechatConfig = {
  appId: process.env.WECHAT_APP_ID,
  mchId: process.env.WECHAT_MCH_ID,
  apiKey: process.env.WECHAT_API_KEY,
  notifyUrl: process.env.WECHAT_NOTIFY_URL,
  certPath: process.env.WECHAT_CERT_PATH,
  keyPath: process.env.WECHAT_KEY_PATH
}

// Generate signature
function generateSignature(params, apiKey) {
  const sortedParams = Object.keys(params)
    .filter(key => params[key] !== null && params[key] !== '')
    .sort()
    .map(key => `${key}=${params[key]}`)
    .join('&')

  const signString = `${sortedParams}&key=${apiKey}`
  return crypto.createHash('md5').update(signString, 'utf8').digest('hex').toUpperCase()
}

// Create WeChat Pay order
export async function createWeChatOrder(orderData) {
  const params = {
    appid: wechatConfig.appId,
    mch_id: wechatConfig.mchId,
    nonce_str: Math.random().toString(36).substring(2, 15),
    body: orderData.description,
    out_trade_no: generateTradeNo(),
    total_fee: orderData.amount * 100, // Convert to cents
    spbill_create_ip: '127.0.0.1',
    notify_url: wechatConfig.notifyUrl,
    trade_type: 'NATIVE' // Native QR code payment
  }

  // Add signature
  params.sign = generateSignature(params, wechatConfig.apiKey)

  // Create XML
  const xmlData = Object.keys(params)
    .map(key => `<${key}>${params[key]}</${key}>`)
    .join('')
  const xml = `<xml>${xmlData}</xml>`

  // Send request to WeChat Pay API
  const response = await axios.post(
    'https://api.mch.weixin.qq.com/pay/unifiedorder',
    xml,
    {
      headers: { 'Content-Type': 'application/xml' }
    }
  )

  // Parse response
  const responseData = parseXml(response.data)

  if (responseData.return_code === 'SUCCESS' && responseData.result_code === 'SUCCESS') {
    return {
      out_trade_no: responseData.out_trade_no,
      code_url: responseData.code_url
    }
  } else {
    throw new Error(`WeChat Pay error: ${responseData.return_msg || responseData.err_code_des}`)
  }
}

// Generate trade number
function generateTradeNo() {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `WX${timestamp}${random.toString().padStart(3, '0')}`
}

// Parse XML
function parseXml(xml) {
  const obj = {}
  const regex = /<(\w+)>(.*?)<\/\w+>|<(\w+)\/>/g
  let match

  while ((match = regex.exec(xml)) !== null) {
    if (match[2]) {
      obj[match[1]] = match[2]
    } else if (match[3]) {
      obj[match[3]] = ''
    }
  }

  return obj
}

// Verify WeChat Pay notification
export function verifyWeChatNotification(xmlData) {
  try {
    const notification = parseXml(xmlData)

    if (notification.return_code !== 'SUCCESS') {
      return false
    }

    // Verify signature
    const signParams = {
      appid: notification.appid,
      bank_type: notification.bank_type,
      cash_fee: notification.cash_fee,
      fee_type: notification.fee_type,
      is_subscribe: notification.is_subscribe,
      mch_id: notification.mch_id,
      nonce_str: notification.nonce_str,
      openid: notification.openid,
      out_trade_no: notification.out_trade_no,
      result_code: notification.result_code,
      return_code: notification.return_code,
      sign: notification.sign,
      time_end: notification.time_end,
      total_fee: notification.total_fee,
      trade_type: notification.trade_type,
      transaction_id: notification.transaction_id
    }

    const sign = generateSignature(signParams, wechatConfig.apiKey)
    return sign === notification.sign
  } catch (error) {
    console.error('WeChat notification verification error:', error)
    return false
  }
}