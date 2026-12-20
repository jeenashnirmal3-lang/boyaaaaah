export default async function handler(req, res) {
  // EDPay ko sirf 200 "ok" chahiye
  res.status(200).send('ok');
}