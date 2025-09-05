const getCollections = async (req, res) => {
    try {
        // Sample data for home page
        const homeData = {
            message: 'Welcome to Disaster Management System',
            incidentList: [
                {
                    IncidentID: 1,
                    IncidentType: 'Flood',
                    DateReported: '2024-01-15',
                    Location: 'Dhaka, Bangladesh',
                    Description: 'Heavy rainfall causing flooding in residential areas',
                    Status: 'Active',
                    Urgency: 'High'
                },
                {
                    IncidentID: 2,
                    IncidentType: 'Fire',
                    DateReported: '2024-01-14',
                    Location: 'Chittagong, Bangladesh',
                    Description: 'Building fire in commercial district',
                    Status: 'Resolved',
                    Urgency: 'Medium'
                }
            ],
            MapLocation: [
                { position: [23.7264, 90.3925], popupText: 'Dhaka - Flood Alert' },
                { position: [22.3569, 91.7832], popupText: 'Chittagong - Fire Incident' },
                { position: [24.3636, 88.6241], popupText: 'Rajshahi - Safe Zone' }
            ],
            contacts: [
                {
                    contactID: 1,
                    name: 'Emergency Response Team',
                    designation: 'First Responder',
                    phone: '+88-09611-677788',
                    email: 'emergency@dms.gov.bd'
                },
                {
                    contactID: 2,
                    name: 'Medical Emergency',
                    designation: 'Medical Officer',
                    phone: '+88-09611-677789',
                    email: 'medical@dms.gov.bd'
                }
            ]
        };
        
        res.json(homeData);
    } catch (error) {
        console.error("Error sending response:", error);
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
}

module.exports = { getCollections };