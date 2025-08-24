import React, { useState, useContext } from 'react';
import { addNewBook } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Admin = () => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [coverImageUrl, setCoverImageUrl] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const { user } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        try {
            await addNewBook({ title, author, cover_image_url: coverImageUrl });
            setSuccess('Book added successfully!');
            setTitle('');
            setAuthor('');
            setCoverImageUrl('');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to add book');
        }
    };

    if (!user) {
        return <p>Please log in to access the admin page.</p>;
    }

    // A simple check for admin role can be added here in the future
    // For now, any logged-in user can see this page.

    return (
        <div>
            <h2>Admin - Add New Book</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Author</label>
                    <input
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Cover Image URL</label>
                    <input
                        type="text"
                        value={coverImageUrl}
                        onChange={(e) => setCoverImageUrl(e.target.value)}
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {success && <p style={{ color: 'green' }}>{success}</p>}
                <button type="submit">Add Book</button>
            </form>
        </div>
    );
};

export default Admin;
