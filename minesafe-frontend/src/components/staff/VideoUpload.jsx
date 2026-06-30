import React from 'react';
import { Plus } from 'lucide-react';

const VideoUpload = ({ formData, onChange, onFileChange, onSubmit, uploading }) => {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label className="field">
        Video Title *
        <input name="title" value={formData.title} onChange={onChange} required />
      </label>
      <label className="field wide">
        Description
        <textarea 
          name="description" 
          value={formData.description} 
          onChange={onChange} 
          rows="2" 
        />
      </label>
      <label className="field wide">
        Choose Video File *
        <input type="file" accept="video/*" onChange={onFileChange} required />
      </label>
      <button className="primary field wide" type="submit" disabled={uploading}>
        <Plus size={16} /> {uploading ? 'Uploading Video...' : 'Upload Video'}
      </button>
    </form>
  );
};

export default VideoUpload;
