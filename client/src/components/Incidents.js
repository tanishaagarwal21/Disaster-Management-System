import React, { useState } from 'react'
import '../assets/CSS/Incidents.css';
import locicon from '../assets/images/location.png';
import { Map } from '../components';
import { useDispatch } from "react-redux";
import { changeRole, remove } from '../store/roleSlice';
import { useEffect } from 'react';


export const Incidents = () => {
    const dispatch = useDispatch();
    const [AllLocations, setAllLocations] = useState(null);
    const [ incidents, setIncidents] = useState(null);
    const [ locations , setLocations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    

    const [DistrictIndex, setDistrictIndex] = useState(0);
    const Divisions = ["Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Mymensingh", "Rangpur"];

    const Districts = [
    ["Dhaka", "Faridpur", "Gazipur", "Gopalganj", "Kishoreganj", "Madaripur", "Manikganj", "Munshiganj", "Narayanganj", "Narsingdi", "Rajbari", "Shariatpur", "Tangail"],
    ["Chattogram", "Cox's Bazar", "Cumilla", "Feni", "Brahmanbaria", "Lakshmipur", "Chandpur", "Noakhali", "Khagrachhari", "Rangamati", "Bandarban"],
    ["Bogura", "Joypurhat", "Naogaon", "Natore", "Chapainawabganj", "Pabna", "Rajshahi", "Sirajganj"],
    ["Bagerhat", "Chuadanga", "Jashore", "Jhenaidah", "Khulna", "Kushtia", "Magura", "Meherpur", "Narail", "Satkhira"],
    ["Barishal", "Barguna", "Bhola", "Jhalokathi", "Patuakhali", "Pirojpur"],
    ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
    ["Mymensingh", "Netrokona", "Sherpur", "Jamalpur"],
    ["Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Rangpur", "Thakurgaon"]
    ];

    const [locateOn,setlocateOn] = useState(false);
    const [myLocation, setMyLocation] = useState(null);
    
    const [longitude, setLongitude] = useState(23.696789);
    const [latitude, setLatitude] = useState(90.399721);
    

    const getMyLocation = () => {
        if (locateOn) setlocateOn(false);
        else setlocateOn(true);
        console.log('hi');
     }

     const iconClick= () => {
        if (locateOn) setlocateOn(false);
        else {
          setMyLocation(null);
          setlocateOn(true);
        }
        dispatch(changeRole({
          isAdmin : true,
          role : "admin",
          loggedIn : true 
        }))

     }

     const submitIncident = async () => {
        const incidentType = document.getElementById('IncidentType').value;
        const incidentDate = document.getElementById('IncidentDate').value;
        const incidentLocation = document.getElementById('LocationID').value;
        const incidentDescription = document.getElementById('IncidentDescription').value;
        const affected = document.getElementById('Affected').value;
        const incidentStatus = document.getElementById('IncidentStatus').value;
        const urgency = document.getElementById('Urgency').value;
        console.log(incidentType, incidentDate, incidentLocation, incidentDescription, affected, incidentStatus, urgency);
        // Safely get user data from localStorage
        let reportedBy = 'anonymous';
        try {
          const user = localStorage.getItem('user');
          if (user) {
            const userData = JSON.parse(user);
            reportedBy = userData.UserID || 'anonymous';
          }
        } catch (error) {
          console.error('Error parsing user data:', error);
        }
        
        const incident = {
          LocationID:  incidentLocation,
          IncidentType: incidentType,
          Description: incidentDescription,
          ReportedBy: reportedBy,
          DateReported: incidentDate,
          Urgency: urgency,
          Status: incidentStatus
        }
        try {
          const response = await fetch('http://localhost:5000/incident/create', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(incident)
          });
          
          if (response.ok) {
            const data = await response.json();
            console.log('Incident created:', data);
            alert('Incident reported successfully!');
            window.location.reload();
          } else {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
        } catch (error) {
          console.error('Error submitting incident:', error);
          alert('Failed to submit incident. Please try again.');
        }


      }


      useEffect( () => {
         setLoading(true);
         setError(null);
         
         fetch('http://localhost:5000/home')
        .then(res => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return res.json();
        })
        .then(data => {
          console.log('API Response:', data);
          setIncidents(data);
          
          // Safely handle MapLocation array
          const Maplocations = Array.isArray(data.MapLocation) ? data.MapLocation : [];
          const locationsWithCurrent = [
            ...Maplocations,
            {position: [latitude, longitude], popupText: "You are here"}
          ];
          console.log('Processed locations:', locationsWithCurrent);
          
          setLocations(locationsWithCurrent);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching data:', error);
          setError(error.message);
          
          // Set default locations if API fails
          const defaultLocations = [
            {position: [latitude, longitude], popupText: "You are here"}
          ];
          setLocations(defaultLocations);
          setLoading(false);
        });
      }, [latitude, longitude]);

      
     

      const seelocationid=()=>{
        var modal = document.getElementById("locationModal");
        var span = document.getElementsByClassName("close-btn")[0];
        modal.style.display = "block";
        span.onclick = function() {
          modal.style.display = "none";
        }
        window.onclick = function(event) {
          if (event.target === modal) {
            modal.style.display = "none";
          }
        }
      }


     const setLocation=()=>{
        
        var ExLoc= document.getElementById("ExLoc").value +", " + document.getElementById("Village").value +", "+
        document.getElementById("Union").value+", "+document.getElementById("Upazila").value+", "
        + document.getElementById("District").value;
        setMyLocation(ExLoc);
        iconClick();
     }

  return (
    <div className='inc-container'>

        <h1 className='section-header' > Your Location </h1>
        <div className="location-box">
            <div className="location-bar">
              <img className='loc-icon' src={locicon} onClick={iconClick} alt="location icon" />             
                <div className="locator">
                {
                  myLocation? myLocation : <button className="locate" onClick={getMyLocation}>locate</button>
                }
                </div>
          </div>
        <form id='location-form' className='location-form' style={{ display : locateOn? "inline-block": "none"}} >
            <div className="form-item">
            <label htmlFor="latitude">Latitude</label>
            <input type='number' id="latitude" name="latitude" onChange={(e)=>{
                setLatitude(e.target.value);
                
            }} style={{ marginLeft: "55px"}} />
            </div>
            <div className="form-item">
            <label htmlFor="longitude">Longitude</label>
            <input type="number" id="longitude" name="longitude" onChange={(e)=> setLongitude(e.target.value)} style={{ marginLeft: "40px"}} />
            </div>
            <div className="form-item">
            <label htmlFor="Division">Division</label>
            <select id="Division" name="Division" onChange={()=> {
              setDistrictIndex(document.getElementById('Division').selectedIndex); 
            }} style={{ marginLeft: "57px"}}>
                {Divisions.map((division) => {
                  return <option value={division}>{division}</option>
                })}
            </select>
                </div>
                <div className="form-item">
            <label htmlFor="District">District</label>
            <select id="District" name="District" style={{ marginLeft: "64px"}}>
                {Districts[DistrictIndex].map((district) =>{
                  return <option value={district}>{district}</option>
                })}
            </select>
              </div>
              <div className="form-item">
            <label htmlFor="Upazila">Upazila</label>
            <input type="text" id="Upazila" name="Upazila" style={{ marginLeft: "63px"}} />
            </div>
            <div className="form-item">
            <label htmlFor="Union">Union</label>
            <input type="text" id="Union" name="Union" style={{ marginLeft: "76px"}} />
            </div>
            <div className="form-item">
            <label htmlFor="Village">Village</label>
            <input type="text" id="Village" name="Village" style={{ marginLeft: "69px"}} />
            </div>
            <div className="form-item">
            <label htmlFor="ExLoc">Exact Location</label>
            <input type="text" id="ExLoc" name="ExLoc"  />
            </div>
            
            <button className='submit-btn' onClick={(e)=>{
              e.preventDefault()
              setLocation();
            }} >Submit</button>
        </form>
    </div>

    { myLocation &&
      <div className="alert-box">
        <h1 >Alert !</h1>
        <p className='alert'>There are some incidents reported in your area. Please stay safe.</p>
    </div>
    }

    <form className='location-form' style={{display:"inline-block"}}>
        <h1 className='section-header'>Report an Incident</h1>
        <div className="form-item">
            <label htmlFor="IncidentType">Incident Type</label>
            <select id="IncidentType" name="IncidentType" style={{marginLeft:"66px"}}>
                <option value="Flood">Flood</option>
                <option value="Earthquake">Earthquake</option>
                <option value="Fire">Fire</option>
                <option value="Cyclone">Cyclone</option>
                <option value="Accident">Accident</option>
                <option value="Others">Others</option>
            </select>
        </div>
        <div className="form-item">
            <label htmlFor="IncidentDate" >Incident Date</label>
            <input type="datetime-local" id="IncidentDate" name="IncidentDate" style={{marginLeft:"66px"}} />
        </div>
        <div className="form-item">
            <label htmlFor="LocationID">Location ID</label>
            <input type="number" id="LocationID" name="LocationID" style={{marginLeft:"82px"}} />
            
          </div>
        <div className="form-item">
            
            <label htmlFor="IncidentLocation">Incident Location</label>
            <input type="text" id="IncidentLocation" name="IncidentLocation" style={{marginLeft:"34px"}} />
            </div>
            
        <div className="form-item">
            
            <label htmlFor="IncidentDescription">Incident Description</label>
            <input id="IncidentDescription" name="IncidentDescription" style={{marginLeft:"10px"}}  />
        </div>
        <div className="form-item">
            <label htmlFor="Affected">Affected Individuals</label>
            <input type="number" id="Affected" name="Affected" style={{marginLeft:"12px"}} />
        </div>
        <div className="form-item">
            <label htmlFor="IncidentStatus">Incident Status</label>
            <select id="IncidentStatus" name="IncidentStatus" style={{marginLeft:"51px"}}>
              <option value="Running">Running</option>
              <option value="Expired">Expired</option>
            </select>
        </div>
        <div className="form-item">
            <label htmlFor="Urgency">Urgency</label>  
            <select id="Urgency" name="Urgency" style={{marginLeft:"107px"}}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>
        </div>
        <button type='button' className='submit-btn' onClick={()=>{
          submitIncident();
          
        }}>Submit</button>
    </form>
    
    

    
    <h1 className='section-header'>Scan your area</h1>
        
        {loading && (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'white' }}>
            <p>Loading map data...</p>
          </div>
        )}
        
        {error && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#ff6b6b', background: 'rgba(255, 107, 107, 0.1)', borderRadius: '8px', margin: '1rem' }}>
            <p>Error loading data: {error}</p>
            <p>Using default location data.</p>
          </div>
        )}
        
        { locations && !loading &&
          <Map locations={locations} longitude={longitude} latitude={latitude} defaultZoom={12.5} />
        }



    <h1 className='section-header' >
          Recent List of Incidents </h1> 
        <table className='incident-table' >
          <tr>
            <th>Incident ID</th>
            <th>Incident Type</th>
            <th>Incident Date</th>
            <th>Incident Location</th>
            <th>Incident Description</th>
            <th>Incident Status</th>
            <th>Urgency</th>
          </tr>
          {
            loading ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                  Loading incidents...
                </td>
              </tr>
            ) : incidents && Array.isArray(incidents.incidentList) && incidents.incidentList.length > 0 ? (
              incidents.incidentList.map((incident, index) => (
                <tr key={incident.IncidentID || index}>
                  <td>{incident.IncidentID || 'N/A'}</td>
                  <td>{incident.IncidentType || 'N/A'}</td>
                  <td>{incident.DateReported ? new Date(incident.DateReported).toLocaleDateString() : 'N/A'}</td>
                  <td>{incident.Location || 'N/A'}</td>
                  <td>{incident.Description || 'N/A'}</td>
                  <td>{incident.Status || 'N/A'}</td>
                  <td>{incident.Urgency || 'N/A'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                  {error ? 'Error loading incidents' : 'No incidents found'}
                </td>
              </tr>
            )
          }
        </table>

            </div>
  )
}
