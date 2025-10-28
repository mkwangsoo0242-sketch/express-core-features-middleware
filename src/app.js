import express from 'express';

const app = express();

const products = {
  1: {
    name: 'MacBook Pro',
    price: 2500000,
    reviews: [
      { id: 1, user: '민준', rating: 5 },
      { id: 2, user: '서연', rating: 4 },
    ],
  },
  2: {
    name: 'Logitech MX Keys',
    price: 120000,
    reviews: [
      { id: 3, user: '지후', rating: 5 },
      { id: 4, user: '하윤', rating: 3 },
    ],
  },
};

function getProduct(req, res, next) {
  const { id } = req.params;
  const product = products[id];

  if (!product) {
    return res.status(404).json({ message: '존재하지 않는 상품입니다.' });
  }

  req.product = product; // 다음 미들웨어에게 상품 정보를 전달
  next();
}
app.get('/products/:id/reviews', getProduct, (req, res) => {
  // products 객체에서 reviews를 가져와 응답
  const { id } = req.params;
  const reviews = products[id].reviews; // 또는 req.product.reviews
  res.json(reviews);
});

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
