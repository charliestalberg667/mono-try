'use client';

import { useEffect, useState } from 'react';
import { createClient } from 'next-sanity';

// Create a client instance
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'bn82lsuk',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2023-05-03',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_READ_TOKEN,
});

export default function DebugPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching all documents from Sanity...');
        const result = await client.fetch('*[]');
        console.log('Sanity response:', result);
        setData(result);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-4">Debug Information</h1>
        <div className="bg-blue-50 p-4 rounded-md">Loading data from Sanity...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-4">Debug Information</h1>
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <h3 className="font-bold text-red-800">Error:</h3>
          <pre className="mt-2 text-red-700 overflow-x-auto">{error}</pre>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Sanity Dataset Contents</h1>
      
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Environment</h2>
        <div className="bg-gray-50 p-4 rounded-md overflow-x-auto">
          <pre className="text-xs">
            {JSON.stringify({
              projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
              dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
              nodeEnv: process.env.NODE_ENV,
              timestamp: new Date().toISOString()
            }, null, 2)}
          </pre>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Documents in Dataset</h2>
        {data && data.length > 0 ? (
          <div className="space-y-4">
            {data.map((doc: any, index: number) => (
              <div key={doc._id || index} className="border rounded-lg p-4 bg-white">
                <h3 className="font-medium text-lg">
                  {doc._type} - {doc.title || doc.name || doc._id}
                </h3>
                <div className="mt-2 text-sm text-gray-600">
                  <pre className="text-xs overflow-x-auto">
                    {JSON.stringify(doc, null, 2)}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <p>No documents found in the dataset.</p>
            <p className="mt-2 text-sm">
              Make sure you have created content in your Sanity Studio and published it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
