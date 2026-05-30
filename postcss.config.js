export default function ShapChart({ shapValues }) {
  if (!shapValues || shapValues.length === 0) return null;

  const top10 = shapValues.slice(0, 10);
  const maxAbs = Math.max(...top10.map(s => Math.abs(s.shap_value)), 0.01);

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h3 className="text-base font-semibold text-gray-800 mb-1">
        🔍 Explicación SHAP — Palabras más influyentes
      </h3>
      <p className="text-xs text-gray-400 mb-4">
        Rojo → contribuye a spam · Azul → contribuye a ham (legítimo)
      </p>

      <div className="space-y-2">
        {top10.map((item, i) => {
          const isSpam = item.direction === "spam";
          const width  = Math.abs(item.shap_value) / maxAbs * 100;
          return (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs font-mono w-24 text-right text-gray-700 truncate">
                {item.token}
              </span>
              <div className="flex-1 flex items-center">
                {/* Barra hacia la derecha para spam, izquierda para ham */}
                <div className="w-full flex items-center h-6">
                  {isSpam ? (
                    <div
                      className="h-5 rounded-r-full bg-red-400 transition-all"
                      style={{ width: `${width}%`, minWidth: 4 }}
                    />
                  ) : (
                    <div className="flex-1 flex justify-end">
                      <div
                        className="h-5 rounded-l-full bg-blue-400 transition-all"
                        style={{ width: `${width}%`, minWidth: 4 }}
                      />
                    </div>
                  )}
                </div>
              </div>
              <span
                className={`text-xs font-semibold w-14 text-right ${
                  isSpam ? "text-red-600" : "text-blue-600"
                }`}
              >
                {item.shap_value > 0 ? "+" : ""}
                {item.shap_value.toFixed(3)}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-300 mt-4 text-right">
        Modelo: BiLSTM + SMOTE | SHAP DeepExplainer
      </p>
    </div>
  );
}
