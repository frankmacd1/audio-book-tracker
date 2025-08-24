import React, { useState, useEffect, useContext } from 'react';
import { getUserBooks, getBooks, addBookToList } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
    const [allBooks, setAllBooks] = useState([]);
    const [listeningBooks, setListeningBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);

    const fetchUserBooks = async () => {
        try {
            const { data } = await getUserBooks();
            setListeningBooks(data.filter(book => book.status === 'listening'));
        } catch (err) {
            setError('Failed to fetch user books');
        }
    };

    useEffect(() => {
        if (user) {
            const fetchAllBooks = async () => {
                try {
                    const { data } = await getBooks();
                    setAllBooks(data);
                } catch (err) {
                    setError('Failed to fetch books');
                } finally {
                    setLoading(false);
                }
            };
            fetchAllBooks();
            fetchUserBooks();
        } else {
            setLoading(false);
        }
    }, [user]);

    const handleAddToList = async (bookId, status) => {
        try {
            await addBookToList({ book_id: bookId, status });
            fetchUserBooks(); // Refresh user's book list
        } catch (err) {
            setError('Failed to add book to list');
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h2>Currently Listening</h2>
            {user ? (
                listeningBooks.length > 0 ? (
                    <ul>
                        {listeningBooks.map(book => (
                            <li key={book.id}>{book.title} by {book.author}</li>
                        ))}
                    </ul>
                ) : (
                    <p>You are not currently listening to any books.</p>
                )
            ) : (
                <p>Please log in to see your books.</p>
            )}

            <hr />

            <h2>All Books</h2>
            {user ? (
                <ul>
                    {allBooks.map(book => (
                        <li key={book.id}>
                            {book.title} by {book.author}
                            <button onClick={() => handleAddToList(book.id, 'listening')}>Listening</button>
                            <button onClick={() => handleAddToList(book.id, 'listened')}>Listened</button>
                            <button onClick={() => handleAddToList(book.id, 'wishlist')}>Wishlist</button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Please log in to see all books.</p>
            )}
        </div>
    );
};

export default Home;
