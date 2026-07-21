import Alipay from 'alipay-sdk'
import crypto from 'crypto'

// Alipay configuration
const alipayConfig = {
  appId: process.env.ALIPAY_APP_ID,
  privateKey: process.env.ALIPAY_PRIVATE_KEY,
  publicKey: process.env.ALIPAY_PUBLIC_KEY,
  notifyUrl: process.env.ALIPAY_NOTIFY_URL
}

// Create Alipay instance
const alipay = new Alipay({
  appId: alipayConfig.appId,
  privateKey: alipayConfig.privateKey,
  alipayPublicKey: alipayConfig.publicKey,
  gateway: 'https://openapi.alipay.com/gateway.do',
  notifyUrl: alipayConfig.notifyUrl
})

// Create Alipay order
export async function createAlipayOrder(orderData) {
  const order = await alipay.pageExec('alipay.trade.page.pay', {
    bizContent: JSON.stringify({
      out_trade_no: generateTradeNo(),
      product_code: 'FAST_INSTANT_TRADE_PAY',
      total_amount: orderData.amount.toFixed(2),
      subject: orderData.subject,
      body: orderData.body,
      timeout_express: '30m'
    })
  })

  return {
    trade_no: order.out_trade_no,
    pay_url: order
  }
}

// Generate trade number
function generateTradeNo() {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `ALIPAY${timestamp}${random.toString().padStart(3, '0')}`
}

// Verify Alipay notification
export function verifyAlipayNotification(params) {
  try {
    // Verify sign
    const sign = params.sign
    delete params.sign
    delete params.sign_type

    const signString = Object.keys(params)
      .map(key => `${key}=${params[key]}`)
      .join('&')

    const expectedSign = crypto.createSign('RSA-SHA256')
      .update(signString, 'utf8')
      .sign(alipayConfig.privateKey, 'base64')

    return sign === expectedSign
  } catch (error) {
    console.error('Alipay notification verification error:', error)
    return false
  }
}

// Handle Alipay payment success
export function handleAlipaySuccess(params) {
  return {
    out_trade_no: params.out_trade_no,
    trade_no: params.trade_no,
    total_amount: params.total_amount,
    buyer_id: params.buyer_id,
    trade_status: params.trade_status,
    gmt_payment: params.gmt_payment
  }
}