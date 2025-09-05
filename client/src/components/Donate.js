import React, { useState } from 'react';
import '../assets/CSS/Donate.css';

export const Donate = () => {
  const [donationAmount, setDonationAmount] = useState('');
  const [donationType, setDonationType] = useState('money');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const predefinedAmounts = [50, 100, 250, 500, 1000, 2000];

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount.toString());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDonorInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const donationData = {
      amount: donationType === 'money' ? parseFloat(donationAmount) : 0,
      type: donationType,
      donor: donorInfo,
      timestamp: new Date().toISOString()
    };

    try {
      // Here you would typically send to your backend API
      console.log('Donation submitted:', donationData);
      alert('Thank you for your donation! Your contribution makes a difference.');
      
      // Reset form
      setDonationAmount('');
      setDonorInfo({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting donation:', error);
      alert('There was an error processing your donation. Please try again.');
    }
  };

  return (
    <div className="donate-container">
      <div className="donate-hero">
        <h1 className="section-header animate-fade-in-up">💝 Support Disaster Relief</h1>
        <p className="donate-subtitle animate-slide-in-left">
          Your generous donations help communities recover from disasters and build resilience for the future.
        </p>
      </div>

      <div className="donate-content">
        <div className="donation-stats animate-slide-in-right">
          <div className="stat-card">
            <div className="stat-number">BDT 2,45,000</div>
            <div className="stat-label">Total Raised</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1,248</div>
            <div className="stat-label">Donors</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">85%</div>
            <div className="stat-label">Goal Reached</div>
          </div>
        </div>

        <div className="donation-form-container modern-card">
          <form className="donation-form" onSubmit={handleSubmit}>
            <h3>Make a Donation</h3>

            <div className="donation-type-selector">
              <div className="radio-group">
                <label className={`radio-option ${donationType === 'money' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="donationType"
                    value="money"
                    checked={donationType === 'money'}
                    onChange={(e) => setDonationType(e.target.value)}
                  />
                  <span className="radio-icon">💰</span>
                  <span>Money</span>
                </label>
                <label className={`radio-option ${donationType === 'supplies' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="donationType"
                    value="supplies"
                    checked={donationType === 'supplies'}
                    onChange={(e) => setDonationType(e.target.value)}
                  />
                  <span className="radio-icon">📦</span>
                  <span>Supplies</span>
                </label>
                <label className={`radio-option ${donationType === 'volunteer' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="donationType"
                    value="volunteer"
                    checked={donationType === 'volunteer'}
                    onChange={(e) => setDonationType(e.target.value)}
                  />
                  <span className="radio-icon">🤝</span>
                  <span>Time</span>
                </label>
              </div>
            </div>

            {donationType === 'money' && (
              <div className="amount-selection">
                <label>Select Amount (BDT)</label>
                <div className="amount-buttons">
                  {predefinedAmounts.map(amount => (
                    <button
                      key={amount}
                      type="button"
                      className={`amount-btn ${donationAmount === amount.toString() ? 'active' : ''}`}
                      onClick={() => handleAmountSelect(amount)}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
                <div className="custom-amount">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Custom amount"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    min="1"
                  />
                </div>
              </div>
            )}

            <div className="donor-info">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={donorInfo.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={donorInfo.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-input"
                  value={donorInfo.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message (Optional)</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  rows="3"
                  value={donorInfo.message}
                  onChange={handleInputChange}
                  placeholder="Leave a message of support"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary donate-btn">
                {donationType === 'money' ? `Donate BDT ${donationAmount || '0'}` : 
                 donationType === 'supplies' ? 'Donate Supplies' : 
                 'Volunteer Time'}
              </button>
            </div>
          </form>
        </div>

        <div className="impact-section">
          <h3>Your Impact</h3>
          <div className="impact-cards">
            <div className="impact-card">
              <div className="impact-icon">🏠</div>
              <div className="impact-content">
                <h4>Emergency Shelter</h4>
                <p>BDT 500 can provide emergency shelter for a family of 4 for one week</p>
              </div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">🥘</div>
              <div className="impact-content">
                <h4>Food Relief</h4>
                <p>BDT 200 can provide nutritious meals for a family for 3 days</p>
              </div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">💊</div>
              <div className="impact-content">
                <h4>Medical Aid</h4>
                <p>BDT 300 can provide essential medical supplies for disaster victims</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
