import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loader from '../Loader/Loader';

const Settings = () => {
  const [value, setValue] = useState({ address: '' });
  const [profileData, setProfileData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get('http://localhost:1000/api/v1/get-user-information', { headers });
        setProfileData(res.data);
        setValue({ address: res.data.address || '' });
      } catch (error) {
        console.error('Error fetching profile data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  const handleChange = (e) => {
    setValue({ ...value, address: e.target.value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage('');
    try {
      const res = await axios.put(
        'http://localhost:1000/api/v1/update-address',
        { address: value.address },
        { headers }
      );
      setMessage('Address updated successfully!');
    } catch (error) {
      console.error('Error updating address:', error);
      setMessage('Error updating address');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-zinc-900 text-white p-6">
      {isLoading ? (
        <Loader />
      ) : (
        <div className="w-full max-w-md bg-zinc-800 rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold mb-6 text-center text-yellow-300">Settings</h1>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">User Name</label>
            <input
              type="text"
              value={profileData?.username || ''}
              disabled
              className="w-full px-3 py-2 bg-zinc-700 rounded border border-zinc-600 text-zinc-300"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="text"
              value={profileData?.email || ''}
              disabled
              className="w-full px-3 py-2 bg-zinc-700 rounded border border-zinc-600 text-zinc-300"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Address</label>
            <textarea
              value={value.address}
              onChange={handleChange}
              className="w-full px-3 py-2 h-24 bg-zinc-700 rounded border border-zinc-600 text-white resize-none"
              placeholder="Enter your address"
            ></textarea>
          </div>

          {message && (
            <div className="text-sm mb-4 text-center text-green-400">{message}</div>
          )}

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full bg-yellow-400 text-black font-semibold py-2 rounded hover:bg-yellow-500 transition"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Settings;
