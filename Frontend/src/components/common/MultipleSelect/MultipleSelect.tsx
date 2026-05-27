import { ReactNode, useState } from 'react';
import './MultipleSelect.css';

interface SelectItem {
  id: string;
  label: string;
}

interface MultipleSelectProps {
  items: SelectItem[];
  onAdd?: () => void;
  onRemove?: (id: string) => void;
  canAdd?: boolean;
  children?: ReactNode;
  label?: string;
}

export const MultipleSelect = ({
  items,
  onAdd,
  onRemove,
  canAdd = false,
  children,
  label,
}: MultipleSelectProps) => {
  const [focusedId, setFocusedId] = useState<string | null>(null);

  return (
    <div className="multiple-select-container">
      {label && (
          <label className="ti__label">
            {label}
          </label>
        )}
      <div className="multiple-select-list">
        {items.map((item) => (
          <div key={item.id} className="multiple-select-item">
            <div
              className={`multiple-select-slot ${focusedId === item.id ? 'focused' : ''}`}
              onFocus={() => setFocusedId(item.id)}
              onBlur={() => setFocusedId(null)}
            >
              {children}
            </div>
            {items.length > 1 && (
              <button
                className="multiple-select-remove"
                onClick={() => onRemove?.(item.id)}
                aria-label={`Remove ${item.label}`}
                type="button"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      {canAdd && (
        <button
          className="multiple-select-add"
          onClick={onAdd}
          type="button"
        >
          + Ajouter un filtre
        </button>
      )}
    </div>
  );
};
