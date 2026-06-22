import React from 'react';

// a component to upload an image and see a preview of it
export default function ImageUpload({ label, image, onImageChange, onImageRemove, previewStyle }) {
    // runs when the user picks a picture from their computer
    const handleFileChange = (e) => {
        // grab the first file they selected
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => onImageChange(reader.result);
            // reading the file as a data URL so we can show it as an image source directly
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="mb-3">
            {label && <label className="form-label fw-bold d-block" style={{ color: 'var(--text-color)' }}>{label}</label>}
            {/* wrap the input in a label so clicking the button triggers the file picker */}
            <label className="wolt-btn wolt-btn-secondary m-0" style={{ cursor: 'pointer' }}>
                📷 Upload Image
                <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                    onChange={handleFileChange} 
                    onClick={(e) => { e.target.value = null }}
                />
            </label>
            
            {image && (
                <div className="mt-3 text-center d-block">
                    <div className="position-relative d-inline-block">
                        <img 
                            src={image} 
                            alt="Preview" 
                            className="img-thumbnail shadow-sm" 
                            style={previewStyle || { width: '120px', height: '120px', objectFit: 'cover', borderRadius: '12px' }} 
                        />
                        {/* the floating 'X' button on the top right corner to trash the picture */}
                        <button 
                            type="button" 
                            className="wolt-btn wolt-btn-secondary position-absolute top-0 end-0 d-flex align-items-center justify-content-center p-0 shadow-sm" 
                            style={{ width: '24px', height: '24px', borderRadius: '50%', transform: 'translate(30%, -30%)' }} 
                            onClick={onImageRemove}
                        >
                            <small>✕</small>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}