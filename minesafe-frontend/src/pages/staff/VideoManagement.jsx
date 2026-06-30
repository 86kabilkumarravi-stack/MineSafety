import React, { useEffect, useState } from 'react';
import * as videoService from '../../services/videoService';
import Loader from '../../components/common/Loader';
import { formatDateTime } from '../../utils/helpers';
import { Trash2 } from 'lucide-react';
import VideoUpload from '../../components/staff/VideoUpload';

const VideoManagement = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const fetchVideos = async () => {
    try {
      const res = await videoService.getAllVideos();
      setVideos(res);
    } catch (err) {
      setError(err.message || 'Failed to load video list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!file) {
      setError('Please select a video file to upload');
      return;
    }
    setUploading(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('file', file);
    try {
      await videoService.uploadVideo(data);
      setFormData({ title: '', description: '' });
      setFile(null);
      e.target.reset();
      fetchVideos();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to upload video');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this video?')) return;
    try {
      await videoService.deleteVideo(id);
      fetchVideos();
    } catch (err) {
      setError(err.message || 'Failed to delete video');
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="content-grid">
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Upload Training Video</h2>
        </div>
        <VideoUpload 
          formData={formData} 
          onChange={handleChange} 
          onFileChange={handleFileChange} 
          onSubmit={handleSubmit} 
          uploading={uploading} 
        />
      </section>


      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Safety Videos Library</h2>
          <span>{videos.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <div className="video-list">
          {videos.length > 0 ? (
            videos.map((v) => (
              <div key={v.id} className="video-card card-glass" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', border: '1px solid var(--border)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ margin: 0 }}>{v.title}</h3>
                  <button onClick={() => handleDelete(v.id)} className="delete-btn" style={{ padding: '4px' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <p style={{ margin: '4px 0' }}>{v.description}</p>
                <div className="video-metadata" style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  Uploaded by: {v.uploadedByName} | {formatDateTime(v.uploadedDate)}
                </div>
                <video src={`http://localhost:8080${v.videoUrl}`} controls width="100%" style={{ marginTop: '8px', borderRadius: '4px' }} />
              </div>
            ))
          ) : (
            <p className="empty">No safety videos in library</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default VideoManagement;
