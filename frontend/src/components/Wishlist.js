import React, { useState, useEffect, useContext } from 'react';
import { getUserBooks } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Wishlist = () => {
    const [wishlistBooks, setWishlistBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            const fetchBooks = async () => {
                try {
                    const { data } = await getUserBooks();
                    setWishlistBooks(data.filter(book => book.status === 'wishlist'));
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
            <h2>My Wishlist</h2>
            {user ? (
                wishlistBooks.length > 0 ? (
                    <ul>
                        {wishlistBooks.map(book => (
                            <li key={book.id}>{book.title} by {book.author}</li>
                        ))}
                    </ul>
                ) : (
                    <p>Your wishlist is empty.</p>
                )
            ) : (
                <p>Please log in to see your wishlist.</p>
            )}
        </div>
    );
};

export default Wishlist;
