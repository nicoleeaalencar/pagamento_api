require('dotenv').config();
const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const PAGBANK_API_URL = 'https://ws.sandbox.pagseguro.uol.com.br/v2/transactions';

app.post('/criar-pedido', async (req, res) => {
  const { valor, descricao, nome_cliente, email_cliente, telefone_cliente, endereco_cliente } = req.body;

  try {
    const response = await axios.post(PAGBANK_API_URL, null, {
      params: {
        email: process.env.PAGBANK_EMAIL,
        token: process.env.PAGBANK_TOKEN,
        currency: 'BRL',
        itemId1: '0001',
        itemDescription1: descricao,
        itemAmount1: valor,
        itemQuantity1: 1,
        reference: 'REF1234',
        senderName: nome_cliente,
        senderEmail: email_cliente,
        senderPhone: telefone_cliente,
        shippingAddressStreet: endereco_cliente.rua,
        shippingAddressNumber: endereco_cliente.numero,
        shippingAddressComplement: endereco_cliente.complemento,
        shippingAddressDistrict: endereco_cliente.bairro,
        shippingAddressPostalCode: endereco_cliente.cep,
        shippingAddressCity: endereco_cliente.cidade,
        shippingAddressState: endereco_cliente.estado,
        shippingAddressCountry: 'BRA',
      },
    });

    const { data } = response;
    const { code, checkoutUrl } = data;

    res.json({
      success: true,
      message: 'Pedido criado com sucesso!',
      code,
      checkoutUrl,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Erro ao criar pedido.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
