import React from 'react';
import { Play } from 'lucide-react';
import { formatDateTime } from '../../utils/helpers';

const VideoCard = ({ video }) => {
  return (
    <div 
      className="video-card card-glass" 
      style={{ 
        padding: '16px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '8px', 
        border: '1px solid var(--border)', 
        borderRadius: '8px' 
      }}
    >
      <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', fontWeight: '700' }}>
        <Play size={16} /> {video.title}
      </h3>
      <p style={{ margin: '4px 0', fontSize: '13px' }}>{video.description}</p>
      <div className="video-metadata" style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
        Uploaded by: {video.uploadedByName} | {formatDateTime(video.uploadedDate)}
      </div>
      <video 
        src={`http://localhost:8080${video.videoUrl}`} 
        controls 
        width="100%" 
        style={{ marginTop: '8px', borderRadius: '4px' }} 
      />
    </div>
  );
};

export default VideoCard;
