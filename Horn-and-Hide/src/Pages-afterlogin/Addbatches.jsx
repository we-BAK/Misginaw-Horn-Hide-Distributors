import React, { useState, useEffect } from 'react';
import  supabase  from '../lib/supabaseClient';

export default function AddBatch() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [productId, setProductId] = useState('');
  const [supplierId, setSupplierId] = useState('');
  const [batchCode, setBatchCode] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [receivedDate, setReceivedDate] = useState(new Date().toISOString().slice(0,10));
  const [loading, setLoading] = useState(false);

  // Load products and suppliers from Supabase
  useEffect(() => {
    async function fetchData() {
      const { data: productsData } = await supabase.from('products').select('*');
      setProducts(productsData || []);

      const { data: suppliersData } = await supabase.from('suppliers').select('*');
      setSuppliers(suppliersData || []);
    }
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productId || !supplierId || !batchCode || quantity <= 0) {
      return alert('Please fill all fields correctly');
    }

    setLoading(true);

    try {
      // 1️⃣ Insert batch
      const { data: batch, error: batchErr } = await supabase
        .from('batches')
        .insert([{
          batch_code: batchCode,
          product_id: productId,
          supplier_id: supplierId,
          quantity: quantity,
          received_date: receivedDate
        }])
        .select()
        .single();

      if (batchErr) throw batchErr;

      // 2️⃣ Insert transaction (IN)
      const { error: txErr } = await supabase.from('transactions').insert([{
        tx_type: 'IN',
        product_id: productId,
        batch_id: batch.id,
        qty: quantity,
        ref: batchCode
      }]);

      if (txErr) throw txErr;

      alert('Batch successfully added!');
      // Reset form
      setBatchCode('');
      setQuantity(0);
      setProductId('');
      setSupplierId('');

    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register Incoming Items</h2>
      <form onSubmit={handleSubmit} className="space-y-3">

        <div>
          <label>Product</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          >
            <option value="">Select product</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        <div>
          <label>Supplier</label>
          <select
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          >
            <option value="">Select supplier</option>
            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>

        <div>
          <label>Batch Code</label>
          <input
            type="text"
            value={batchCode}
            onChange={(e) => setBatchCode(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          />
        </div>

        <div>
          <label>Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full border px-2 py-1 rounded"
            min={1}
            required
          />
        </div>

        <div>
          <label>Received Date</label>
          <input
            type="date"
            value={receivedDate}
            onChange={(e) => setReceivedDate(e.target.value)}
            className="w-full border px-2 py-1 rounded"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {loading ? 'Saving...' : 'Register Batch'}
        </button>
      </form>
    </div>
  );
}
