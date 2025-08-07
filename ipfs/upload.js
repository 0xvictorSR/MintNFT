import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

// IPFS Pinning service (e.g., Web3.storage, NFT.Storage, or Pinata)
const PINATA_API_KEY = '5c864571b07e3aaa987f';
const PINATA_SECRET_API_KEY = 'f3a217b8f7097c2f610683abac7897d98d398e3e572cc1afa76a4835cf6c4a95';

async function uploadMetadata() {
  const metadata = {
    name: 'My First NFT',
    description: 'So much PLW3!',
    image: 'https://ipfs.io/ipfs/QmYNRWxN71Dima4YJuTc7W7psWqDurs9agMdzJ97YrFwkG',
    attributes: [
      { trait_type: 'Peace', value: '10' },
      { trait_type: 'Love', value: '100' },
      { trait_type: 'Web3', value: '1000' }
    ]
  };

  const jsonBuffer = Buffer.from(JSON.stringify(metadata));
  const formData = new FormData();
  formData.append('file', jsonBuffer, { filename: 'metadata.json' });

  try {
    const response = await axios.post(
      'https://api.pinata.cloud/pinning/pinFileToIPFS',
      formData,
      {
        maxContentLength: Infinity,
        headers: {
          ...formData.getHeaders(),
          pinata_api_key: PINATA_API_KEY,
          pinata_secret_api_key: PINATA_SECRET_API_KEY
        }
      }
    );

    console.log('✅ Metadata uploaded to IPFS:');
    console.log('CID:', response.data.IpfsHash);
  } catch (error) {
    console.error('❌ Failed to upload metadata to IPFS:', error.message);
  }
}

uploadMetadata();
