import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Tag, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './ManageCategoriesTags.css';

const ManageCategoriesTags = () => {
    const navigate = useNavigate();
    const { categories, tags, addCategory, deleteCategory, addTag, deleteTag } = useData();
    const [activeTab, setActiveTab] = useState('categories'); // categories | tags
    const [newItemName, setNewItemName] = useState('');

    const handleAdd = () => {
        if (!newItemName.trim()) return;
        if (activeTab === 'categories') {
            addCategory(newItemName.trim());
        } else {
            addTag(newItemName.trim());
        }
        setNewItemName('');
    };

    const items = activeTab === 'categories' ? categories : tags;
    const placeholder = activeTab === 'categories' ? 'Nova categoria...' : 'Nova tag...';

    return (
        <div className="page-container">
            <header className="page-header sticky-header">
                <button onClick={() => navigate(-1)} className="icon-btn-small">
                    <ArrowLeft size={24} />
                </button>
                <div className="header-center">
                    <h1 className="page-title small">Categorias e Tags</h1>
                </div>
                <div style={{ width: 40 }}></div>
            </header>

            <div className="tabs-container">
                <button
                    className={`tab-item ${activeTab === 'categories' ? 'active' : ''}`}
                    onClick={() => setActiveTab('categories')}
                >
                    Categorias
                </button>
                <button
                    className={`tab-item ${activeTab === 'tags' ? 'active' : ''}`}
                    onClick={() => setActiveTab('tags')}
                >
                    Tags
                </button>
            </div>

            <div className="manage-content">
                <div className="add-item-bar card">
                    <input
                        type="text"
                        placeholder={placeholder}
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
                    />
                    <button className="add-btn-circle" onClick={handleAdd}>
                        <Plus size={20} />
                    </button>
                </div>

                <div className="items-list">
                    {items.map((item, index) => (
                        <Card key={index} className="manage-item">
                            <div className="mi-left">
                                <Tag size={18} color="#888" />
                                <span>{item}</span>
                            </div>
                            <button className="delete-btn" onClick={() => activeTab === 'categories' ? deleteCategory(item) : deleteTag(item)}>
                                <Trash2 size={18} />
                            </button>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageCategoriesTags;
