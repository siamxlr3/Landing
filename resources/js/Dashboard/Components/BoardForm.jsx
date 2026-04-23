import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    X,
    Upload,
    User,
    Briefcase,
    Target,
    Save,
    RefreshCcw,
    ZoomIn,
    ZoomOut,
    RotateCcw,
    Check,
    Crop
} from 'lucide-react';
import {
    useCreateBoardMutation,
    useUpdateBoardMutation
} from '../../State/BoardApi';
import { toast } from 'react-hot-toast';

// ─── Image Crop Modal ──────────────────────────────────────────────────────────
function ImageCropModal({ imageSrc, onConfirm, onCancel }) {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [scale, setScale] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const dragStart = useRef({ x: 0, y: 0, offsetX: 0, offsetY: 0 });
    const imgRef = useRef(new window.Image());
    const [imgLoaded, setImgLoaded] = useState(false);

    const CANVAS_SIZE = 380;
    const CROP_RADIUS = 160;

    useEffect(() => {
        const img = imgRef.current;
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            const minDim = Math.min(img.naturalWidth, img.naturalHeight);
            const fitScale = (CROP_RADIUS * 2) / minDim;
            setScale(fitScale);
            setOffset({ x: 0, y: 0 });
            setImgLoaded(true);
        };
        img.src = imageSrc;
    }, [imageSrc]);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !imgLoaded) return;
        const ctx = canvas.getContext('2d');
        const img = imgRef.current;
        const cx = CANVAS_SIZE / 2;
        const cy = CANVAS_SIZE / 2;

        ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

        // Draw image
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        const drawX = cx + offset.x - drawW / 2;
        const drawY = cy + offset.y - drawH / 2;
        ctx.drawImage(img, drawX, drawY, drawW, drawH);

        // Darken overlay outside crop circle
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(cx, cy, CROP_RADIUS, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Circle border
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, CROP_RADIUS, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }, [imgLoaded, scale, offset]);

    useEffect(() => {
        draw();
    }, [draw]);

    // Mouse drag
    const onMouseDown = (e) => {
        setIsDragging(true);
        dragStart.current = { x: e.clientX, y: e.clientY, offsetX: offset.x, offsetY: offset.y };
    };
    const onMouseMove = useCallback((e) => {
        if (!isDragging) return;
        setOffset({
            x: dragStart.current.offsetX + (e.clientX - dragStart.current.x),
            y: dragStart.current.offsetY + (e.clientY - dragStart.current.y),
        });
    }, [isDragging]);
    const onMouseUp = () => setIsDragging(false);

    // Touch drag
    const onTouchStart = (e) => {
        const t = e.touches[0];
        setIsDragging(true);
        dragStart.current = { x: t.clientX, y: t.clientY, offsetX: offset.x, offsetY: offset.y };
    };
    const onTouchMove = useCallback((e) => {
        if (!isDragging) return;
        const t = e.touches[0];
        setOffset({
            x: dragStart.current.offsetX + (t.clientX - dragStart.current.x),
            y: dragStart.current.offsetY + (t.clientY - dragStart.current.y),
        });
    }, [isDragging]);

    // Scroll zoom
    const onWheel = (e) => {
        e.preventDefault();
        setScale(s => Math.min(Math.max(s - e.deltaY * 0.001, 0.3), 4));
    };

    const handleConfirm = () => {
        const outputCanvas = document.createElement('canvas');
        const SIZE = 400;
        outputCanvas.width = SIZE;
        outputCanvas.height = SIZE;
        const ctx = outputCanvas.getContext('2d');
        const img = imgRef.current;
        const cx = CANVAS_SIZE / 2;
        const cy = CANVAS_SIZE / 2;
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        // Top-left of the image on the display canvas
        const drawX = cx + offset.x - drawW / 2;
        const drawY = cy + offset.y - drawH / 2;
        // Top-left of the crop circle on the display canvas
        const cropLeft = cx - CROP_RADIUS;
        const cropTop  = cy - CROP_RADIUS;
        // How much to scale from the display crop area → output canvas
        const scaleRatio = SIZE / (CROP_RADIUS * 2);

        ctx.beginPath();
        ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
        ctx.clip();
        // Shift image so that cropLeft/cropTop maps to (0,0), then scale up
        ctx.drawImage(img,
            (drawX - cropLeft) * scaleRatio,
            (drawY - cropTop)  * scaleRatio,
            drawW * scaleRatio,
            drawH * scaleRatio
        );

        outputCanvas.toBlob(blob => {
            if (blob) onConfirm(blob, outputCanvas.toDataURL());
        }, 'image/jpeg', 0.95);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                            <Crop size={18} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900">Crop Profile Photo</h3>
                            <p className="text-[10px] text-gray-400 font-medium">Drag to reposition · Scroll to zoom</p>
                        </div>
                    </div>
                    <button onClick={onCancel} className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                        <X size={18} />
                    </button>
                </div>

                {/* Canvas */}
                <div
                    ref={containerRef}
                    className="flex items-center justify-center bg-[#1a1a2e] p-4"
                    style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                >
                    <canvas
                        ref={canvasRef}
                        width={CANVAS_SIZE}
                        height={CANVAS_SIZE}
                        className="rounded-2xl"
                        style={{ maxWidth: '100%', touchAction: 'none' }}
                        onMouseDown={onMouseDown}
                        onMouseMove={onMouseMove}
                        onMouseUp={onMouseUp}
                        onMouseLeave={onMouseUp}
                        onTouchStart={onTouchStart}
                        onTouchMove={onTouchMove}
                        onTouchEnd={onMouseUp}
                        onWheel={onWheel}
                    />
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center gap-3 px-6 py-3 bg-gray-50 border-y border-gray-100">
                    <button onClick={() => setScale(s => Math.max(s - 0.15, 0.3))} className="p-2 rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-300 transition-all shadow-sm">
                        <ZoomOut size={16} />
                    </button>
                    <div className="flex-1 relative">
                        <div className="h-1.5 bg-gray-200 rounded-full">
                            <div
                                className="h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all"
                                style={{ width: `${((scale - 0.3) / 3.7) * 100}%` }}
                            />
                        </div>
                    </div>
                    <button onClick={() => setScale(s => Math.min(s + 0.15, 4))} className="p-2 rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-blue-600 hover:border-blue-300 transition-all shadow-sm">
                        <ZoomIn size={16} />
                    </button>
                    <button onClick={() => { setScale(1); setOffset({ x: 0, y: 0 }); }} className="p-2 rounded-xl bg-white border border-gray-200 text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-all shadow-sm" title="Reset">
                        <RotateCcw size={14} />
                    </button>
                </div>

                {/* Actions */}
                <div className="flex gap-3 p-5">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
                    >
                        <Check size={16} />
                        Apply Crop
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── BoardForm ─────────────────────────────────────────────────────────────────
export default function BoardForm({ editingItem, onClose }) {
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        description: '',
        primary_focus: '',
        status: 'active'
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [cropSrc, setCropSrc] = useState(null);
    const fileInputRef = useRef(null);

    const [createBoard, { isLoading: isCreating }] = useCreateBoardMutation();
    const [updateBoard, { isLoading: isUpdating }] = useUpdateBoardMutation();

    useEffect(() => {
        if (editingItem) {
            setFormData({
                name: editingItem.name,
                designation: editingItem.designation,
                description: editingItem.description,
                primary_focus: editingItem.primary_focus,
                status: editingItem.status,
            });
            setImagePreview(editingItem.image);
        }
    }, [editingItem]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        // Show crop modal with the original image
        const reader = new FileReader();
        reader.onload = (ev) => setCropSrc(ev.target.result);
        reader.readAsDataURL(file);
        // Reset the file input so same file can be re-selected
        e.target.value = '';
    };

    const handleCropConfirm = (blob, dataUrl) => {
        setImageFile(new File([blob], 'profile.jpg', { type: 'image/jpeg' }));
        setImagePreview(dataUrl);
        setCropSrc(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (imageFile) data.append('image', imageFile);

        try {
            if (editingItem) {
                data.append('_method', 'PUT');
                await updateBoard({ id: editingItem.id, data }).unwrap();
                toast.success('Member profile updated');
            } else {
                await createBoard(data).unwrap();
                toast.success('New member added');
            }
            onClose();
        } catch (error) {
            toast.error(error.data?.message || 'Operation failed');
        }
    };

    const isPending = isCreating || isUpdating;

    return (
        <>
            {/* Crop Modal */}
            {cropSrc && (
                <ImageCropModal
                    imageSrc={cropSrc}
                    onConfirm={handleCropConfirm}
                    onCancel={() => setCropSrc(null)}
                />
            )}

            <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500">
                {/* Header */}
                <div className="flex justify-between items-center bg-gray-50 p-6 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                            <User size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                {editingItem ? 'Edit Team Member' : 'Add New Member'}
                            </h2>
                            <p className="text-xs text-gray-500 font-medium">
                                {editingItem ? 'Update existing member details' : 'Fill in the information below'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-grow p-6 space-y-6 overflow-y-auto">
                    {/* Image Upload with Crop */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Profile Photo</label>
                        <div
                            onClick={() => fileInputRef.current.click()}
                            className="relative group cursor-pointer aspect-[16/9] rounded-2xl overflow-hidden border-2 border-dashed border-gray-200 hover:border-blue-400 transition-all bg-gray-50 flex items-center justify-center"
                        >
                            {imagePreview ? (
                                <>
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 backdrop-blur-sm">
                                        <div className="p-2 bg-white/20 rounded-full">
                                            <Crop size={20} className="text-white" />
                                        </div>
                                        <span className="text-xs font-bold text-white">Change & Crop Photo</span>
                                    </div>
                                </>
                            ) : (
                                <div className="flex flex-col items-center gap-3">
                                    <div className="p-3 rounded-full bg-blue-50 text-blue-500 group-hover:scale-110 transition-transform">
                                        <Upload size={24} />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs font-bold text-gray-700">Upload & Crop Image</p>
                                        <p className="text-[10px] text-gray-400 mt-0.5">PNG, JPG up to 10MB · Facebook-style crop</p>
                                    </div>
                                </div>
                            )}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                className="hidden"
                                accept="image/*"
                            />
                        </div>
                        {imagePreview && (
                            <div className="flex items-center gap-2 mt-2">
                                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-200 shrink-0">
                                    <img src={imagePreview} alt="Thumb" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-500">Preview (how it appears on site)</p>
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current.click()}
                                        className="text-[10px] font-bold text-blue-500 hover:text-blue-700 transition-colors"
                                    >
                                        Change photo
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Name */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Jameson Blake"
                                    className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                />
                            </div>
                        </div>

                        {/* Designation */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700 ml-1">Job Title</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Chief Executive Officer"
                                    className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Primary Focus */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Primary Focus / Department</label>
                        <div className="relative">
                            <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                name="primary_focus"
                                value={formData.primary_focus}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Infrastructure & Security"
                                className="w-full bg-white border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            />
                        </div>
                    </div>

                    {/* Biography */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Member Biography</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="4"
                            placeholder="Short description about the team member..."
                            className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                        />
                    </div>

                    {/* Status */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-700 ml-1">Display Status</label>
                        <div className="flex gap-3">
                            {['active', 'archived'].map((s) => (
                                <button
                                    type="button"
                                    key={s}
                                    onClick={() => setFormData(p => ({ ...p, status: s }))}
                                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold capitalize transition-all border
                                        ${formData.status === s
                                            ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20'
                                            : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Submit Area */}
                    <div className="pt-4 border-t border-gray-100">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                        >
                            {isPending ? (
                                <RefreshCcw className="animate-spin" size={18} />
                            ) : (
                                <Save size={18} />
                            )}
                            <span className="text-sm font-bold">
                                {editingItem ? 'Save Changes' : 'Add Member'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
