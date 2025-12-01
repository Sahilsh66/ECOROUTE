import React, { useState } from "react";

const RouteForm = ({onSubmit}) => {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [mode, setMode] = useState("driving");
  const [smartOptions, setSmartOptions] = useState("Balanced");

  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-3xl mx-auto shadow-lg rounded-2xl p-8 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">
          Plan Your Eco-Friendly Route
        </h2>

        <form onSubmit={(e)=>{
            e.preventDefault();
            onSubmit({start,end,mode,smartOptions});
        }} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Location
            </label>
            <input
              type="text"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              placeholder="e.g. Delhi"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Destination
            </label>
            <input
              type="text"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              placeholder="e.g. Jaipur"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Travel Mode
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="driving">Driving</option>
              <option value="walking">Walking</option>
              <option value="bicycling">Bicycling</option>
              <option value="transit">Transit</option>
            </select>
          </div>
          <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
          Smart Routing Options
          </label>
          <select
              value={smartOptions}
              onChange={(e)=>setSmartOptions(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="Eco-Friendly">🌱 Eco-Friendly – Optimize for lowest emissions</option>
              <option value="Save Fuel">⛽ Save Fuel – Reduce fuel consumption</option>
              <option value="Save Cost">💰 Save Cost – Minimize fuel + toll + distance cost</option>
              <option value="Save Time">⏱️ Save Time – Get the fastest route</option>
              <option value="Smooth Roads">🛣️ Smooth Roads – Prefer well-maintained or paved roads</option>
              <option value="Balanced">🧭 Balanced – A smart mix of all factors</option>
             
            </select>

          </div>
         
          <button
            type="submit"
            className="w-full bg-green-600 text-white font-semibold text-lg py-3 rounded-lg hover:bg-green-700 transition shadow-md"
          >
            Find Eco Route
          </button>
        </form>
      </div>
    </section>
  );
};

export default RouteForm;
