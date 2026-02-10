const express = require("express");

const app = express();
app.use(express.json());

const EMAIL = "sanjana1457.be23@chitkarauniversity.edu.in";

function fibonacci(n) {
  let result = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    let temp = a + b;
    a = b;
    b = temp;
  }
  return result;
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function findPrimes(arr) {
  return arr.filter(num => isPrime(num));
}

function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}

function hcf(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

function lcm(arr) {
  return arr.reduce((acc, val) => (acc * val) / gcd(acc, val));
}

app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: EMAIL,
    data: null,
    error: null
  });
});

app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;

    if (Object.keys(body).length !== 1) {
      return res.json({
        is_success: false,
        official_email: EMAIL,
        data: null,
        error: "Only one key allowed"
      });
    }

    if (body.fibonacci !== undefined) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(body.fibonacci),
        error: null
      });
    }

    if (body.prime !== undefined) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: findPrimes(body.prime),
        error: null
      });
    }

    if (body.hcf !== undefined) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: hcf(body.hcf),
        error: null
      });
    }

    if (body.lcm !== undefined) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: lcm(body.lcm),
        error: null
      });
    }

    return res.json({
      is_success: false,
      official_email: EMAIL,
      data: null,
      error: "Invalid Key"
    });

  } catch (err) {
    res.json({
      is_success: false,
      official_email: EMAIL,
      data: null,
      error: err.message
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
