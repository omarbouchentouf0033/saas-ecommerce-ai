import React, { useState, useEffect } from 'react';
import axios from 'axios'; // 🟢 Importation d'Axios

const API_BASE_URL = 'http://localhost:8080/api/products';
const TEMPORARY_STORE_ID = 1;

// Composant individuel pour chaque produit
function ProductCard({ product, onEdit, onDelete, isEditing }) {
    // 🟢 Transformation : Le backend envoie une liste d'objets [{id, imageUrl}, ...]. 
    // On extrait uniquement les URLs pour que le carrousel React fonctionne comme avant.
    const productImagesUrls = product.images && product.images.length > 0 
        ? product.images.map(img => img.imageUrl || img) // Gère les objets du backend ou les strings de secours
        : ['https://via.placeholder.com/150'];

    const [activeImage, setActiveImage] = useState(productImagesUrls[0]);

    // Si les images changent, on recalibre l'image active
    useEffect(() => {
        setActiveImage(productImagesUrls[0]);
    }, [product.images]);

    return (
        <div style={{ 
            background: 'white', 
            padding: '0', 
            borderRadius: '8px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between', 
            overflow: 'hidden', 
            border: isEditing ? '2px solid #e65100' : 'none' 
        }}>
            
            {/* Grande image principale */}
            <img 
                src={activeImage} 
                alt={product.name} 
                style={{ width: '100%', height: '180px', objectFit: 'cover', backgroundColor: '#eaeaea' }} 
            />

            {/* Galerie interactive de miniatures */}
            {productImagesUrls.length > 1 && (
                <div style={{ display: 'flex', gap: '8px', padding: '10px 15px 0 15px', overflowX: 'auto' }}>
                    {productImagesUrls.map((imgUrl, idx) => (
                        <img 
                            key={idx} 
                            src={imgUrl} 
                            alt="Miniature" 
                            onClick={() => setActiveImage(imgUrl)}
                            style={{ 
                                width: '40px', 
                                height: '40px', 
                                objectFit: 'cover', 
                                borderRadius: '4px', 
                                cursor: 'pointer',
                                border: activeImage === imgUrl ? '2px solid #007bff' : '1px solid #ddd',
                                transition: '0.1s'
                            }}
                        />
                    ))}
                </div>
            )}

            <div style={{ padding: '15px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <h4 style={{ margin: '0 0 5px 0', color: '#333', fontSize: '18px' }}>{product.name}</h4>
                    <p style={{ color: '#666', fontSize: '14px', margin: '0 0 15px 0' }}>{product.description || 'Aucune description'}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 'bold', color: '#28a745', fontSize: '16px' }}>{product.price.toFixed(2)} €</span>
                        <button 
                            onClick={onDelete}
                            style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}
                        >
                            Supprimer
                        </button>
                    </div>
                    
                    <button 
                        onClick={onEdit}
                        style={{ width: '100%', padding: '6px', background: '#fff', color: '#007bff', border: '1px solid #007bff', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
                    >
                        ✏️ Modifier ce produit
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Dashboard({ onLogout }) {
    // 🟢 La liste commence vide maintenant, elle sera remplie par la BDD
    const [products, setProducts] = useState([]);

    // États du formulaire
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [images, setImages] = useState([]); 
    const [editingProductId, setEditingProductId] = useState(null);

    // 🟢 CHARGEMENT INITIAL : Récupère les produits depuis Spring Boot
    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/${TEMPORARY_STORE_ID}`);
            setProducts(response.data);
        } catch (error) {
            console.error("Erreur lors de la récupération des produits :", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            // ⚠️ Note pour plus tard : Pour l'instant on utilise des objectURLs temporaires de test.
            // Quand tu géreras l'upload d'images réel, ces chaînes contiendront de vrais liens Cloudinary ou S3.
            const fileUrls = files.map(file => URL.createObjectURL(file));
            setImages([...images, ...fileUrls]);
        }
    };

    const removePreviewImage = (indexToRemove) => {
        setImages(images.filter((_, index) => index !== indexToRemove));
    };

    const startEditProduct = (product) => {
        setEditingProductId(product.id);
        setName(product.name);
        setPrice(product.price);
        setDescription(product.description);
        
        // Extraction des URLs pour le formulaire d'édition
        const currentUrls = product.images ? product.images.map(img => img.imageUrl || img) : [];
        setImages(currentUrls);
    };

    const cancelEdit = () => {
        setEditingProductId(null);
        setName('');
        setPrice('');
        setDescription('');
        setImages([]);
    };

    // 🟢 ENREGISTREMENT (AJOUT / MODIFICATION) VERS LE BACKEND
    const handleSaveProduct = async (e) => {
        e.preventDefault();
        if (!name || !price) return;

        // Préparation de l'objet à envoyer conforme au ProductRequest.java du Backend
        const productPayload = {
            name,
            price: parseFloat(price),
            description,
            stock: 10, // Valeur par défaut requise par ton backend
            category: 'Général', // Valeur par défaut
            images: images // Liste d'URLs (String)
        };

        try {
            if (editingProductId) {
                // 🟢 MODE MODIFICATION : Appel à la route PUT /api/products/{productId}
                await axios.put(`${API_BASE_URL}/${editingProductId}`, productPayload);
                setEditingProductId(null);
            } else {
                // 🟢 MODE CRÉATION : Appel à la route POST /api/products/{storeId}
                await axios.post(`${API_BASE_URL}/${TEMPORARY_STORE_ID}`, productPayload);
            }

            // On rafraîchit la liste des produits depuis la BDD après l'opération réussie
            fetchProducts();

            // Reset du formulaire
            setName('');
            setPrice('');
            setDescription('');
            setImages([]);

        } catch (error) {
            console.error("Erreur lors de la sauvegarde du produit :", error);
            alert("Une erreur est survenue avec le serveur.");
        }
    };

    return (
        <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            {/* Barre supérieure */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #ddd', paddingBottom: '20px', marginBottom: '30px' }}>
                <h1 style={{ color: '#333', margin: 0 }}>Espace Admin Boutique 🏪</h1>
                <button onClick={onLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Déconnexion
                </button>
            </div>

            {/* Zone principale */}
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                
                {/* Formulaire */}
                <div style={{ flex: '1', minWidth: '300px', background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <h2 style={{ marginTop: 0, color: editingProductId ? '#e65100' : '#0d47a1', marginBottom: '20px' }}>
                        {editingProductId ? '📝 Modifier le produit' : '📦 Ajouter un nouveau produit'}
                    </h2>
                    <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <label style={{ fontWeight: '600' }}>Nom du produit</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <label style={{ fontWeight: '600' }}>Prix (€)</label>
                            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <label style={{ fontWeight: '600' }}>Description (Modifier ou ajouter)</label>
                            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontFamily: 'Arial' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <label style={{ fontWeight: '600' }}>Photos du produit (Ajouter/Modifier)</label>
                            <label style={{ padding: '10px', background: '#e9ecef', border: '1px dashed #6c757d', borderRadius: '6px', textAlign: 'center', cursor: 'pointer', fontWeight: '600', color: '#495057' }}>
                                📷 Choisir des photos
                                <input type="file" accept="image/*" multiple onChange={handleImageChange} style={{ display: 'none' }} />
                            </label>

                            {images.length > 0 && (
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px', padding: '10px', background: '#f1f3f5', borderRadius: '6px' }}>
                                    {images.map((url, index) => (
                                        <div key={index} style={{ position: 'relative', width: '65px', height: '65px' }}>
                                            <img src={url} alt="Aperçu" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ddd' }} />
                                            <button type="button" onClick={() => removePreviewImage(index)} style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '50%', width: '18px', height: '18px', fontSize: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 0 }}>✕</button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button type="submit" style={{ padding: '12px', background: editingProductId ? '#e65100' : '#28a745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginTop: '10px' }}>
                            {editingProductId ? 'Enregistrer les modifications' : 'Créer le produit'}
                        </button>

                        {editingProductId && (
                            <button type="button" onClick={cancelEdit} style={{ padding: '10px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}>
                                Annuler la modification
                            </button>
                        )}
                    </form>
                </div>

                {/* Liste des produits créés */}
                <div style={{ flex: '2', minWidth: '400px' }}>
                    <h2 style={{ marginTop: 0, color: '#333', marginBottom: '20px' }}>🛍️ Catalogue de ta Boutique ({products.length})</h2>
                    
                    {products.length === 0 ? (
                        <p style={{ color: '#666' }}>Aucun produit dans votre catalogue pour le moment.</p>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
                            {products.map((product) => (
                                <ProductCard 
                                    key={product.id}
                                    product={product}
                                    isEditing={editingProductId === product.id}
                                    onEdit={() => startEditProduct(product)}
                                    onDelete={async () => {
                                        // Optionnel : Tu pourras ajouter une route DELETE plus tard. 
                                        // Pour l'instant on filtre visuellement ou tu pourras coder le delete.
                                        alert("Fonctionnalité de suppression BDD à lier bientôt !");
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}