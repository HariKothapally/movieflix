import { useState, useEffect } from 'react';
import './ItemDetailsModal.css';

interface MenuItem {
  name: string;
  quantity: string;
  preparation?: string;
  notes?: string;
}

interface ItemDetailsModalProps {
  item: MenuItem | null;
  mealType: string;
  day: string;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (updatedItem: MenuItem) => void;
  isEditing?: boolean;
}

export function ItemDetailsModal({
  item,
  mealType,
  day,
  isOpen,
  onClose,
  onSave,
  isEditing = false,
}: ItemDetailsModalProps) {
  const [editedItem, setEditedItem] = useState<MenuItem | null>(item);

  useEffect(() => {
    setEditedItem(item);
  }, [item]);

  if (!isOpen || !item || !editedItem) return null;

  const handleChange = (field: keyof MenuItem, value: string) => {
    setEditedItem({
      ...editedItem,
      [field]: value,
    });
  };

  const handleSave = () => {
    if (onSave && editedItem) {
      onSave(editedItem);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{editedItem.name}</h2>
            <p className="modal-subtitle">
              {day} • {mealType}
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="item-detail-section">
            <label className="detail-label">Item Name</label>
            {isEditing ? (
              <input
                type="text"
                value={editedItem.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input-field"
              />
            ) : (
              <p className="detail-value">{editedItem.name}</p>
            )}
          </div>

          <div className="item-detail-section">
            <label className="detail-label">Quantity</label>
            {isEditing ? (
              <input
                type="text"
                value={editedItem.quantity}
                onChange={(e) => handleChange('quantity', e.target.value)}
                className="input-field"
              />
            ) : (
              <p className="detail-value">{editedItem.quantity}</p>
            )}
          </div>

          <div className="item-detail-section">
            <label className="detail-label">Preparation / Notes</label>
            {isEditing ? (
              <textarea
                value={editedItem.preparation || editedItem.notes || ''}
                onChange={(e) => handleChange('preparation', e.target.value)}
                className="input-field textarea-field"
                rows={5}
                placeholder="Enter preparation instructions or notes..."
              />
            ) : (
              <p className="detail-value detail-prep">
                {editedItem.preparation || editedItem.notes || 'No notes available'}
              </p>
            )}
          </div>
        </div>

        {isEditing && onSave && (
          <div className="modal-footer">
            <button className="btn btn-danger" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-success" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        )}
        {!isEditing && (
          <div className="modal-footer">
            <button className="btn btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
