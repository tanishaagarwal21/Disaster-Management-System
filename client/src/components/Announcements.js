import React, { useState, useEffect } from 'react';
import '../assets/CSS/Announcements.css';

export const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    priority: 'Medium',
    category: 'General'
  });
  const [showForm, setShowForm] = useState(false);
  
  // Fetch announcements from API
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/announcements');
      
      if (response.ok) {
        const data = await response.json();
        setAnnouncements(Array.isArray(data) ? data : []);
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
      setError(error.message);
      // Set some sample data for now
      setAnnouncements([
        {
          id: 1,
          title: 'Emergency Weather Alert',
          content: 'Severe thunderstorm warning is in effect for the next 24 hours. Please stay indoors and avoid travel.',
          priority: 'High',
          category: 'Weather',
          createdAt: new Date().toISOString(),
          author: 'Emergency Management Team'
        },
        {
          id: 2,
          title: 'Community Evacuation Drill',
          content: 'Annual evacuation drill scheduled for next Friday at 10:00 AM. All residents are required to participate.',
          priority: 'Medium',
          category: 'Training',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          author: 'Safety Coordinator'
        },
        {
          id: 3,
          title: 'Volunteer Registration Open',
          content: 'We are accepting applications for emergency response volunteers. Training will be provided.',
          priority: 'Low',
          category: 'Volunteer',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          author: 'Volunteer Services'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newAnnouncement,
          author: 'Current User', // This should come from authentication
          createdAt: new Date().toISOString()
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAnnouncements(prev => [data, ...prev]);
        setNewAnnouncement({
          title: '',
          content: '',
          priority: 'Medium',
          category: 'General'
        });
        setShowForm(false);
        alert('Announcement created successfully!');
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error creating announcement:', error);
      alert('Failed to create announcement. Please try again.');
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'priority-medium';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'weather':
        return '🌦️';
      case 'emergency':
        return '🚨';
      case 'training':
        return '📚';
      case 'volunteer':
        return '🤝';
      case 'general':
        return '📢';
      default:
        return '📢';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="announcements-container">
      <div className="announcements-header">
        <h1 className="section-header animate-fade-in-up">📢 Announcements</h1>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Create Announcement'}
        </button>
      </div>

      {showForm && (
        <div className="announcement-form-container animate-slide-in-right">
          <form className="announcement-form" onSubmit={handleSubmit}>
            <h3>Create New Announcement</h3>
            
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                className="form-input"
                value={newAnnouncement.title}
                onChange={(e) => setNewAnnouncement(prev => ({ ...prev, title: e.target.value }))}
                required
                placeholder="Enter announcement title"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  className="form-input"
                  value={newAnnouncement.priority}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, priority: e.target.value }))}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  className="form-input"
                  value={newAnnouncement.category}
                  onChange={(e) => setNewAnnouncement(prev => ({ ...prev, category: e.target.value }))}
                >
                  <option value="General">General</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Weather">Weather</option>
                  <option value="Training">Training</option>
                  <option value="Volunteer">Volunteer</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="content">Content</label>
              <textarea
                id="content"
                className="form-input"
                rows="4"
                value={newAnnouncement.content}
                onChange={(e) => setNewAnnouncement(prev => ({ ...prev, content: e.target.value }))}
                required
                placeholder="Enter announcement content"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Create Announcement
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="announcements-list">
        {loading ? (
          <div className="loading-state">
            <div className="modern-card">
              <div className="loading-skeleton" style={{ height: '2rem', marginBottom: '1rem' }}></div>
              <div className="loading-skeleton" style={{ height: '4rem' }}></div>
            </div>
          </div>
        ) : error ? (
          <div className="error-state">
            <div className="modern-card" style={{ textAlign: 'center', color: 'var(--primary-red)' }}>
              <p>⚠️ Error loading announcements: {error}</p>
              <p>Showing sample data instead.</p>
            </div>
          </div>
        ) : announcements.length === 0 ? (
          <div className="empty-state">
            <div className="modern-card" style={{ textAlign: 'center' }}>
              <h3>📭 No Announcements</h3>
              <p>There are no announcements at the moment.</p>
            </div>
          </div>
        ) : (
          announcements.map((announcement, index) => (
            <div 
              key={announcement.id || index} 
              className={`announcement-card modern-card animate-fade-in-up ${getPriorityClass(announcement.priority)}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="announcement-header">
                <div className="announcement-meta">
                  <span className="category-icon">{getCategoryIcon(announcement.category)}</span>
                  <div className="announcement-info">
                    <h3 className="announcement-title">{announcement.title}</h3>
                    <div className="announcement-details">
                      <span className="announcement-category">{announcement.category}</span>
                      <span className="announcement-date">{formatDate(announcement.createdAt)}</span>
                      <span className="announcement-author">by {announcement.author}</span>
                    </div>
                  </div>
                </div>
                <div className={`priority-badge ${getPriorityClass(announcement.priority)}`}>
                  {announcement.priority}
                </div>
              </div>
              
              <div className="announcement-content">
                <p>{announcement.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
