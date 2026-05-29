'use client';

import { useState } from 'react';
import { testConnectionAction } from '@/lib/actions/test';
import { setupStorageBucketAction } from '@/lib/actions/storage';

export default function TestPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleTest = async () => {
    setLoading(true);
    const res = await testConnectionAction();
    console.log('Test result:', res);
    setResult(res);
    setLoading(false);
  };

  const handleSetupStorage = async () => {
    setLoading(true);
    const res = await setupStorageBucketAction();
    console.log('Storage setup result:', res);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Database & Storage Tests</h1>
      
      <div className="space-y-4">
        <button
          onClick={handleTest}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
        >
          {loading ? 'Testing...' : 'Test Database Connection'}
        </button>

        <button
          onClick={handleSetupStorage}
          disabled={loading}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          {loading ? 'Setting up...' : 'Setup Storage Bucket'}
        </button>
      </div>

      {result && (
        <div className="mt-4 p-4 border rounded bg-gray-50">
          <pre className="whitespace-pre-wrap text-sm">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
