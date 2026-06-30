import React, { useEffect, useState } from 'react';
import * as videoService from '../../services/videoService';
import Loader from '../../components/common/Loader';
import VideoCard from '../../components/worker/VideoCard';

const SafetyVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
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
    fetchVideos();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="content-grid" style={{ gridTemplateColumns: '1fr' }}>
      <section className="panel card-glass">
        <div className="panel-head">
          <h2>Safety & Training Videos Library</h2>
          <span>{videos.length}</span>
        </div>
        {error && <div className="notice error-msg">{error}</div>}
        <div className="video-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', padding: '16px' }}>
          {videos.length > 0 ? (
            videos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))
          ) : (
            <p className="empty">No safety videos available currently.</p>
          )}

        </div>
      </section>
    </div>
  );
};

export default SafetyVideos;
