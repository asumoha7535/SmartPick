import React, { useEffect, useState } from "react";

function AiCard() {
  const [tools, setTools] = useState([]);
  const [filteredTools, setFilteredTools] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchType, setSearchType] = useState("");

  useEffect(() => {
    const fetchTools = async () => {
      const url =
        "https://raw.githubusercontent.com/mahseema/awesome-ai-tools/main/README.md";
      const response = await fetch(url);
      const markdown = await response.text();

      const regex = /\- \[(.*?)\]\((.*?)\) - (.*)/g;
      const extractedTools = [];
      let match;

      while ((match = regex.exec(markdown)) !== null) {
        const desc = match[3].toLowerCase();

        // Better Category detection
        const category =
          desc.includes("image") || desc.includes("photo")
            ? "Image"
            : desc.includes("video")
            ? "Video"
            : desc.includes("text") || desc.includes("writing")
            ? "Text"
            : desc.includes("code") || desc.includes("developer")
            ? "Code"
            : desc.includes("audio") || desc.includes("music")
            ? "Audio"
            : desc.includes("chat") || desc.includes("conversation")
            ? "Chat"
            : "General";

        const type = desc.includes("free") ? "Free" : "Paid";

        // Fix: Unsplash replaced with dummyimage fallback (works 100%)
        const imageUrl = `https://picsum.photos/seed/${match[1]
          .replace(/\s+/g, "-")
          .toLowerCase()}/600/400`;

        extractedTools.push({
          name: match[1],
          url: match[2],
          description: match[3],
          category,
          type,
          image: imageUrl,
        });
      }

      setTools(extractedTools);
      setFilteredTools(extractedTools);
    };

    fetchTools();
  }, []);

  // Filtering Logic
  useEffect(() => {
    const filtered = tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(searchName.toLowerCase()) &&
        tool.category.toLowerCase().includes(searchCategory.toLowerCase()) &&
        tool.type.toLowerCase().includes(searchType.toLowerCase())
    );
    setFilteredTools(filtered);
  }, [searchName, searchCategory, searchType, tools]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white py-10 px-6">
      <h1 className="text-5xl font-bold text-center mb-10 tracking-wide">
        🚀 AI Tools Explorer
      </h1>

      {/* 🔍 Search Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <input
          type="text"
          placeholder="🔎 Search by Name..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="input input-bordered w-72 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring focus:ring-purple-500/40"
        />
        <input
          type="text"
          placeholder="📂 Search by Category..."
          value={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
          className="input input-bordered w-72 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring focus:ring-purple-500/40"
        />
        <input
          type="text"
          placeholder="💰 Search by Type (Free/Paid)..."
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="input input-bordered w-72 bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring focus:ring-purple-500/40"
        />
      </div>

      {/* 🧠 Cards Grid */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
        {filteredTools.map((tool, index) => (
          <div
            key={index}
            className="card w-96 bg-gray-800 shadow-2xl rounded-2xl border border-gray-700 hover:border-purple-500 hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-2"
          >
            <figure className="relative">
              <img
                src={tool.image}
                alt={tool.name}
                className="h-56 w-full object-cover rounded-t-2xl"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-t-2xl"></div>
            </figure>
            <div className="card-body p-5">
              <h2 className="text-xl font-semibold text-purple-400">
                {tool.name}
              </h2>
              <p className="text-gray-300 text-sm line-clamp-3">
                {tool.description}
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="badge badge-outline border-purple-400 text-purple-300">
                  {tool.category}
                </span>
                <span
                  className={`badge ${
                    tool.type === "Free"
                      ? "badge-success text-white"
                      : "badge-warning text-black"
                  }`}
                >
                  {tool.type}
                </span>
              </div>

              <div className="mt-4 flex justify-end">
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary bg-purple-600 border-none hover:bg-purple-700 transition-all"
                >
                  Visit Tool
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ❌ No Results */}
      {filteredTools.length === 0 && (
        <p className="text-center mt-10 text-gray-400 text-lg">
          ❌ No tools found matching your filters.
        </p>
      )}
    </div>
  );
}

export default AiCard;
