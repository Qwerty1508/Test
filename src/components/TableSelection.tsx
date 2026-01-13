import { Users } from 'lucide-react';

interface Table {
  id: string;
  number: number;
  capacity: number;
  status: 'available' | 'booked' | 'selected';
  position: { row: number; col: number };
}

interface TableSelectionProps {
  tables: Table[];
  selectedTable: string | null;
  onSelectTable: (tableId: string) => void;
  isDark: boolean;
}

export function TableSelection({ tables, selectedTable, onSelectTable, isDark }: TableSelectionProps) {
  const maxRows = Math.max(...tables.map(t => t.position.row)) + 1;
  const maxCols = Math.max(...tables.map(t => t.position.col)) + 1;

  const getTableAtPosition = (row: number, col: number) => {
    return tables.find(t => t.position.row === row && t.position.col === col);
  };

  const getTableColor = (status: string, isSelected: boolean) => {
    if (isSelected) return 'bg-blue-600 border-blue-700';
    if (status === 'booked') return 'bg-[#8B1538] border-[#6B0F2A]';
    return isDark ? 'bg-gray-700 border-gray-600 hover:border-gray-500' : 'bg-gray-300 border-gray-400 hover:border-gray-500';
  };

  const getTableTextColor = (status: string, isSelected: boolean) => {
    if (isSelected || status === 'booked') return 'text-white';
    return isDark ? 'text-gray-300' : 'text-gray-700';
  };

  return (
    <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg`}>
      {/* Legend */}
      <div className="flex justify-center gap-4 mb-6 pb-4 border-b border-gray-300 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-300'} border-2 ${isDark ? 'border-gray-600' : 'border-gray-400'}`}></div>
          <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Tersedia</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 border-2 border-blue-700"></div>
          <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Dipilih</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#8B1538] border-2 border-[#6B0F2A]"></div>
          <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Terboking</span>
        </div>
      </div>

      {/* Restaurant Layout Label */}
      <div className="text-center mb-4">
        <div className={`inline-block px-6 py-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
          <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            🍽️ Area Restoran
          </span>
        </div>
      </div>

      {/* Table Grid */}
      <div className="overflow-x-auto pb-4">
        <div className="inline-grid gap-3 min-w-full" style={{ gridTemplateColumns: `repeat(${maxCols}, minmax(0, 1fr))` }}>
          {Array.from({ length: maxRows }).map((_, rowIndex) =>
            Array.from({ length: maxCols }).map((_, colIndex) => {
              const table = getTableAtPosition(rowIndex, colIndex);
              
              if (!table) {
                return <div key={`${rowIndex}-${colIndex}`} className="w-full aspect-square"></div>;
              }

              const isSelected = selectedTable === table.id;
              const isDisabled = table.status === 'booked';

              return (
                <button
                  key={table.id}
                  onClick={() => !isDisabled && onSelectTable(table.id)}
                  disabled={isDisabled}
                  className={`
                    relative w-full aspect-square rounded-xl border-2 
                    ${getTableColor(table.status, isSelected)}
                    ${getTableTextColor(table.status, isSelected)}
                    transition-all duration-200 shadow-md
                    ${!isDisabled && 'hover:shadow-lg hover:scale-105 cursor-pointer'}
                    ${isDisabled && 'opacity-75 cursor-not-allowed'}
                    ${isSelected && 'ring-4 ring-blue-300 scale-105'}
                  `}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-1">
                    <Users className="w-4 h-4 mb-1" />
                    <span className="text-xs font-bold">M{table.number}</span>
                    <span className="text-[10px] opacity-80">{table.capacity}p</span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Entrance Label */}
      <div className="mt-6 pt-4 border-t-4 border-dashed border-gray-300 dark:border-gray-700">
        <div className="text-center">
          <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            🚪 PINTU MASUK
          </span>
        </div>
      </div>

      {/* Selected Table Info */}
      {selectedTable && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-semibold ${isDark ? 'text-blue-300' : 'text-blue-900'}`}>
                Meja Terpilih
              </p>
              <p className={`text-lg font-bold ${isDark ? 'text-blue-200' : 'text-blue-700'}`}>
                Meja {tables.find(t => t.id === selectedTable)?.number} - {tables.find(t => t.id === selectedTable)?.capacity} Orang
              </p>
            </div>
            <button
              onClick={() => onSelectTable('')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              Ganti Meja
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
