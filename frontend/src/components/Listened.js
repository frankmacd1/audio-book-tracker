import React, { useState, useEffect, useContext } from 'react';
import { getUserBooks } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Listened = () => {
    const [listenedBooks, setListenedBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            const fetchBooks = async () => {
                try {
                    const { data } = await getUserBooks();
                    setListenedBooks(data.filter(book => book.status === 'listened'));
                } catch (err) {
                    setError('Failed to fetch books');
                } finally {
                    setLoading(false);
                }
            };
            fetchBooks();
        } else {
            setLoading(false);
        }
    }, [user]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h2>Books I've Listened To</h2>
            {user ? (
                listenedBooks.length > 0 ? (
                    <ul>
                        {listenedBooks.map(book => (
                            <li key={book.id}>{book.title} by {book.author}</li>
                        ))}
                    </ul>
                ) : (
                    <p>You have not listened to any books yet.</p>
                )
            ) : (
                <p>Please log in to see your books.</p>
            )}
        </div>
    );
};

export default Listened;
