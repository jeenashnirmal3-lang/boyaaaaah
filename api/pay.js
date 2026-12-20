export default async function handler(req, res) {
  const { amount, orderId, mobile } = req.body;
  const sendAmount = amount < 100 ? 100 : amount;

  const r = await fetch('https://ed-pay.space/api/public/payment/order/create/inr', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-EDPay-Key-Id': 'pk_in_09c246805a604cc4',
      'X-EDPay-Secret': 'sk_56019bc56ece23fa07cc7c3cd8387c1682371e01613aa6bb'
    },
    body: JSON.stringify({
      merOrderNo: orderId,
      amount: String(sendAmount),
      mobile: mobile || '9999999999',
      notifyUrl: 'https://jeenashera.online/api/callback',
      returnUrl: 'https://jeenashera.online/'
    })
  });

  const data = await r.json();
  res.status(200).json(data);
}