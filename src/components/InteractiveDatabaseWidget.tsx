import React, { useState } from 'react';
import { Database, Link, ArrowRight, Table2, Code2 } from 'lucide-react';

interface InteractiveDatabaseWidgetProps {
  lang: 'en' | 'id';
}

interface DBTable {
  name: string;
  descEn: string;
  descId: string;
  laravelModel: string;
  columns: {
    name: string;
    type: string;
    key?: 'PK' | 'FK';
    refTable?: string;
    refCol?: string;
  }[];
}

export default function InteractiveDatabaseWidget({ lang }: InteractiveDatabaseWidgetProps) {
  const [activeTable, setActiveTable] = useState<string>('campaigns');
  const [hoveredCol, setHoveredCol] = useState<{ table: string; col: string } | null>(null);

  const tables: DBTable[] = [
    {
      name: 'users',
      descEn: 'Core user credentials and dynamic roles (Admin, Organization, Volunteer).',
      descId: 'Kredensial pengguna inti dan peran dinamis (Admin, Organisasi, Relawan).',
      laravelModel: 'class User extends Authenticatable { ... }',
      columns: [
        { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK' },
        { name: 'name', type: 'VARCHAR(255)' },
        { name: 'email', type: 'VARCHAR(255) UNIQUE' },
        { name: 'password', type: 'VARCHAR(255)' },
        { name: 'role', type: "ENUM('admin', 'org', 'volunteer')" },
        { name: 'created_at', type: 'TIMESTAMP' }
      ]
    },
    {
      name: 'organizations',
      descEn: 'Profile details for registered social event organizers.',
      descId: 'Rincian profil untuk penyelenggara acara sosial terdaftar.',
      laravelModel: 'class Organization extends Model {\n    public function campaigns() {\n        return $this->hasMany(Campaign::class);\n    }\n}',
      columns: [
        { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK' },
        { name: 'user_id', type: 'BIGINT UNSIGNED', key: 'FK', refTable: 'users', refCol: 'id' },
        { name: 'org_name', type: 'VARCHAR(255)' },
        { name: 'description', type: 'TEXT' },
        { name: 'website', type: 'VARCHAR(255)' }
      ]
    },
    {
      name: 'campaigns',
      descEn: 'Active social projects requiring volunteer resources.',
      descId: 'Proyek sosial aktif yang memerlukan bantuan sumber daya relawan.',
      laravelModel: 'class Campaign extends Model {\n    public function organization() {\n        return $this->belongsTo(Organization::class);\n    }\n    public function registrations() {\n        return $this->hasMany(Registration::class);\n    }\n}',
      columns: [
        { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK' },
        { name: 'organization_id', type: 'BIGINT UNSIGNED', key: 'FK', refTable: 'organizations', refCol: 'id' },
        { name: 'title', type: 'VARCHAR(255)' },
        { name: 'needs_description', type: 'TEXT' },
        { name: 'target_volunteers', type: 'INT' },
        { name: 'event_date', type: 'DATE' }
      ]
    },
    {
      name: 'registrations',
      descEn: 'Maps relationships between campaigns, volunteers, and application status.',
      descId: 'Memetakan hubungan antara kampanye, relawan, dan status pendaftaran.',
      laravelModel: 'class Registration extends Model {\n    public function campaign() {\n        return $this->belongsTo(Campaign::class);\n    }\n    public function user() {\n        return $this->belongsTo(User::class, "volunteer_user_id");\n    }\n}',
      columns: [
        { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK' },
        { name: 'campaign_id', type: 'BIGINT UNSIGNED', key: 'FK', refTable: 'campaigns', refCol: 'id' },
        { name: 'volunteer_user_id', type: 'BIGINT UNSIGNED', key: 'FK', refTable: 'users', refCol: 'id' },
        { name: 'status', type: "ENUM('pending', 'approved', 'rejected')" },
        { name: 'applied_at', type: 'TIMESTAMP' }
      ]
    }
  ];

  const getRelationshipHighlight = (tName: string, cName: string) => {
    // Determine if highlited relation applies
    if (hoveredCol) {
      if (hoveredCol.table === tName && hoveredCol.col === cName) return 'bg-blue-600/35 border-blue-400 text-blue-200';
      const tbl = tables.find(t => t.name === tName);
      const colObj = tbl?.columns.find(c => c.name === cName);
      if (colObj?.key === 'FK' && colObj.refTable === hoveredCol.table && colObj.refCol === hoveredCol.col) {
        return 'bg-blue-600/35 border-blue-400 text-blue-200 ring-1 ring-blue-500 animate-pulse';
      }
      if (hoveredCol.table === colObj?.refTable && hoveredCol.col === colObj.refCol) {
        return 'bg-blue-600/35 border-blue-400 text-blue-200 ring-1 ring-blue-500 animate-pulse';
      }
    }
    return '';
  };

  const selectedTableObj = tables.find(t => t.name === activeTable) || tables[0];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-6 text-gray-200" id="erd-viewer-tool">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-md font-semibold text-white font-sans">
              {lang === 'en' ? 'Interactive ERD Model (Volunteer Hub)' : 'Model ERD Interaktif (Volunteer Hub)'}
            </h4>
            <p className="text-xs text-gray-400">
              {lang === 'en' ? 'Hover column keys to visualize schema integrity constraints' : 'Arahkan kursor pada kolom kunci untuk memvisualisasikan integritas skema'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 bg-slate-950/60 p-1 rounded-lg border border-slate-800">
          {tables.map(t => (
            <button
              key={t.name}
              onClick={() => setActiveTable(t.name)}
              className={`px-2.5 py-1 rounded text-xs transition-all ${
                activeTable === t.name
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-slate-900/50'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table Schema Viewer */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tables.map(table => (
            <div 
              key={table.name}
              className={`bg-slate-950/65 border rounded-xl overflow-hidden transition-all duration-300 ${
                activeTable === table.name 
                  ? 'border-blue-500/50 ring-1 ring-blue-500/10 shadow-lg shadow-blue-500/5 scale-[1.01]' 
                  : 'border-slate-800/80 hover:border-slate-700/60'
              }`}
            >
              {/* Header */}
              <div className={`p-2.5 flex justify-between items-center text-xs font-bold font-mono border-b ${
                activeTable === table.name ? 'bg-blue-950/40 border-blue-900 text-blue-300' : 'bg-slate-900/60 border-slate-800/80 text-gray-300'
              }`}>
                <div className="flex items-center gap-1.5">
                  <Table2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>{table.name}</span>
                </div>
                <span className="text-[10px] text-gray-500 font-normal">MySQL</span>
              </div>

              {/* Rows */}
              <div className="p-2 space-y-1">
                {table.columns.map(col => {
                  const isHighlight = getRelationshipHighlight(table.name, col.name);
                  return (
                    <div
                      key={col.name}
                      onMouseEnter={() => setHoveredCol({ table: table.name, col: col.name })}
                      onMouseLeave={() => setHoveredCol(null)}
                      className={`flex justify-between items-center text-[11px] p-1.5 rounded-md border border-transparent hover:border-slate-800 transition-colors cursor-help ${isHighlight}`}
                    >
                      <div className="flex items-center gap-1">
                        {col.key && (
                          <span className={`text-[8px] font-black px-1 rounded ${
                            col.key === 'PK' ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
                          }`}>
                            {col.key}
                          </span>
                        )}
                        <span className="font-mono text-gray-200 font-medium">{col.name}</span>
                      </div>
                      <span className="text-[9px] text-gray-500 font-mono">{col.type}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Documentation & Eloquent Details */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950/50 rounded-xl p-4 border border-slate-800/60">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-blue-400 mb-1.5 flex items-center gap-1">
              <span>Database Integrity & MVC Link</span>
              <Link className="w-3 h-3 text-blue-400" />
            </div>

            <h5 className="text-sm font-semibold text-white mb-2 font-mono">
              Table: <span className="text-blue-300">{selectedTableObj.name}</span>
            </h5>

            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              {lang === 'en' ? selectedTableObj.descEn : selectedTableObj.descId}
            </p>

            <div className="bg-slate-950 rounded-lg border border-slate-800 p-3 overflow-hidden">
              <div className="flex justify-between items-center mb-1.5 pb-1 border-b border-slate-900">
                <span className="text-[9px] text-gray-500 uppercase font-bold tracking-wider flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-gray-400" />
                  Laravel MVC Model & Relationship
                </span>
                <span className="text-[8px] bg-red-950/40 text-red-400 px-1.5 py-0.5 rounded font-mono">PHP / Eloquent</span>
              </div>
              <pre className="text-[10px] font-mono text-indigo-300 overflow-x-auto leading-relaxed max-h-[140px] whitespace-pre">
                {selectedTableObj.laravelModel}
              </pre>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[10px] text-gray-500 leading-relaxed">
            <span className="text-amber-400 font-semibold uppercase font-mono mr-1">Constraint Note:</span>
            {lang === 'en' 
              ? 'FK points to parent table. Cascades deletion to prevent orphaned database records.' 
              : 'FK menunjuk ke tabel induk. Penghapusan kaskade (cascade deletion) mencegah data yatim piatu.'}
          </div>
        </div>
      </div>
    </div>
  );
}
