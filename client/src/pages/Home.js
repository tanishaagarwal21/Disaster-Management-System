import React from 'react'
import '../assets/CSS/Home.css';

import { ImgSlider,Map,Statistics } from '../components';
import { useState } from 'react';
import Arrow from '../assets/images/arrows.png';
import { useEffect } from 'react';

const Home = () => {

  const [ incidents, setIncidents] = useState(null);
  const [ locations , setLocations] = useState(null);
  const [contacts, setContacts] = useState(null);
  useEffect(() => {
    fetch('http://localhost:5000/home')
    .then(res => res.json())
    .then(data => {
      setIncidents(data);
      setLocations(data.MapLocation);
      setContacts(data.contacts);
      console.log(data);
      
    })
  }, []);


  const [Itable, setItable] = useState('table');
  const [Etable, setEtable] = useState('table');
  const [longitude, setLongitude] = useState(23.7264);
  const [latitude, setLatitude] = useState(90.3925);
  
  const changeDisplay =(d)=> {
    if(d === 'table'){
      return 'none';
    }else{
      return 'table';
    }
  }
  const getStatusBadgeClass = (status) => {
    switch(status?.toLowerCase()) {
      case 'active':
      case 'open':
        return 'status-badge status-active';
      case 'pending':
        return 'status-badge status-pending';
      case 'resolved':
      case 'closed':
        return 'status-badge status-resolved';
      default:
        return 'status-badge status-pending';
    }
  };

  const getUrgencyBadgeClass = (urgency) => {
    switch(urgency?.toLowerCase()) {
      case 'high':
      case 'critical':
        return 'status-badge urgency-high';
      case 'medium':
      case 'moderate':
        return 'status-badge urgency-medium';
      case 'low':
        return 'status-badge urgency-low';
      default:
        return 'status-badge urgency-medium';
    }
  };

  return (
    <div className="home-container">
        <ImgSlider />
        
        <h1 className='section-header animate-fade-in-up'>Statistics</h1>
        <div className="animate-slide-in-left">
          <Statistics />
        </div>
        
        <h1 className='section-header animate-fade-in-up'>HeatMap of Incidents</h1>
        <div className="map-container animate-slide-in-right">
          {incidents && incidents.incidentList ? (
            <Map locations={locations} longitude={longitude} latitude={latitude} defaultZoom={7} />
          ) : (
            <div className="loading-skeleton" style={{ height: '400px' }}></div>
          )}
        </div>
        
        <div className="modern-table-container animate-fade-in-up" style={{ display: Itable }}>
          <div className="table-header">
            <h2 className="table-title">📊 Recent Incidents</h2>
            <button 
              className="toggle-button"
              onClick={() => setItable(changeDisplay(Itable))}
            >
              {Itable === 'table' ? 'Hide Table' : 'Show Table'}
              <img src={Arrow} className="icon" alt="toggle" />
            </button>
          </div>
          
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Location</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Urgency</th>
                </tr>
              </thead>
              <tbody>
                {incidents && incidents.incidentList ? incidents.incidentList.map((incident, index) => (
                  <tr key={incident.IncidentID || index}>
                    <td><strong>#{incident.IncidentID}</strong></td>
                    <td>{incident.IncidentType}</td>
                    <td>{new Date(incident.DateReported).toLocaleDateString()}</td>
                    <td>{incident.Location}</td>
                    <td title={incident.Description}>
                      {incident.Description?.length > 50 
                        ? `${incident.Description.substring(0, 50)}...`
                        : incident.Description
                      }
                    </td>
                    <td>
                      <span className={getStatusBadgeClass(incident.Status)}>
                        {incident.Status}
                      </span>
                    </td>
                    <td>
                      <span className={getUrgencyBadgeClass(incident.Urgency)}>
                        {incident.Urgency}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                      <div className="loading-skeleton" style={{ width: '100%', height: '20px' }}></div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="modern-table-container animate-fade-in-up" style={{ display: Etable }}>
          <div className="table-header">
            <h2 className="table-title">🚨 Emergency Contacts</h2>
            <button 
              className="toggle-button"
              onClick={() => setEtable(changeDisplay(Etable))}
            >
              {Etable === 'table' ? 'Hide Contacts' : 'Show Contacts'}
              <img src={Arrow} className="icon" alt="toggle" />
            </button>
          </div>
          
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Phone</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {contacts ? contacts.map((contact, index) => (
                  <tr key={contact.contactID || index}>
                    <td><strong>#{contact.contactID}</strong></td>
                    <td>{contact.name}</td>
                    <td>
                      <span className="status-badge status-active">
                        {contact.designation}
                      </span>
                    </td>
                    <td>
                      <a href={`tel:${contact.phone}`} 
                         style={{ color: 'var(--secondary-blue)', textDecoration: 'none' }}>
                        {contact.phone}
                      </a>
                    </td>
                    <td>
                      <a href={`mailto:${contact.email}`} 
                         style={{ color: 'var(--secondary-blue)', textDecoration: 'none' }}>
                        {contact.email}
                      </a>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                      <div className="loading-skeleton" style={{ width: '100%', height: '20px' }}></div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  )
}



export default Home;
