import { useState } from 'react';

const ColourPaletteCard = () => {
    const [copiedColor, setCopiedColor] = useState(null);

    const colourPalette = [
        { name: "Ocean Blue", hex: "#3B82F6", class: "bg-blue-500", icon: "🌊" },
        { name: "Emerald Green", hex: "#10B981", class: "bg-green-500", icon: "🌿" },
        { name: "Golden Amber", hex: "#F59E0B", class: "bg-yellow-500", icon: "⭐" },
        { name: "Ruby Red", hex: "#EF4444", class: "bg-red-500", icon: "❤️" },
        { name: "Royal Purple", hex: "#8B5CF6", class: "bg-purple-500", icon: "👑" },
        { name: "Cotton Candy", hex: "#EC4899", class: "bg-pink-500", icon: "🍬" },
        { name: "Electric Indigo", hex: "#6366F1", class: "bg-indigo-500", icon: "⚡" },
        { name: "Teal Dream", hex: "#14B8A6", class: "bg-teal-500", icon: "💎" },
    ];

    const copyToClipboard = (hex, name) => {
        navigator.clipboard.writeText(hex);
        setCopiedColor(name);
        setTimeout(() => setCopiedColor(null), 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12 px-4">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-block bg-white/10 backdrop-blur-lg rounded-full px-6 py-2 mb-4">
                    <span className="text-white font-semibold">🎨 Tailwind CSS v4</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-4">
                    Colour Palette Cards
                </h1>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                    Explore Tailwind CSS utility classes with this interactive colour palette
                </p>
            </div>

            {/* Colour Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {colourPalette.map((color, index) => (
                    <div
                        key={index}
                        className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 cursor-pointer group"
                        onClick={() => copyToClipboard(color.hex, color.name)}
                    >
                        {/* Color Preview */}
                        <div className={`${color.class} h-48 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300`}>
                            {color.icon}
                        </div>

                        {/* Card Content */}
                        <div className="p-5">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="text-white font-bold text-xl">{color.name}</h3>
                                <span className="text-gray-300 font-mono text-sm">{color.hex}</span>
                            </div>

                            {/* Tailwind Class Badge */}
                            <div className="bg-black/30 rounded-lg p-2 mb-4">
                                <code className="text-gray-300 text-xs font-mono">{color.class}</code>
                            </div>

                            {/* Copy Button */}
                            <button className="w-full bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300">
                                {copiedColor === color.name ? "✅ Copied!" : "📋 Copy HEX Code"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>


            {/* Footer */}
            <div className="text-center mt-12 text-gray-400">
                <p>✨ Built with React + Tailwind CSS v4 ✨</p>
            </div>
        </div>
    );
};

export default ColourPaletteCard;