// frontend/src/pages/AdminPanel.js
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './AdminPanel.css';

const API_URL = 'https://fullstack-portfolio-1z9q.onrender.com/api';


function AdminPanel() {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [newsletters, setNewsletters] = useState([]);
  const [message, setMessage] = useState('');

  const [projectForm, setProjectForm] = useState({
    name: '',
    description: '',
    image: null
  });

  const [clientForm, setClientForm] = useState({
    name: '',
    designation: '',
    description: '',
    image: null
  });

  const fetchData = useCallback(async () => {
    try {
      if (activeTab === 'projects') {
        const res = await axios.get(`${API_URL}/projects`);
        setProjects(res.data);
      } else if (activeTab === 'clients') {
        const res = await axios.get(`${API_URL}/clients`);
        setClients(res.data);
      } else if (activeTab === 'contacts') {
        const res = await axios.get(`${API_URL}/contacts`);
        setContacts(res.data);
      } else if (activeTab === 'newsletters') {
        const res = await axios.get(`${API_URL}/newsletters`);
        setNewsletters(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', projectForm.name);
    formData.append('description', projectForm.description);
    if (projectForm.image) {
      formData.append('image', projectForm.image);
    }

    try {
      await axios.post(`${API_URL}/projects`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Project added successfully!');
      setProjectForm({ name: '', description: '', image: null });
      // Reset file input
      document.querySelector('input[type="file"]').value = '';
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error adding project');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleClientSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', clientForm.name);
    formData.append('designation', clientForm.designation);
    formData.append('description', clientForm.description);
    if (clientForm.image) {
      formData.append('image', clientForm.image);
    }

    try {
      await axios.post(`${API_URL}/clients`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Client added successfully!');
      setClientForm({ name: '', designation: '', description: '', image: null });
      // Reset file input
      const fileInputs = document.querySelectorAll('input[type="file"]');
      fileInputs.forEach(input => input.value = '');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error adding client');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleDelete = async (type, id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${API_URL}/${type}/${id}`);
        setMessage('Item deleted successfully!');
        fetchData();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage('Error deleting item');
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <a href="/" className="back-link">Back to Home</a>
      </div>

      {message && <div className="admin-message">{message}</div>}

      <div className="admin-tabs">
        <button
          className={activeTab === 'projects' ? 'active' : ''}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
        <button
          className={activeTab === 'clients' ? 'active' : ''}
          onClick={() => setActiveTab('clients')}
        >
          Clients
        </button>
        <button
          className={activeTab === 'contacts' ? 'active' : ''}
          onClick={() => setActiveTab('contacts')}
        >
          Contacts
        </button>
        <button
          className={activeTab === 'newsletters' ? 'active' : ''}
          onClick={() => setActiveTab('newsletters')}
        >
          Newsletters
        </button>
      </div>

      <div className="admin-content">
        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div>
            <h2>Manage Projects</h2>
            <form onSubmit={handleProjectSubmit} className="admin-form">
              <input
                type="text"
                placeholder="Project Name"
                value={projectForm.name}
                onChange={(e) => setProjectForm({...projectForm, name: e.target.value})}
                required
              />
              <textarea
                placeholder="Project Description"
                value={projectForm.description}
                onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProjectForm({...projectForm, image: e.target.files[0]})}
                required
              />
              <button type="submit">Add Project</button>
            </form>

            <div className="data-list">
              <h3>Existing Projects</h3>
              {projects.length === 0 ? (
                <p className="no-data">No projects added yet.</p>
              ) : (
                projects.map((project) => (
                  <div key={project._id} className="data-item">
                    <img src={project.image} alt={project.name} />
                    <div>
                      <h4>{project.name}</h4>
                      <p>{project.description}</p>
                    </div>
                    <button onClick={() => handleDelete('projects', project._id)}>Delete</button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Clients Tab */}
        {activeTab === 'clients' && (
          <div>
            <h2>Manage Clients</h2>
            <form onSubmit={handleClientSubmit} className="admin-form">
              <input
                type="text"
                placeholder="Client Name"
                value={clientForm.name}
                onChange={(e) => setClientForm({...clientForm, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Designation (e.g., CEO, Designer)"
                value={clientForm.designation}
                onChange={(e) => setClientForm({...clientForm, designation: e.target.value})}
                required
              />
              <textarea
                placeholder="Client Testimonial"
                value={clientForm.description}
                onChange={(e) => setClientForm({...clientForm, description: e.target.value})}
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setClientForm({...clientForm, image: e.target.files[0]})}
                required
              />
              <button type="submit">Add Client</button>
            </form>

            <div className="data-list">
              <h3>Existing Clients</h3>
              {clients.length === 0 ? (
                <p className="no-data">No clients added yet.</p>
              ) : (
                clients.map((client) => (
                  <div key={client._id} className="data-item">
                    <img src={client.image} alt={client.name} />
                    <div>
                      <h4>{client.name}</h4>
                      <p className="designation">{client.designation}</p>
                      <p>{client.description}</p>
                    </div>
                    <button onClick={() => handleDelete('clients', client._id)}>Delete</button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Contacts Tab */}
        {activeTab === 'contacts' && (
          <div>
            <h2>Contact Form Submissions</h2>
            <div className="table-container">
              {contacts.length === 0 ? (
                <p className="no-data">No contact submissions yet.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>City</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact) => (
                      <tr key={contact._id}>
                        <td>{contact.fullName}</td>
                        <td>{contact.email}</td>
                        <td>{contact.mobileNumber}</td>
                        <td>{contact.city}</td>
                        <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button onClick={() => handleDelete('contacts', contact._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Newsletters Tab */}
        {activeTab === 'newsletters' && (
          <div>
            <h2>Newsletter Subscriptions</h2>
            <div className="table-container">
              {newsletters.length === 0 ? (
                <p className="no-data">No newsletter subscriptions yet.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Email Address</th>
                      <th>Subscribed Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsletters.map((newsletter) => (
                      <tr key={newsletter._id}>
                        <td>{newsletter.email}</td>
                        <td>{new Date(newsletter.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button onClick={() => handleDelete('newsletters', newsletter._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;